/* ==================== INITIALIZATION ==================== */
document.addEventListener('DOMContentLoaded', () => {
  loadAnalytics();
  initCharts();
  setupExportButton();
});

/* ==================== LOAD ANALYTICS DATA ==================== */
function loadAnalytics() {
  // Daily revenue data
  const dailyRevenueData = {
    labels: ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'],
    data: [2500000, 3200000, 2800000, 4100000, 3500000, 5200000, 4800000]
  };

  // Category distribution data
  const categoryData = {
    labels: ['Giày dép', 'Balo', 'Tai nghe', 'Đồng hồ', 'Phụ kiện'],
    data: [28, 22, 18, 20, 12]
  };

  // Order status data
  const orderStatusData = {
    labels: ['Chờ xử lý', 'Đang giao', 'Hoàn tất', 'Hủy'],
    data: [25, 45, 120, 10]
  };

  // Customer growth data
  const customerGrowthData = {
    labels: ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6'],
    data: [120, 180, 220, 280, 350, 420]
  };

  // Top products data
  const topProductsData = {
    labels: ['Giày chạy Nike', 'Balo laptop', 'Tai nghe Bluetooth', 'Đồng hồ thông minh', 'Bóp da'],
    data: [145, 98, 87, 72, 65]
  };

  // Inventory data
  const inventoryData = {
    value: 72,
    low: 15,
    medium: 35,
    high: 50
  };

  // Store data for later use
  window.analyticsData = {
    dailyRevenue: dailyRevenueData,
    categoryDistribution: categoryData,
    orderStatus: orderStatusData,
    customerGrowth: customerGrowthData,
    topProducts: topProductsData,
    inventory: inventoryData
  };
}

/* ==================== CHART INITIALIZATION ==================== */
function initCharts() {
  const data = window.analyticsData;

  // 1. Daily Revenue Chart
  const dailyRevenueCtx = document.getElementById('dailyRevenueChart');
  if (dailyRevenueCtx) {
    new Chart(dailyRevenueCtx, {
      type: 'line',
      data: {
        labels: data.dailyRevenue.labels,
        datasets: [{
          label: 'Doanh thu (triệu VND)',
          data: data.dailyRevenue.data.map(v => v / 1000000),
          borderColor: '#0088cc',
          backgroundColor: 'rgba(0, 136, 204, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointRadius: 6,
          pointBackgroundColor: '#0088cc',
          pointBorderColor: 'white',
          pointBorderWidth: 2,
          pointHoverRadius: 8,
          pointHoverBackgroundColor: '#00a0df'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false
        },
        plugins: {
          legend: {
            display: true,
            labels: {
              font: { size: 12, weight: 600 },
              padding: 15,
              color: '#666',
              usePointStyle: true
            }
          },
          tooltip: {
            backgroundColor: 'rgba(0, 136, 204, 0.9)',
            padding: 12,
            titleFont: { size: 13, weight: 600 },
            bodyFont: { size: 12 },
            borderColor: '#0088cc',
            borderWidth: 1
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { font: { size: 12 } },
            grid: { color: 'rgba(0, 0, 0, 0.05)' }
          },
          x: {
            ticks: { font: { size: 12 } },
            grid: { display: false }
          }
        }
      }
    });
  }

  // 2. Category Distribution Doughnut Chart
  const categoryCtx = document.getElementById('categoryDistributionChart');
  if (categoryCtx) {
    new Chart(categoryCtx, {
      type: 'doughnut',
      data: {
        labels: data.categoryDistribution.labels,
        datasets: [{
          data: data.categoryDistribution.data,
          backgroundColor: [
            '#0088cc',
            '#00a0df',
            '#10b981',
            '#f59e0b',
            '#ef4444'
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
              font: { size: 12, weight: 500 },
              padding: 15,
              color: '#666',
              usePointStyle: true,
              boxHeight: 10
            }
          },
          tooltip: {
            backgroundColor: 'rgba(0, 136, 204, 0.95)',
            padding: 12,
            titleFont: { size: 13, weight: 600 },
            bodyFont: { size: 12 },
            callbacks: {
              label: function(context) {
                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                const percentage = ((context.parsed / total) * 100).toFixed(1);
                return context.label + ': ' + context.parsed + ' (' + percentage + '%)';
              }
            }
          }
        }
      }
    });
  }

  // 3. Order Status Chart
  const orderStatusCtx = document.getElementById('orderStatusChart');
  if (orderStatusCtx) {
    new Chart(orderStatusCtx, {
      type: 'bar',
      data: {
        labels: data.orderStatus.labels,
        datasets: [{
          label: 'Số đơn hàng',
          data: data.orderStatus.data,
          backgroundColor: [
            '#8b5cf6',
            '#0088cc',
            '#10b981',
            '#ef4444'
          ],
          borderRadius: 6,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y',
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: 'rgba(0, 136, 204, 0.95)',
            padding: 12,
            titleFont: { size: 13, weight: 600 },
            bodyFont: { size: 12 },
            callbacks: {
              label: function(context) {
                return 'Số đơn: ' + context.parsed.x;
              }
            }
          }
        },
        scales: {
          x: {
            ticks: { 
              font: { size: 11, weight: 500 },
              color: '#666'
            },
            grid: { color: 'rgba(0, 0, 0, 0.05)' }
          },
          y: {
            ticks: { 
              font: { size: 11, weight: 500 },
              color: '#666'
            },
            grid: { display: false }
          }
        }
      }
    });
  }

  // 4. Customer Growth Chart
  const customerGrowthCtx = document.getElementById('customerGrowthChart');
  if (customerGrowthCtx) {
    new Chart(customerGrowthCtx, {
      type: 'line',
      data: {
        labels: data.customerGrowth.labels,
        datasets: [{
          label: 'Khách hàng mới',
          data: data.customerGrowth.data,
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointRadius: 6,
          pointBackgroundColor: '#10b981',
          pointBorderColor: 'white',
          pointBorderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false
        },
        plugins: {
          legend: {
            display: true,
            labels: {
              font: { size: 12, weight: 600 },
              padding: 15,
              color: '#666'
            }
          },
          tooltip: {
            backgroundColor: 'rgba(16, 185, 129, 0.9)',
            padding: 10,
            titleFont: { size: 12, weight: 600 }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { font: { size: 12 } },
            grid: { color: 'rgba(0, 0, 0, 0.05)' }
          },
          x: {
            ticks: { font: { size: 12 } },
            grid: { display: false }
          }
        }
      }
    });
  }

  // 5. Top Products Bar Chart
  const topProductsCtx = document.getElementById('topProductsChart');
  if (topProductsCtx) {
    new Chart(topProductsCtx, {
      type: 'bar',
      data: {
        labels: data.topProducts.labels,
        datasets: [{
          label: 'Bán được (chiếc)',
          data: data.topProducts.data,
          backgroundColor: '#0088cc',
          borderRadius: 6,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: 'rgba(0, 136, 204, 0.9)',
            padding: 10,
            titleFont: { size: 12, weight: 600 }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { font: { size: 12 } },
            grid: { color: 'rgba(0, 0, 0, 0.05)' }
          },
          x: {
            ticks: { font: { size: 12 } },
            grid: { display: false }
          }
        }
      }
    });
  }

  // 6. Inventory Level Doughnut Chart
  const inventoryCtx = document.getElementById('inventoryChart');
  if (inventoryCtx) {
    new Chart(inventoryCtx, {
      type: 'doughnut',
      data: {
        labels: ['Tồn kho cao', 'Tồn kho trung bình', 'Tồn kho thấp'],
        datasets: [{
          data: [data.inventory.high, data.inventory.medium, data.inventory.low],
          backgroundColor: [
            '#10b981',
            '#f59e0b',
            '#ef4444'
          ],
          borderColor: 'white',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              font: { size: 12 },
              padding: 15,
              color: '#666'
            }
          },
          tooltip: {
            backgroundColor: 'rgba(0, 136, 204, 0.9)',
            padding: 10,
            titleFont: { size: 12, weight: 600 }
          }
        }
      }
    });
  }
}

/* ==================== EXPORT FUNCTIONALITY ==================== */
function setupExportButton() {
  const exportBtn = document.querySelector('.btn-export');
  if (exportBtn) {
    exportBtn.addEventListener('click', exportReport);
  }
}

function exportReport() {
  const btn = document.querySelector('.btn-export');
  const originalText = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = '⏳ Đang tạo báo cáo...';

  setTimeout(() => {
    // Create CSV content
    const reportDate = new Date().toLocaleDateString('vi-VN');
    const data = window.analyticsData;
    
    const csv = [
      ['BÁO CÁO PHÂN TÍCH E-COMMERCE'],
      ['Ngày tạo: ' + reportDate],
      [],
      ['KPI METRICS'],
      ['Doanh thu', '125.8M'],
      ['Tổng đơn hàng', '1,240'],
      ['Khách hàng mới', '287'],
      ['Tỷ lệ chuyển đổi', '4.2%'],
      ['Chi phí quản lý', '8.5M'],
      ['Lợi nhuận ròng', '45.2M'],
      [],
      ['TOP PRODUCTS'],
      ...data.topProducts.labels.map((label, idx) => [label, data.topProducts.data[idx] + ' đơn'])
    ];

    // Convert to CSV string
    const csvContent = csv.map(row => row.map(cell => '"' + cell + '"').join(',')).join('\n');

    // Create blob
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `report-${new Date().getTime()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Restore button
    btn.disabled = false;
    btn.innerHTML = originalText;
  }, 1000);
}

// Initialize on document ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    // Charts are already initialized above
  });
}
