const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const config = require('../config/env');
const { db, runTransaction } = require('./database');

// ดึงรายการสินค้า 90 รายการ (ราคาเป็น LAK แล้ว) จาก storefront script.js
function loadProductsFromStorefront() {
  const scriptPath = path.join(__dirname, '..', '..', 'script.js');
  const content = fs.readFileSync(scriptPath, 'utf8');
  const match = content.match(/const products = (\[[\s\S]*?\]);/);
  if (!match) {
    throw new Error('ไม่พบ array products ใน script.js');
  }
  return JSON.parse(match[1]);
}

function seed() {
  const storefrontProducts = loadProductsFromStorefront();

  runTransaction(() => {
    // 1. Seed Users (Admin + Demo Customer) ด้วยรหัสผ่านตาม Password Policy + bcrypt rounds >= 12
    const adminHash = bcrypt.hashSync(config.seedAdminPassword, config.bcryptRounds);
    const userHash = bcrypt.hashSync('User@1234!', config.bcryptRounds);

    db.prepare(
      `INSERT INTO users (name, email, phone, password_hash, role)
       VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(email) DO UPDATE SET password_hash = excluded.password_hash`
    ).run('RAIN MART Admin', config.seedAdminEmail, '02059230201', adminHash, 'admin');

    db.prepare(
      `INSERT INTO users (name, email, phone, password_hash, role)
       VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(email) DO UPDATE SET password_hash = excluded.password_hash`
    ).run('ທ້າວ ສົມຊາຍ (Demo User)', 'user@rainmart.la', '02055551234', userHash, 'user');

    // 2. Seed 90 Products (พร้อมสุ่มสต็อกจริง + มีสินค้าสต็อกใกล้หมดไว้ทดสอบ Admin Dashboard)
    const existingCount = db.prepare('SELECT COUNT(*) AS cnt FROM products').get().cnt;
    if (existingCount === 0) {
      const insertProd = db.prepare(
        `INSERT INTO products (id, name, category, brand, size, price, stock, img, featured)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      );

      // กำหนดสินค้าบางตัวให้สต็อกใกล้หมด (2-8 ชิ้น) เพื่อแสดงแจ้งเตือนใน Dashboard
      const lowStockMap = { 1: 4, 2: 7, 7: 2, 24: 5, 26: 8, 34: 3, 51: 6, 84: 0 };

      storefrontProducts.forEach((p, idx) => {
        const stock = lowStockMap[p.id] !== undefined ? lowStockMap[p.id] : 25 + ((idx * 13) % 75);
        insertProd.run(
          p.id,
          p.name,
          p.category,
          p.brand || '',
          p.size || '',
          p.price,
          stock,
          p.img || '',
          p.featured || null
        );
      });
    }

    // 3. Seed Sample Orders (ถ้ายังไม่มีออเดอร์)
    const orderCount = db.prepare('SELECT COUNT(*) AS cnt FROM orders').get().cnt;
    if (orderCount === 0) {
      const demoUser = db.prepare("SELECT id FROM users WHERE email = 'user@rainmart.la'").get();
      const userId = demoUser ? demoUser.id : null;

      const sampleOrders = [
        {
          order_ref: 'RM260001',
          customer_name: 'ທ້າວ ສົມຊາຍ',
          customer_phone: '02055551234',
          delivery_zone: 'vientiane',
          delivery_address: 'ນະຄອນຫຼວງວຽງຈັນ - ເມືອງໄຊເສດຖາ (ບ້ານໂພນທັນ, ຮ່ອມ 3)',
          delivery_lat: 17.9735,
          delivery_lng: 102.648,
          shipping_company: '',
          payment_method: 'full',
          status: 'delivered',
          tracking_number: 'VTE-RIDER-001',
          items: [
            { product_id: 1, qty: 6 },
            { product_id: 26, qty: 12 }
          ]
        },
        {
          order_ref: 'RM260002',
          customer_name: 'ນາງ ຄຳພອນ',
          customer_phone: '02099887766',
          delivery_zone: 'province',
          delivery_address: 'ແຂວງຫຼວງພະບາງ · ສາຂາຕະຫຼາດໂພສີ',
          delivery_lat: null,
          delivery_lng: null,
          shipping_company: 'ອານຸສິດ (Anousith Express)',
          payment_method: 'deposit20',
          status: 'shipped',
          tracking_number: 'ANS-LPB-88421',
          items: [
            { product_id: 24, qty: 4 },
            { product_id: 2, qty: 3 }
          ]
        },
        {
          order_ref: 'RM260003',
          customer_name: 'ທ້າວ ບຸນມີ',
          customer_phone: '02077112233',
          delivery_zone: 'vientiane',
          delivery_address: 'ນະຄອນຫຼວງວຽງຈັນ - ເມືອງຈັນທະບູລີ (ບ້ານອານຸ)',
          delivery_lat: 17.9757,
          delivery_lng: 102.613,
          shipping_company: '',
          payment_method: 'cod',
          status: 'pending',
          tracking_number: '',
          items: [
            { product_id: 4, qty: 2 },
            { product_id: 34, qty: 6 }
          ]
        },
        {
          order_ref: 'RM260004',
          customer_name: 'ນາງ ມະນີວັນ',
          customer_phone: '02052334455',
          delivery_zone: 'province',
          delivery_address: 'ແຂວງສະຫວັນນະເຂດ · ສາຂາໄກສອນ',
          delivery_lat: null,
          delivery_lng: null,
          shipping_company: 'ຮຸ່ງອາລຸນ (HAL Logistics)',
          payment_method: 'full',
          status: 'paid',
          tracking_number: '',
          items: [
            { product_id: 13, qty: 3 },
            { product_id: 23, qty: 2 }
          ]
        }
      ];

      const getProd = db.prepare('SELECT id, name, price FROM products WHERE id = ?');
      const insertOrder = db.prepare(
        `INSERT INTO orders (
           order_ref, user_id, customer_name, customer_phone,
           delivery_zone, delivery_address, delivery_lat, delivery_lng,
           shipping_company, payment_method, total_amount, paid_amount, status, tracking_number
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      );
      const insertOrderItem = db.prepare(
        `INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity, subtotal)
         VALUES (?, ?, ?, ?, ?, ?)`
      );

      for (const ord of sampleOrders) {
        let total = 0;
        const resolved = ord.items.map(it => {
          const p = getProd.get(it.product_id);
          const subtotal = p.price * it.qty;
          total += subtotal;
          return { p, qty: it.qty, subtotal };
        });

        const paid =
          ord.payment_method === 'full'
            ? total
            : ord.payment_method === 'deposit20'
              ? Math.round((total * 0.2) / 500) * 500
              : 0;

        const info = insertOrder.run(
          ord.order_ref,
          userId,
          ord.customer_name,
          ord.customer_phone,
          ord.delivery_zone,
          ord.delivery_address,
          ord.delivery_lat,
          ord.delivery_lng,
          ord.shipping_company,
          ord.payment_method,
          total,
          paid,
          ord.status,
          ord.tracking_number
        );

        for (const r of resolved) {
          insertOrderItem.run(info.lastInsertRowid, r.p.id, r.p.name, r.p.price, r.qty, r.subtotal);
        }
      }
    }
  });

  const pCount = db.prepare('SELECT COUNT(*) AS cnt FROM products').get().cnt;
  const oCount = db.prepare('SELECT COUNT(*) AS cnt FROM orders').get().cnt;
  const uCount = db.prepare('SELECT COUNT(*) AS cnt FROM users').get().cnt;
  console.log(`Seed complete! Users: ${uCount}, Products: ${pCount}, Orders: ${oCount}`);
  console.log(`Admin login: ${config.seedAdminEmail} / (from SEED_ADMIN_PASSWORD or default)`);
  console.log('User login:  user@rainmart.la  / User@1234!');
}

seed();
