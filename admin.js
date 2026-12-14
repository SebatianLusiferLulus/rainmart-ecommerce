const API_BASE = window.location.origin.startsWith('http') ? window.location.origin : 'http://localhost:3000';

// เก็บ Access Token ใน Memory เท่านั้น (ไม่เก็บลง localStorage เพื่อกัน XSS ขโมย Token)
// ส่วน Refresh Token ถูกเก็บใน HttpOnly, SameSite=Strict Cookie โดย Server
let authToken = '';
let currentTab = 'dashboard';
let cachedOrders = [];
let cachedProducts = [];

const loginScreen = document.getElementById('login-screen');
const adminApp = document.getElementById('admin-app');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const sidebar = document.getElementById('sidebar');

function formatLak(n) {
  return Math.round(Number(n) || 0).toLocaleString() + ' ກີບ';
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.innerText = msg;
  t.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.add('hidden'), 2600);
}

async function tryRefreshToken() {
  const res = await fetch(API_BASE + '/api/auth/refresh', {
    method: 'POST',
    credentials: 'include'
  });
  if (!res.ok) return null;
  const data = await res.json().catch(() => null);
  if (data && data.accessToken) {
    authToken = data.accessToken;
    return data;
  }
  return null;
}

async function apiFetch(path, options = {}, _retried = false) {
  const headers = { ...(options.headers || {}) };
  if (authToken) headers.Authorization = `Bearer ${authToken}`;
  if (!(options.body instanceof FormData) && options.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  const res = await fetch(API_BASE + path, {
    ...options,
    headers,
    credentials: 'include'
  });

  // หาก Access Token หมดอายุ (15 นาที) ให้หมุน Refresh Token อัตโนมัติแล้วลองใหม่ 1 ครั้ง
  if (res.status === 401 && !_retried && !path.startsWith('/api/auth/')) {
    const refreshed = await tryRefreshToken();
    if (refreshed) {
      return apiFetch(path, options, true);
    }
    await logout(false);
    throw new Error('เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่');
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `HTTP ${res.status}`);
  }
  return data;
}

async function logout(callApi = true) {
  if (callApi) {
    try {
      await fetch(API_BASE + '/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
        headers: authToken ? { Authorization: `Bearer ${authToken}` } : {}
      });
    } catch (_) {
      // ignore network error on logout
    }
  }
  authToken = '';
  adminApp.classList.add('hidden');
  loginScreen.classList.remove('hidden');
}

document.getElementById('btn-logout').onclick = () => logout(true);
document.getElementById('menu-toggle').onclick = () => sidebar.classList.toggle('open');

// Login
loginForm.addEventListener('submit', async e => {
  e.preventDefault();
  loginError.classList.add('hidden');
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;

  try {
    const data = await apiFetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    if (data.user.role !== 'admin') {
      await logout(true);
      throw new Error('บัญชีนี้ไม่ใช่ผู้ดูแลระบบ (Admin)');
    }
    authToken = data.accessToken || data.token;
    enterAdminApp(data.user);
  } catch (err) {
    loginError.innerText = '⚠️ ' + err.message;
    loginError.classList.remove('hidden');
  }
});

function enterAdminApp(user) {
  document.getElementById('admin-name').innerText = user.name;
  document.getElementById('admin-email').innerText = user.email;
  loginScreen.classList.add('hidden');
  adminApp.classList.remove('hidden');
  switchTab('dashboard');
}

// Navigation
function switchTab(tab) {
  currentTab = tab;
  sidebar.classList.remove('open');

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
  document.getElementById(`tab-${tab}`).classList.remove('hidden');

  const titles = {
    dashboard: 'ภาพรวมร้านค้า (Dashboard)',
    orders: 'จัดการออเดอร์ (Orders)',
    products: 'จัดการสินค้า & สต็อก (Products)',
    security: 'บันทึกความปลอดภัย (Security Audit Logs)'
  };
  document.getElementById('page-title').innerText = titles[tab] || 'Admin';

  if (tab === 'dashboard') loadDashboard();
  else if (tab === 'orders') loadOrders();
  else if (tab === 'products') loadProducts();
  else if (tab === 'security') loadAuditLogs();
}

document.querySelectorAll('.nav-item').forEach(btn => {
  btn.onclick = () => switchTab(btn.dataset.tab);
});

document.getElementById('btn-refresh').onclick = () => switchTab(currentTab);
document.getElementById('btn-see-all-orders').onclick = () => switchTab('orders');
document.getElementById('btn-see-low-stock').onclick = () => {
  document.getElementById('prod-low-stock-only').checked = true;
  switchTab('products');
};

// =====================================================================
// TAB 1: DASHBOARD
// =====================================================================
async function loadDashboard() {
  try {
    const data = await apiFetch('/api/admin/dashboard');
    const s = data.summary;

    document.getElementById('kpi-total-sales').innerText = formatLak(s.totalSales);
    document.getElementById('kpi-confirmed-sales').innerText = `ยืนยันชำระแล้ว: ${formatLak(s.confirmedSales)}`;
    document.getElementById('kpi-total-orders').innerText = s.totalOrders;
    document.getElementById('kpi-order-breakdown').innerText =
      `รอตรวจ: ${s.pendingOrders} · ชำระแล้ว: ${s.paidOrders} · กำลังส่ง: ${s.shippedOrders}`;
    document.getElementById('kpi-low-stock').innerText = s.lowStockCount;
    document.getElementById('kpi-out-stock').innerText = `หมดสต็อกแล้ว: ${s.outOfStockCount} รายการ`;
    document.getElementById('kpi-total-products').innerText = s.totalProducts;
    document.getElementById('kpi-total-users').innerText = `สมาชิกผู้ใช้: ${s.totalUsers} คน`;

    const pendingBadge = document.getElementById('nav-pending-badge');
    if (s.pendingOrders > 0) {
      pendingBadge.innerText = s.pendingOrders;
      pendingBadge.classList.remove('hidden');
    } else {
      pendingBadge.classList.add('hidden');
    }

    // Low stock table
    const lowBody = document.getElementById('dash-low-stock-body');
    lowBody.innerHTML = data.lowStockProducts.length
      ? data.lowStockProducts
          .slice(0, 8)
          .map(
            p => `
        <tr>
          <td><strong>${p.name}</strong><br><small style="color:#6b7280;">${p.brand || p.category}</small></td>
          <td>${formatLak(p.price)}</td>
          <td><span class="stock-badge ${p.stock === 0 ? 'stock-zero' : 'stock-low'}">${p.stock} ชิ้น</span></td>
          <td><button class="btn-sm" onclick="quickRestock(${p.id}, ${p.stock})">+ เติมสต็อก</button></td>
        </tr>`
          )
          .join('')
      : '<tr><td colspan="4" style="text-align:center;color:#6b7280;">สต็อกสินค้าปกติทุกรายการ 🎉</td></tr>';

    // Top products
    const topBody = document.getElementById('dash-top-products-body');
    topBody.innerHTML = data.topProducts.length
      ? data.topProducts
          .map(
            tp => `
        <tr>
          <td><strong>${tp.product_name}</strong></td>
          <td>${tp.total_sold} ชิ้น</td>
          <td>${formatLak(tp.total_revenue)}</td>
        </tr>`
          )
          .join('')
      : '<tr><td colspan="3" style="text-align:center;color:#6b7280;">ยังไม่มีข้อมูลการขาย</td></tr>';

    // Recent orders
    const ordBody = document.getElementById('dash-recent-orders-body');
    ordBody.innerHTML = data.recentOrders.length
      ? data.recentOrders
          .map(
            o => `
        <tr>
          <td><strong>${o.order_ref}</strong></td>
          <td>${o.customer_name}<br><small style="color:#6b7280;">${o.customer_phone}</small></td>
          <td>${paymentLabel(o.payment_method)}</td>
          <td><strong>${formatLak(o.total_amount)}</strong></td>
          <td><span class="status-pill st-${o.status}">${o.status}</span></td>
          <td>${o.tracking_number || '-'}</td>
          <td><button class="btn-sm" onclick="openOrderModal(${o.id})">จัดการ</button></td>
        </tr>`
          )
          .join('')
      : '<tr><td colspan="7" style="text-align:center;color:#6b7280;">ยังไม่มีออเดอร์</td></tr>';
  } catch (err) {
    showToast('โหลด Dashboard ไม่สำเร็จ: ' + err.message);
  }
}

window.quickRestock = async function (productId, currentStock) {
  const addStr = prompt(`สต็อกปัจจุบัน: ${currentStock} ชิ้น\nต้องการเติมสต็อกเพิ่มกี่ชิ้น?`, '20');
  if (!addStr) return;
  const addQty = parseInt(addStr, 10);
  if (isNaN(addQty) || addQty <= 0) return;

  try {
    await apiFetch(`/api/products/${productId}`, {
      method: 'PUT',
      body: JSON.stringify({ stock: currentStock + addQty })
    });
    showToast(`เติมสต็อก +${addQty} ชิ้นเรียบร้อย`);
    loadDashboard();
  } catch (err) {
    showToast('เกิดข้อผิดพลาด: ' + err.message);
  }
};

function paymentLabel(method) {
  if (method === 'cod') return '💵 ปลายทาง';
  if (method === 'deposit20') return '💳 มัดจำ 20%';
  return '📱 โอนเต็ม 100%';
}

// =====================================================================
// TAB 2: ORDERS MANAGEMENT
// =====================================================================
async function loadOrders() {
  const search = document.getElementById('order-search').value.trim();
  const status = document.getElementById('order-status-filter').value;
  const params = new URLSearchParams();
  if (search) params.set('search', search);
  if (status && status !== 'all') params.set('status', status);

  try {
    const data = await apiFetch('/api/orders?' + params.toString());
    cachedOrders = data.orders;
    const tbody = document.getElementById('orders-table-body');
    tbody.innerHTML = cachedOrders.length
      ? cachedOrders
          .map(
            o => `
        <tr>
          <td><strong>${o.order_ref}</strong><br><small style="color:#6b7280;">${new Date(o.created_at).toLocaleString()}</small></td>
          <td><strong>${o.customer_name}</strong><br><small>${o.customer_phone}</small></td>
          <td>${o.delivery_zone === 'vientiane' ? '📍 เวียงจันทน์' : '🚚 ต่างจังหวัด'}<br><small style="color:#6b7280;">${o.shipping_company || o.delivery_address.slice(0, 32)}</small></td>
          <td>${paymentLabel(o.payment_method)}${o.slip_image ? '<br><small style="color:#059669;">📎 มีสลิป</small>' : ''}</td>
          <td><strong>${formatLak(o.total_amount)}</strong></td>
          <td><span class="status-pill st-${o.status}">${o.status}</span></td>
          <td>${o.tracking_number || '-'}</td>
          <td><button class="btn-sm" onclick="openOrderModal(${o.id})">ดู / อัปเดต</button></td>
        </tr>`
          )
          .join('')
      : '<tr><td colspan="8" style="text-align:center;color:#6b7280;">ไม่พบออเดอร์ที่ค้นหา</td></tr>';
  } catch (err) {
    showToast('โหลดออเดอร์ไม่สำเร็จ: ' + err.message);
  }
}

document.getElementById('order-search').addEventListener('input', loadOrders);
document.getElementById('order-status-filter').addEventListener('change', loadOrders);

const orderModal = document.getElementById('order-modal');

window.openOrderModal = async function (orderId) {
  try {
    const { order } = await apiFetch(`/api/orders/${orderId}`);
    document.getElementById('ord-modal-title').innerText = `รายละเอียดออเดอร์ ${order.order_ref}`;
    document.getElementById('ord-id').value = order.id;
    document.getElementById('ord-status').value = order.status;
    document.getElementById('ord-tracking').value = order.tracking_number || '';
    document.getElementById('ord-note').value = order.admin_note || '';
    document.getElementById('ord-form-error').classList.add('hidden');

    const mapLink =
      order.delivery_lat && order.delivery_lng
        ? ` · <a href="https://www.google.com/maps?q=${order.delivery_lat},${order.delivery_lng}" target="_blank" style="color:#e11d48;font-weight:600;">เปิดพิกัด Google Maps</a>`
        : '';

    document.getElementById('ord-modal-meta').innerHTML = `
      <div><strong>ลูกค้า:</strong> ${order.customer_name} (${order.customer_phone})</div>
      <div><strong>ที่อยู่จัดส่ง:</strong> ${order.delivery_address}${mapLink}</div>
      ${order.shipping_company ? `<div><strong>ขนส่ง:</strong> ${order.shipping_company}</div>` : ''}
      <div><strong>วิธีชำระเงิน:</strong> ${paymentLabel(order.payment_method)} · <strong>ยอดรวม:</strong> ${formatLak(order.total_amount)} (ยอดโอน/มัดจำ: ${formatLak(order.paid_amount)})</div>
    `;

    document.getElementById('ord-modal-items').innerHTML = (order.items || [])
      .map(
        it => `
        <div class="ord-item-row">
          <span>${it.product_name} × ${it.quantity} (${formatLak(it.unit_price)})</span>
          <strong>${formatLak(it.subtotal)}</strong>
        </div>`
      )
      .join('');

    renderSlipPreview(order.slip_image);
    orderModal.classList.remove('hidden');
  } catch (err) {
    showToast('เปิดรายละเอียดออเดอร์ไม่สำเร็จ: ' + err.message);
  }
};

function renderSlipPreview(slipUrl) {
  const box = document.getElementById('ord-slip-preview');
  if (slipUrl) {
    box.innerHTML = `<a href="${slipUrl}" target="_blank"><img src="${slipUrl}" alt="สลิปโอนเงิน" class="slip-img"></a>`;
  } else {
    box.innerHTML = '<small style="color:#6b7280;">ยังไม่มีรูปสลิปโอนเงิน</small>';
  }
}

document.getElementById('btn-upload-slip').onclick = async function () {
  const orderId = document.getElementById('ord-id').value;
  const fileInput = document.getElementById('ord-slip-file');
  if (!fileInput.files.length) {
    showToast('กรุณาเลือกไฟล์รูปสลิปก่อน');
    return;
  }
  const fd = new FormData();
  fd.append('slip', fileInput.files[0]);
  try {
    const data = await apiFetch(`/api/orders/${orderId}/slip`, { method: 'POST', body: fd });
    renderSlipPreview(data.slip_image);
    fileInput.value = '';
    showToast('อัปโหลดสลิปเรียบร้อยแล้ว');
    if (currentTab === 'orders') loadOrders();
  } catch (err) {
    showToast('อัปโหลดสลิปไม่สำเร็จ: ' + err.message);
  }
};

document.getElementById('order-status-form').addEventListener('submit', async e => {
  e.preventDefault();
  const orderId = document.getElementById('ord-id').value;
  const payload = {
    status: document.getElementById('ord-status').value,
    tracking_number: document.getElementById('ord-tracking').value.trim(),
    admin_note: document.getElementById('ord-note').value.trim()
  };

  try {
    await apiFetch(`/api/orders/${orderId}/status`, {
      method: 'PATCH',
      body: JSON.stringify(payload)
    });
    orderModal.classList.add('hidden');
    showToast('อัปเดตสถานะออเดอร์เรียบร้อยแล้ว');
    switchTab(currentTab);
  } catch (err) {
    const errBox = document.getElementById('ord-form-error');
    errBox.innerText = '⚠️ ' + err.message;
    errBox.classList.remove('hidden');
  }
});

document.getElementById('close-order-modal').onclick = () => orderModal.classList.add('hidden');
document.getElementById('cancel-order-modal').onclick = () => orderModal.classList.add('hidden');

// =====================================================================
// TAB 3: PRODUCTS CRUD
// =====================================================================
async function loadProducts() {
  const search = document.getElementById('prod-search').value.trim();
  const category = document.getElementById('prod-cat-filter').value;
  const lowStock = document.getElementById('prod-low-stock-only').checked;

  const params = new URLSearchParams();
  if (search) params.set('search', search);
  if (category && category !== 'all') params.set('category', category);
  if (lowStock) params.set('lowStock', 'true');

  try {
    const data = await apiFetch('/api/products?' + params.toString());
    cachedProducts = data.products;
    const tbody = document.getElementById('products-table-body');
    tbody.innerHTML = cachedProducts.length
      ? cachedProducts
          .map(p => {
            const stockCls = p.stock === 0 ? 'stock-zero' : p.stock <= 10 ? 'stock-low' : 'stock-ok';
            return `
        <tr>
          <td><img src="${p.img || 'store_hero.jpg'}" alt="" class="thumb"></td>
          <td><strong>${p.name}</strong><br><small style="color:#6b7280;">${p.brand || '-'} · ${p.size || '-'}</small></td>
          <td>${p.category}</td>
          <td><strong>${formatLak(p.price)}</strong></td>
          <td><span class="stock-badge ${stockCls}">${p.stock} ชิ้น</span></td>
          <td style="white-space:nowrap;">
            <button class="btn-sm" onclick="openEditProduct(${p.id})">แก้ไข</button>
            <button class="btn-sm danger" onclick="deleteProduct(${p.id}, '${p.name.replace(/'/g, "\\'")}')">ลบ</button>
          </td>
        </tr>`;
          })
          .join('')
      : '<tr><td colspan="6" style="text-align:center;color:#6b7280;">ไม่พบสินค้าที่ค้นหา</td></tr>';
  } catch (err) {
    showToast('โหลดสินค้าไม่สำเร็จ: ' + err.message);
  }
}

document.getElementById('prod-search').addEventListener('input', loadProducts);
document.getElementById('prod-cat-filter').addEventListener('change', loadProducts);
document.getElementById('prod-low-stock-only').addEventListener('change', loadProducts);

const productModal = document.getElementById('product-modal');
const productForm = document.getElementById('product-form');

document.getElementById('btn-add-product').onclick = () => {
  document.getElementById('prod-modal-title').innerText = '➕ เพิ่มสินค้าใหม่';
  productForm.reset();
  document.getElementById('prod-id').value = '';
  document.getElementById('prod-form-error').classList.add('hidden');
  productModal.classList.remove('hidden');
};

window.openEditProduct = function (id) {
  const p = cachedProducts.find(item => item.id === id);
  if (!p) return;
  document.getElementById('prod-modal-title').innerText = '✏️ แก้ไขสินค้า #' + p.id;
  document.getElementById('prod-id').value = p.id;
  document.getElementById('prod-name').value = p.name;
  document.getElementById('prod-category').value = p.category;
  document.getElementById('prod-featured').value = p.featured || '';
  document.getElementById('prod-brand').value = p.brand || '';
  document.getElementById('prod-size').value = p.size || '';
  document.getElementById('prod-price').value = p.price;
  document.getElementById('prod-stock').value = p.stock;
  document.getElementById('prod-img-url').value = p.img || '';
  document.getElementById('prod-img-file').value = '';
  document.getElementById('prod-form-error').classList.add('hidden');
  productModal.classList.remove('hidden');
};

productForm.addEventListener('submit', async e => {
  e.preventDefault();
  const id = document.getElementById('prod-id').value;
  const fd = new FormData();
  fd.append('name', document.getElementById('prod-name').value.trim());
  fd.append('category', document.getElementById('prod-category').value);
  fd.append('featured', document.getElementById('prod-featured').value);
  fd.append('brand', document.getElementById('prod-brand').value.trim());
  fd.append('size', document.getElementById('prod-size').value.trim());
  fd.append('price', document.getElementById('prod-price').value);
  fd.append('stock', document.getElementById('prod-stock').value);
  fd.append('img', document.getElementById('prod-img-url').value.trim());

  const fileInput = document.getElementById('prod-img-file');
  if (fileInput.files.length) {
    fd.append('image', fileInput.files[0]);
  }

  try {
    if (id) {
      await apiFetch(`/api/products/${id}`, { method: 'PUT', body: fd });
      showToast('บันทึกการแก้ไขสินค้าแล้ว');
    } else {
      await apiFetch('/api/products', { method: 'POST', body: fd });
      showToast('เพิ่มสินค้าใหม่เรียบร้อยแล้ว');
    }
    productModal.classList.add('hidden');
    loadProducts();
  } catch (err) {
    const errBox = document.getElementById('prod-form-error');
    errBox.innerText = '⚠️ ' + err.message;
    errBox.classList.remove('hidden');
  }
});

window.deleteProduct = async function (id, name) {
  if (!confirm(`ยืนยันการลบสินค้า "${name}" หรือไม่?`)) return;
  try {
    await apiFetch(`/api/products/${id}`, { method: 'DELETE' });
    showToast('ลบสินค้าเรียบร้อยแล้ว');
    loadProducts();
  } catch (err) {
    showToast('ลบสินค้าไม่สำเร็จ: ' + err.message);
  }
};

document.getElementById('close-prod-modal').onclick = () => productModal.classList.add('hidden');
document.getElementById('cancel-prod-modal').onclick = () => productModal.classList.add('hidden');

// =====================================================================
// TAB 4: SECURITY AUDIT LOGS
// =====================================================================
async function loadAuditLogs() {
  const severity = document.getElementById('audit-severity-filter').value;
  const eventType = document.getElementById('audit-event-filter').value;
  const params = new URLSearchParams();
  if (severity) params.set('severity', severity);
  if (eventType && eventType !== 'all') params.set('eventType', eventType);

  try {
    const data = await apiFetch('/api/admin/audit-logs?' + params.toString());
    const tbody = document.getElementById('audit-logs-body');
    tbody.innerHTML = data.logs.length
      ? data.logs
          .map(l => {
            const sevClass = l.severity === 'critical' ? 'st-cancelled' : l.severity === 'warn' ? 'st-pending' : 'st-paid';
            return `
        <tr>
          <td style="white-space:nowrap;">${new Date(l.created_at + 'Z').toLocaleString()}</td>
          <td><span class="status-pill ${sevClass}">${l.severity}</span></td>
          <td><strong>${l.event_type}</strong></td>
          <td>${l.actor_email || '-'}<br><small style="color:#6b7280;">${l.actor_role || ''}</small></td>
          <td><code>${l.ip || '-'}</code><br><small style="color:#6b7280;">${l.method} ${l.path}</small></td>
          <td><small style="word-break:break-all;">${l.details || '{}'}</small></td>
        </tr>`;
          })
          .join('')
      : '<tr><td colspan="6" style="text-align:center;color:#6b7280;">ยังไม่มีบันทึกความปลอดภัย</td></tr>';
  } catch (err) {
    showToast('โหลด Audit Logs ไม่สำเร็จ: ' + err.message);
  }
}

document.getElementById('audit-severity-filter').addEventListener('change', loadAuditLogs);
document.getElementById('audit-event-filter').addEventListener('change', loadAuditLogs);

// Auto-restore session via HttpOnly Refresh Cookie on page load
(async function bootstrap() {
  try {
    const refreshed = await tryRefreshToken();
    if (refreshed && refreshed.user && refreshed.user.role === 'admin') {
      enterAdminApp(refreshed.user);
    }
  } catch (_) {
    // Stay on login screen
  }
})();
