const express = require('express');
const config = require('../config/env');
const { db } = require('../db/database');
const { authenticate, requireAdmin } = require('../middleware/auth');
const { uploadProductImg } = require('../middleware/upload');
const { uploadLimiter } = require('../middleware/rateLimit');
const {
  sanitizeText,
  productCreateSchema,
  productUpdateSchema,
  validateBody,
  validateIdParam
} = require('../middleware/validate');
const { logSecurityEvent } = require('../utils/auditLogger');

const router = express.Router();

// GET /api/products?search=&category=&featured=&lowStock=&sort=
router.get('/', (req, res) => {
  try {
    const search = sanitizeText(String(req.query.search || ''));
    const category = sanitizeText(String(req.query.category || ''));
    const featured = sanitizeText(String(req.query.featured || ''));
    const lowStock = req.query.lowStock === 'true';
    const sort = String(req.query.sort || '');

    const conditions = [];
    const params = [];

    if (search) {
      const q = `%${search}%`;
      conditions.push('(name LIKE ? OR brand LIKE ? OR category LIKE ?)');
      params.push(q, q, q);
    }
    if (category && category !== 'all') {
      conditions.push('category = ?');
      params.push(category);
    }
    if (featured && featured !== 'all') {
      conditions.push('featured = ?');
      params.push(featured);
    }
    if (lowStock) {
      conditions.push('stock <= ?');
      params.push(config.lowStockThreshold);
    }

    const SORT_MAP = {
      price_asc: 'price ASC',
      price_desc: 'price DESC',
      stock_asc: 'stock ASC',
      newest: 'id DESC'
    };
    const orderBy = SORT_MAP[sort] || 'id ASC';

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const items = db.prepare(`SELECT * FROM products ${whereClause} ORDER BY ${orderBy}`).all(...params);

    return res.json({ total: items.length, products: items });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// GET /api/products/:id
router.get('/:id', validateIdParam, (req, res) => {
  const item = db.prepare('SELECT * FROM products WHERE id = ?').get(Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'ไม่พบสินค้านี้' });
  return res.json({ product: item });
});

// POST /api/products (Admin only + Magic Bytes Image Check + Zod Validation + Audit Log)
router.post(
  '/',
  authenticate,
  requireAdmin,
  uploadLimiter,
  uploadProductImg,
  validateBody(productCreateSchema),
  (req, res) => {
    try {
      const { name, category, brand, size, price, stock, img, featured } = req.body;
      const imgPath = req.savedFile ? req.savedFile.publicPath : img;

      const info = db
        .prepare(
          `INSERT INTO products (name, category, brand, size, price, stock, img, featured)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .run(name, category, brand, size, price, stock, imgPath, featured);

      const created = db.prepare('SELECT * FROM products WHERE id = ?').get(info.lastInsertRowid);

      logSecurityEvent({
        eventType: 'ADMIN_PRODUCT_CREATED',
        severity: 'info',
        req,
        details: { productId: created.id, name: created.name, price: created.price, stock: created.stock }
      });

      return res.status(201).json({ message: 'เพิ่มสินค้าสำเร็จ', product: created });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }
);

// PUT /api/products/:id (Admin only)
router.put(
  '/:id',
  authenticate,
  requireAdmin,
  validateIdParam,
  uploadLimiter,
  uploadProductImg,
  validateBody(productUpdateSchema),
  (req, res) => {
    try {
      const id = Number(req.params.id);
      const existing = db.prepare('SELECT * FROM products WHERE id = ?').get(id);
      if (!existing) return res.status(404).json({ error: 'ไม่พบสินค้านี้' });

      const body = req.body;
      const name = body.name !== undefined ? body.name : existing.name;
      const category = body.category !== undefined ? body.category : existing.category;
      const brand = body.brand !== undefined ? body.brand : existing.brand;
      const size = body.size !== undefined ? body.size : existing.size;
      const price = body.price !== undefined ? body.price : existing.price;
      const stock = body.stock !== undefined ? body.stock : existing.stock;
      const img = req.savedFile ? req.savedFile.publicPath : (body.img !== undefined ? body.img : existing.img);
      const featured = body.featured !== undefined ? body.featured : existing.featured;

      db.prepare(
        `UPDATE products
         SET name = ?, category = ?, brand = ?, size = ?, price = ?, stock = ?, img = ?, featured = ?, updated_at = CURRENT_TIMESTAMP
         WHERE id = ?`
      ).run(name, category, brand, size, price, stock, img, featured, id);

      const updated = db.prepare('SELECT * FROM products WHERE id = ?').get(id);

      logSecurityEvent({
        eventType: 'ADMIN_PRODUCT_UPDATED',
        severity: 'info',
        req,
        details: { productId: id, oldStock: existing.stock, newStock: updated.stock, oldPrice: existing.price, newPrice: updated.price }
      });

      return res.json({ message: 'แก้ไขสินค้าสำเร็จ', product: updated });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }
);

// DELETE /api/products/:id (Admin only)
router.delete('/:id', authenticate, requireAdmin, validateIdParam, (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT id, name FROM products WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'ไม่พบสินค้านี้' });

  db.prepare('DELETE FROM products WHERE id = ?').run(id);

  logSecurityEvent({
    eventType: 'ADMIN_PRODUCT_DELETED',
    severity: 'warn',
    req,
    details: { productId: existing.id, name: existing.name }
  });

  return res.json({ message: 'ลบสินค้าสำเร็จ', deleted: existing });
});

module.exports = router;
