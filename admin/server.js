/**
 * RAIN MART - Standalone Admin Backend (Full Lao Admin Dashboard)
 * ໃຊ້ຮ່ວມກັບຖານຂໍ້ມູນ SQLite ແລະ .env ຂອງ backend ຫຼັກ
 */
const path = require('path');
const backendRoot = path.join(__dirname, '..', 'backend');
const projectRoot = path.join(__dirname, '..');
module.paths.push(path.join(backendRoot, 'node_modules'));

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');

require('dotenv').config({ path: path.join(backendRoot, '.env') });

const config = require(path.join(backendRoot, 'config', 'env'));
const { db } = require(path.join(backendRoot, 'db', 'database'));
const authRoutes = require(path.join(backendRoot, 'routes', 'auth'));
const adminRoutes = require(path.join(backendRoot, 'routes', 'admin'));
const productRoutes = require(path.join(backendRoot, 'routes', 'products'));
const orderRoutes = require(path.join(backendRoot, 'routes', 'orders'));
const { UPLOAD_ROOT } = require(path.join(backendRoot, 'middleware', 'upload'));
const { globalLimiter } = require(path.join(backendRoot, 'middleware', 'rateLimit'));

const app = express();
const ADMIN_PORT = Number(process.env.ADMIN_PORT) || 3100;

if (config.trustProxy !== false) {
  app.set('trust proxy', config.trustProxy);
}

app.disable('x-powered-by');
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:', 'blob:'],
        connectSrc: ["'self'"],
        frameAncestors: ["'none'"],
        objectSrc: ["'none'"]
      }
    },
    frameguard: { action: 'deny' },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' }
  })
);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || config.corsOrigins.includes(origin) || origin === `http://localhost:${ADMIN_PORT}`) {
        return callback(null, true);
      }
      return callback(new Error(`CORS policy blocked origin: ${origin}`));
    },
    credentials: true
  })
);

app.use(cookieParser());
app.use(express.json({ limit: '100kb' }));

// Static files for Admin Dashboard + Product/Slip Images
app.use('/uploads', express.static(UPLOAD_ROOT));
app.use('/convenience_store_dataset', express.static(path.join(projectRoot, 'convenience_store_dataset')));
app.use('/store_hero.jpg', express.static(path.join(projectRoot, 'store_hero.jpg')));
app.use(express.static(__dirname, { index: 'admin.html' }));

// API Routes (Login + Dashboard + Orders + Products/Stock + Security Audit Logs)
app.use('/api', globalLimiter);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

app.get('/api/health', (_req, res) => {
  db.prepare('SELECT 1 AS ok').get();
  res.json({ status: 'ok', service: 'RAIN MART Admin Backend', time: new Date().toISOString() });
});

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});

app.use((err, _req, res, _next) => {
  res.status(err.status || 400).json({ error: err.message || 'ເກີດຂໍ້ຜິດພາດໃນລະບົບ' });
});

app.listen(ADMIN_PORT, '0.0.0.0', () => {
  console.log(`RAIN MART Admin Server running at http://localhost:${ADMIN_PORT}/`);
});
