document.addEventListener('DOMContentLoaded', function() {
    let currentProduct = null;
    let currentLanguage = 'ar';
    let currentCurrency = 'SAR';

    // --- دالة رئيسية لتحميل وعرض المنتج ---
    function initializeProductPage() {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');

        if (!productId) {
            showError("خطأ: معرف المنتج غير موجود في الرابط.");
            return;
        }

        // جلب المنتجات مباشرة من localStorage
        const savedProducts = localStorage.getItem('products');
        if (!savedProducts) {
            showError("خطأ: لا يمكن تحميل قائمة المنتجات. يرجى زيارة الصفحة الرئيسية أولاً.");
            return;
        }

        const allProducts = JSON.parse(savedProducts);
        currentProduct = allProducts.find(p => p.id === productId);

        if (!currentProduct) {
            showError(`خطأ: المنتج بالمعرف "${productId}" غير موجود.`);
            return;
        }

        displayProductDetails();
        setupEventListeners();
    }

    // --- دالة لعرض تفاصيل المنتج على الصفحة ---
    function displayProductDetails() {
        const name = currentLanguage === 'ar' ? currentProduct.nameAr : currentProduct.name;
        const description = currentLanguage === 'ar' ? currentProduct.descriptionAr : currentProduct.description;

        // تحديث عنوان الصفحة
        document.title = `${name} - GulfMart`;
        document.getElementById('productTitle').textContent = document.title;

        // تحديث مسار التنقل (Breadcrumb)
        document.getElementById('categoryBreadcrumb').textContent = currentProduct.category;
        document.getElementById('productBreadcrumb').textContent = name;

        // تحديث اسم المنتج
        document.getElementById('productName').textContent = name;

        // تحديث الصور
        document.getElementById('mainProductImage').src = currentProduct.image;
        const thumbnails = document.querySelectorAll('.thumbnail img');
        thumbnails.forEach((thumb, index) => {
            if (index === 0) {
                thumb.src = currentProduct.image;
            } else if (currentProduct.additionalImages && currentProduct.additionalImages[index - 1]) {
                thumb.src = currentProduct.additionalImages[index - 1];
            } else {
                thumb.parentElement.style.display = 'none'; // إخفاء الصور المصغرة غير الموجودة
            }
        });

        // تحديث السعر
        updatePriceDisplay();

        // تحديث زر "اشترِ الآن" (الحل الأساسي)
        const buyBtn = document.getElementById('buyNowBtn');
        if (buyBtn) {
            buyBtn.href = currentProduct.affiliateLink;
        }

        // تحديث الوصف
        document.getElementById('productDescription').innerHTML = `<p>${description}</p>`;
        
        // تحديث حالة زر المفضلة
        updateWishlistStatus();
    }

    // --- دوال مساعدة ---
    function updatePriceDisplay() {
        let basePrice = currentProduct.price;
        let discountedPrice = Math.round(basePrice - (basePrice * currentProduct.discount / 100));

        if (currentCurrency === 'AED') {
            basePrice = Math.round(basePrice * 0.98);
            discountedPrice = Math.round(discountedPrice * 0.98);
        }

        document.getElementById('currentPrice').textContent = `${discountedPrice} ${currentCurrency}`;

        if (currentProduct.discount > 0) {
            const originalPriceEl = document.getElementById('originalPrice');
            const savingsAmountEl = document.getElementById('savingsAmount');
            originalPriceEl.textContent = `${basePrice} ${currentCurrency}`;
            savingsAmountEl.textContent = `وفر ${basePrice - discountedPrice} ${currentCurrency}`;
            originalPriceEl.style.display = 'inline';
            savingsAmountEl.style.display = 'inline';
        }
    }
    
    function updateWishlistStatus() {
        const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
        const btn = document.querySelector('.wishlist-btn');
        const icon = btn.querySelector('i');
        const text = btn.querySelector('span');

        if (wishlist.includes(currentProduct.id)) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            text.textContent = 'في المفضلة';
            btn.classList.add('active');
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            text.textContent = 'إضافة للمفضلة';
            btn.classList.remove('active');
        }
    }

    function toggleWishlist() {
        let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
        if (wishlist.includes(currentProduct.id)) {
            wishlist = wishlist.filter(id => id !== currentProduct.id);
        } else {
            wishlist.push(currentProduct.id);
        }
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        updateWishlistStatus();
    }

     function setupEventListeners() {
        document.querySelector('.wishlist-btn').addEventListener('click', toggleWishlist);
        
        // ربط الأحداث للصور المصغرة
        document.querySelectorAll('.thumbnail').forEach((thumb, index) => {
            thumb.addEventListener('click', () => changeMainImage(thumb, index));
        });
    }

    // --- دالة جديدة لتغيير الصورة الرئيسية ---
    function changeMainImage(clickedThumb, index) {
        // تحديث الصورة الرئيسية
        const mainImage = document.getElementById('mainProductImage');
        mainImage.src = clickedThumb.querySelector('img').src;

        // تحديث الحالة النشطة للصور المصغرة
        document.querySelectorAll('.thumbnail').forEach(thumb => thumb.classList.remove('active'));
        clickedThumb.classList.add('active');
    }

    function showError(message) {
        console.error(message);
        document.body.innerHTML = `<div style="text-align: center; padding: 50px; font-family: 'Noto Sans Arabic', sans-serif;"><h1>حدث خطأ</h1><p>${message}</p><a href="index.html">العودة إلى الصفحة الرئيسية</a></div>`;
    }

    // --- بدء تشغيل الصفحة ---
    initializeProductPage();
});