const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const config = require('../config/env');
const { db } = require('../db/database');
const { logSecurityEvent, getClientIp } = require('../utils/auditLogger');

const REFRESH_COOKIE_NAME = 'rm_refresh_token';
const REFRESH_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function hashToken(rawToken) {
  return crypto.createHash('sha256').update(rawToken).digest('hex');
}

function signAccessToken(user) {
  const jti = crypto.randomUUID();
  const token = jwt.sign(
    {
      sub: String(user.id),
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      jti,
      type: 'access'
    },
    config.jwtAccessSecret,
    { expiresIn: config.jwtAccessExpiresIn }
  );
  return { token, jti };
}

function issueTokenPair(user, req, existingFamilyId = null) {
  const { token: accessToken } = signAccessToken(user);
  const refreshJti = crypto.randomUUID();
  const familyId = existingFamilyId || crypto.randomUUID();

  const refreshToken = jwt.sign(
    {
      sub: String(user.id),
      id: user.id,
      jti: refreshJti,
      family: familyId,
      type: 'refresh'
    },
    config.jwtRefreshSecret,
    { expiresIn: config.jwtRefreshExpiresIn }
  );

  const expiresAt = new Date(Date.now() + REFRESH_MAX_AGE_MS).toISOString();
  const tokenHash = hashToken(refreshToken);

  db.prepare(
    `INSERT INTO refresh_tokens (jti, family_id, user_id, token_hash, expires_at, ip, user_agent)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run(
    refreshJti,
    familyId,
    user.id,
    tokenHash,
    expiresAt,
    getClientIp(req),
    String(req?.headers?.['user-agent'] || '').slice(0, 300)
  );

  return { accessToken, refreshToken, refreshJti, familyId };
}

function setRefreshCookie(res, refreshToken) {
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, {
    httpOnly: true,
    secure: config.cookieSecure,
    sameSite: config.cookieSameSite,
    path: '/api/auth',
    maxAge: REFRESH_MAX_AGE_MS
  });
}

function clearRefreshCookie(res) {
  res.clearCookie(REFRESH_COOKIE_NAME, {
    httpOnly: true,
    secure: config.cookieSecure,
    sameSite: config.cookieSameSite,
    path: '/api/auth'
  });
}

function revokeAccessToken(rawAccessToken) {
  if (!rawAccessToken) return;
  try {
    const decoded = jwt.verify(rawAccessToken, config.jwtAccessSecret);
    if (decoded && decoded.jti && decoded.exp) {
      const expiresAt = new Date(decoded.exp * 1000).toISOString();
      db.prepare(
        `INSERT OR IGNORE INTO revoked_access_tokens (jti, user_id, expires_at)
         VALUES (?, ?, ?)`
      ).run(decoded.jti, decoded.id || null, expiresAt);
    }
  } catch (_) {
    // Already expired or invalid — no need to store
  }
}

function revokeRefreshToken(rawRefreshToken) {
  if (!rawRefreshToken) return;
  const tokenHash = hashToken(rawRefreshToken);
  db.prepare(
    `UPDATE refresh_tokens
     SET revoked_at = CURRENT_TIMESTAMP
     WHERE token_hash = ? AND revoked_at IS NULL`
  ).run(tokenHash);
}

function rotateRefreshToken(rawRefreshToken, req) {
  if (!rawRefreshToken) {
    return { error: 'ไม่พบ Refresh Token กรุณาเข้าสู่ระบบใหม่', status: 401 };
  }

  let decoded;
  try {
    decoded = jwt.verify(rawRefreshToken, config.jwtRefreshSecret);
    if (decoded.type !== 'refresh') throw new Error('Invalid token type');
  } catch (_) {
    return { error: 'Refresh Token ไม่ถูกต้องหรือหมดอายุแล้ว', status: 401 };
  }

  const stored = db.prepare('SELECT * FROM refresh_tokens WHERE jti = ?').get(decoded.jti);
  const incomingHash = hashToken(rawRefreshToken);

  // Reuse Detection: หากพบการนำ Refresh Token ที่ถูกใช้งาน/ยกเลิกไปแล้วกลับมาใช้ซ้ำ -> ล้างทั้งตระกูล Token ของผู้ใช้นี้ทันที
  if (!stored || stored.revoked_at || stored.token_hash !== incomingHash) {
    if (stored) {
      db.prepare('UPDATE refresh_tokens SET revoked_at = CURRENT_TIMESTAMP WHERE family_id = ?').run(stored.family_id);
    }
    logSecurityEvent({
      eventType: 'REFRESH_TOKEN_REUSE_DETECTED',
      severity: 'critical',
      req,
      actor: { id: decoded.id, email: '', role: '' },
      details: { jti: decoded.jti, family: decoded.family }
    });
    return { error: 'ตรวจพบการใช้ Refresh Token ซ้ำซ้อน เซสชันถูกยกเลิกเพื่อความปลอดภัย กรุณาเข้าสู่ระบบใหม่', status: 401 };
  }

  if (new Date(stored.expires_at).getTime() <= Date.now()) {
    return { error: 'Refresh Token หมดอายุแล้ว กรุณาเข้าสู่ระบบใหม่', status: 401 };
  }

  const user = db.prepare('SELECT id, name, email, phone, role, created_at FROM users WHERE id = ?').get(stored.user_id);
  if (!user) {
    return { error: 'ไม่พบผู้ใช้งาน', status: 401 };
  }

  const nextPair = issueTokenPair(user, req, stored.family_id);
  db.prepare('UPDATE refresh_tokens SET revoked_at = CURRENT_TIMESTAMP, replaced_by = ? WHERE jti = ?').run(
    nextPair.refreshJti,
    stored.jti
  );

  logSecurityEvent({
    eventType: 'TOKEN_REFRESHED',
    severity: 'info',
    req,
    actor: user,
    details: { rotatedFrom: stored.jti, rotatedTo: nextPair.refreshJti }
  });

  return { user, ...nextPair };
}

function extractBearerToken(req) {
  const authHeader = req.headers.authorization || '';
  return authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
}

function authenticate(req, res, next) {
  const token = extractBearerToken(req);
  if (!token) {
    return res.status(401).json({ error: 'กรุณาเข้าสู่ระบบก่อนใช้งาน (Missing Access Token)' });
  }

  try {
    const decoded = jwt.verify(token, config.jwtAccessSecret);
    if (decoded.type !== 'access' || !decoded.jti) {
      return res.status(401).json({ error: 'รูปแบบ Access Token ไม่ถูกต้อง' });
    }

    // ตรวจสอบว่า Token ถูก Logout/Revoke ไปแล้วหรือไม่
    const revoked = db.prepare('SELECT jti FROM revoked_access_tokens WHERE jti = ?').get(decoded.jti);
    if (revoked) {
      return res.status(401).json({ error: 'เซสชันนี้ถูกออกจากระบบแล้ว กรุณาเข้าสู่ระบบใหม่' });
    }

    req.user = {
      id: decoded.id,
      email: decoded.email,
      name: decoded.name,
      role: decoded.role,
      jti: decoded.jti
    };
    req.accessToken = token;
    next();
  } catch (_) {
    return res.status(401).json({ error: 'Access Token ไม่ถูกต้องหรือหมดอายุแล้ว' });
  }
}

function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      logSecurityEvent({
        eventType: 'UNAUTHORIZED_ROLE_ACCESS',
        severity: 'warn',
        req,
        details: { requiredRoles: allowedRoles, actualRole: req.user?.role || 'anonymous' }
      });
      return res.status(403).json({ error: 'สิทธิ์ไม่เพียงพอในการเข้าถึงข้อมูลส่วนนี้' });
    }
    next();
  };
}

const requireAdmin = requireRole('admin');

// IDOR Protection Middleware: ตรวจสอบความเป็นเจ้าของออเดอร์ (Admin หรือเจ้าของออเดอร์เท่านั้น)
function requireOrderOwnership(req, res, next) {
  const orderId = Number(req.params.id);
  if (!Number.isInteger(orderId) || orderId <= 0) {
    return res.status(400).json({ error: 'รหัสออเดอร์ไม่ถูกต้อง' });
  }

  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
  if (!order) {
    return res.status(404).json({ error: 'ไม่พบออเดอร์นี้' });
  }

  if (req.user.role !== 'admin' && order.user_id !== req.user.id) {
    logSecurityEvent({
      eventType: 'IDOR_ATTEMPT',
      severity: 'critical',
      req,
      details: { targetOrderId: orderId, targetOwnerId: order.user_id }
    });
    return res.status(403).json({ error: 'ไม่มีสิทธิ์เข้าถึงออเดอร์ของผู้อื่น (Access Denied)' });
  }

  req.order = order;
  next();
}

module.exports = {
  REFRESH_COOKIE_NAME,
  issueTokenPair,
  setRefreshCookie,
  clearRefreshCookie,
  revokeAccessToken,
  revokeRefreshToken,
  rotateRefreshToken,
  extractBearerToken,
  authenticate,
  requireRole,
  requireAdmin,
  requireOrderOwnership
};
