/* ==================== INITIALIZATION ==================== */
document.addEventListener('DOMContentLoaded', () => {
  loadDashboardData();
  initDashboardCharts();
});

/* ==================== LOAD DASHBOARD DATA ==================== */
function loadDashboardData() {
  // Dashboard data
  const dashboardData = {
    metrics: {
      views: { value: 15250, trend: 12.5, status: 'up' },
      products: { value: 156, trend: 3.2, status: 'up' },
      orders: { value: 342, trend: 8.1, status: 'up' },
      users: { value: 1285, trend: 5.7, status: 'up' },
      revenue: { value: 125680000, trend: 18.3, status: 'up' },
      growth: { value: 9.2, trend: 2.1, status: 'up' }
    },
    revenueChart: {
      labels: ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'],
      data: [2500000, 3200000, 2800000, 4100000, 3500000, 5200000, 4800000]
    },
    categoryChart: {
      labels: ['Giày dép', 'Balo', 'Tai nghe', 'Đồng hồ', 'Phụ kiện'],
      data: [28, 22, 18, 20, 12]
    }
  };

  // Update metric cards
  updateMetricCards(dashboardData.metrics);

  // Store for chart use
  window.dashboardData = dashboardData;
}

function updateMetricCards(metrics) {
  const metricsGrid = document.querySelector('.metrics-grid');
  if (!metricsGrid) return;

  const cardHtml = `
    <div class="metric-card">
      <div class="metric-label">Lượt xem</div>
      <div class="metric-value">${metrics.views.value.toLocaleString('vi-VN')}</div>
      <div class="metric-change up">+${metrics.views.trend}% so với tháng trước</div>
    </div>
    <div class="metric-card success">
      <div class="metric-label">Sản phẩm</div>
      <div class="metric-value">${metrics.products.value}</div>
      <div class="metric-change up">+${metrics.products.trend}% so với tháng trước</div>
    </div>
    <div class="metric-card warning">
      <div class="metric-label">Đơn hàng</div>
      <div class="metric-value">${metrics.orders.value}</div>
      <div class="metric-change up">+${metrics.orders.trend}% so với tháng trước</div>
    </div>
    <div class="metric-card info">
      <div class="metric-label">Người dùng</div>
      <div class="metric-value">${metrics.users.value.toLocaleString('vi-VN')}</div>
      <div class="metric-change up">+${metrics.users.trend}% so với tháng trước</div>
    </div>
    <div class="metric-card pink">
      <div class="metric-label">Doanh thu</div>
      <div class="metric-value">${formatCurrency(metrics.revenue.value)}</div>
      <div class="metric-change up">+${metrics.revenue.trend}% so với tháng trước</div>
    </div>
    <div class="metric-card cyan">
      <div class="metric-label">Tăng trưởng</div>
      <div class="metric-value">${metrics.growth.value}%</div>
      <div class="metric-change up">+${metrics.growth.trend}% so với tháng trước</div>
    </div>
  `;

  metricsGrid.innerHTML = cardHtml;
}

/* ==================== CHART INITIALIZATION ==================== */
function initDashboardCharts() {
  const data = window.dashboardData;

  // 1. Revenue Chart
  const revenueCtx = document.getElementById('revenueChart');
  if (revenueCtx) {
    new Chart(revenueCtx, {
      type: 'line',
      data: {
        labels: data.revenueChart.labels,
        datasets: [{
          label: 'Doanh thu (VND)',
          data: data.revenueChart.data,
          borderColor: '#0088cc',
          backgroundColor: 'rgba(0, 136, 204, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointRadius: 6,
          pointBackgroundColor: '#0088cc',
          pointBorderColor: 'white',
          pointBorderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            labels: {
              font: { size: 12, weight: 600 },
              padding: 15,
              color: '#666'
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              font: { size: 11 },
              color: '#999',
              callback: function(value) {
                return 'VND ' + (value / 1000000).toFixed(1) + 'M';
              }
            },
            grid: {
              color: 'rgba(0, 0, 0, 0.05)'
            }
          },
          x: {
            ticks: {
              font: { size: 11 },
              color: '#999'
            },
            grid: {
              display: false
            }
          }
        }
      }
    });
  }

  // 2. Category Distribution Chart
  const categoryCtx = document.getElementById('categoryChart');
  if (categoryCtx) {
    new Chart(categoryCtx, {
      type: 'doughnut',
      data: {
        labels: data.categoryChart.labels,
        datasets: [{
          data: data.categoryChart.data,
          backgroundColor: [
            '#0088cc',
            '#00a0df',
            '#10b981',
            '#f59e0b',
            '#8b5cf6'
          ],
          borderColor: 'white',
          borderWidth: 3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              font: { size: 11, weight: 600 },
              padding: 15,
              color: '#666'
            }
          }
        }
      }
    });
  }

  // Update table data
  updateDashboardTables();
}

/* ==================== TABLE UPDATES ==================== */
function updateDashboardTables() {
  updateRecentOrdersTable();
  updateTopProductsTable();
  updateVipCustomersTable();
}

function updateRecentOrdersTable() {
  const tbody = document.querySelector('.table-container:nth-of-type(1) tbody');
  if (!tbody) return;

  const orders = [
    { id: 'ĐH001', customer: 'Nguyễn Văn A', product: 'Giày chạy Nike', amount: 2500000, status: 'pending', date: '2025-01-15' },
    { id: 'ĐH002', customer: 'Trần Thị B', product: 'Balo laptop', amount: 1800000, status: 'shipping', date: '2025-01-14' },
    { id: 'ĐH003', customer: 'Lê Văn C', product: 'Tai nghe Bluetooth', amount: 1200000, status: 'completed', date: '2025-01-13' },
    { id: 'ĐH004', customer: 'Phạm Thị D', product: 'Đồng hồ thông minh', amount: 3500000, status: 'completed', date: '2025-01-12' }
  ];

  tbody.innerHTML = orders.map(order => `
    <tr>
      <td>${order.id}</td>
      <td>${order.customer}</td>
      <td>${order.product}</td>
      <td>${formatCurrency(order.amount)}</td>
      <td>
        <span class="badge badge-${order.status === 'pending' ? 'warning' : order.status === 'shipping' ? 'info' : 'success'}">
          ${order.status === 'pending' ? 'Chờ xử lý' : order.status === 'shipping' ? 'Đang giao' : 'Hoàn tất'}
        </span>
      </td>
    </tr>
  `).join('');
}

function updateTopProductsTable() {
  const tbody = document.querySelector('.table-container:nth-of-type(2) tbody');
  if (!tbody) return;

  const products = [
    { id: 1, name: 'Giày chạy Nike', category: 'Giày dép', sold: 145, price: 2500000 },
    { id: 2, name: 'Balo laptop', category: 'Balo', sold: 98, price: 1800000 },
    { id: 3, name: 'Tai nghe Bluetooth', category: 'Tai nghe', sold: 87, price: 1200000 },
    { id: 4, name: 'Đồng hồ thông minh', category: 'Đồng hồ', sold: 72, price: 3500000 }
  ];

  tbody.innerHTML = products.map(product => `
    <tr>
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>${product.sold} đơn</td>
      <td>${formatCurrency(product.price)}</td>
      <td>
        <span class="badge badge-success">✓ Bán chạy</span>
      </td>
    </tr>
  `).join('');
}

function updateVipCustomersTable() {
  const tbody = document.querySelector('.table-container:nth-of-type(3) tbody');
  if (!tbody) return;

  const customers = [
    { id: 1, name: 'Vũ Văn E', email: 'vuvane@gmail.com', spending: 45800000, orders: 12 },
    { id: 2, name: 'Lê Văn C', email: 'levanc@gmail.com', spending: 28500000, orders: 8 },
    { id: 3, name: 'Bùi Thị H', email: 'buithih@gmail.com', spending: 21400000, orders: 6 }
  ];

  tbody.innerHTML = customers.map(customer => `
    <tr>
      <td>${customer.name}</td>
      <td>${customer.email}</td>
      <td>${customer.orders} đơn</td>
      <td>${formatCurrency(customer.spending)}</td>
      <td>
        <span class="badge badge-primary">VIP</span>
      </td>
    </tr>
  `).join('');
}

/* ==================== UTILITIES ==================== */
function formatCurrency(value) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    minimumFractionDigits: 0
  }).format(value);
}
