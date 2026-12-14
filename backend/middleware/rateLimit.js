const { rateLimit } = require('express-rate-limit');
const { logSecurityEvent } = require('../utils/auditLogger');

function makeLimiter({ windowMs, max, name, message }) {
  return rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
      logSecurityEvent({
        eventType: 'RATE_LIMIT_EXCEEDED',
        severity: 'warn',
        req,
        details: { limiter: name, maxRequests: max, windowMs }
      });
      res.status(429).json({ error: message });
    }
  });
}

// ระดับทั่วไป: 150 ครั้ง / 15 นาที
const globalLimiter = makeLimiter({
  windowMs: 15 * 60 * 1000,
  max: 150,
  name: 'global',
  message: 'ส่งคำขอถี่เกินไป กรุณารอสักครู่แล้วลองใหม่'
});

// ระดับเข้มงวดมากสำหรับ Login / Register (กัน Brute-Force): 5 ครั้ง / 15 นาที
const authLimiter = makeLimiter({
  windowMs: 15 * 60 * 1000,
  max: 5,
  name: 'auth',
  message: 'ลองเข้าสู่ระบบ/สมัครสมาชิกเกินจำนวนที่กำหนด (5 ครั้ง/15 นาที) กรุณารอสักครู่'
});

// ระดับเข้มงวดสำหรับสร้างออเดอร์ / Checkout (กัน Spam): 15 ครั้ง / 15 นาที
const checkoutLimiter = makeLimiter({
  windowMs: 15 * 60 * 1000,
  max: 15,
  name: 'checkout',
  message: 'สร้างคำสั่งซื้อถี่เกินไป กรุณารอสักครู่แล้วลองใหม่'
});

// ระดับสำหรับอัปโหลดไฟล์: 20 ครั้ง / 15 นาที
const uploadLimiter = makeLimiter({
  windowMs: 15 * 60 * 1000,
  max: 20,
  name: 'upload',
  message: 'อัปโหลดไฟล์ถี่เกินไป กรุณารอสักครู่แล้วลองใหม่'
});

module.exports = { globalLimiter, authLimiter, checkoutLimiter, uploadLimiter };
