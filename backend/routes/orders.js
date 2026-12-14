const express = require('express');
const { db, runTransaction } = require('../db/database');
const { authenticate, requireAdmin, requireOrderOwnership } = require('../middleware/auth');
const { uploadSlip } = require('../middleware/upload');
const { checkoutLimiter, uploadLimiter } = require('../middleware/rateLimit');
const {
  sanitizeText,
  orderCreateSchema,
  orderStatusSchema,
  validateBody,
  validateIdParam
} = require('../middleware/validate');
const { logSecurityEvent } = require('../utils/auditLogger');
const { getWholesaleUnitPrice } = require('./cart');

const router = express.Router();

const VALID_STATUSES = ['pending', 'paid', 'shipped', 'delivered', 'cancelled'];

function attachOrderItems(order) {
  if (!order) return null;
  const items = db.prepare('SELECT * FROM order_items WHERE order_id = ? ORDER BY id ASC').all(order.id);
  return { ...order, items };
}

// POST /api/orders — Authenticated + Checkout Rate Limit + Magic Bytes Slip + Zod Validation + Atomic Stock Deduction
router.post('/', authenticate, checkoutLimiter, uploadSlip, validateBody(orderCreateSchema), (req, res) => {
  try {
    const {
      customer_name: customerName,
      customer_phone: customerPhone,
      delivery_zone: deliveryZone,
      delivery_address: deliveryAddress,
      delivery_lat,
      delivery_lng,
      shipping_company: shippingCompany,
      payment_method: paymentMethod,
      items: bodyItems
    } = req.body;

    if (deliveryZone === 'province' && paymentMethod === 'cod') {
      return res.status(400).json({ error: 'ต่างจังหวัดรองรับเฉพาะมัดจำ 20% หรือจ่ายต้นทางเท่านั้น' });
    }

    const deliveryLat = delivery_lat !== undefined && delivery_lat !== '' && delivery_lat !== null ? Number(delivery_lat) : null;
    const deliveryLng = delivery_lng !== undefined && delivery_lng !== '' && delivery_lng !== null ? Number(delivery_lng) : null;

    let requestedItems = bodyItems;
    if (!requestedItems || requestedItems.length === 0) {
      requestedItems = db
        .prepare('SELECT product_id, quantity FROM cart_items WHERE user_id = ?')
        .all(req.user.id);
    }

    if (!Array.isArray(requestedItems) || requestedItems.length === 0) {
      return res.status(400).json({ error: 'ไม่มีสินค้าในรายการสั่งซื้อ' });
    }

    const slipPath = req.savedFile ? req.savedFile.publicPath : '';
    const orderRef = 'RM' + Date.now().toString().slice(-6) + Math.floor(10 + Math.random() * 89);

    const createdOrder = runTransaction(() => {
      let totalAmount = 0;
      const preparedItems = [];

      for (const reqItem of requestedItems) {
        const productId = Number(reqItem.product_id || reqItem.id);
        const qty = Math.round(Number(reqItem.quantity || reqItem.qty));
        if (!Number.isInteger(productId) || productId <= 0 || !Number.isInteger(qty) || qty <= 0) {
          throw new Error('ข้อมูลสินค้าในออเดอร์ไม่ถูกต้อง');
        }

        const product = db.prepare('SELECT id, name, price, stock FROM products WHERE id = ?').get(productId);
        if (!product) throw new Error(`ไม่พบสินค้า ID ${productId}`);
        if (product.stock < qty) {
          throw new Error(`สินค้า "${product.name}" สต็อกไม่พอ (คงเหลือ ${product.stock} ชิ้น)`);
        }

        const unitPrice = getWholesaleUnitPrice(product.price, qty);
        const subtotal = unitPrice * qty;
        totalAmount += subtotal;

        db.prepare('UPDATE products SET stock = stock - ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(qty, product.id);

        preparedItems.push({
          product_id: product.id,
          product_name: product.name,
          unit_price: unitPrice,
          quantity: qty,
          subtotal
        });
      }

      const paidAmount =
        paymentMethod === 'full'
          ? totalAmount
          : paymentMethod === 'deposit20'
            ? Math.max(500, Math.round((totalAmount * 0.2) / 500) * 500)
            : 0;

      const info = db
        .prepare(
          `INSERT INTO orders (
             order_ref, user_id, customer_name, customer_phone,
             delivery_zone, delivery_address, delivery_lat, delivery_lng,
             shipping_company, payment_method, total_amount, paid_amount, slip_image, status
           ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`
        )
        .run(
          orderRef,
          req.user.id,
          customerName,
          customerPhone,
          deliveryZone,
          deliveryAddress,
          deliveryLat,
          deliveryLng,
          shippingCompany,
          paymentMethod,
          totalAmount,
          paidAmount,
          slipPath
        );

      const orderId = info.lastInsertRowid;
      const insertItemStmt = db.prepare(
        `INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity, subtotal)
         VALUES (?, ?, ?, ?, ?, ?)`
      );
      for (const item of preparedItems) {
        insertItemStmt.run(orderId, item.product_id, item.product_name, item.unit_price, item.quantity, item.subtotal);
      }

      db.prepare('DELETE FROM cart_items WHERE user_id = ?').run(req.user.id);

      const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
      return attachOrderItems(order);
    });

    logSecurityEvent({
      eventType: 'ORDER_CREATED',
      severity: 'info',
      req,
      details: { orderId: createdOrder.id, orderRef: createdOrder.order_ref, totalAmount: createdOrder.total_amount }
    });

    return res.status(201).json({ message: 'สร้างออเดอร์และตัดสต็อกเรียบร้อยแล้ว', order: createdOrder });
  } catch (err) {
    const statusCode = err.message.includes('สต็อกไม่พอ') || err.message.includes('ไม่พบสินค้า') ? 400 : 500;
    return res.status(statusCode).json({ error: err.message });
  }
});

// POST /api/orders/:id/slip — IDOR Protected + Magic Bytes Image Check
router.post('/:id/slip', authenticate, requireOrderOwnership, uploadLimiter, uploadSlip, (req, res) => {
  try {
    if (!req.savedFile) {
      return res.status(400).json({ error: 'กรุณาแนบไฟล์รูปสลิปโอนเงิน (field: slip)' });
    }

    const id = req.order.id;
    const slipPath = req.savedFile.publicPath;
    db.prepare('UPDATE orders SET slip_image = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(slipPath, id);

    const updated = db.prepare('SELECT * FROM orders WHERE id = ?').get(id);

    logSecurityEvent({
      eventType: 'SLIP_UPLOADED',
      severity: 'info',
      req,
      details: { orderId: id, filename: req.savedFile.filename, mime: req.savedFile.mime }
    });

    return res.json({ message: 'อัปโหลดสลิปโอนเงินสำเร็จ', slip_image: slipPath, order: attachOrderItems(updated) });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// GET /api/orders — Admin sees all; User sees strictly their own orders
router.get('/', authenticate, (req, res) => {
  try {
    const status = String(req.query.status || '');
    const search = sanitizeText(String(req.query.search || ''));
    const conditions = [];
    const params = [];

    if (req.user.role !== 'admin') {
      conditions.push('user_id = ?');
      params.push(req.user.id);
    }
    if (status && status !== 'all' && VALID_STATUSES.includes(status)) {
      conditions.push('status = ?');
      params.push(status);
    }
    if (search) {
      const q = `%${search}%`;
      conditions.push('(order_ref LIKE ? OR customer_name LIKE ? OR customer_phone LIKE ? OR tracking_number LIKE ?)');
      params.push(q, q, q, q);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const orders = db
      .prepare(`SELECT * FROM orders ${whereClause} ORDER BY created_at DESC, id DESC`)
      .all(...params)
      .map(attachOrderItems);

    return res.json({ total: orders.length, orders });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// GET /api/orders/:id — IDOR Protected via requireOrderOwnership
router.get('/:id', authenticate, requireOrderOwnership, (req, res) => {
  return res.json({ order: attachOrderItems(req.order) });
});

// PATCH /api/orders/:id/status — Admin only + Audit Log + Auto Restock on cancel
router.patch(
  '/:id/status',
  authenticate,
  requireAdmin,
  validateIdParam,
  validateBody(orderStatusSchema),
  (req, res) => {
    try {
      const id = Number(req.params.id);
      const { status, tracking_number, admin_note } = req.body;

      const existing = db.prepare('SELECT * FROM orders WHERE id = ?').get(id);
      if (!existing) return res.status(404).json({ error: 'ไม่พบออเดอร์นี้' });

      const updatedOrder = runTransaction(() => {
        if (status === 'cancelled' && existing.status !== 'cancelled') {
          const items = db.prepare('SELECT product_id, quantity FROM order_items WHERE order_id = ?').all(id);
          const restockStmt = db.prepare('UPDATE products SET stock = stock + ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
          for (const item of items) {
            if (item.product_id) restockStmt.run(item.quantity, item.product_id);
          }
        }

        const nextTracking = tracking_number !== undefined ? tracking_number : existing.tracking_number;
        const nextNote = admin_note !== undefined ? admin_note : existing.admin_note;

        db.prepare(
          `UPDATE orders
           SET status = ?, tracking_number = ?, admin_note = ?, updated_at = CURRENT_TIMESTAMP
           WHERE id = ?`
        ).run(status, nextTracking, nextNote, id);

        const row = db.prepare('SELECT * FROM orders WHERE id = ?').get(id);
        return attachOrderItems(row);
      });

      logSecurityEvent({
        eventType: 'ADMIN_ORDER_STATUS_UPDATED',
        severity: 'info',
        req,
        details: {
          orderId: id,
          orderRef: existing.order_ref,
          oldStatus: existing.status,
          newStatus: status,
          trackingNumber: updatedOrder.tracking_number
        }
      });

      return res.json({ message: 'อัปเดตสถานะออเดอร์เรียบร้อยแล้ว', order: updatedOrder });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }
);

module.exports = router;
