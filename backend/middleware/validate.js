const { z } = require('zod');

// ล้างแท็ก HTML / Script และอักขระควบคุมเพื่อป้องกัน XSS
function sanitizeText(val) {
  if (typeof val !== 'string') return '';
  return val
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim();
}

const safeString = (min = 0, max = 255) =>
  z
    .string()
    .transform(sanitizeText)
    .refine(v => v.length >= min, { message: `ต้องมีอย่างน้อย ${min} ตัวอักษร` })
    .refine(v => v.length <= max, { message: `ต้องไม่เกิน ${max} ตัวอักษร` });

const strongPasswordSchema = z
  .string()
  .min(8, 'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร')
  .max(72, 'รหัสผ่านต้องไม่เกิน 72 ตัวอักษร')
  .regex(/[A-Z]/, 'รหัสผ่านต้องมีตัวพิมพ์ใหญ่อย่างน้อย 1 ตัว (A-Z)')
  .regex(/[a-z]/, 'รหัสผ่านต้องมีตัวพิมพ์เล็กอย่างน้อย 1 ตัว (a-z)')
  .regex(/[0-9]/, 'รหัสผ่านต้องมีตัวเลขอย่างน้อย 1 ตัว (0-9)')
  .regex(/[^A-Za-z0-9]/, 'รหัสผ่านต้องมีอักขระพิเศษอย่างน้อย 1 ตัว (เช่น !@#$%^&*)');

const registerSchema = z.object({
  name: safeString(2, 100),
  email: z.string().trim().toLowerCase().email('รูปแบบอีเมลไม่ถูกต้อง').max(150),
  phone: safeString(0, 30).optional().default(''),
  password: strongPasswordSchema
});

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('รูปแบบอีเมลไม่ถูกต้อง'),
  password: z.string().min(1, 'กรุณากรอกรหัสผ่าน').max(100)
});

const ALLOWED_CATEGORIES = ['snacks', 'beverages', 'instant_noodles', 'essentials', 'condoms', 'toys'];

const productCreateSchema = z.object({
  name: safeString(1, 180),
  category: z.enum(ALLOWED_CATEGORIES, { errorMap: () => ({ message: 'หมวดหมู่สินค้าไม่ถูกต้อง' }) }),
  brand: safeString(0, 80).optional().default(''),
  size: safeString(0, 50).optional().default(''),
  price: z.coerce.number().int().min(0).max(100000000),
  stock: z.coerce.number().int().min(0).max(1000000).optional().default(0),
  img: safeString(0, 300).optional().default(''),
  featured: z
    .union([z.enum(['bestseller', 'popular']), z.literal(''), z.literal('null'), z.null()])
    .optional()
    .transform(v => (v === 'bestseller' || v === 'popular' ? v : null))
});

const productUpdateSchema = productCreateSchema.partial();

const cartItemSchema = z.object({
  product_id: z.coerce.number().int().positive(),
  quantity: z.coerce.number().int().min(1).max(999).optional().default(1)
});

const cartUpdateQtySchema = z.object({
  quantity: z.coerce.number().int().min(0).max(999)
});

const orderCreateSchema = z.object({
  customer_name: safeString(2, 100),
  customer_phone: safeString(6, 30),
  delivery_zone: z.enum(['vientiane', 'province']).optional().default('vientiane'),
  delivery_address: safeString(3, 400),
  delivery_lat: z.union([z.coerce.number().min(-90).max(90), z.literal(''), z.null()]).optional(),
  delivery_lng: z.union([z.coerce.number().min(-180).max(180), z.literal(''), z.null()]).optional(),
  shipping_company: safeString(0, 120).optional().default(''),
  payment_method: z.enum(['cod', 'deposit20', 'full']).optional().default('cod'),
  items: z
    .union([
      z.string().transform(s => JSON.parse(s)),
      z.array(
        z.object({
          product_id: z.coerce.number().int().positive().optional(),
          id: z.coerce.number().int().positive().optional(),
          quantity: z.coerce.number().int().min(1).max(999).optional(),
          qty: z.coerce.number().int().min(1).max(999).optional()
        })
      )
    ])
    .optional()
});

const orderStatusSchema = z.object({
  status: z.enum(['pending', 'paid', 'shipped', 'delivered', 'cancelled']),
  tracking_number: safeString(0, 100).optional(),
  admin_note: safeString(0, 300).optional()
});

function validateBody(schema) {
  return (req, res, next) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      const issues = parsed.error.issues.map(i => `${i.path.join('.') || 'body'}: ${i.message}`);
      return res.status(400).json({ error: issues[0], details: issues });
    }
    req.body = parsed.data;
    next();
  };
}

function validateIdParam(req, res, next) {
  const id = Number(req.params.id || req.params.productId);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'พารามิเตอร์ ID ต้องเป็นตัวเลขจำนวนเต็มบวกเท่านั้น' });
  }
  next();
}

module.exports = {
  sanitizeText,
  registerSchema,
  loginSchema,
  productCreateSchema,
  productUpdateSchema,
  cartItemSchema,
  cartUpdateQtySchema,
  orderCreateSchema,
  orderStatusSchema,
  validateBody,
  validateIdParam
};
