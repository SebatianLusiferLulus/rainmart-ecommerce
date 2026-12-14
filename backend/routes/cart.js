const express = require('express');
const { db } = require('../db/database');
const { authenticate } = require('../middleware/auth');
const { cartItemSchema, cartUpdateQtySchema, validateBody, validateIdParam } = require('../middleware/validate');

const router = express.Router();

function roundLak(val) {
  return Math.max(500, Math.round(val / 500) * 500);
}

function getWholesaleUnitPrice(basePrice, qty) {
  if (qty >= 12) return roundLak(basePrice * 0.85);
  if (qty >= 6) return roundLak(basePrice * 0.9);
  return basePrice;
}

function buildCartResponse(userId) {
  const rows = db
    .prepare(
      `SELECT c.id, c.product_id, c.quantity, p.name, p.brand, p.size, p.category, p.price, p.stock, p.img
       FROM cart_items c
       JOIN products p ON p.id = c.product_id
       WHERE c.user_id = ?
       ORDER BY c.id ASC`
    )
    .all(userId);

  let totalItems = 0;
  let totalAmount = 0;

  const items = rows.map(row => {
    const unitPrice = getWholesaleUnitPrice(row.price, row.quantity);
    const subtotal = unitPrice * row.quantity;
    totalItems += row.quantity;
    totalAmount += subtotal;
    return {
      product_id: row.product_id,
      name: row.name,
      brand: row.brand,
      size: row.size,
      category: row.category,
      img: row.img,
      stock: row.stock,
      base_price: row.price,
      unit_price: unitPrice,
      is_wholesale: unitPrice < row.price,
      quantity: row.quantity,
      subtotal
    };
  });

  return { totalItems, totalAmount, items };
}

// GET /api/cart
router.get('/', authenticate, (req, res) => {
  return res.json(buildCartResponse(req.user.id));
});

// POST /api/cart/items
router.post('/items', authenticate, validateBody(cartItemSchema), (req, res) => {
  try {
    const { product_id: productId, quantity: qty } = req.body;

    const product = db.prepare('SELECT id, name, stock FROM products WHERE id = ?').get(productId);
    if (!product) return res.status(404).json({ error: 'ไม่พบสินค้านี้' });

    const existing = db
      .prepare('SELECT id, quantity FROM cart_items WHERE user_id = ? AND product_id = ?')
      .get(req.user.id, productId);

    const newQty = (existing ? existing.quantity : 0) + qty;
    if (newQty > product.stock) {
      return res.status(400).json({ error: `สต็อกไม่เพียงพอ (คงเหลือ ${product.stock} ชิ้น)` });
    }

    if (existing) {
      db.prepare('UPDATE cart_items SET quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(newQty, existing.id);
    } else {
      db.prepare('INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)').run(req.user.id, productId, newQty);
    }

    return res.status(201).json({ message: 'เพิ่มสินค้าในตะกร้าแล้ว', ...buildCartResponse(req.user.id) });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// PUT /api/cart/items/:productId
router.put('/items/:productId', authenticate, validateIdParam, validateBody(cartUpdateQtySchema), (req, res) => {
  try {
    const productId = Number(req.params.productId);
    const qty = req.body.quantity;

    if (qty <= 0) {
      db.prepare('DELETE FROM cart_items WHERE user_id = ? AND product_id = ?').run(req.user.id, productId);
      return res.json({ message: 'ลบสินค้าออกจากตะกร้าแล้ว', ...buildCartResponse(req.user.id) });
    }

    const product = db.prepare('SELECT id, stock FROM products WHERE id = ?').get(productId);
    if (!product) return res.status(404).json({ error: 'ไม่พบสินค้านี้' });
    if (qty > product.stock) {
      return res.status(400).json({ error: `สต็อกไม่เพียงพอ (คงเหลือ ${product.stock} ชิ้น)` });
    }

    db.prepare(
      `INSERT INTO cart_items (user_id, product_id, quantity)
       VALUES (?, ?, ?)
       ON CONFLICT(user_id, product_id) DO UPDATE SET quantity = excluded.quantity, updated_at = CURRENT_TIMESTAMP`
    ).run(req.user.id, productId, qty);

    return res.json({ message: 'อัปเดตตะกร้าแล้ว', ...buildCartResponse(req.user.id) });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// DELETE /api/cart/items/:productId
router.delete('/items/:productId', authenticate, validateIdParam, (req, res) => {
  const productId = Number(req.params.productId);
  db.prepare('DELETE FROM cart_items WHERE user_id = ? AND product_id = ?').run(req.user.id, productId);
  return res.json({ message: 'ลบสินค้าออกจากตะกร้าแล้ว', ...buildCartResponse(req.user.id) });
});

// DELETE /api/cart
router.delete('/', authenticate, (req, res) => {
  db.prepare('DELETE FROM cart_items WHERE user_id = ?').run(req.user.id);
  return res.json({ message: 'ล้างตะกร้าสินค้าแล้ว', totalItems: 0, totalAmount: 0, items: [] });
});

module.exports = router;
module.exports.getWholesaleUnitPrice = getWholesaleUnitPrice;
