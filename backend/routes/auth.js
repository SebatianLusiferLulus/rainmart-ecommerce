const express = require('express');
const bcrypt = require('bcryptjs');
const config = require('../config/env');
const { db } = require('../db/database');
const {
  REFRESH_COOKIE_NAME,
  issueTokenPair,
  setRefreshCookie,
  clearRefreshCookie,
  revokeAccessToken,
  revokeRefreshToken,
  rotateRefreshToken,
  extractBearerToken,
  authenticate
} = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimit');
const { registerSchema, loginSchema, validateBody } = require('../middleware/validate');
const { logSecurityEvent } = require('../utils/auditLogger');

const router = express.Router();

// POST /api/auth/register — Strict Password Policy + bcrypt rounds >= 12 + Dual-Token
router.post('/register', authLimiter, validateBody(registerSchema), (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) {
      return res.status(409).json({ error: 'อีเมลนี้ถูกใช้งานแล้ว' });
    }

    const passwordHash = bcrypt.hashSync(password, config.bcryptRounds);
    const info = db
      .prepare('INSERT INTO users (name, email, phone, password_hash, role) VALUES (?, ?, ?, ?, ?)')
      .run(name, email, phone, passwordHash, 'user');

    const user = db
      .prepare('SELECT id, name, email, phone, role, created_at FROM users WHERE id = ?')
      .get(info.lastInsertRowid);

    const { accessToken, refreshToken } = issueTokenPair(user, req);
    setRefreshCookie(res, refreshToken);

    logSecurityEvent({
      eventType: 'REGISTER_SUCCESS',
      severity: 'info',
      req,
      actor: user,
      details: { userId: user.id }
    });

    return res.status(201).json({
      message: 'สมัครสมาชิกสำเร็จ',
      accessToken,
      token: accessToken,
      expiresIn: config.jwtAccessExpiresIn,
      user
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// POST /api/auth/login — Brute-force Rate Limit + Dual-Token + Failed Login Audit Log
router.post('/login', authLimiter, validateBody(loginSchema), (req, res) => {
  try {
    const { email, password } = req.body;
    const userRow = db.prepare('SELECT * FROM users WHERE email = ?').get(email);

    if (!userRow || !bcrypt.compareSync(password, userRow.password_hash)) {
      logSecurityEvent({
        eventType: 'LOGIN_FAILED',
        severity: 'warn',
        req,
        actor: { id: userRow?.id || null, email, role: userRow?.role || '' },
        details: { reason: 'INVALID_CREDENTIALS' }
      });
      return res.status(401).json({ error: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' });
    }

    const user = {
      id: userRow.id,
      name: userRow.name,
      email: userRow.email,
      phone: userRow.phone,
      role: userRow.role,
      created_at: userRow.created_at
    };

    const { accessToken, refreshToken } = issueTokenPair(user, req);
    setRefreshCookie(res, refreshToken);

    logSecurityEvent({
      eventType: 'LOGIN_SUCCESS',
      severity: 'info',
      req,
      actor: user,
      details: { userId: user.id }
    });

    return res.json({
      message: 'เข้าสู่ระบบสำเร็จ',
      accessToken,
      token: accessToken,
      expiresIn: config.jwtAccessExpiresIn,
      user
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// POST /api/auth/refresh — Token Rotation + Reuse Detection
router.post('/refresh', (req, res) => {
  const rawRefreshToken = req.cookies?.[REFRESH_COOKIE_NAME];
  const result = rotateRefreshToken(rawRefreshToken, req);

  if (result.error) {
    clearRefreshCookie(res);
    return res.status(result.status || 401).json({ error: result.error });
  }

  setRefreshCookie(res, result.refreshToken);
  return res.json({
    message: 'ต่ออายุ Access Token สำเร็จ',
    accessToken: result.accessToken,
    token: result.accessToken,
    expiresIn: config.jwtAccessExpiresIn,
    user: result.user
  });
});

// POST /api/auth/logout — ยกเลิกทั้ง Access Token (Blacklist) และ Refresh Token (Revoke ใน DB)
router.post('/logout', (req, res) => {
  const rawAccessToken = extractBearerToken(req);
  const rawRefreshToken = req.cookies?.[REFRESH_COOKIE_NAME];

  revokeAccessToken(rawAccessToken);
  revokeRefreshToken(rawRefreshToken);
  clearRefreshCookie(res);

  logSecurityEvent({
    eventType: 'LOGOUT',
    severity: 'info',
    req,
    details: { revokedRefresh: Boolean(rawRefreshToken), revokedAccess: Boolean(rawAccessToken) }
  });

  return res.json({ message: 'ออกจากระบบและยกเลิก Token เรียบร้อยแล้ว' });
});

// GET /api/auth/me
router.get('/me', authenticate, (req, res) => {
  const user = db
    .prepare('SELECT id, name, email, phone, role, created_at FROM users WHERE id = ?')
    .get(req.user.id);
  if (!user) return res.status(404).json({ error: 'ไม่พบผู้ใช้งาน' });
  return res.json({ user });
});

module.exports = router;
