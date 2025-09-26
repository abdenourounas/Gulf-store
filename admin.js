// Admin Panel JavaScript

let isAuthenticated = false;
let products = [];
let editingProductId = null;

// Check authentication on page load
document.addEventListener('DOMContentLoaded', function() {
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
    // Login form
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    
    // Add product button
    document.getElementById('addProductBtn').addEventListener('click', showAddProductModal);
    
    // Product form
    document.getElementById('productForm').addEventListener('submit', handleProductSubmit);
    
    // Modal controls
    document.getElementById('modalClose').addEventListener('click', hideProductModal);
    document.getElementById('cancelBtn').addEventListener('click', hideProductModal);
    
    // Flash sale checkbox
    document.getElementById('productFlashSale').addEventListener('change', function() {
        const endGroup = document.getElementById('flashSaleEndGroup');
        endGroup.style.display = this.checked ? 'block' : 'none';
    });
    
    // Image upload preview
    document.getElementById('productImage').addEventListener('change', handleImageUpload);
    document.getElementById('removeImage').addEventListener('click', removeImagePreview);
    
    // Close modal when clicking outside
    document.getElementById('productModal').addEventListener('click', function(e) {
        if (e.target === this) {
            hideProductModal();
        }
    });
}

// Handle Login
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');
    
    // Simple authentication (in real app, this would be backend validation)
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

// Handle Logout
function handleLogout() {
    isAuthenticated = false;
    localStorage.removeItem('admin_auth');
    showLoginForm();
}

// Show Login Form
function showLoginForm() {
    document.getElementById('loginContainer').style.display = 'flex';
    document.getElementById('adminPanel').style.display = 'none';
}

// Show Admin Panel
function showAdminPanel() {
    document.getElementById('loginContainer').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'block';
}

// Load Products
function loadProducts() {
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
        products = JSON.parse(savedProducts);
    } else {
        products = [];
    }
    renderProductsTable();
}

// Save Products
function saveProducts() {
    localStorage.setItem('products', JSON.stringify(products));
}

// Render Products Table
function renderProductsTable() {
    const tbody = document.getElementById('productsTableBody');
    tbody.innerHTML = '';
    
    products.forEach(product => {
        const row = createProductRow(product);
        tbody.appendChild(row);
    });
}

// Create Product Row
function createProductRow(product) {
    const row = document.createElement('tr');
    
    row.innerHTML = `
        <td>
            <img src="${product.image}" alt="${product.name}" class="product-image-small">
        </td>
        <td>
            <div class="product-name-cell">
                <div class="product-name-en">${product.name}</div>
                <div class="product-name-ar">${product.nameAr}</div>
            </div>
        </td>
        <td>${product.category}</td>
        <td>${product.price} SAR</td>
        <td>
            ${product.discount > 0 ? `<span class="badge badge-discount">-${product.discount}%</span>` : ''}
        </td>
        <td>
            ${product.isFlashSale ? `<span class="badge badge-flash">🔥 نشط</span>` : ''}
        </td>
        <td>
            ${product.isFeatured ? `<span class="badge badge-featured">⭐ مميز</span>` : ''}
        </td>
        <td>
            <div class="action-buttons">
                <button class="action-btn edit-btn" onclick="editProduct('${product.id}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn delete-btn" onclick="deleteProduct('${product.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </td>
    `;
    
    return row;
}

// Show Add Product Modal
function showAddProductModal() {
    editingProductId = null;
    document.getElementById('modalTitle').textContent = 'إضافة منتج جديد';
    document.getElementById('productImage').required = true;
    resetProductForm();
    showProductModal();
}

// Show Edit Product Modal
function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    editingProductId = productId;
    document.getElementById('modalTitle').textContent = 'تعديل المنتج';
    fillProductForm(product);
    showProductModal();
}

// Show Product Modal
function showProductModal() {
    document.getElementById('productModal').classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Hide Product Modal
function hideProductModal() {
    document.getElementById('productModal').classList.remove('show');
    document.body.style.overflow = 'auto';
    resetProductForm();
}

// Reset Product Form
function resetProductForm() {
    document.getElementById('productForm').reset();
    document.getElementById('flashSaleEndGroup').style.display = 'none';
    document.getElementById('imagePreview').style.display = 'none';
    document.getElementById('previewImg').src = '';
}

// Fill Product Form
function fillProductForm(product) {
    document.getElementById('productName').value = product.name;
    document.getElementById('productNameAr').value = product.nameAr;
    document.getElementById('productDescription').value = product.description;
    document.getElementById('productDescriptionAr').value = product.descriptionAr;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productDiscount').value = product.discount;
    document.getElementById('productCategory').value = product.category;
    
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
}

// Handle Product Form Submit
function handleProductSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const mainImageFile = document.getElementById('productImage').files[0];
    const existingProduct = editingProductId ? products.find(p => p.id === editingProductId) : null;
    
    // Create promises for all file reads
    const filePromises = [];
    
    // Main image promise
    const mainImagePromise = new Promise((resolve) => {
        if (mainImageFile) {
            const reader = new FileReader();
            reader.onload = (event) => resolve(event.target.result);
            reader.readAsDataURL(mainImageFile);
        } else {
            resolve(existingProduct ? existingProduct.image : null);
        }
    });
    filePromises.push(mainImagePromise);

    // Additional images promises
    const additionalImagesPromises = [];
    for (let i = 1; i <= 4; i++) {
        const fileInput = document.getElementById(`additionalImage${i}`);
        if (fileInput && fileInput.files[0]) {
            const promise = new Promise((resolve) => {
                const reader = new FileReader();
                reader.onload = (event) => resolve(event.target.result);
                reader.readAsDataURL(fileInput.files[0]);
            });
            additionalImagesPromises.push(promise);
        } else if (existingProduct && existingProduct.additionalImages && existingProduct.additionalImages[i - 1]) {
            // Keep existing image if no new one is uploaded
            additionalImagesPromises.push(Promise.resolve(existingProduct.additionalImages[i - 1]));
        }
    }

    // Wait for all images to be processed
    Promise.all([mainImagePromise, Promise.all(additionalImagesPromises)]).then(([mainImageDataUrl, additionalImagesDataUrls]) => {
        if (!mainImageDataUrl) {
            alert('يرجى اختيار صورة رئيسية للمنتج');
            return;
        }
        saveProductData(form, mainImageDataUrl, additionalImagesDataUrls.filter(url => url)); // Filter out nulls
    }).catch(error => {
        console.error("Error reading image files:", error);
        alert("حدث خطأ أثناء معالجة الصور.");
    });
}

// Save product data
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
    
    // Validate required fields
    if (!productData.name || !productData.nameAr || !productData.description || 
        !productData.descriptionAr || !productData.price || !productData.affiliateLink) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return;
    }
    
    // Validate affiliate link URL
    if (!isValidUrl(productData.affiliateLink)) {
        alert('يرجى إدخال رابط أفلييت صحيح');
        return;
    }
    
    if (editingProductId) {
        // Update existing product
        const productIndex = products.findIndex(p => p.id === editingProductId);
        if (productIndex !== -1) {
            products[productIndex] = { ...products[productIndex], ...productData };
        }
    } else {
        // Add new product
        const newProduct = {
            id: Date.now().toString(),
            ...productData
        };
        products.push(newProduct);
    }
    
    saveProducts();
    renderProductsTable();
    hideProductModal();
    
    // Show success message
    showNotification(editingProductId ? 'تم تحديث المنتج بنجاح' : 'تم إضافة المنتج بنجاح', 'success');
}

// Delete Product
function deleteProduct(productId) {
    if (confirm('هل تريد حذف هذا المنتج؟')) {
        products = products.filter(p => p.id !== productId);
        saveProducts();
        renderProductsTable();
        showNotification('تم حذف المنتج بنجاح', 'success');
    }
}

// Validate URL
function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

// Show Notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Export functions for global access
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;

// Handle image preview
document.getElementById('productImage').addEventListener('input', function(e) {
    const url = e.target.value;
    if (isValidUrl(url)) {
        // You could add image preview functionality here
        console.log('Valid image URL:', url);
    }
});

// Auto-save form data (draft functionality)
function setupAutoSave() {
    const form = document.getElementById('productForm');
    const inputs = form.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            const formData = new FormData(form);
            const draftData = {};
            for (let [key, value] of formData.entries()) {
                draftData[key] = value;
            }
            localStorage.setItem('product_draft', JSON.stringify(draftData));
        });
    });
}

// Load draft data
function loadDraft() {
    const draft = localStorage.getItem('product_draft');
    if (draft && !editingProductId) {
        const draftData = JSON.parse(draft);
        Object.keys(draftData).forEach(key => {
            const input = document.querySelector(`[name="${key}"]`);
            if (input) {
                if (input.type === 'checkbox') {
                    input.checked = draftData[key] === 'on';
                } else {
                    input.value = draftData[key];
                }
            }
        });
    }
}

// Clear draft
function clearDraft() {
    localStorage.removeItem('product_draft');
}

// Setup auto-save when modal is shown
document.getElementById('addProductBtn').addEventListener('click', function() {
    setTimeout(setupAutoSave, 100);
    setTimeout(loadDraft, 100);
});

// Clear draft when form is submitted or cancelled
document.getElementById('productForm').addEventListener('submit', clearDraft);
document.getElementById('cancelBtn').addEventListener('click', clearDraft);

// Handle image upload and preview
function handleImageUpload(e) {
    const file = e.target.files[0];
    if (file) {
        // Validate file type
        if (!file.type.startsWith('image/')) {
            alert('يرجى اختيار ملف صورة صحيح');
            e.target.value = '';
            return;
        }
        
        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('حجم الصورة كبير جداً. يرجى اختيار صورة أقل من 5 ميجابايت');
            e.target.value = '';
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('imagePreview').style.display = 'block';
            document.getElementById('previewImg').src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

// Remove image preview
function removeImagePreview() {
    document.getElementById('productImage').value = '';
    document.getElementById('imagePreview').style.display = 'none';
    document.getElementById('previewImg').src = '';
    
    // Make image required again if adding new product
    if (!editingProductId) {
        document.getElementById('productImage').required = true;
    }
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + S to save (when modal is open)
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        const modal = document.getElementById('productModal');
        if (modal.classList.contains('show')) {
            e.preventDefault();
            document.getElementById('productForm').dispatchEvent(new Event('submit'));
        }
    }
    
    // Escape to close modal
    if (e.key === 'Escape') {
        const modal = document.getElementById('productModal');
        if (modal.classList.contains('show')) {
            hideProductModal();
        }
    }
});

// Table sorting functionality
function setupTableSorting() {
    const headers = document.querySelectorAll('.admin-table th');
    headers.forEach((header, index) => {
        if (index < headers.length - 1) { // Don't make actions column sortable
            header.style.cursor = 'pointer';
            header.addEventListener('click', () => sortTable(index));
        }
    });
}

function sortTable(columnIndex) {
    // Implementation for table sorting
    // This would sort the products array and re-render the table
    console.log('Sorting by column:', columnIndex);
}

// Initialize table sorting after products are loaded
setTimeout(setupTableSorting, 1000);