const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const multer = require('multer');
const config = require('../config/env');
const { logSecurityEvent } = require('../utils/auditLogger');

const UPLOAD_ROOT = config.uploadDir;
const SLIPS_DIR = path.join(UPLOAD_ROOT, 'slips');
const PRODUCTS_DIR = path.join(UPLOAD_ROOT, 'products');

fs.mkdirSync(SLIPS_DIR, { recursive: true });
fs.mkdirSync(PRODUCTS_DIR, { recursive: true });

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

// ตรวจสอบ Magic Bytes (File Signature) ของไฟล์ภาพจริง ป้องกันการปลอมไฟล์ .php/.exe เป็น .jpg
function detectImageSignature(buffer) {
  if (!buffer || buffer.length < 12) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { ext: '.jpg', mime: 'image/jpeg' };
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { ext: '.png', mime: 'image/png' };
  }
  // WEBP: RIFF....WEBP
  if (
    buffer.toString('ascii', 0, 4) === 'RIFF' &&
    buffer.toString('ascii', 8, 12) === 'WEBP'
  ) {
    return { ext: '.webp', mime: 'image/webp' };
  }

  return null;
}

const ALLOWED_MIMES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);

// รับไฟล์เข้า Memory ก่อนเสมอ เพื่อตรวจสอบ Magic Bytes ก่อนเขียนลงดิสก์
const memoryUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE, files: 1 }
});

function createSecureImageUpload(fieldName, targetSubdir) {
  const targetDir = targetSubdir === 'slips' ? SLIPS_DIR : PRODUCTS_DIR;

  return (req, res, next) => {
    memoryUpload.single(fieldName)(req, res, err => {
      if (err) {
        if (err.code === 'LIMIT_FILE_SIZE') {
          return res.status(400).json({ error: 'ขนาดไฟล์ต้องไม่เกิน 5MB' });
        }
        return res.status(400).json({ error: err.message || 'อัปโหลดไฟล์ไม่สำเร็จ' });
      }

      if (!req.file) return next();

      const declaredMime = String(req.file.mimetype || '').toLowerCase();
      const detected = detectImageSignature(req.file.buffer);

      // ตรวจสอบทั้ง MIME Type และ Magic Bytes ต้องตรงกันว่าเป็น JPEG/PNG/WEBP จริง
      const mimeMatchesSignature =
        detected &&
        ALLOWED_MIMES.has(declaredMime) &&
        (detected.mime === declaredMime || (detected.mime === 'image/jpeg' && declaredMime === 'image/jpg'));

      if (!mimeMatchesSignature) {
        logSecurityEvent({
          eventType: 'MALICIOUS_UPLOAD_BLOCKED',
          severity: 'critical',
          req,
          details: {
            originalName: req.file.originalname,
            declaredMime,
            detectedSignature: detected ? detected.mime : 'UNKNOWN_OR_NON_IMAGE',
            size: req.file.size
          }
        });
        return res.status(400).json({
          error: 'ไฟล์ไม่ถูกต้อง! อนุญาตเฉพาะไฟล์ภาพจริง (.jpg, .png, .webp) ที่มี Magic Bytes ถูกต้องเท่านั้น'
        });
      }

      // สุ่มชื่อไฟล์ใหม่ด้วย UUID ป้องกัน Path Traversal และการเดาชื่อไฟล์
      const safeFilename = `${crypto.randomUUID()}${detected.ext}`;
      const fullPath = path.join(targetDir, safeFilename);
      fs.writeFileSync(fullPath, req.file.buffer);

      req.savedFile = {
        filename: safeFilename,
        publicPath: `/uploads/${targetSubdir}/${safeFilename}`,
        mime: detected.mime,
        size: req.file.size
      };
      next();
    });
  };
}

const uploadSlip = createSecureImageUpload('slip', 'slips');
const uploadProductImg = createSecureImageUpload('image', 'products');

module.exports = { uploadSlip, uploadProductImg, UPLOAD_ROOT, detectImageSignature };
