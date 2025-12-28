/* ==================== INITIALIZATION ==================== */
document.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  setupEventListeners();
});

function setupEventListeners() {
  // Profile form
  const profileForm = document.querySelector('.settings-section:nth-child(1) form');
  if (profileForm) {
    profileForm.addEventListener('submit', saveProfile);
  }

  // Password form
  const passwordForm = document.querySelector('.settings-section:nth-child(2) form');
  if (passwordForm) {
    passwordForm.addEventListener('submit', changePassword);
  }

  // System settings form
  const systemForm = document.querySelector('.settings-section:nth-child(3) form');
  if (systemForm) {
    systemForm.addEventListener('submit', saveSystemSettings);
  }

  // Toggle switches
  const toggles = document.querySelectorAll('.switch input[type="checkbox"]');
  toggles.forEach(toggle => {
    toggle.addEventListener('change', saveNotificationSettings);
  });

  // Danger zone buttons
  const logoutBtn = document.querySelector('.btn-logout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
  }

  const deleteBtn = document.querySelector('.settings-section:nth-child(5) .btn-danger');
  if (deleteBtn) {
    deleteBtn.addEventListener('click', deleteAccount);
  }
}

/* ==================== LOAD SETTINGS ==================== */
function loadSettings() {
  // Load from localStorage
  const saved = localStorage.getItem('userSettings');
  if (saved) {
    const settings = JSON.parse(saved);
    
    // Profile
    if (settings.profile) {
      document.getElementById('settingEmail')? document.getElementById('settingEmail').value = settings.profile.email : null;
      document.getElementById('settingName') ? document.getElementById('settingName').value = settings.profile.name : null;
      document.getElementById('settingPhone') ? document.getElementById('settingPhone').value = settings.profile.phone : null;
    }

    // System
    if (settings.system) {
      document.getElementById('storeName') ? document.getElementById('storeName').value = settings.system.storeName : null;
      document.getElementById('storeAddress') ? document.getElementById('storeAddress').value = settings.system.storeAddress : null;
      document.getElementById('timezone') ? document.getElementById('timezone').value = settings.system.timezone : null;
    }

    // Notifications
    if (settings.notifications) {
      document.getElementById('emailNotif') ? document.getElementById('emailNotif').checked = settings.notifications.email : false;
      document.getElementById('smsNotif') ? document.getElementById('smsNotif').checked = settings.notifications.sms : false;
      document.getElementById('pushNotif') ? document.getElementById('pushNotif').checked = settings.notifications.push : false;
      document.getElementById('marketingNotif') ? document.getElementById('marketingNotif').checked = settings.notifications.marketing : false;
    }
  }

  // Load default/current values if not in localStorage
  loadDefaultSettings();
}

function loadDefaultSettings() {
  // Set default values from localStorage user data if exists
  const user = JSON.parse(localStorage.getItem('currentUser') || '{"email":"admin@store.com","name":"Admin","phone":"0912345678"}');
  
  const emailInput = document.getElementById('settingEmail');
  const nameInput = document.getElementById('settingName');
  const phoneInput = document.getElementById('settingPhone');

  if (emailInput && !emailInput.value) emailInput.value = user.email;
  if (nameInput && !nameInput.value) nameInput.value = user.name;
  if (phoneInput && !phoneInput.value) phoneInput.value = user.phone;
}

/* ==================== PROFILE ==================== */
function saveProfile(e) {
  e.preventDefault();

  const email = document.getElementById('settingEmail')?.value.trim();
  const name = document.getElementById('settingName')?.value.trim();
  const phone = document.getElementById('settingPhone')?.value.trim();

  // Clear errors
  clearFieldErrors('settingEmail', 'settingName', 'settingPhone');

  // Validation
  if (!email || !name || !phone) {
    showNotification('Vui lòng điền đầy đủ thông tin', 'error');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showFieldError('settingEmail', 'Email không hợp lệ');
    showNotification('Email không hợp lệ', 'error');
    return;
  }

  if (phone.length < 9) {
    showFieldError('settingPhone', 'Số điện thoại không hợp lệ');
    showNotification('Số điện thoại không hợp lệ', 'error');
    return;
  }

  // Show loading
  const form = document.querySelector('.settings-section:nth-child(1) form');
  const btn = form?.querySelector('.btn-save');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '⏳ Đang lưu...';
  }

  setTimeout(() => {
    const settings = JSON.parse(localStorage.getItem('userSettings') || '{}');
    settings.profile = { email, name, phone };
    localStorage.setItem('userSettings', JSON.stringify(settings));
    localStorage.setItem('currentUser', JSON.stringify({ email, name, phone }));

    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '💾 Lưu thay đổi';
    }
    showNotification('✓ Cập nhật hồ sơ thành công', 'success');
  }, 500);
}

/* ==================== PASSWORD ==================== */
function changePassword(e) {
  e.preventDefault();

  const currentPassword = document.getElementById('currentPassword')?.value;
  const newPassword = document.getElementById('newPassword')?.value;
  const confirmPassword = document.getElementById('confirmPassword')?.value;

  // Clear errors
  clearFieldErrors('currentPassword', 'newPassword', 'confirmPassword');

  // Validation
  if (!currentPassword || !newPassword || !confirmPassword) {
    showNotification('Vui lòng điền đầy đủ thông tin', 'error');
    return;
  }

  if (newPassword.length < 6) {
    showFieldError('newPassword', 'Mật khẩu mới phải có ít nhất 6 ký tự');
    showNotification('Mật khẩu mới phải có ít nhất 6 ký tự', 'error');
    return;
  }

  if (newPassword !== confirmPassword) {
    showFieldError('confirmPassword', 'Mật khẩu không khớp');
    showNotification('Mật khẩu không khớp', 'error');
    return;
  }

  // Check current password
  const savedPassword = localStorage.getItem('userPassword') || 'admin123';
  if (currentPassword !== savedPassword) {
    showFieldError('currentPassword', 'Mật khẩu hiện tại không chính xác');
    showNotification('Mật khẩu hiện tại không chính xác', 'error');
    return;
  }

  // Show loading
  const form = document.querySelector('.settings-section:nth-child(2) form');
  const btn = form?.querySelector('.btn-save');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '⏳ Đang cập nhật...';
  }

  setTimeout(() => {
    localStorage.setItem('userPassword', newPassword);
    form.reset();

    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '💾 Cập nhật mật khẩu';
    }
    showNotification('✓ Thay đổi mật khẩu thành công', 'success');
  }, 500);
}

/* ==================== SYSTEM SETTINGS ==================== */
function saveSystemSettings(e) {
  e.preventDefault();

  const storeName = document.getElementById('storeName')?.value.trim();
  const storeAddress = document.getElementById('storeAddress')?.value.trim();
  const timezone = document.getElementById('timezone')?.value;

  // Clear errors
  clearFieldErrors('storeName', 'storeAddress', 'timezone');

  // Validation
  if (!storeName) {
    showFieldError('storeName', 'Tên cửa hàng không được để trống');
    showNotification('Vui lòng điền đầy đủ thông tin', 'error');
    return;
  }

  if (!storeAddress) {
    showFieldError('storeAddress', 'Địa chỉ không được để trống');
    showNotification('Vui lòng điền đầy đủ thông tin', 'error');
    return;
  }

  // Show loading
  const form = document.querySelector('.settings-form');
  const btn = form?.querySelector('.btn-save');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '⏳ Đang lưu...';
  }

  setTimeout(() => {
    // Save
    const settings = JSON.parse(localStorage.getItem('userSettings') || '{}');
    settings.system = { storeName, storeAddress, timezone };
    localStorage.setItem('userSettings', JSON.stringify(settings));

    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '💾 Lưu cài đặt';
    }
    showNotification('✓ Cập nhật cài đặt hệ thống thành công', 'success');
  }, 500);
}

/* ==================== NOTIFICATIONS ==================== */
function saveNotificationSettings() {
  const emailNotif = document.getElementById('emailNotif')?.checked || false;
  const smsNotif = document.getElementById('smsNotif')?.checked || false;
  const pushNotif = document.getElementById('pushNotif')?.checked || false;
  const marketingNotif = document.getElementById('marketingNotif')?.checked || false;

  const settings = JSON.parse(localStorage.getItem('userSettings') || '{}');
  settings.notifications = {
    email: emailNotif,
    sms: smsNotif,
    push: pushNotif,
    marketing: marketingNotif
  };
  localStorage.setItem('userSettings', JSON.stringify(settings));

  showNotification('Cài đặt thông báo đã được lưu', 'success');
}

/* ==================== LOGOUT ==================== */
function logout() {
  if (!confirm('Bạn có chắc chắn muốn đăng xuất?')) return;

  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('currentUser');
  showNotification('Đang chuyển hướng...', 'info');
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1000);
}

/* ==================== DELETE ACCOUNT ==================== */
function deleteAccount() {
  const password = prompt('Nhập mật khẩu để xác nhận xóa tài khoản:');
  if (!password) return;

  const savedPassword = localStorage.getItem('userPassword') || 'admin123';
  if (password !== savedPassword) {
    showNotification('Mật khẩu không chính xác', 'error');
    return;
  }

  if (!confirm('Cảnh báo: Hành động này không thể hoàn tác. Tất cả dữ liệu của bạn sẽ bị xóa vĩnh viễn. Bạn có chắc chắn?')) return;

  // Clear all data
  localStorage.clear();
  showNotification('Tài khoản đã được xóa. Đang chuyển hướng...', 'info');
  
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 2000);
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
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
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