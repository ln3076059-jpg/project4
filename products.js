// ========== SAMPLE DATA ==========
const SAMPLE_PRODUCTS = [
  { name: "Áo Vest Xanh Navy", price: "850000", qty: 45, cate: "Áo vest" },
  { name: "Áo Vest Đen Cổ Điển", price: "750000", qty: 32, cate: "Áo vest" },
  { name: "Áo Vest Nâu", price: "800000", qty: 28, cate: "Áo vest" },
  { name: "Quần Vest Xanh Navy", price: "620000", qty: 55, cate: "Quần vest" },
  { name: "Quần Vest Đen", price: "550000", qty: 40, cate: "Quần vest" },
  { name: "Quần Vest Xám", price: "580000", qty: 35, cate: "Quần vest" },
  { name: "Cà Vạt Lụa Đỏ", price: "120000", qty: 80, cate: "Phụ kiện" },
  { name: "Cà Vạt Lụa Xanh", price: "120000", qty: 75, cate: "Phụ kiện" },
  { name: "Dây Nịt Da", price: "280000", qty: 50, cate: "Phụ kiện" },
  { name: "Khăn Linen Trắng", price: "95000", qty: 100, cate: "Phụ kiện" },
];

// ========== INITIALIZE ==========
let products = JSON.parse(localStorage.getItem("products")) || SAMPLE_PRODUCTS;
localStorage.setItem("products", JSON.stringify(products));

const tableBody = document.querySelector(".product-table tbody");
const popup = document.getElementById("productPopup");
const saveBtn = document.getElementById("saveProduct");

let editIndex = null;

// ========== VALIDATION ==========
const validation = {
  name: {
    rules: (value) => {
      if (!value.trim()) return "Tên sản phẩm không được để trống";
      if (value.trim().length < 3) return "Tên sản phẩm phải tối thiểu 3 ký tự";
      if (value.trim().length > 50) return "Tên sản phẩm không được quá 50 ký tự";
      return "";
    }
  },
  price: {
    rules: (value) => {
      if (!value) return "Giá không được để trống";
      if (isNaN(value) || value <= 0) return "Giá phải là số dương";
      if (value > 100000000) return "Giá quá lớn";
      return "";
    }
  },
  qty: {
    rules: (value) => {
      if (!value && value !== 0) return "Số lượng không được để trống";
      if (isNaN(value) || value < 0) return "Số lượng phải là số không âm";
      if (!Number.isInteger(Number(value))) return "Số lượng phải là số nguyên";
      return "";
    }
  },
  cate: {
    rules: (value) => {
      if (!value) return "Vui lòng chọn danh mục";
      return "";
    }
  }
};

// ========== VALIDATE FIELD ==========
function validateField(fieldName, value) {
  const error = validation[fieldName].rules(value);
  const errorMsg = document.getElementById(`error${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)}`);
  if (errorMsg) {
    errorMsg.textContent = error;
  }
  return error === "";
}

// ========== VALIDATE ALL ==========
function validateAll() {
  const name = document.getElementById("pName").value;
  const price = document.getElementById("pPrice").value;
  const qty = document.getElementById("pQty").value;
  const cate = document.getElementById("pCate").value;

  const isNameValid = validateField("name", name);
  const isPriceValid = validateField("price", price);
  const isQtyValid = validateField("qty", qty);
  const isCateValid = validateField("cate", cate);

  return isNameValid && isPriceValid && isQtyValid && isCateValid;
}

// ========== LOAD TABLE ==========
function loadTable() {
  tableBody.innerHTML = "";
  if (products.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 30px; color: #999;">Không có sản phẩm nào. Hãy thêm sản phẩm mới!</td></tr>`;
    return;
  }

  products.forEach((p, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${p.name}</td>
      <td>${Number(p.price).toLocaleString('vi-VN')}đ</td>
      <td>${p.qty}</td>
      <td><span style="background: #e0f2fe; padding: 4px 8px; border-radius: 4px; font-size: 12px;">${p.cate}</span></td>
      <td>
        <div class="table-actions">
          <button class="btn-edit" onclick="editProduct(${index})">Sửa</button>
          <button class="btn-delete" onclick="deleteProduct(${index})">Xóa</button>
        </div>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

loadTable();

// ========== OPEN POPUP ==========
function openPopup(mode = "add") {
  clearErrors();
  popup.classList.add("show");

  if (mode === "add") {
    document.getElementById("popupTitle").textContent = "Thêm sản phẩm";
    document.getElementById("pName").value = "";
    document.getElementById("pPrice").value = "";
    document.getElementById("pQty").value = "";
    document.getElementById("pCate").value = "";
    saveBtn.onclick = saveNewProduct;
    editIndex = null;
  }
}

function closePopup() {
  popup.classList.remove("show");
  clearErrors();
}

// ========== CLEAR ERRORS ==========
function clearErrors() {
  document.getElementById("errorName").textContent = "";
  document.getElementById("errorPrice").textContent = "";
  document.getElementById("errorQty").textContent = "";
  document.getElementById("errorCate").textContent = "";
}

// ========== SAVE NEW PRODUCT ==========
function saveNewProduct() {
  if (!validateAll()) return;

  const newProduct = {
    name: document.getElementById("pName").value.trim(),
    price: document.getElementById("pPrice").value,
    qty: document.getElementById("pQty").value,
    cate: document.getElementById("pCate").value,
  };

  products.push(newProduct);
  localStorage.setItem("products", JSON.stringify(products));
  closePopup();
  loadTable();
  showNotification("Thêm sản phẩm thành công!", "success");
}

// ========== EDIT PRODUCT ==========
function editProduct(index) {
  editIndex = index;
  const p = products[index];

  clearErrors();
  document.getElementById("popupTitle").textContent = "Sửa sản phẩm";
  document.getElementById("pName").value = p.name;
  document.getElementById("pPrice").value = p.price;
  document.getElementById("pQty").value = p.qty;
  document.getElementById("pCate").value = p.cate;

  saveBtn.onclick = saveEditProduct;
  popup.classList.add("show");
}

function saveEditProduct() {
  if (!validateAll()) return;

  products[editIndex] = {
    name: document.getElementById("pName").value.trim(),
    price: document.getElementById("pPrice").value,
    qty: document.getElementById("pQty").value,
    cate: document.getElementById("pCate").value,
  };

  localStorage.setItem("products", JSON.stringify(products));
  closePopup();
  loadTable();
  showNotification("Cập nhật sản phẩm thành công!", "success");
  editIndex = null;
}

// ========== DELETE PRODUCT ==========
function deleteProduct(index) {
  if (!confirm(`Bạn có chắc chắn muốn xóa "${products[index].name}"?`)) return;

  products.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(products));
  loadTable();
  showNotification("Xóa sản phẩm thành công!", "success");
}

// ========== NOTIFICATION ==========
function showNotification(message, type = "success") {
  const notification = document.createElement("div");
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === "success" ? "#10b981" : "#ef4444"};
    color: white;
    padding: 12px 20px;
    border-radius: 6px;
    font-size: 13px;
    z-index: 2000;
    animation: slideInRight 0.3s ease;
  `;
  document.body.appendChild(notification);
  setTimeout(() => notification.remove(), 3000);
}

// ========== SEARCH & FILTER ==========
document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");

  function filterProducts() {
    const keyword = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const rows = document.querySelectorAll(".product-table tbody tr");

    rows.forEach(row => {
      if (row.textContent.includes("Không có sản phẩm")) return;
      
      const name = row.children[1].innerText.toLowerCase();
      const type = row.children[4].innerText;

      const matchName = name.includes(keyword);
      const matchCate = category === "all" || type.includes(category);

      row.style.display = matchName && matchCate ? "" : "none";
    });
  }

  searchInput.addEventListener("keyup", filterProducts);
  categoryFilter.addEventListener("change", filterProducts);

  // Real-time validation
  document.getElementById("pName").addEventListener("blur", (e) => {
    validateField("name", e.target.value);
  });
  document.getElementById("pPrice").addEventListener("blur", (e) => {
    validateField("price", e.target.value);
  });
  document.getElementById("pQty").addEventListener("blur", (e) => {
    validateField("qty", e.target.value);
  });
  document.getElementById("pCate").addEventListener("change", (e) => {
    validateField("cate", e.target.value);
  });

  // Close popup on background click
  popup.addEventListener("click", (e) => {
    if (e.target === popup) closePopup();
  });
});

// Animation for notifications
const style = document.createElement("style");
style.textContent = `
  @keyframes slideInRight {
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