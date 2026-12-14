const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

function requireEnv(name) {
  const val = process.env[name];
  if (!val || !val.trim()) {
    throw new Error(`[SECURITY FATAL] Missing required environment variable: ${name}. Please configure .env`);
  }
  return val.trim();
}

function parseBool(val, fallback) {
  if (val === undefined || val === '') return fallback;
  return String(val).toLowerCase() === 'true' || String(val) === '1';
}

function resolveDbPath() {
  const raw = (process.env.DATABASE_PATH || process.env.DATABASE_URL || '').trim();
  if (!raw) return path.join(__dirname, '..', 'db', 'rainmart.db');
  const cleaned = raw.startsWith('file:') ? raw.slice(5) : raw;
  return path.isAbsolute(cleaned) ? cleaned : path.resolve(path.join(__dirname, '..'), cleaned);
}

function resolveDir(envName, defaultRel) {
  const raw = (process.env[envName] || '').trim();
  if (!raw) return path.join(__dirname, '..', defaultRel);
  return path.isAbsolute(raw) ? raw : path.resolve(path.join(__dirname, '..'), raw);
}

const nodeEnv = process.env.NODE_ENV || 'development';
const isProd = nodeEnv === 'production';

const rawSameSite = (process.env.COOKIE_SAMESITE || 'strict').trim().toLowerCase();
const cookieSameSite = ['strict', 'lax', 'none'].includes(rawSameSite) ? rawSameSite : 'strict';
// SameSite=None always requires Secure=true in modern browsers
const cookieSecure = cookieSameSite === 'none' ? true : parseBool(process.env.COOKIE_SECURE, isProd);

const trustProxyRaw = process.env.TRUST_PROXY;
const trustProxy =
  trustProxyRaw === undefined || trustProxyRaw === ''
    ? (isProd ? 1 : false)
    : (/^\d+$/.test(trustProxyRaw) ? Number(trustProxyRaw) : parseBool(trustProxyRaw, false));

const config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv,
  isProd,
  trustProxy,
  dbPath: resolveDbPath(),
  uploadDir: resolveDir('UPLOAD_DIR', 'uploads'),
  logDir: resolveDir('LOG_DIR', 'logs'),
  jwtAccessSecret: requireEnv('JWT_ACCESS_SECRET'),
  jwtRefreshSecret: requireEnv('JWT_REFRESH_SECRET'),
  jwtAccessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
  jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  bcryptRounds: Math.max(12, Number(process.env.BCRYPT_ROUNDS) || 12),
  corsOrigins: (process.env.CORS_ORIGINS || 'http://localhost:3000,http://127.0.0.1:3000')
    .split(',')
    .map(s => s.trim().replace(/\/+$/, ''))
    .filter(Boolean),
  cookieSecure,
  cookieSameSite,
  lowStockThreshold: Number(process.env.LOW_STOCK_THRESHOLD) || 10,
  seedAdminEmail: (process.env.SEED_ADMIN_EMAIL || 'admin@rainmart.la').trim().toLowerCase(),
  seedAdminPassword: process.env.SEED_ADMIN_PASSWORD || 'Admin@1234!'
};

if (config.jwtAccessSecret === config.jwtRefreshSecret) {
  throw new Error('[SECURITY FATAL] JWT_ACCESS_SECRET and JWT_REFRESH_SECRET must be different');
}

if (config.isProd && config.jwtAccessSecret.includes('CHANGE_ME')) {
  throw new Error('[SECURITY FATAL] Replace placeholder JWT_ACCESS_SECRET before running in production');
}

if (config.isProd && config.jwtRefreshSecret.includes('CHANGE_ME')) {
  throw new Error('[SECURITY FATAL] Replace placeholder JWT_REFRESH_SECRET before running in production');
}

module.exports = config;
