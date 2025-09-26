// Admin Panel JavaScript

let isAuthenticated = false;
let products = [];
let editingProductId = null;

// Check authentication on page load
document.addEventListener('DOMContentLoaded', function () {
    checkAuthentication();
    setupEventListeners();
});

// Check if user is authenticated
function checkAuthentication() {
    const auth = localStorage.getItem('admin_auth');
    if (auth === 'true') {
        isAuthenticated = true;
        showAdminPanel();
        loadProducts();
    } else {
        showLoginForm();
    }
}

// Setup Event Listeners
function setupEventListeners() {
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    document.getElementById('addProductBtn').addEventListener('click', showAddProductModal);
    document.getElementById('productForm').addEventListener('submit', handleProductSubmit);
    document.getElementById('modalClose').addEventListener('click', hideProductModal);
    document.getElementById('cancelBtn').addEventListener('click', hideProductModal);
    document.getElementById('productFlashSale').addEventListener('change', function () {
        const endGroup = document.getElementById('flashSaleEndGroup');
        endGroup.style.display = this.checked ? 'block' : 'none';
    });
    document.getElementById('productImage').addEventListener('change', handleImageUpload);
    document.getElementById('removeImage').addEventListener('click', removeImagePreview);

    // Close modal when clicking outside
    document.getElementById('productModal').addEventListener('click', function (e) {
        if (e.target === this) hideProductModal();
    });

    // إعداد معاينة للصور الإضافية
    for (let i = 1; i <= 4; i++) {
        const fileInput = document.getElementById(`additionalImage${i}`);
        const preview = document.getElementById(`additionalPreview${i}`);
        const removeBtn = preview.nextElementSibling;

        if (fileInput) {
            fileInput.addEventListener('change', function () {
                const file = fileInput.files[0];
                if (file) {
                    if (!file.type.startsWith('image/')) {
                        alert('يرجى اختيار صورة صحيحة');
                        fileInput.value = '';
                        return;
                    }
                    if (file.size > 5 * 1024 * 1024) {
                        alert('حجم الصورة كبير جداً (أقصى حد 5MB)');
                        fileInput.value = '';
                        return;
                    }

                    const reader = new FileReader();
                    reader.onload = function (e) {
                        preview.innerHTML = `<img src="${e.target.result}" 
                            alt="صورة إضافية ${i}" 
                            style="max-width:120px; max-height:120px; border-radius:8px;">`;
                        removeBtn.style.display = 'block';
                    };
                    reader.readAsDataURL(file);
                } else {
                    preview.innerHTML = '';
                    removeBtn.style.display = 'none';
                }
            });
        }
    }
}

// إزالة صورة إضافية
function removeAdditionalImage(index) {
    const fileInput = document.getElementById(`additionalImage${index}`);
    const preview = document.getElementById(`additionalPreview${index}`);
    const removeBtn = preview.nextElementSibling;

    fileInput.value = '';
    preview.innerHTML = '';
    removeBtn.style.display = 'none';
}
window.removeAdditionalImage = removeAdditionalImage;

// ----------------- AUTH -----------------
function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');

    if (username === 'admin' && password === 'gulf2025') {
        isAuthenticated = true;
        localStorage.setItem('admin_auth', 'true');
        showAdminPanel();
        loadProducts();
        errorMessage.style.display = 'none';
    } else {
        errorMessage.textContent = 'اسم المستخدم أو كلمة المرور غير صحيحة';
        errorMessage.style.display = 'block';
    }
}
function handleLogout() {
    isAuthenticated = false;
    localStorage.removeItem('admin_auth');
    showLoginForm();
}
function showLoginForm() {
    document.getElementById('loginContainer').style.display = 'flex';
    document.getElementById('adminPanel').style.display = 'none';
}
function showAdminPanel() {
    document.getElementById('loginContainer').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'block';
}

// ----------------- PRODUCTS -----------------
function loadProducts() {
    const savedProducts = localStorage.getItem('products');
    products = savedProducts ? JSON.parse(savedProducts) : [];
    renderProductsTable();
}
function saveProducts() {
    localStorage.setItem('products', JSON.stringify(products));
}
function renderProductsTable() {
    const tbody = document.getElementById('productsTableBody');
    tbody.innerHTML = '';
    products.forEach(product => tbody.appendChild(createProductRow(product)));
}
function createProductRow(product) {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td><img src="${product.image}" alt="${product.name}" class="product-image-small"></td>
        <td>
            <div class="product-name-cell">
                <div class="product-name-en">${product.name}</div>
                <div class="product-name-ar">${product.nameAr}</div>
            </div>
        </td>
        <td>${product.category}</td>
        <td>${product.price} SAR</td>
        <td>${product.discount > 0 ? `<span class="badge badge-discount">-${product.discount}%</span>` : ''}</td>
        <td>${product.isFlashSale ? `<span class="badge badge-flash">🔥 نشط</span>` : ''}</td>
        <td>${product.isFeatured ? `<span class="badge badge-featured">⭐ مميز</span>` : ''}</td>
        <td>
            <div class="action-buttons">
                <button class="action-btn edit-btn" onclick="editProduct('${product.id}')"><i class="fas fa-edit"></i></button>
                <button class="action-btn delete-btn" onclick="deleteProduct('${product.id}')"><i class="fas fa-trash"></i></button>
            </div>
        </td>`;
    return row;
}

// ----------------- PRODUCT MODAL -----------------
function showAddProductModal() {
    editingProductId = null;
    document.getElementById('modalTitle').textContent = 'إضافة منتج جديد';
    document.getElementById('productImage').required = true;
    resetProductForm();
    showProductModal();
}
function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    editingProductId = productId;
    document.getElementById('modalTitle').textContent = 'تعديل المنتج';
    fillProductForm(product);
    showProductModal();
}
function showProductModal() {
    document.getElementById('productModal').classList.add('show');
    document.body.style.overflow = 'hidden';
}
function hideProductModal() {
    document.getElementById('productModal').classList.remove('show');
    document.body.style.overflow = 'auto';
    resetProductForm();
}
function resetProductForm() {
    document.getElementById('productForm').reset();
    document.getElementById('flashSaleEndGroup').style.display = 'none';
    document.getElementById('imagePreview').style.display = 'none';
    document.getElementById('previewImg').src = '';
}
function fillProductForm(product) {
    document.getElementById('productName').value = product.name;
    document.getElementById('productNameAr').value = product.nameAr;
    document.getElementById('productDescription').value = product.description;
    document.getElementById('productDescriptionAr').value = product.descriptionAr;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productDiscount').value = product.discount;
    document.getElementById('productCategory').value = product.category;

    if (product.image) {
        document.getElementById('imagePreview').style.display = 'block';
        document.getElementById('previewImg').src = product.image;
        document.getElementById('productImage').required = false;
    }

    if (product.additionalImages) {
        product.additionalImages.forEach((img, index) => {
            if (index < 4) {
                const preview = document.getElementById(`additionalPreview${index + 1}`);
                const removeBtn = preview.nextElementSibling;
                preview.innerHTML = `<img src="${img}" alt="معاينة ${index + 1}">`;
                removeBtn.style.display = 'block';
            }
        });
    }

    document.getElementById('productAffiliateLink').value = product.affiliateLink;
    document.getElementById('productFlashSale').checked = product.isFlashSale;
    document.getElementById('productFeatured').checked = product.isFeatured || false;

    if (product.isFlashSale && product.flashSaleEnd) {
        document.getElementById('flashSaleEndGroup').style.display = 'block';
        const date = new Date(product.flashSaleEnd);
        const localDateTime = new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
        document.getElementById('productFlashSaleEnd').value = localDateTime;
    }
}

// ----------------- SUBMIT -----------------
function handleProductSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const mainImageFile = document.getElementById('productImage').files[0];
    const existingProduct = editingProductId ? products.find(p => p.id === editingProductId) : null;

    // Main image promise
    const mainImagePromise = new Promise((resolve, reject) => {
        if (mainImageFile) {
            const reader = new FileReader();
            reader.onload = (event) => resolve(event.target.result);
            reader.onerror = () => reject(new Error("فشل قراءة الصورة الرئيسية"));
            reader.readAsDataURL(mainImageFile);
        } else {
            resolve(existingProduct ? existingProduct.image : null);
        }
    });

    // Additional images promises
    const additionalImagesPromises = [];
    for (let i = 1; i <= 4; i++) {
        const fileInput = document.getElementById(`additionalImage${i}`);
        if (fileInput && fileInput.files[0]) {
            const promise = new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = (event) => resolve(event.target.result);
                reader.onerror = () => reject(new Error(`فشل قراءة صورة إضافية ${i}`));
                reader.readAsDataURL(fileInput.files[0]);
            });
            additionalImagesPromises.push(promise);
        } else if (existingProduct && existingProduct.additionalImages && existingProduct.additionalImages[i - 1]) {
            additionalImagesPromises.push(Promise.resolve(existingProduct.additionalImages[i - 1]));
        } else {
            additionalImagesPromises.push(Promise.resolve(null));
        }
    }

    Promise.all([mainImagePromise, Promise.all(additionalImagesPromises)])
        .then(([mainImageDataUrl, additionalImagesDataUrls]) => {
            if (!mainImageDataUrl) {
                alert('يرجى اختيار صورة رئيسية للمنتج');
                return;
            }
            saveProductData(form, mainImageDataUrl, additionalImagesDataUrls.filter(url => !!url));
        })
        .catch(error => {
            console.error("Error reading image files:", error);
            alert("حدث خطأ أثناء معالجة الصور.");
        });
}

function saveProductData(form, imageDataUrl, additionalImages) {
    const formData = new FormData(form);
    const productData = {
        name: formData.get('name'),
        nameAr: formData.get('nameAr'),
        description: formData.get('description'),
        descriptionAr: formData.get('descriptionAr'),
        price: parseFloat(formData.get('price')),
        discount: parseInt(formData.get('discount')) || 0,
        category: formData.get('category'),
        image: imageDataUrl,
        additionalImages: additionalImages,
        affiliateLink: formData.get('affiliateLink'),
        isFlashSale: formData.get('isFlashSale') === 'on',
        isFeatured: formData.get('isFeatured') === 'on',
        flashSaleEnd: formData.get('flashSaleEnd') || null
    };

    if (!productData.name || !productData.nameAr || !productData.description ||
        !productData.descriptionAr || !productData.price || !productData.affiliateLink) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return;
    }
    if (!isValidUrl(productData.affiliateLink)) {
        alert('يرجى إدخال رابط أفلييت صحيح');
        return;
    }

    if (editingProductId) {
        const productIndex = products.findIndex(p => p.id === editingProductId);
        if (productIndex !== -1) {
            products[productIndex] = { ...products[productIndex], ...productData };
        }
    } else {
        const newProduct = { id: Date.now().toString(), ...productData };
        products.push(newProduct);
    }

    saveProducts();
    renderProductsTable();
    hideProductModal();
    showNotification(editingProductId ? 'تم تحديث المنتج بنجاح' : 'تم إضافة المنتج بنجاح', 'success');
}

// ----------------- OTHER UTILS -----------------
function deleteProduct(productId) {
    if (confirm('هل تريد حذف هذا المنتج؟')) {
        products = products.filter(p => p.id !== productId);
        saveProducts();
        renderProductsTable();
        showNotification('تم حذف المنتج بنجاح', 'success');
    }
}
function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;top:20px;right:20px;
        background:${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
        color:#fff;padding:1rem 1.5rem;border-radius:8px;
        box-shadow:0 4px 20px rgba(0,0,0,0.2);z-index:10000;
        font-weight:500;transform:translateX(100%);
        transition:transform 0.3s ease;`;
    document.body.appendChild(notification);
    setTimeout(() => { notification.style.transform = 'translateX(0)'; }, 100);
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => { document.body.removeChild(notification); }, 300);
    }, 3000);
}
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;

 // Show existing image preview
    if (product.image) {
        document.getElementById('imagePreview').style.display = 'block';
        document.getElementById('previewImg').src = product.image;
        // Make image input not required for editing
        document.getElementById('productImage').required = false;
    }
    
    // عرض الصور الإضافية
    if (product.additionalImages) {
        product.additionalImages.forEach((img, index) => {
            if (index < 4) {
                const preview = document.getElementById(`additionalPreview${index + 1}`);
                const removeBtn = preview.nextElementSibling;
                preview.innerHTML = `<img src="${img}" alt="معاينة الصورة ${index + 1}">`;
                removeBtn.style.display = 'block';
            }
        });
    }
    
    document.getElementById('productAffiliateLink').value = product.affiliateLink;
    document.getElementById('productFlashSale').checked = product.isFlashSale;
    document.getElementById('productFeatured').checked = product.isFeatured || false;
    
    if (product.isFlashSale && product.flashSaleEnd) {
        document.getElementById('flashSaleEndGroup').style.display = 'block';
        // Convert ISO string to datetime-local format
        const date = new Date(product.flashSaleEnd);
        const localDateTime = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
            .toISOString().slice(0, 16);
        document.getElementById('productFlashSaleEnd').value = localDateTime;
    }


function removeImagePreview() {
    document.getElementById('productImage').value = '';
    document.getElementById('imagePreview').style.display = 'none';
    document.getElementById('previewImg').src = '';
    if (!editingProductId) document.getElementById('productImage').required = true;
}

// Keyboard shortcuts
document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        const modal = document.getElementById('productModal');
        if (modal.classList.contains('show')) {
            e.preventDefault();
            document.getElementById('productForm').dispatchEvent(new Event('submit'));
        }
    }
    if (e.key === 'Escape') {
        const modal = document.getElementById('productModal');
        if (modal.classList.contains('show')) hideProductModal();
    }
});

// Table sorting
function setupTableSorting() {
    const headers = document.querySelectorAll('.admin-table th');
    headers.forEach((header, index) => {
        if (index < headers.length - 1) {
            header.style.cursor = 'pointer';
            header.addEventListener('click', () => sortTable(index));
        }
    });
}
function sortTable(columnIndex) {
    console.log('Sorting by column:', columnIndex);
}
setTimeout(setupTableSorting, 1000);
