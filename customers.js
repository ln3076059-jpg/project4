/* ==================== SAMPLE DATA ==================== */
const SAMPLE_CUSTOMERS = [
  {
    id: 1,
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@gmail.com',
    phone: '0912345678',
    orders: 5,
    spending: 15500000,
    status: 'active',
    type: 'vip',
    joinDate: '2024-01-15'
  },
  {
    id: 2,
    name: 'Trần Thị B',
    email: 'tranthib@gmail.com',
    phone: '0923456789',
    orders: 3,
    spending: 8200000,
    status: 'active',
    type: 'regular',
    joinDate: '2024-02-20'
  },
  {
    id: 3,
    name: 'Lê Văn C',
    email: 'levanc@gmail.com',
    phone: '0934567890',
    orders: 8,
    spending: 28500000,
    status: 'active',
    type: 'vip',
    joinDate: '2023-12-10'
  },
  {
    id: 4,
    name: 'Phạm Thị D',
    email: 'phamthid@gmail.com',
    phone: '0945678901',
    orders: 1,
    spending: 2500000,
    status: 'inactive',
    type: 'regular',
    joinDate: '2024-03-05'
  },
  {
    id: 5,
    name: 'Vũ Văn E',
    email: 'vuvane@gmail.com',
    phone: '0956789012',
    orders: 12,
    spending: 45800000,
    status: 'active',
    type: 'vip',
    joinDate: '2023-11-20'
  },
  {
    id: 6,
    name: 'Đỗ Thị F',
    email: 'dothif@gmail.com',
    phone: '0967890123',
    orders: 4,
    spending: 12300000,
    status: 'active',
    type: 'regular',
    joinDate: '2024-01-30'
  },
  {
    id: 7,
    name: 'Hoàng Văn G',
    email: 'hoangvang@gmail.com',
    phone: '0978901234',
    orders: 2,
    spending: 5600000,
    status: 'inactive',
    type: 'regular',
    joinDate: '2024-02-14'
  },
  {
    id: 8,
    name: 'Bùi Thị H',
    email: 'buithih@gmail.com',
    phone: '0989012345',
    orders: 6,
    spending: 21400000,
    status: 'active',
    type: 'vip',
    joinDate: '2023-10-05'
  }
];

/* ==================== STATE ==================== */
let allCustomers = [...SAMPLE_CUSTOMERS];
let filteredCustomers = [...SAMPLE_CUSTOMERS];
let currentModalCustomer = null;

/* ==================== INITIALIZATION ==================== */
document.addEventListener('DOMContentLoaded', () => {
  loadCustomers();
  setupEventListeners();
});

function setupEventListeners() {
  const searchInput = document.getElementById('customerSearch');
  const filterSelect = document.getElementById('customerFilter');
  const closeBtn = document.querySelector('.close-btn');
  const modal = document.getElementById('detailModal');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      filterCustomers(e.target.value, filterSelect?.value || 'all');
    });
  }

  if (filterSelect) {
    filterSelect.addEventListener('change', (e) => {
      filterCustomers(searchInput?.value || '', e.target.value);
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
}

/* ==================== LOAD & DISPLAY ==================== */
function loadCustomers() {
  // Load from localStorage if exists
  const saved = localStorage.getItem('customers');
  if (saved) {
    allCustomers = JSON.parse(saved);
    filteredCustomers = [...allCustomers];
  }
  renderTable(filteredCustomers);
}

function renderTable(customers) {
  const tbody = document.querySelector('tbody');
  if (!tbody) return;

  tbody.innerHTML = customers.map(customer => `
    <tr>
      <td>#${customer.id}</td>
      <td>${customer.name}</td>
      <td>${customer.email}</td>
      <td>${customer.phone}</td>
      <td>${customer.orders}</td>
      <td>${formatCurrency(customer.spending)}</td>
      <td>
        <span class="badge ${customer.status === 'active' ? 'badge-active' : 'badge-inactive'}">
          ${customer.status === 'active' ? '✓ Hoạt động' : '✗ Khóa'}
        </span>
      </td>
      <td>
        <div class="actions">
          <button class="action-btn view-btn" onclick="viewCustomer(${customer.id})" title="Xem">👁️</button>
          <button class="action-btn edit-btn" onclick="editCustomer(${customer.id})" title="Sửa">✏️</button>
          <button class="action-btn delete-btn" onclick="deleteCustomer(${customer.id})" title="Xóa">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function formatCurrency(value) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    minimumFractionDigits: 0
  }).format(value);
}

/* ==================== FILTER & SEARCH ==================== */
function filterCustomers(searchTerm, statusFilter) {
  filteredCustomers = allCustomers.filter(customer => {
    const matchSearch = 
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm);

    const matchStatus = statusFilter === 'all' || customer.status === statusFilter;

    return matchSearch && matchStatus;
  });

  renderTable(filteredCustomers);
}

/* ==================== MODAL FUNCTIONS ==================== */
function viewCustomer(id) {
  const customer = allCustomers.find(c => c.id === id);
  if (!customer) return;

  currentModalCustomer = customer;
  const modalBody = document.querySelector('.modal-body');
  if (!modalBody) return;

  modalBody.innerHTML = `
    <div class="detail-row">
      <span class="detail-label">ID</span>
      <span class="detail-value">#${customer.id}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Tên khách hàng</span>
      <span class="detail-value">${customer.name}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Email</span>
      <span class="detail-value">${customer.email}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Số điện thoại</span>
      <span class="detail-value">${customer.phone}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Số đơn hàng</span>
      <span class="detail-value">${customer.orders}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Tổng chi tiêu</span>
      <span class="detail-value">${formatCurrency(customer.spending)}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Loại khách hàng</span>
      <span class="detail-value">
        <span class="badge ${customer.type === 'vip' ? 'badge-vip' : 'badge-regular'}">
          ${customer.type === 'vip' ? 'VIP' : 'Thường'}
        </span>
      </span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Trạng thái</span>
      <span class="detail-value">
        <span class="badge ${customer.status === 'active' ? 'badge-active' : 'badge-inactive'}">
          ${customer.status === 'active' ? 'Hoạt động' : 'Khóa'}
        </span>
      </span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Ngày tham gia</span>
      <span class="detail-value">${new Date(customer.joinDate).toLocaleDateString('vi-VN')}</span>
    </div>
  `;

  openModal();
}

function editCustomer(id) {
  const customer = allCustomers.find(c => c.id === id);
  if (!customer) return;

  const modalBody = document.querySelector('.modal-body');
  if (!modalBody) return;

  const modalFooter = document.querySelector('.modal-footer');
  if (!modalFooter) return;

  modalBody.innerHTML = `
    <div class="form-group">
      <label>Tên khách hàng <span style="color: #ef4444;">*</span></label>
      <input type="text" id="editName" value="${customer.name}" placeholder="Nhập tên khách hàng">
      <div class="error-message" id="nameError"></div>
    </div>
    <div class="form-group">
      <label>Email <span style="color: #ef4444;">*</span></label>
      <input type="email" id="editEmail" value="${customer.email}" placeholder="Nhập email">
      <div class="error-message" id="emailError"></div>
    </div>
    <div class="form-group">
      <label>Số điện thoại <span style="color: #ef4444;">*</span></label>
      <input type="tel" id="editPhone" value="${customer.phone}" placeholder="Nhập số điện thoại">
      <div class="error-message" id="phoneError"></div>
    </div>
    <div class="form-group">
      <label>Loại khách hàng</label>
      <select id="editType">
        <option value="regular" ${customer.type === 'regular' ? 'selected' : ''}>Thường</option>
        <option value="vip" ${customer.type === 'vip' ? 'selected' : ''}>VIP</option>
      </select>
    </div>
    <div class="form-group">
      <label>Trạng thái</label>
      <select id="editStatus">
        <option value="active" ${customer.status === 'active' ? 'selected' : ''}>Hoạt động</option>
        <option value="inactive" ${customer.status === 'inactive' ? 'selected' : ''}>Khóa</option>
      </select>
    </div>
  `;

  // Add input event listeners for real-time validation
  const inputs = modalBody.querySelectorAll('input');
  inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input.id, input.value));
  });

  // Update modal footer buttons
  modalFooter.innerHTML = `
    <button class="btn-modal btn-modal-close" onclick="closeModal()">Hủy</button>
    <button class="btn-modal btn-modal-save" id="saveBtn" onclick="saveEditCustomer(${id})">Lưu thay đổi</button>
  `;

  openModal();
}

function saveEditCustomer(id) {
  const name = document.getElementById('editName')?.value.trim();
  const email = document.getElementById('editEmail')?.value.trim();
  const phone = document.getElementById('editPhone')?.value.trim();
  const type = document.getElementById('editType')?.value;
  const status = document.getElementById('editStatus')?.value;

  // Clear previous errors
  clearAllErrors();

  // Validate
  let isValid = true;
  if (!name || name.length < 2) {
    showFieldError('editName', 'Tên phải có ít nhất 2 ký tự');
    isValid = false;
  }
  if (!email || !isValidEmail(email)) {
    showFieldError('editEmail', 'Email không hợp lệ');
    isValid = false;
  }
  if (!phone || phone.length < 9) {
    showFieldError('editPhone', 'Số điện thoại không hợp lệ');
    isValid = false;
  }

  if (!isValid) return;

  // Show loading state
  const saveBtn = document.getElementById('saveBtn');
  saveBtn.disabled = true;
  saveBtn.innerHTML = '⏳ Đang lưu...';

  // Simulate API call
  setTimeout(() => {
    const customerIndex = allCustomers.findIndex(c => c.id === id);
    if (customerIndex !== -1) {
      allCustomers[customerIndex] = {
        ...allCustomers[customerIndex],
        name,
        email,
        phone,
        type,
        status
      };
      saveToLocalStorage();
      loadCustomers();
      closeModal();
      showNotification('✓ Cập nhật khách hàng thành công', 'success');
    }
  }, 500);
}

/* ==================== VALIDATION HELPERS ==================== */
function validateField(fieldId, value) {
  clearFieldError(fieldId);

  const field = document.getElementById(fieldId);
  if (!field) return true;

  let isValid = true;
  let errorMsg = '';

  switch (fieldId) {
    case 'editName':
      if (!value || value.length < 2) {
        errorMsg = 'Tên phải có ít nhất 2 ký tự';
        isValid = false;
      }
      break;
    case 'editEmail':
      if (!isValidEmail(value)) {
        errorMsg = 'Email không hợp lệ';
        isValid = false;
      }
      break;
    case 'editPhone':
      if (!value || value.length < 9) {
        errorMsg = 'Số điện thoại không hợp lệ';
        isValid = false;
      }
      break;
  }

  if (!isValid) {
    showFieldError(fieldId, errorMsg);
  }

  return isValid;
}

function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function showFieldError(fieldId, message) {
  const field = document.getElementById(fieldId);
  if (!field) return;

  field.classList.add('error');
  const errorEl = document.getElementById(fieldId + 'Error');
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.add('show');
  }
}

function clearFieldError(fieldId) {
  const field = document.getElementById(fieldId);
  if (!field) return;

  field.classList.remove('error');
  const errorEl = document.getElementById(fieldId + 'Error');
  if (errorEl) {
    errorEl.textContent = '';
    errorEl.classList.remove('show');
  }
}

function clearAllErrors() {
  const inputs = document.querySelectorAll('.form-group input');
  inputs.forEach(input => {
    clearFieldError(input.id);
  });
}

function deleteCustomer(id) {
  if (!confirm('Bạn có chắc chắn muốn xóa khách hàng này?')) return;

  allCustomers = allCustomers.filter(c => c.id !== id);
  saveToLocalStorage();
  loadCustomers();
  showNotification('Xóa khách hàng thành công', 'success');
}

function openModal() {
  const modal = document.getElementById('detailModal');
  if (modal) {
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal() {
  const modal = document.getElementById('detailModal');
  if (modal) {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
  }
  currentModalCustomer = null;
}

/* ==================== STORAGE ==================== */
function saveToLocalStorage() {
  localStorage.setItem('customers', JSON.stringify(allCustomers));
}

/* ==================== NOTIFICATIONS ==================== */
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 14px 20px;
    border-radius: 8px;
    color: white;
    font-size: 14px;
    font-weight: 600;
    z-index: 9999;
    animation: slideIn 0.3s ease;
    background: ${
      type === 'success' ? '#10b981' :
      type === 'error' ? '#ef4444' :
      type === 'warning' ? '#f59e0b' :
      '#0088cc'
    };
  `;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add animations to document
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
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);