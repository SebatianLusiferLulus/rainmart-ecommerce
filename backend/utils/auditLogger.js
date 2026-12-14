const fs = require('fs');
const path = require('path');
const config = require('../config/env');
const { db } = require('../db/database');

const LOGS_DIR = config.logDir;
const AUDIT_LOG_FILE = path.join(LOGS_DIR, 'security-audit.log');
fs.mkdirSync(LOGS_DIR, { recursive: true });

const SENSITIVE_KEYS = /pass(word)?|token|secret|cookie|authorization|jwt|key/i;

function scrubSensitive(obj) {
  if (!obj || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map(scrubSensitive);
  const clean = {};
  for (const [k, v] of Object.entries(obj)) {
    if (SENSITIVE_KEYS.test(k)) {
      clean[k] = '[REDACTED]';
    } else if (v && typeof v === 'object') {
      clean[k] = scrubSensitive(v);
    } else {
      clean[k] = v;
    }
  }
  return clean;
}

function getClientIp(req) {
  if (!req) return '';
  const xff = req.headers?.['x-forwarded-for'];
  if (xff) return String(xff).split(',')[0].trim();
  return req.ip || req.socket?.remoteAddress || '';
}

function logSecurityEvent({ eventType, severity = 'info', req = null, actor = null, details = {} }) {
  try {
    const user = actor || req?.user || null;
    const ip = getClientIp(req);
    const userAgent = String(req?.headers?.['user-agent'] || '').slice(0, 300);
    const method = req?.method || '';
    const reqPath = req?.originalUrl || req?.path || '';
    const safeDetails = scrubSensitive(details);
    const detailsJson = JSON.stringify(safeDetails);

    db.prepare(
      `INSERT INTO audit_logs
         (event_type, severity, actor_user_id, actor_email, actor_role, ip, user_agent, method, path, details)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      eventType,
      severity,
      user?.id || null,
      user?.email || '',
      user?.role || '',
      ip,
      userAgent,
      method,
      reqPath,
      detailsJson
    );

    const logLine = JSON.stringify({
      timestamp: new Date().toISOString(),
      eventType,
      severity,
      actorUserId: user?.id || null,
      actorEmail: user?.email || '',
      actorRole: user?.role || '',
      ip,
      userAgent,
      method,
      path: reqPath,
      details: safeDetails
    });
    fs.appendFileSync(AUDIT_LOG_FILE, logLine + '\n', 'utf8');
  } catch (err) {
    console.error('[AuditLogger Error]', err.message);
  }
}

module.exports = { logSecurityEvent, getClientIp, AUDIT_LOG_FILE };
