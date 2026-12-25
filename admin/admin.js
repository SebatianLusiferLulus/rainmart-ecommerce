const API_BASE = window.location.origin.startsWith('http') ? window.location.origin : 'http://localhost:3100';

let authToken = '';

const loginScreen = document.getElementById('login-screen');
const adminApp = document.getElementById('admin-app');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const sidebar = document.getElementById('sidebar');
const restockModal = document.getElementById('restock-modal');
const restockForm = document.getElementById('restock-form');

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

function escapeAttr(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;');
}

function paymentLabel(method) {
  if (method === 'cod') return '💵 ປາຍທາງ';
  if (method === 'deposit20') return '💳 ມັດຈຳ 20%';
  return '📱 ໂອນເຕັມ 100%';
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
  if (options.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  const res = await fetch(API_BASE + path, {
    ...options,
    headers,
    credentials: 'include',
    cache: 'no-store'
  });

  if (res.status === 401 && !_retried && !path.startsWith('/api/auth/')) {
    const refreshed = await tryRefreshToken();
    if (refreshed) return apiFetch(path, options, true);
    await logout(false);
    throw new Error('ເຊສຊັນໝົດອາຍຸ ກະລຸນາເຂົ້າສູ່ລະບົບໃໝ່');
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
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
    } catch (_) {}
  }
  authToken = '';
  adminApp.classList.add('hidden');
  loginScreen.classList.remove('hidden');
}

document.getElementById('btn-logout').onclick = () => logout(true);
document.getElementById('menu-toggle').onclick = () => sidebar.classList.toggle('open');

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
      throw new Error('ບັນຊີນີ້ບໍ່ແມ່ນຜູ້ດູແລລະບົບ (Admin)');
    }
    authToken = data.accessToken || data.token;
    document.getElementById('admin-name').innerText = data.user.name;
    document.getElementById('admin-email').innerText = data.user.email;
    loginScreen.classList.add('hidden');
    adminApp.classList.remove('hidden');
    await loadDashboard();
  } catch (err) {
    loginError.innerText = '⚠️ ' + err.message;
    loginError.classList.remove('hidden');
  }
});

document.getElementById('btn-refresh').onclick = async () => {
  const btn = document.getElementById('btn-refresh');
  btn.disabled = true;
  btn.innerText = '⏳ ກຳลังຣີເຟຣຊ...'.replace('ลัง', 'ລັງ');
  try {
    await loadDashboard();
    showToast('ຣີເຟຣຊຂໍ້ມູນຫຼ້າສຸດຮຽບຮ້ອຍແລ້ວ');
  } finally {
    btn.disabled = false;
    btn.innerText = '🔄 ຣີເຟຣຊຂໍ້ມູນ';
  }
};

async function loadDashboard() {
  try {
    const data = await apiFetch('/api/admin/dashboard');
    const s = data.summary;

    document.getElementById('kpi-total-sales').innerText = formatLak(s.totalSales);
    document.getElementById('kpi-confirmed-sales').innerText = `ຢືນຢັນຊຳລະແລ້ວ: ${formatLak(s.confirmedSales)}`;
    document.getElementById('kpi-total-orders').innerText = s.totalOrders;
    document.getElementById('kpi-order-breakdown').innerText =
      `ລໍຖ້າກວດ: ${s.pendingOrders} · ຊຳລະແລ້ວ: ${s.paidOrders} · ກຳລັງສົ່ງ: ${s.shippedOrders}`;
    document.getElementById('kpi-low-stock').innerText = s.lowStockCount;
    document.getElementById('kpi-out-stock').innerText = `ໝົດສະຕັອກແລ້ວ: ${s.outOfStockCount} ລາຍການ`;
    document.getElementById('kpi-total-products').innerText = s.totalProducts;
    document.getElementById('kpi-total-users').innerText = `ສະມາຊິກຜູ້ໃຊ້: ${s.totalUsers} ຄົນ`;

    const lowBody = document.getElementById('dash-low-stock-body');
    lowBody.innerHTML = data.lowStockProducts.length
      ? data.lowStockProducts
          .slice(0, 8)
          .map(
            p => `
        <tr>
          <td><strong>${p.name}</strong><br><small style="color:#6b7280;">${p.brand || p.category}</small></td>
          <td>${formatLak(p.price)}</td>
          <td><span class="stock-badge ${p.stock === 0 ? 'stock-zero' : 'stock-low'}">${p.stock} ຊິ້ນ</span></td>
          <td><button type="button" class="btn-sm" data-action="restock" data-id="${p.id}" data-stock="${p.stock}" data-name="${escapeAttr(p.name)}">+ ເຕີມສະຕັອກ</button></td>
        </tr>`
          )
          .join('')
      : '<tr><td colspan="4" style="text-align:center;color:#6b7280;">ສະຕັອກສິນຄ້າປົກກະຕິທຸກລາຍການ 🎉</td></tr>';

    const topBody = document.getElementById('dash-top-products-body');
    topBody.innerHTML = data.topProducts.length
      ? data.topProducts
          .map(
            tp => `
        <tr>
          <td><strong>${tp.product_name}</strong></td>
          <td>${tp.total_sold} ຊິ້ນ</td>
          <td>${formatLak(tp.total_revenue)}</td>
        </tr>`
          )
          .join('')
      : '<tr><td colspan="3" style="text-align:center;color:#6b7280;">ຍັງບໍ່ມີຂໍ້ມູນການຂາຍ</td></tr>';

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
        </tr>`
          )
          .join('')
      : '<tr><td colspan="6" style="text-align:center;color:#6b7280;">ຍັງບໍ່ມີອໍເດີ</td></tr>';
  } catch (err) {
    showToast('ໂຫຼດ Dashboard ບໍ່ສຳເລັດ: ' + err.message);
  }
}

document.getElementById('admin-app').addEventListener('click', e => {
  const btn = e.target.closest('button[data-action="restock"]');
  if (!btn) return;
  document.getElementById('restock-prod-id').value = btn.dataset.id;
  document.getElementById('restock-current-stock').value = btn.dataset.stock;
  document.getElementById('restock-prod-info').innerText =
    `ສິນຄ້າ: ${btn.dataset.name} (ຄົງເຫຼືອປັດຈຸບັນ ${btn.dataset.stock} ຊິ້ນ)`;
  document.getElementById('restock-add-qty').value = 20;
  document.getElementById('restock-error').classList.add('hidden');
  restockModal.classList.remove('hidden');
});

document.getElementById('close-restock-modal').onclick = () => restockModal.classList.add('hidden');
document.getElementById('cancel-restock-modal').onclick = () => restockModal.classList.add('hidden');

restockForm.addEventListener('submit', async e => {
  e.preventDefault();
  const productId = Number(document.getElementById('restock-prod-id').value);
  const currentStock = Number(document.getElementById('restock-current-stock').value);
  const addQty = parseInt(document.getElementById('restock-add-qty').value, 10);
  const errBox = document.getElementById('restock-error');

  if (isNaN(addQty) || addQty <= 0) {
    errBox.innerText = '⚠️ ກະລຸນາລະບຸຈຳນວນຫຼາຍກວ່າ 0';
    errBox.classList.remove('hidden');
    return;
  }

  try {
    await apiFetch(`/api/products/${productId}`, {
      method: 'PUT',
      body: JSON.stringify({ stock: currentStock + addQty })
    });
    restockModal.classList.add('hidden');
    showToast(`ເຕີມສະຕັອກ +${addQty} ຊິ້ນຮຽບຮ້ອຍແລ້ວ`);
    await loadDashboard();
  } catch (err) {
    errBox.innerText = '⚠️ ' + err.message;
    errBox.classList.remove('hidden');
  }
});

(async function bootstrap() {
  try {
    const refreshed = await tryRefreshToken();
    if (refreshed && refreshed.user && refreshed.user.role === 'admin') {
      document.getElementById('admin-name').innerText = refreshed.user.name;
      document.getElementById('admin-email').innerText = refreshed.user.email;
      loginScreen.classList.add('hidden');
      adminApp.classList.remove('hidden');
      await loadDashboard();
    }
  } catch (_) {}
})();
