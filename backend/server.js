const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');

const config = require('./config/env'); // Fails fast if .env secrets are missing
const { db } = require('./db/database'); // Initialize SQLite schema

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const orderRoutes = require('./routes/orders');
const adminRoutes = require('./routes/admin');
const { UPLOAD_ROOT } = require('./middleware/upload');
const { globalLimiter } = require('./middleware/rateLimit');

const app = express();
const FRONTEND_ROOT = path.join(__dirname, '..');

// จำเป็นสำหรับการรันหลัง Reverse Proxy (Render, Railway, Nginx, Cloudflare) เพื่อให้ IP / Rate Limit / HTTPS ทำงานถูกต้อง
if (config.trustProxy !== false) {
  app.set('trust proxy', config.trustProxy);
}

// ซ่อน Header X-Powered-By และเปิดใช้งาน Security Headers ครบชุดด้วย Helmet
app.disable('x-powered-by');
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: [
          "'self'",
          "'unsafe-inline'",
          'https://unpkg.com',
          'https://cdn.jsdelivr.net',
          'https://maps.googleapis.com'
        ],
        scriptSrcAttr: ["'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com', 'https://unpkg.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        imgSrc: [
          "'self'",
          'data:',
          'blob:',
          'https://*.google.com',
          'https://*.googleapis.com',
          'https://*.gstatic.com',
          'https://*.openstreetmap.org'
        ],
        connectSrc: [
          "'self'",
          'https://nominatim.openstreetmap.org',
          'https://maps.googleapis.com'
        ],
        frameAncestors: ["'none'"],
        objectSrc: ["'none'"]
      }
    },
    frameguard: { action: 'deny' },
    hsts: { maxAge: 31536000, includeSubDomains: true, preload: true },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' }
  })
);

// CORS Whitelist เฉพาะโดเมนที่อนุญาตใน .env (CORS_ORIGINS) เท่านั้น
app.use(
  cors({
    origin: (origin, callback) => {
      // อนุญาต Same-Origin / Server-to-Server (ไม่มี Origin Header) หรือ Origin ที่อยู่ใน Whitelist
      if (!origin || config.corsOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS policy blocked origin: ${origin}`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

app.use(cookieParser());
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));

// ให้บริการไฟล์อัปโหลดอย่างปลอดภัย (ป้องกัน MIME Sniffing)
app.use(
  '/uploads',
  (_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Disposition', 'inline');
    next();
  },
  express.static(UPLOAD_ROOT)
);

// ป้องกันการเข้าถึงไฟล์ระบบ / backend / .env ผ่าน static root
app.use((req, res, next) => {
  const lower = req.path.toLowerCase();
  const blocked =
    lower.startsWith('/backend') ||
    lower.startsWith('/.') ||
    lower.includes('.env') ||
    lower.endsWith('.db') ||
    lower.endsWith('.sql') ||
    lower.endsWith('.log') ||
    lower.endsWith('.md') ||
    lower.endsWith('dockerfile') ||
    lower.endsWith('docker-compose.yml') ||
    lower.endsWith('render.yaml') ||
    lower.endsWith('vercel.json') ||
    lower.endsWith('package.json') ||
    lower.endsWith('package-lock.json');

  if (blocked) {
    return res.status(403).json({ error: 'Access denied' });
  }
  next();
});

app.use(express.static(FRONTEND_ROOT));

// API Rate Limiter ระดับทั่วไป
app.use('/api', globalLimiter);

// Health Check Endpoint สำหรับ Docker / Render / Load Balancer
app.get('/api/health', (_req, res) => {
  try {
    db.prepare('SELECT 1 AS ok').get();
    res.json({
      status: 'ok',
      service: 'RAIN MART Secure E-Commerce API',
      env: config.nodeEnv,
      db: 'connected',
      uptimeSec: Math.round(process.uptime()),
      time: new Date().toISOString()
    });
  } catch (err) {
    res.status(503).json({
      status: 'error',
      service: 'RAIN MART Secure E-Commerce API',
      db: 'disconnected',
      time: new Date().toISOString()
    });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

app.get('/admin', (_req, res) => {
  res.sendFile(path.join(FRONTEND_ROOT, 'admin.html'));
});

// Global Error Handler (ไม่ส่ง Stack Trace ให้ Client เพื่อป้องกัน Information Disclosure)
app.use((err, _req, res, _next) => {
  const isCors = err.message && err.message.startsWith('CORS policy blocked');
  const status = isCors ? 403 : err.status || 400;
  res.status(status).json({ error: err.message || 'เกิดข้อผิดพลาดในระบบ' });
});

app.listen(config.port, '0.0.0.0', () => {
  console.log(`RAIN MART Secure Server running on http://0.0.0.0:${config.port} (${config.nodeEnv})`);
  console.log(`- Storefront:      http://localhost:${config.port}/`);
  console.log(`- Admin Dashboard: http://localhost:${config.port}/admin`);
  console.log(`- Health Check:    http://localhost:${config.port}/api/health`);
  console.log(`- CORS Whitelist:  ${config.corsOrigins.join(', ')}`);
  console.log(`- Cookie Flags:    HttpOnly=true, Secure=${config.cookieSecure}, SameSite=${config.cookieSameSite}`);
});
