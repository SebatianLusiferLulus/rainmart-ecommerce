# Convenience Store Product Dataset (90 Items)

ชุดข้อมูลสินค้าในร้านสะดวกซื้อจำนวน 90 รายการ พร้อมไฟล์รูปภาพสำหรับนำไปพัฒนาเว็บไซต์ (เช่น ใน Antigravity)

## โครงสร้างโฟลเดอร์

```
convenience_store_dataset/
├── products.json       # ข้อมูลสินค้าทั้ง 90 รายการ (JSON Array)
├── products.csv        # ข้อมูลสินค้าในรูปแบบ CSV (UTF-8)
├── README.md           # คำอธิบายโครงสร้างข้อมูล
└── images/             # รูปภาพสินค้า 001_*.jpg ถึง 090_*.jpg
```

## หมวดหมู่สินค้า
- `snacks` (ขนม): 25 รายการ
- `beverages` (เครื่องดื่ม): 25 รายการ
- `instant_noodles` (บะหมี่กึ่งสำเร็จรูป): 12 รายการ
- `essentials` (ของใช้จำเป็น): 18 รายการ
- `condoms` (ถุงยางอนามัย): 5 รายการ
- `toys` (ของเล่น): 5 รายการ

## ตัวอย่างการใช้งานในเว็บ (JavaScript / React)
```js
import products from './products.json';

// แสดงรูปภาพสินค้าแต่ละชิ้น: <img src={`/${product.image}`} alt={{product.name_th}} />
```
