# 🛒 RAIN MART — Online Convenience Store & Secure E-Commerce Platform

เว็บขายสินค้าออนไลน์ (ຮ້ານສະດວກຊື້ອອນລາຍ RAIN MART) รองรับภาษาลาวเต็มรูปแบบ พร้อมระบบตะกร้าสินค้าราคาส่ง, หน้า Checkout ปักหมุดแผนที่, สร้าง QR Code **BCEL ONE (LaoQR)** อัตโนมัติ, ส่งออเดอร์เข้า WhatsApp, ระบบ Backend API มาตรฐานความปลอดภัย **OWASP Top 10** และ **Admin Dashboard**

- **Live Storefront:** https://rainmart-ecommerce.onrender.com/
- **Live Admin Dashboard:** https://rainmart-ecommerce.onrender.com/admin
- **Health Check:** https://rainmart-ecommerce.onrender.com/api/health
- **GitHub Repository:** https://github.com/SebatianLusiferLulus/rainmart-ecommerce

---

## ✨ ฟีเจอร์หลัก (Features)

### 🛍️ หน้าร้าน (Storefront)
- **สินค้า 90 รายการ 6 หมวดหมู่** (ເຂົ້າໜົມ, ເຄື່ອງດື່ມ, ໝີ່ສຳເລັດຮູບ, ເຄື່ອງໃຊ້ຈຳເປັນ, ຖົງຢາງອະນາໄມ, ເຄື່ອງຫຼິ້ນ) แสดงราคาเป็นเงินกีบ (`ກີບ / LAK`)
- **ระบบราคาส่งอัตโนมัติ** (1–5 ຊິ້ນ / 6–11 ຊິ້ນ / 12+ ຊິ້ນ)
- **Checkout 2 ขั้นตอนก่อนส่งไป WhatsApp:**
  - **ນະຄອນຫຼວງວຽງຈັນ:** เลือกเมือง → แผนที่ปักหมุดตำแหน่งบ้านแบบ Grab/Loca (รองรับ Google Maps / ภาพถ่ายดาวเทียม) + ช่องค้นหาสถานที่ + รับจ่ายปลายทาง (COD), มัดจำ 20% หรือจ่ายต้นทาง 100%
  - **ຕ່າງແຂວງ (ທົ່ວລາວ):** เลือกแขวง, บริษัทขนส่ง (ອານຸສິດ, ຮຸ່ງອາລຸນ, ມີໄຊ ฯลฯ) และสาขาปลายทาง (รองรับมัดจำ 20% หรือจ่ายต้นทาง 100%)
  - **BCEL ONE Dynamic QR (LaoQR / EMVCo):** สร้าง QR Code ใส่ยอดเงินกีบอัตโนมัติ พร้อมปุ่มเปิดแอป BCEL One, บันทึกรูป QR และคัดลอกเลขบัญชี

### 📊 ระบบหลังบ้าน (Admin Dashboard)
- **ภาพรวมร้านค้า:** ยอดขายรวม, จำนวนออเดอร์แยกสถานะ, สินค้าขายดี Top 5 และแจ้งเตือนสินค้าสต็อกใกล้หมด + ปุ่มเติมสต็อกด่วน
- **จัดการออเดอร์:** ดูรายละเอียด, ดูพิกัดแผนที่, อัปโหลด/ตรวจสลิปโอนเงิน, อัปเดตสถานะ (`pending`, `paid`, `shipped`, `delivered`, `cancelled`) และใส่เลขพัสดุ (ยกเลิกแล้วคืนสต็อกอัตโนมัติ)
- **จัดการสินค้า & สต็อก:** เพิ่ม / แก้ไข / ลบสินค้า, ค้นหา, กรองหมวดหมู่/สต็อกใกล้หมด และอัปโหลดรูปภาพ
- **Security Audit Logs:** ตรวจสอบบันทึกเหตุการณ์ด้านความปลอดภัยแบบเรียลไทม์

### 🔐 ความปลอดภัย (OWASP Top 10 Hardened)
- **Authentication:** `bcrypt` (12+ rounds), Password Policy, Dual-Token (Access Token 15 นาที + Refresh Token 7 วันใน `HttpOnly`, `Secure`, `SameSite=Strict` Cookie), Token Rotation + Reuse Detection และ Logout ที่ยกเลิก Token ทันที
- **Access Control & IDOR Protection:** แยกสิทธิ์ `user` / `admin` และตรวจสอบ Ownership ทุก Endpoint ของออเดอร์
- **Input Validation & Hardening:** Zod Strict Validation + XSS Sanitization, Parameterized SQLite Queries, Helmet (`CSP`, `HSTS`, `X-Frame-Options: DENY`), CORS Whitelist
- **Secure File Upload:** ตรวจ Magic Bytes + MIME Type (`.jpg`, `.png`, `.webp` ≤ 5MB) และสุ่มชื่อไฟล์ด้วย UUID
- **Rate Limiting & Audit Logging:** แยก Rate Limit เข้มงวดใน `/api/auth/login`, `/api/auth/register`, `/api/orders` พร้อมบันทึก `audit_logs` และ `security-audit.log`

---

## 📁 โครงสร้างโปรเจกต์ (Project Structure)

```text
├── index.html, style.css, script.js    # หน้าร้านค้าออนไลน์ (Storefront)
├── admin.html, admin.css, admin.js     # หน้า Admin Dashboard หลัก (/admin)
├── admin/                              # ชุด Admin-Only แยก (Login + Dashboard + server.js)
├── backend/
│   ├── config/env.js                   # โหลดและตรวจสอบค่า .env
│   ├── db/
│   │   ├── schema.sql                  # SQLite Schema
│   │   ├── database.js                 # SQLite Connection & Transactions
│   │   └── seed.js                     # Seed Data (90 สินค้า, Admin/User, ออเดอร์ตัวอย่าง)
│   ├── middleware/
│   │   ├── auth.js                     # Dual-Token JWT, Role & IDOR Protection
│   │   ├── rateLimit.js                # Tiered Rate Limiters
│   │   ├── upload.js                   # Magic Bytes + UUID Image Upload
│   │   └── validate.js                 # Zod Schemas & XSS Sanitization
│   ├── routes/                         # auth, products, cart, orders, admin APIs
│   ├── tests/security-test.js          # Automated OWASP Security Test Suite
│   ├── utils/auditLogger.js            # Security Audit Logger
│   ├── .env.example                    # แม่แบบ Environment Variables
│   └── server.js                       # Express Server Entrypoint
├── Dockerfile & docker-compose.yml     # สำหรับ Deploy ด้วย Docker / VPS
├── render.yaml                         # Blueprint สำหรับ Deploy บน Render.com
└── DEPLOYMENT_GUIDE.md                 # คู่มือการ Deploy ขึ้น Production ทีละขั้นตอน
```

---

## 🚀 วิธีติดตั้งและรันบนเครื่อง (Local Development)

**ความต้องการระบบ:** Node.js `>= 22.5.0` (แนะนำ Node.js 24 LTS สำหรับ Built-in `node:sqlite`)

```powershell
# 1. ติดตั้ง Dependencies
cd backend
npm install

# 2. สร้างไฟล์ .env จากแม่แบบ และใส่ค่า JWT_ACCESS_SECRET / JWT_REFRESH_SECRET
copy .env.example .env

# 3. สร้างฐานข้อมูลและข้อมูลตัวอย่าง (90 สินค้า + บัญชี Admin/User)
npm run seed

# 4. เปิดเซิร์ฟเวอร์
npm start
```

- **หน้าร้าน:** http://localhost:3000/
- **Admin Dashboard:** http://localhost:3000/admin
- **ทดสอบความปลอดภัย (OWASP Automated Test):** `cd backend && npm run test:security`

### รันชุด Admin-Only แยก (`admin/`)
```powershell
cd admin
node server.js
```
เปิดที่ http://localhost:3100/

---

## ☁️ การ Deploy ขึ้น Production

ดูคู่มือฉบับเต็มได้ที่ [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) (รองรับทั้ง **Render.com** ผ่าน `render.yaml` และ **VPS + Docker Compose** ผ่าน `Dockerfile` / `docker-compose.yml`)
