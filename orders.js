/* ==================== INITIALIZATION ==================== */
document.addEventListener('DOMContentLoaded', () => {
  loadOrders();
  setupEventListeners();
  updateOrderStats();
});

/* ==================== SAMPLE ORDERS DATA ==================== */
let ordersData = [
  {
    id: 'ORD001',
    customer: 'Nguyễn Văn A',
    email: 'nguyenvana@email.com',
    phone: '0912345678',
    address: '123 Đường Lê Lợi, TP.HCM',
    items: [
      { name: 'Giày chạy Nike', quantity: 1, price: 1200000 },
      { name: 'Tất cotton', quantity: 3, price: 45000 }
    ],
    subtotal: 1335000,
    shipping: 30000,
    total: 1365000,
    status: 'pending',
    date: '2024-12-25'
  },
  {
    id: 'ORD002',
    customer: 'Trần Thị B',
    email: 'tranthib@email.com',
    phone: '0987654321',
    address: '456 Nguyễn Huệ, HN',
    items: [
      { name: 'Balo laptop', quantity: 1, price: 350000 }
    ],
    subtotal: 350000,
    shipping: 25000,
    total: 375000,
    status: 'shipping',
    date: '2024-12-24'
  },
  {
    id: 'ORD003',
    customer: 'Lê Văn C',
    email: 'levanc@email.com',
    phone: '0923456789',
    address: '789 Võ Văn Tần, TP.HCM',
    items: [
      { name: 'Tai nghe Bluetooth', quantity: 2, price: 450000 }
    ],
    subtotal: 900000,
    shipping: 20000,
    total: 920000,
    status: 'completed',
    date: '2024-12-23'
  },
  {
    id: 'ORD004',
    customer: 'Phạm Hồ D',
    email: 'phamhod@email.com',
    phone: '0934567890',
    address: '321 Hoàng Văn Thụ, Hải Phòng',
    items: [
      { name: 'Đồng hồ thông minh', quantity: 1, price: 2500000 }
    ],
    subtotal: 2500000,
    shipping: 50000,
    total: 2550000,
    status: 'pending',
    date: '2024-12-22'
  },
  {
    id: 'ORD005',
    customer: 'Võ Thị E',
    email: 'vothie@email.com',
    phone: '0945678901',
    address: '654 Pasteur, TP.HCM',
    items: [
      { name: 'Áo phông cotton', quantity: 5, price: 150000 }
    ],
    subtotal: 750000,
    shipping: 30000,
    total: 780000,
    status: 'completed',
    date: '2024-12-21'
  },
  {
    id: 'ORD006',
    customer: 'Đặng Văn F',
    email: 'dangvanf@email.com',
    phone: '0956789012',
    address: '987 Đinh Tiên Hoàng, Huế',
    items: [
      { name: 'Quần jean nam', quantity: 2, price: 350000 }
    ],
    subtotal: 700000,
    shipping: 35000,
    total: 735000,
    status: 'cancelled',
    date: '2024-12-20'
  }
];

let filteredOrders = [...ordersData];
let currentOrderId = null;
let pendingCancelOrderId = null;
let mobileView = window.innerWidth <= 768;
let currentPage = 1;
let itemsPerPage = 10;

window.addEventListener('resize', () => {
  const newMobileView = window.innerWidth <= 768;
  if (newMobileView !== mobileView) {
    mobileView = newMobileView;
    renderOrders();
  }
});

/* ==================== LOAD & RENDER ORDERS ==================== */
function loadOrders() {
  renderOrders();
}

function renderOrders() {
  const tbody = document.getElementById('ordersTableBody');
  tbody.innerHTML = '';

  // Pagination
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedOrders = filteredOrders.slice(startIndex, startIndex + itemsPerPage);
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);

  if (mobileView) {
    // Mobile: Card layout
    paginatedOrders.forEach(order => {
      const statusClass = getStatusClass(order.status);
      const statusText = getStatusText(order.status);
      const statusIcon = getStatusIcon(order.status);
      const itemsText = order.items.map(i => i.name).join(', ');
      const formattedDate = new Date(order.date).toLocaleDateString('vi-VN');
      const formattedTotal = formatCurrency(order.total);

      const card = document.createElement('tr');
      card.style.cssText = 'background:#fff;border:1px solid #e0e8f0;display:block;margin-bottom:12px;border-radius:8px;overflow:hidden;';
      card.innerHTML = `
        <td style="display:block;padding:12px;border-bottom:1px solid #f0f0f0;"><strong>Đơn hàng:</strong> ${order.id}</td>
        <td style="display:block;padding:12px;border-bottom:1px solid #f0f0f0;"><strong>Khách:</strong> ${order.customer}</td>
        <td style="display:block;padding:12px;border-bottom:1px solid #f0f0f0;"><strong>Sản phẩm:</strong> ${itemsText}</td>
        <td style="display:block;padding:12px;border-bottom:1px solid #f0f0f0;"><strong>Tổng:</strong> ${formattedTotal}</td>
        <td style="display:block;padding:12px;border-bottom:1px solid #f0f0f0;"><strong>Trạng thái:</strong> <span class="status-badge ${statusClass}">${statusIcon} ${statusText}</span></td>
        <td style="display:block;padding:12px;border-bottom:1px solid #f0f0f0;"><strong>Ngày:</strong> ${formattedDate}</td>
        <td style="display:block;padding:12px;">
          <button class="btn-view" onclick="openOrderModal('${order.id}')" style="width:100%;margin-bottom:8px;">👁️ Xem chi tiết</button>
          ${order.status !== 'completed' && order.status !== 'cancelled' ? 
            `<button class="btn-action" onclick="openOrderModal('${order.id}')" style="width:100%;">⚙️ Xử lý</button>` : 
            ''}
        </td>
      `;
      tbody.appendChild(card);
    });
  } else {
    // Desktop: Table layout
    paginatedOrders.forEach(order => {
      const statusClass = getStatusClass(order.status);
      const statusText = getStatusText(order.status);
      const statusIcon = getStatusIcon(order.status);
      const itemsText = order.items.map(i => i.name).join(', ');
      const formattedDate = new Date(order.date).toLocaleDateString('vi-VN');
      const formattedTotal = formatCurrency(order.total);

      const row = document.createElement('tr');
      row.style.display = 'table-row';
      row.innerHTML = `
        <td><strong>${order.id}</strong></td>
        <td>${order.customer}</td>
        <td>${itemsText}</td>
        <td>${formattedTotal}</td>
        <td><span class="status-badge ${statusClass}">${statusIcon} ${statusText}</span></td>
        <td>${formattedDate}</td>
        <td>
          <div class="actions">
            <button class="btn-view" onclick="openOrderModal('${order.id}')">👁️ Xem</button>
            ${order.status !== 'completed' && order.status !== 'cancelled' ? 
              `<button class="btn-action" onclick="openOrderModal('${order.id}')">⚙️ Xử lý</button>` : 
              ''}
          </div>
        </td>
      `;
      tbody.appendChild(row);
    });
  }

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  let paginationHtml = '';
  const maxVisible = 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
  let endPage = Math.min(totalPages, startPage + maxVisible - 1);
  startPage = Math.max(1, endPage - maxVisible + 1);

  paginationHtml += `<button onclick="goToPage(1)" style="padding:6px 10px;margin:0 2px;border:1px solid #d4e3f0;background:#fff;cursor:pointer;border-radius:4px;" ${currentPage === 1 ? 'disabled' : ''}>⬅️</button>`;

  if (startPage > 1) {
    paginationHtml += `<span style="padding:6px 8px;">...</span>`;
  }

  for (let i = startPage; i <= endPage; i++) {
    const isActive = i === currentPage;
    paginationHtml += `<button onclick="goToPage(${i})" style="padding:6px 10px;margin:0 2px;border:1px solid #d4e3f0;background:${isActive ? '#0088cc' : '#fff'};color:${isActive ? '#fff' : '#333'};cursor:pointer;border-radius:4px;font-weight:${isActive ? '700' : '500'};"><strong>${i}</strong></button>`;
  }

  if (endPage < totalPages) {
    paginationHtml += `<span style="padding:6px 8px;">...</span>`;
  }

  paginationHtml += `<button onclick="goToPage(${totalPages})" style="padding:6px 10px;margin:0 2px;border:1px solid #d4e3f0;background:#fff;cursor:pointer;border-radius:4px;" ${currentPage === totalPages ? 'disabled' : ''}>➡️</button>`;

  const paginationContainer = document.getElementById('paginationContainer');
  if (paginationContainer) {
    paginationContainer.innerHTML = `<div style="display:flex;gap:4px;align-items:center;justify-content:center;margin-top:16px;margin-bottom:16px;">${paginationHtml}<span style="margin-left:16px;font-size:12px;color:#666;">Trang ${currentPage} / ${totalPages}</span></div>`;
  }
}

function goToPage(page) {
  if (page < 1 || page > Math.ceil(filteredOrders.length / itemsPerPage)) return;
  currentPage = page;
  renderOrders();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getStatusIcon(status) {
  const icons = {
    'pending': '⏳',
    'shipping': '🚚',
    'completed': '✅',
    'cancelled': '❌'
  };
  return icons[status] || '•';
}

function getStatusClass(status) {
  const classes = {
    'pending': 'status-pending',
    'shipping': 'status-shipping',
    'completed': 'status-completed',
    'cancelled': 'status-cancelled'
  };
  return classes[status] || 'status-pending';
}

function getStatusText(status) {
  const texts = {
    'pending': 'Chờ xử lý',
    'shipping': 'Đang giao',
    'completed': 'Hoàn tất',
    'cancelled': 'Hủy'
  };
  return texts[status] || status;
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount);
}

function updateOrderStats() {
  const total = ordersData.length;
  const pending = ordersData.filter(o => o.status === 'pending').length;
  const shipping = ordersData.filter(o => o.status === 'shipping').length;
  const completed = ordersData.filter(o => o.status === 'completed').length;

  document.getElementById('totalOrders').textContent = total;
  document.getElementById('pendingOrders').textContent = pending;
  document.getElementById('shippingOrders').textContent = shipping;
  document.getElementById('completedOrders').textContent = completed;
}

/* ==================== MODAL FUNCTIONS ==================== */
function openOrderModal(orderId) {
  const order = ordersData.find(o => o.id === orderId);
  if (!order) return;

  currentOrderId = orderId;
  document.getElementById('modalOrderId').textContent = `Chi tiết đơn hàng - ${order.id}`;
  
  // Customer info
  document.getElementById('detailCustomerName').textContent = order.customer;
  document.getElementById('detailEmail').textContent = order.email;
  document.getElementById('detailPhone').textContent = order.phone;
  document.getElementById('detailAddress').textContent = order.address;

  // Items
  const itemsBody = document.getElementById('itemsTableBody');
  itemsBody.innerHTML = '';
  order.items.forEach(item => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.quantity}</td>
      <td>${formatCurrency(item.price)}</td>
      <td>${formatCurrency(item.price * item.quantity)}</td>
    `;
    itemsBody.appendChild(row);
  });

  // Payment info
  document.getElementById('detailTotal').textContent = formatCurrency(order.subtotal);
  document.getElementById('detailShipping').textContent = formatCurrency(order.shipping);
  document.getElementById('detailGrandTotal').textContent = formatCurrency(order.total);
  document.getElementById('detailStatus').textContent = getStatusText(order.status);

  // Show/hide action buttons based on status
  const btnShip = document.getElementById('btnShip');
  const btnComplete = document.getElementById('btnComplete');
  const btnCancel = document.getElementById('btnCancel');

  if (order.status === 'pending') {
    btnShip.style.display = 'inline-block';
    btnCancel.style.display = 'inline-block';
    btnComplete.style.display = 'none';
  } else if (order.status === 'shipping') {
    btnShip.style.display = 'none';
    btnComplete.style.display = 'inline-block';
    btnCancel.style.display = 'none';
  } else {
    btnShip.style.display = 'none';
    btnComplete.style.display = 'none';
    btnCancel.style.display = 'none';
  }

  document.getElementById('orderModal').classList.add('show');
}

function closeOrderModal() {
  document.getElementById('orderModal').classList.remove('show');
  currentOrderId = null;
}

function updateOrderStatus(newStatus) {
  if (!currentOrderId) return;

  const orderIdx = ordersData.findIndex(o => o.id === currentOrderId);
  if (orderIdx !== -1) {
    ordersData[orderIdx].status = newStatus;
    filteredOrders = [...ordersData];
    updateOrderStats();
    renderOrders();
    closeOrderModal();
    showNotification(`Cập nhật trạng thái đơn hàng thành công!`, 'success');
  }
}

function openCancelModal() {
  pendingCancelOrderId = currentOrderId;
  document.getElementById('cancelReason').value = '';
  document.getElementById('cancelModal').classList.add('show');
}

function closeCancelModal() {
  document.getElementById('cancelModal').classList.remove('show');
  pendingCancelOrderId = null;
}

function cancelOrder() {
  openCancelModal();
}

function confirmCancel() {
  if (!pendingCancelOrderId) return;

  const reason = document.getElementById('cancelReason').value.trim();
  if (!reason) {
    showNotification('Vui lòng nhập lý do hủy đơn!', 'error');
    return;
  }

  const orderIdx = ordersData.findIndex(o => o.id === pendingCancelOrderId);
  if (orderIdx !== -1) {
    ordersData[orderIdx].status = 'cancelled';
    ordersData[orderIdx].cancelReason = reason;
    filteredOrders = [...ordersData];
    updateOrderStats();
    renderOrders();
    closeCancelModal();
    closeOrderModal();
    showNotification(`Hủy đơn hàng thành công!`, 'success');
  }
}

/* ==================== SEARCH & FILTER ==================== */
function setupEventListeners() {
  document.getElementById('searchInput').addEventListener('input', filterOrders);
  document.getElementById('statusFilter').addEventListener('change', filterOrders);
  document.getElementById('sortFilter').addEventListener('change', filterOrders);
}

function filterOrders() {
  const searchTerm = document.getElementById('searchInput').value.toLowerCase();
  const statusFilter = document.getElementById('statusFilter').value;
  const sortFilter = document.getElementById('sortFilter').value;

  filteredOrders = ordersData.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchTerm) ||
      order.customer.toLowerCase().includes(searchTerm) ||
      order.email.toLowerCase().includes(searchTerm);
    const matchesStatus = !statusFilter || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Sort
  switch(sortFilter) {
    case 'oldest':
      filteredOrders.sort((a, b) => new Date(a.date) - new Date(b.date));
      break;
    case 'highest':
      filteredOrders.sort((a, b) => b.total - a.total);
      break;
    case 'lowest':
      filteredOrders.sort((a, b) => a.total - b.total);
      break;
    case 'newest':
    default:
      filteredOrders.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  currentPage = 1;
  renderOrders();
}

/* ==================== NOTIFICATION ==================== */
function showNotification(message, type) {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 16px 20px;
    border-radius: 8px;
    color: white;
    font-weight: 600;
    z-index: 300;
    animation: slideIn 0.3s ease;
    background: ${type === 'success' ? '#10b981' : '#ef4444'};
  `;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 3000);
}

const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;
document.head.appendChild(style);

/* ==================== PRODUCTS (FEATURED) ==================== */
const productsData = [
  {
    id: 'P001',
    name: 'Giày Thể Thao Nam',
    price: 550000,
    image: 'images/giay.jpg',
    originalPrice: null
  },
  {
    id: 'P002',
    name: 'Balo Du Lịch',
    price: 320000,
    image: 'images/balo.jpg',
    originalPrice: null
  },
  {
    id: 'P003',
    name: 'Tai nghe Bluetooth',
    price: 420000,
    image: 'images/tainghe.jpg',
    originalPrice: null
  },
  {
    id: 'P004',
    name: 'Đồng hồ năng động',
    price: 850000,
    image: 'images/dongho.jpg',
    originalPrice: null
  }
];

let filteredProducts = [...productsData];
let cartItems = [];
let cartTotal = 0;

function renderProducts(list = filteredProducts) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  grid.innerHTML = '';

  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-price">${formatCurrency(p.price)}</div>
        <div class="product-actions">
          <button class="btn-buy" onclick="buyProduct('${p.id}')">Mua ngay</button>
          <button class="btn-cart" onclick="addToCart('${p.id}')">Thêm</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function buyProduct(productId) {
  const p = productsData.find(x => x.id === productId);
  if (!p) return;
  addItemToCart(productId, 1);
  openCheckoutModal();
}

function addToCart(productId) {
  const p = productsData.find(x => x.id === productId);
  if (!p) return;
  addItemToCart(productId, 1);
  showNotification(`✅ ${p.name} — thêm vào giỏ hàng`, 'success');
}

function addItemToCart(productId, qty = 1) {
  const p = productsData.find(x => x.id === productId);
  if (!p) return;
  const existingItem = cartItems.find(x => x.id === productId);
  if (existingItem) {
    existingItem.quantity += qty;
  } else {
    cartItems.push({ ...p, quantity: qty });
  }
  updateCartUI();
}

function removeCartItem(productId) {
  cartItems = cartItems.filter(x => x.id !== productId);
  updateCartUI();
}

function updateCartQuantity(productId, qty) {
  const item = cartItems.find(x => x.id === productId);
  if (item) {
    item.quantity = Math.max(1, qty);
    updateCartUI();
  }
}

function updateCartUI() {
  const count = cartItems.reduce((sum, x) => sum + x.quantity, 0);
  const total = cartItems.reduce((sum, x) => sum + x.price * x.quantity, 0);
  cartTotal = total;
  const badge = document.getElementById('cartBadge');
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }
  renderCheckoutCart();
}

function renderCheckoutCart() {
  const cartBody = document.getElementById('checkoutCartBody');
  if (!cartBody) return;
  cartBody.innerHTML = '';
  if (cartItems.length === 0) {
    cartBody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:20px;color:#999;">Giỏ hàng trống</td></tr>';
    document.getElementById('checkoutTotal').textContent = formatCurrency(0);
    return;
  }
  cartItems.forEach(item => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><strong>${item.name}</strong></td>
      <td>
        <div style="display:flex;gap:6px;align-items:center;">
          <button onclick="updateCartQuantity('${item.id}', ${item.quantity - 1})" style="width:24px;height:24px;border:1px solid #ddd;background:#fff;cursor:pointer;border-radius:4px;">−</button>
          <span style="width:30px;text-align:center;font-weight:600;">${item.quantity}</span>
          <button onclick="updateCartQuantity('${item.id}', ${item.quantity + 1})" style="width:24px;height:24px;border:1px solid #ddd;background:#fff;cursor:pointer;border-radius:4px;">+</button>
        </div>
      </td>
      <td>${formatCurrency(item.price)}</td>
      <td>${formatCurrency(item.price * item.quantity)}</td>
      <td><button onclick="removeCartItem('${item.id}')" style="color:#ef4444;border:none;background:none;cursor:pointer;font-weight:600;">Xóa</button></td>
    `;
    cartBody.appendChild(row);
  });
  document.getElementById('checkoutTotal').textContent = formatCurrency(cartTotal);
}

function openCheckoutModal() {
  const modal = document.getElementById('checkoutModal');
  if (modal) {
    renderCheckoutCart();
    modal.classList.add('show');
  }
}

function closeCheckoutModal() {
  const modal = document.getElementById('checkoutModal');
  if (modal) modal.classList.remove('show');
}

function confirmPurchase() {
  if (cartItems.length === 0) {
    showNotification('❌ Giỏ hàng trống!', 'error');
    return;
  }
  const custName = document.getElementById('checkoutCustomerName').value.trim();
  const custEmail = document.getElementById('checkoutEmail').value.trim();
  const custPhone = document.getElementById('checkoutPhone').value.trim();
  const custAddr = document.getElementById('checkoutAddress').value.trim();
  if (!custName || !custEmail || !custPhone || !custAddr) {
    showNotification('❌ Vui lòng điền đầy đủ thông tin!', 'error');
    return;
  }
  const newOrderId = `ORD${String(ordersData.length + 1).padStart(3, '0')}`;
  const newOrder = {
    id: newOrderId,
    customer: custName,
    email: custEmail,
    phone: custPhone,
    address: custAddr,
    items: cartItems.map(item => ({ name: item.name, quantity: item.quantity, price: item.price })),
    subtotal: cartTotal,
    shipping: 30000,
    total: cartTotal + 30000,
    status: 'pending',
    date: new Date().toISOString().split('T')[0]
  };
  ordersData.push(newOrder);
  filteredOrders = [...ordersData];
  cartItems = [];
  updateCartUI();
  closeCheckoutModal();
  renderOrders();
  updateOrderStats();
  showNotification(`🎉 Đơn hàng ${newOrderId} đã được tạo thành công!`, 'success');
}

function setupProductControls() {
  const cat = document.querySelector('.category-filter');
  const search = document.querySelector('.search-products');

  if (cat) cat.addEventListener('change', filterProducts);
  if (search) search.addEventListener('input', filterProducts);
}

function filterProducts() {
  const cat = document.querySelector('.category-filter');
  const search = document.querySelector('.search-products');
  const searchTerm = search ? search.value.toLowerCase() : '';
  const catVal = cat ? cat.value : '';

  filteredProducts = productsData.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm);
    return matchesSearch;
  });

  // simple sorting by select values: 'high' (price high->low), 'name'
  if (catVal === 'high') filteredProducts.sort((a, b) => b.price - a.price);
  else if (catVal === 'name') filteredProducts.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
  else filteredProducts.sort((a, b) => a.price - b.price);

  renderProducts();
}

// render products on load
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  setupProductControls();
  updateCartUI();
});