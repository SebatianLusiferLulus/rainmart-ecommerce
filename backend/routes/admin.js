const express = require('express');
const config = require('../config/env');
const { db } = require('../db/database');
const { authenticate, requireAdmin } = require('../middleware/auth');
const { sanitizeText } = require('../middleware/validate');

const router = express.Router();

// GET /api/admin/dashboard
router.get('/dashboard', authenticate, requireAdmin, (req, res) => {
  try {
    const lowStockThreshold = Number(req.query.threshold) || config.lowStockThreshold;

    const salesStats = db
      .prepare(
        `SELECT
           COALESCE(SUM(CASE WHEN status != 'cancelled' THEN total_amount ELSE 0 END), 0) AS total_sales,
           COALESCE(SUM(CASE WHEN status IN ('paid', 'shipped', 'delivered') THEN total_amount ELSE 0 END), 0) AS confirmed_sales,
           COUNT(*) AS total_orders,
           SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pending_orders,
           SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) AS paid_orders,
           SUM(CASE WHEN status = 'shipped' THEN 1 ELSE 0 END) AS shipped_orders,
           SUM(CASE WHEN status = 'delivered' THEN 1 ELSE 0 END) AS delivered_orders,
           SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) AS cancelled_orders
         FROM orders`
      )
      .get();

    const productStats = db
      .prepare(
        `SELECT
           COUNT(*) AS total_products,
           COALESCE(SUM(stock), 0) AS total_stock_units,
           SUM(CASE WHEN stock <= ? THEN 1 ELSE 0 END) AS low_stock_count,
           SUM(CASE WHEN stock = 0 THEN 1 ELSE 0 END) AS out_of_stock_count
         FROM products`
      )
      .get(lowStockThreshold);

    const userStats = db.prepare("SELECT COUNT(*) AS total_users FROM users WHERE role = 'user'").get();

    const lowStockProducts = db
      .prepare(
        `SELECT id, name, category, brand, price, stock, img
         FROM products
         WHERE stock <= ?
         ORDER BY stock ASC, id ASC
         LIMIT 20`
      )
      .all(lowStockThreshold);

    const recentOrders = db
      .prepare(
        `SELECT id, order_ref, customer_name, customer_phone, delivery_zone, payment_method, total_amount, status, tracking_number, slip_image, created_at
         FROM orders
         ORDER BY created_at DESC, id DESC
         LIMIT 10`
      )
      .all();

    const topProducts = db
      .prepare(
        `SELECT oi.product_id, oi.product_name, SUM(oi.quantity) AS total_sold, SUM(oi.subtotal) AS total_revenue
         FROM order_items oi
         JOIN orders o ON o.id = oi.order_id
         WHERE o.status != 'cancelled'
         GROUP BY oi.product_id, oi.product_name
         ORDER BY total_sold DESC
         LIMIT 5`
      )
      .all();

    const securityAlerts = db
      .prepare("SELECT COUNT(*) AS cnt FROM audit_logs WHERE severity IN ('warn', 'critical')")
      .get().cnt;

    return res.json({
      lowStockThreshold,
      summary: {
        totalSales: Number(salesStats.total_sales) || 0,
        confirmedSales: Number(salesStats.confirmed_sales) || 0,
        totalOrders: Number(salesStats.total_orders) || 0,
        pendingOrders: Number(salesStats.pending_orders) || 0,
        paidOrders: Number(salesStats.paid_orders) || 0,
        shippedOrders: Number(salesStats.shipped_orders) || 0,
        deliveredOrders: Number(salesStats.delivered_orders) || 0,
        cancelledOrders: Number(salesStats.cancelled_orders) || 0,
        totalProducts: Number(productStats.total_products) || 0,
        totalStockUnits: Number(productStats.total_stock_units) || 0,
        lowStockCount: Number(productStats.low_stock_count) || 0,
        outOfStockCount: Number(productStats.out_of_stock_count) || 0,
        totalUsers: Number(userStats.total_users) || 0,
        securityAlerts: Number(securityAlerts) || 0
      },
      lowStockProducts,
      recentOrders,
      topProducts
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// GET /api/admin/audit-logs?severity=&eventType=&limit=
router.get('/audit-logs', authenticate, requireAdmin, (req, res) => {
  try {
    const severity = sanitizeText(String(req.query.severity || ''));
    const eventType = sanitizeText(String(req.query.eventType || ''));
    const limit = Math.min(200, Math.max(10, Number(req.query.limit) || 100));

    const conditions = [];
    const params = [];

    if (severity && ['info', 'warn', 'critical'].includes(severity)) {
      conditions.push('severity = ?');
      params.push(severity);
    }
    if (eventType && eventType !== 'all') {
      conditions.push('event_type = ?');
      params.push(eventType);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const logs = db
      .prepare(`SELECT * FROM audit_logs ${whereClause} ORDER BY id DESC LIMIT ?`)
      .all(...params, limit);

    return res.json({ total: logs.length, logs });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
