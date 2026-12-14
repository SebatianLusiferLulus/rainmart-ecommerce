# คู่มือการ Deploy เว็บ RAIN MART ขึ้น Production (Public HTTPS)

โปรเจกต์นี้ถูกออกแบบให้เป็น **Single Service** (Express ให้บริการทั้งหน้าร้าน, Admin Dashboard, API และฐานข้อมูล SQLite พร้อมระบบอัปโหลดสลิปในที่เดียว) ทำให้ Deploy ง่าย ประหยัดค่าใช้จ่าย และปลอดภัยตามมาตรฐาน HTTPS

> **ข้อกำหนดสำคัญ:** ต้องใช้ **Node.js 22.5 ขึ้นไป** (แนะนำ **Node.js 24 LTS**) เนื่องจากระบบใช้ `node:sqlite` แบบ Built-in

---

## 1. แพลตฟอร์ม Hosting ที่แนะนำ

| แพลตฟอร์ม | จุดเด่น | ค่าใช้จ่าย | เหมาะกับ |
|---|---|---|---|
| **Render.com** (แนะนำที่สุด) | มี `render.yaml` พร้อมใช้, SSL ฟรีอัตโนมัติ, มี Persistent Disk เก็บ SQLite + รูปสลิป | ฟรี (ไม่มี Disk) หรือ ~$7/เดือน (มี Persistent Disk 1GB) | เริ่มเปิดร้านจริงอย่างรวดเร็ว |
| **Railway.app** | Deploy จาก `Dockerfile` ได้ทันที, SSL ฟรี, Volume ถาวร | ~$5/เดือน (ตามการใช้งาน) | อยากได้ความยืดหยุ่น |
| **VPS + Docker** (DigitalOcean / Vultr / Hostinger) | คุมข้อมูลได้ 100%, เร็วและคุ้มที่สุดระยะยาว | ~$4–6/เดือน | ต้องการเสถียรภาพสูงและขยายต่อได้ |

---

## 2. ขั้นตอนที่ 1: อัปโหลดโค้ดขึ้น GitHub อย่างปลอดภัย

ก่อนอัปโหลด **ตรวจสอบให้แน่ใจว่า `.env`, `*.db`, `backend/uploads/`, `backend/logs/` อยู่ใน `.gitignore` แล้ว** (จัดการไว้ให้แล้วในไฟล์ `.gitignore`)

```powershell
cd d:\CODESHOP2
git init
git status   # ตรวจให้แน่ใจว่าไม่มีไฟล์ backend/.env อยู่ในรายการ!
git add .
git commit -m "chore: prepare RAIN MART for production deployment"
git branch -M main
git remote add origin https://github.com/<USERNAME>/<REPO_NAME>.git
git push -u origin main
```

> **ห้าม** อัปโหลดไฟล์ `backend/.env` หรือ `rainmart.db` ขึ้น GitHub เด็ดขาด

---

## 3. ขั้นตอนที่ 2A: Deploy บน Render.com (ง่ายที่สุด)

1. สมัคร/เข้าสู่ระบบที่ https://render.com ด้วยบัญชี GitHub
2. กด **New +** → **Blueprint** → เลือก Repository ที่เพิ่งอัปโหลด
3. Render จะอ่านไฟล์ `render.yaml` อัตโนมัติ พร้อมตั้งค่า:
   - **Region:** `singapore` (ใกล้ลาว/ไทย เร็วที่สุด)
   - **Build Command:** `npm --prefix backend ci --omit=dev && npm --prefix backend run build`
   - **Start Command:** `node backend/server.js`
   - **Health Check Path:** `/api/health`
   - **Persistent Disk:** Mount ที่ `/data` (เก็บ SQLite DB, รูปสลิป และ Audit Logs ไม่หายเวลา Restart/Deploy ใหม่)
   - **JWT Secrets:** สร้างให้อัตโนมัติ (`generateValue: true`)
4. กรอก **Environment Variable** ที่ต้องใส่เอง:
   - `SEED_ADMIN_PASSWORD`: ตั้งรหัสผ่าน Admin ที่แข็งแรง (ยาว ≥ 8 ตัว มีพิมพ์ใหญ่ พิมพ์เล็ก ตัวเลข อักขระพิเศษ)
5. กด **Apply** และรอจนสถานะขึ้น **Live** (คุณจะได้ Public URL แบบ HTTPS เช่น `https://rainmart-ecommerce.onrender.com`)
6. หลังได้ URL จริงแล้ว ไปที่ **Environment** → อัปเดต `CORS_ORIGINS` ให้ตรงกับ URL จริงของคุณ (เช่น `https://rainmart-ecommerce.onrender.com` หรือ Custom Domain)
7. ไปที่แท็บ **Shell** ใน Render แล้วรัน Seed Data ครั้งแรกเพื่อสร้างสินค้า 90 รายการและบัญชี Admin:
   ```bash
   node backend/db/seed.js
   ```

> **HTTPS (SSL):** Render เปิดใช้งาน HTTPS + SSL Certificate อัตโนมัติฟรี หากมีโดเมนส่วนตัว (เช่น `rainmart.la`) ให้เพิ่มที่ **Settings → Custom Domains**

---

## 4. ขั้นตอนที่ 2B: Deploy บน VPS ด้วย Docker & Docker Compose

1. SSH เข้าเซิร์ฟเวอร์ Ubuntu แล้วติดตั้ง Docker + Docker Compose
2. Clone โปรเจกต์จาก GitHub:
   ```bash
   git clone https://github.com/<USERNAME>/<REPO_NAME>.git
   cd <REPO_NAME>
   ```
3. สร้างไฟล์ `backend/.env` จากแม่แบบ:
   ```bash
   cp backend/.env.example backend/.env
   ```
   สร้าง Secret Key แบบสุ่ม 2 ค่า (ห้ามซ้ำกัน) แล้วนำไปใส่ใน `JWT_ACCESS_SECRET` และ `JWT_REFRESH_SECRET`:
   ```bash
   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
   ```
   พร้อมตั้งค่า:
   - `CORS_ORIGINS=https://your-domain.com`
   - `SEED_ADMIN_PASSWORD=<รหัสผ่านแข็งแรงของคุณ>`
   - `COOKIE_SECURE=true`
4. Build และรัน Container:
   ```bash
   docker compose up -d --build
   ```
5. รัน Seed Data ครั้งแรก:
   ```bash
   docker compose exec rainmart node backend/db/seed.js
   ```
6. ตรวจสอบสถานะ Health Check:
   ```bash
   curl http://127.0.0.1:3000/api/health
   ```
7. **เปิดใช้งาน HTTPS (SSL) ด้วย Caddy (แนะนำเพราะต่ออายุ SSL อัตโนมัติ):**
   สร้าง `/etc/caddy/Caddyfile`:
   ```caddyfile
   your-domain.com {
     reverse_proxy 127.0.0.1:3000
   }
   ```
   แล้วสั่ง `sudo systemctl reload caddy` — จะได้เว็บ Public แบบ `https://your-domain.com` ทันที

---

## 5. Checklist หลังเปิดเว็บเป็น Public

- [ ] เปิด `https://<YOUR_DOMAIN>/api/health` แล้วได้ `"status":"ok"` และ `"db":"connected"`
- [ ] เปิด `https://<YOUR_DOMAIN>/` แล้วหน้าเว็บหน้าร้าน + รูปสินค้าโหลดครบ
- [ ] เปิด `https://<YOUR_DOMAIN>/admin` แล้วล็อกอินด้วย `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` สำเร็จ
- [ ] ตรวจสอบใน DevTools → Application → Cookies ว่า `rm_refresh_token` มีเครื่องหมาย **HttpOnly**, **Secure**, **SameSite=Strict**
- [ ] ลองเปิด `https://<YOUR_DOMAIN>/backend/.env` ต้องได้ `403 Access denied`
- [ ] ตั้งค่า `SHOP_CONFIG` ใน `script.js` ให้เป็นเบอร์ WhatsApp, บัญชี BCEL One และ Google Maps API Key ของร้านจริง (หากมี)
