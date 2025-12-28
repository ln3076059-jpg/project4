/* ==================== INITIALIZATION ==================== */
document.addEventListener('DOMContentLoaded', () => {
  loadUsers();
  setupEventListeners();
});

/* ==================== SAMPLE DATA ==================== */
let usersData = [
  {
    id: 1,
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@shop.com',
    phone: '0912345678',
    role: 'admin',
    status: 'active',
    createdDate: '2024-01-15'
  },
  {
    id: 2,
    name: 'Trần Thị B',
    email: 'tranthib@shop.com',
    phone: '0987654321',
    role: 'staff',
    status: 'active',
    createdDate: '2024-02-20'
  },
  {
    id: 3,
    name: 'Lê Văn C',
    email: 'levanc@shop.com',
    phone: '0923456789',
    role: 'staff',
    status: 'active',
    createdDate: '2024-03-10'
  },
  {
    id: 4,
    name: 'Phạm Hồ D',
    email: 'phamhod@shop.com',
    phone: '0934567890',
    role: 'customer',
    status: 'inactive',
    createdDate: '2024-01-05'
  },
  {
    id: 5,
    name: 'Võ Thị E',
    email: 'vothie@shop.com',
    phone: '0945678901',
    role: 'customer',
    status: 'active',
    createdDate: '2024-04-12'
  },
  {
    id: 6,
    name: 'Đặng Văn F',
    email: 'dangvanf@shop.com',
    phone: '0956789012',
    role: 'staff',
    status: 'active',
    createdDate: '2024-05-08'
  },
  {
    id: 7,
    name: 'Hoàng Thị G',
    email: 'hoangthig@shop.com',
    phone: '0967890123',
    role: 'customer',
    status: 'active',
    createdDate: '2024-06-14'
  },
  {
    id: 8,
    name: 'Bùi Văn H',
    email: 'buivanh@shop.com',
    phone: '0978901234',
    role: 'customer',
    status: 'inactive',
    createdDate: '2024-02-18'
  }
];

let currentPage = 1;
const itemsPerPage = 5;
let filteredUsers = [...usersData];
let editingUserId = null;

/* ==================== LOAD USERS ==================== */
function loadUsers() {
  renderUsers();
}

function renderUsers() {
  const tbody = document.getElementById('usersTableBody');
  tbody.innerHTML = '';

  const startIdx = (currentPage - 1) * itemsPerPage;
  const endIdx = startIdx + itemsPerPage;
  const paginatedUsers = filteredUsers.slice(startIdx, endIdx);

  paginatedUsers.forEach(user => {
    const statusClass = user.status === 'active' ? 'status-active' : 'status-inactive';
    const statusText = user.status === 'active' ? 'Hoạt động' : 'Vô hiệu hóa';
    const roleClass = `role-${user.role}`;
    const roleText = getRoleText(user.role);
    const formattedDate = new Date(user.createdDate).toLocaleDateString('vi-VN');

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td><span class="role-badge ${roleClass}">${roleText}</span></td>
      <td><span class="status-badge ${statusClass}">${statusText}</span></td>
      <td>${formattedDate}</td>
      <td>
        <div class="actions">
          <button class="btn-edit" onclick="openEditUserModal(${user.id})">✏️ Sửa</button>
          <button class="btn-delete" onclick="openDeleteModal(${user.id})">🗑️ Xóa</button>
        </div>
      </td>
    `;
    tbody.appendChild(row);
  });

  updatePagination();
}

function getRoleText(role) {
  const roles = {
    'admin': 'Admin',
    'staff': 'Nhân viên',
    'customer': 'Khách hàng'
  };
  return roles[role] || role;
}

function updatePagination() {
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const pageInfo = document.querySelector('.page-info');
  pageInfo.textContent = `Trang ${currentPage} / ${totalPages}`;
}

/* ==================== MODAL FUNCTIONS ==================== */
function openAddUserModal() {
  editingUserId = null;
  document.getElementById('modalTitle').textContent = 'Thêm người dùng mới';
  document.getElementById('userForm').reset();
  document.getElementById('userForm').style.display = 'block';
  document.getElementById('userModal').classList.add('show');
}

function openEditUserModal(userId) {
  const user = usersData.find(u => u.id === userId);
  if (!user) return;

  editingUserId = userId;
  document.getElementById('modalTitle').textContent = 'Sửa thông tin người dùng';
  document.getElementById('fullName').value = user.name;
  document.getElementById('email').value = user.email;
  document.getElementById('phone').value = user.phone;
  document.getElementById('role').value = user.role;
  document.getElementById('status').value = user.status;
  document.getElementById('password').value = '';
  document.getElementById('confirmPassword').value = '';

  document.getElementById('userModal').classList.add('show');
}

function closeUserModal() {
  document.getElementById('userModal').classList.remove('show');
  document.getElementById('userForm').reset();
  editingUserId = null;
}

function openDeleteModal(userId) {
  const user = usersData.find(u => u.id === userId);
  if (!user) return;

  window.deleteUserId = userId;
  document.getElementById('deleteMessage').textContent = 
    `Bạn có chắc chắn muốn xóa người dùng "${user.name}"? Hành động này không thể hoàn tác.`;
  document.getElementById('deleteModal').classList.add('show');
}

function closeDeleteModal() {
  document.getElementById('deleteModal').classList.remove('show');
  window.deleteUserId = null;
}

function confirmDelete() {
  if (!window.deleteUserId) return;

  usersData = usersData.filter(u => u.id !== window.deleteUserId);
  filteredUsers = filteredUsers.filter(u => u.id !== window.deleteUserId);
  
  closeDeleteModal();
  renderUsers();
  
  // Show success message
  showNotification('Xóa người dùng thành công!', 'success');
}

/* ==================== FORM SUBMISSION ==================== */
document.getElementById('userForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const fullName = document.getElementById('fullName').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const role = document.getElementById('role').value;
  const status = document.getElementById('status').value;
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;

  // Validation
  if (!fullName || !email || !role) {
    showNotification('Vui lòng nhập đầy đủ các trường bắt buộc!', 'error');
    return;
  }

  if (!editingUserId && (!password || !confirmPassword)) {
    showNotification('Vui lòng nhập mật khẩu!', 'error');
    return;
  }

  if (password && password !== confirmPassword) {
    showNotification('Mật khẩu xác nhận không khớp!', 'error');
    return;
  }

  if (editingUserId) {
    // Update user
    const userIdx = usersData.findIndex(u => u.id === editingUserId);
    if (userIdx !== -1) {
      usersData[userIdx] = {
        ...usersData[userIdx],
        name: fullName,
        email: email,
        phone: phone,
        role: role,
        status: status
      };
    }
    showNotification('Cập nhật người dùng thành công!', 'success');
  } else {
    // Add new user
    const newUser = {
      id: Math.max(...usersData.map(u => u.id), 0) + 1,
      name: fullName,
      email: email,
      phone: phone,
      role: role,
      status: status,
      createdDate: new Date().toISOString().split('T')[0]
    };
    usersData.push(newUser);
    showNotification('Thêm người dùng thành công!', 'success');
  }

  filteredUsers = [...usersData];
  closeUserModal();
  renderUsers();
});

/* ==================== SEARCH & FILTER ==================== */
function setupEventListeners() {
  document.getElementById('searchInput').addEventListener('input', filterUsers);
  document.getElementById('roleFilter').addEventListener('change', filterUsers);
  document.getElementById('statusFilter').addEventListener('change', filterUsers);
  document.querySelector('.btn-prev').addEventListener('click', () => {
    if (currentPage > 1) {
      currentPage--;
      renderUsers();
    }
  });
  document.querySelector('.btn-next').addEventListener('click', () => {
    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
    if (currentPage < totalPages) {
      currentPage++;
      renderUsers();
    }
  });
}

function filterUsers() {
  const searchTerm = document.getElementById('searchInput').value.toLowerCase();
  const roleFilter = document.getElementById('roleFilter').value;
  const statusFilter = document.getElementById('statusFilter').value;

  filteredUsers = usersData.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm) ||
                         user.email.toLowerCase().includes(searchTerm);
    const matchesRole = !roleFilter || user.role === roleFilter;
    const matchesStatus = !statusFilter || user.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  currentPage = 1;
  renderUsers();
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

/* Animation for notifications */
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
