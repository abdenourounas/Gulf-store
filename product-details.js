// Product Details Page JavaScript

let currentProduct = null;
let currentImageIndex = 0;
let currentLanguage = 'ar';
let currentCurrency = 'SAR';

// Sample product images for demonstration
const sampleImages = [
    'https://images.pexels.com/photos/3394659/pexels-photo-3394659.jpeg',
    'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg',
    'https://images.pexels.com/photos/1649772/pexels-photo-1649772.jpeg',
    'https://images.pexels.com/photos/1649773/pexels-photo-1649773.jpeg'
];

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    loadProductDetails();
    setupEventListeners();
    loadRelatedProducts();
});

// Setup event listeners
function setupEventListeners() {
    // Language toggle
    document.getElementById('languageToggle').addEventListener('click', toggleLanguage);
    
    // Currency and country selectors
    document.getElementById('countrySelect').addEventListener('change', function(e) {
        if (e.target.value === 'Saudi Arabia') {
            currentCurrency = 'SAR';
            document.getElementById('currencySelect').value = 'SAR';
        } else {
            currentCurrency = 'AED';
            document.getElementById('currencySelect').value = 'AED';
        }
        updatePriceDisplay();
    });
    
    document.getElementById('currencySelect').addEventListener('change', function(e) {
        currentCurrency = e.target.value;
        updatePriceDisplay();
    });
}

// Load product details from URL parameter
function loadProductDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) {
        // Redirect to home if no product ID
        window.location.href = 'index.html';
        return;
    }
    
    // Load products from localStorage
    const savedProducts = localStorage.getItem('products');
    let products = [];
    
    if (savedProducts) {
        products = JSON.parse(savedProducts);
    } else {
        // Use sample products if no saved products
        products = sampleProducts || [];
    }
    
    // Find the product
    currentProduct = products.find(p => p.id === productId);
    
    if (!currentProduct) {
        // Redirect to home if product not found
        window.location.href = 'index.html';
        return;
    }
    
    // Display product details
    displayProductDetails();
}

// Display product details
function displayProductDetails() {
    if (!currentProduct) return;
    
    const name = currentLanguage === 'ar' ? currentProduct.nameAr : currentProduct.name;
    const description = currentLanguage === 'ar' ? currentProduct.descriptionAr : currentProduct.description;
    
    // Update page title and meta
    document.title = `${name} - GulfMart`;
    document.getElementById('productTitle').textContent = `${name} - GulfMart`;
    
    // Update breadcrumb
    document.getElementById('categoryBreadcrumb').textContent = currentProduct.category;
    document.getElementById('productBreadcrumb').textContent = name;
    
    // Update product name
    document.getElementById('productName').textContent = name;
    
    // Update images
    setupProductImages();
    
    // Update price
    updatePriceDisplay();
    
    // Update badges
    updateBadges();
    
    // Update buy button
    document.getElementById('buyNowBtn').href = currentProduct.affiliateLink;
    
    // Update description
    document.getElementById('productDescription').innerHTML = `
        <p>${description}</p>
        <h4>مميزات إضافية:</h4>
        <ul>
            <li>✅ منتج أصلي 100%</li>
            <li>✅ ضمان الجودة</li>
            <li>✅ دعم فني متخصص</li>
            <li>✅ توصيل سريع وآمن</li>
        </ul>
    `;
    
    // Update specifications based on category
    updateSpecifications();
}

// Setup product images
function setupProductImages() {
    const mainImage = document.getElementById('mainProductImage');
    const thumbnails = document.querySelectorAll('.thumbnail img');
    
    // Use product image for main image
    mainImage.src = currentProduct.image;
    mainImage.alt = currentLanguage === 'ar' ? currentProduct.nameAr : currentProduct.name;
    
    // Setup thumbnail images (using sample images for demo)
    thumbnails.forEach((thumb, index) => {
        if (index === 0) {
            thumb.src = currentProduct.image;
        } else {
            thumb.src = sampleImages[index] || currentProduct.image;
        }
    });
}

// Change main image
function changeMainImage(index) {
    const mainImage = document.getElementById('mainProductImage');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    // Remove active class from all thumbnails
    thumbnails.forEach(thumb => thumb.classList.remove('active'));
    
    // Add active class to selected thumbnail
    thumbnails[index].classList.add('active');
    
    // Update main image
    if (index === 0) {
        mainImage.src = currentProduct.image;
    } else {
        mainImage.src = sampleImages[index] || currentProduct.image;
    }
    
    currentImageIndex = index;
}

// Update price display
function updatePriceDisplay() {
    if (!currentProduct) return;
    
    const discountedPrice = calculateDiscountedPrice(currentProduct.price, currentProduct.discount);
    
    document.getElementById('currentPrice').textContent = `${discountedPrice} ${currentCurrency}`;
    
    if (currentProduct.discount > 0) {
        document.getElementById('originalPrice').textContent = `${currentProduct.price} ${currentCurrency}`;
        document.getElementById('originalPrice').style.display = 'inline';
        
        const savings = currentProduct.price - discountedPrice;
        document.getElementById('savingsAmount').textContent = `وفر ${savings} ${currentCurrency}`;
        document.getElementById('savingsAmount').style.display = 'inline';
    } else {
        document.getElementById('originalPrice').style.display = 'none';
        document.getElementById('savingsAmount').style.display = 'none';
    }
}

// Update badges
function updateBadges() {
    if (!currentProduct) return;
    
    // Discount badge
    if (currentProduct.discount > 0) {
        document.getElementById('discountBadge').textContent = `-${currentProduct.discount}% خصم`;
        document.getElementById('discountBadge').style.display = 'block';
    }
    
    // Flash sale badge
    if (currentProduct.isFlashSale) {
        document.getElementById('flashSaleBadge').style.display = 'block';
    }
    
    // Featured badge
    if (currentProduct.isFeatured) {
        document.getElementById('featuredBadge').style.display = 'block';
    }
}

// Update specifications based on category
function updateSpecifications() {
    if (!currentProduct) return;
    
    const specs = getSpecificationsByCategory(currentProduct.category);
    
    document.getElementById('specBrand').textContent = specs.brand;
    document.getElementById('specModel').textContent = specs.model;
    document.getElementById('specColor').textContent = specs.color;
    document.getElementById('specDimensions').textContent = specs.dimensions;
    document.getElementById('specWeight').textContent = specs.weight;
    document.getElementById('specOrigin').textContent = specs.origin;
}

// Get specifications by category
function getSpecificationsByCategory(category) {
    const specifications = {
        'Electronics': {
            brand: 'Premium Brand',
            model: 'Model 2024',
            color: 'أسود، أبيض، رمادي',
            dimensions: '15 × 10 × 5 سم',
            weight: '250 جرام',
            origin: 'الصين'
        },
        'Fashion': {
            brand: 'Fashion House',
            model: 'Collection 2024',
            color: 'متعدد الألوان',
            dimensions: 'مقاسات متعددة',
            weight: '300 جرام',
            origin: 'تركيا'
        },
        'Beauty': {
            brand: 'Beauty Pro',
            model: 'Premium Series',
            color: 'طبيعي',
            dimensions: '5 × 5 × 10 سم',
            weight: '150 جرام',
            origin: 'كوريا الجنوبية'
        },
        'Sports': {
            brand: 'SportMax',
            model: 'Pro 2024',
            color: 'أزرق، أحمر، أسود',
            dimensions: '30 × 20 × 10 سم',
            weight: '500 جرام',
            origin: 'ألمانيا'
        },
        'Home & Kitchen': {
            brand: 'HomeStyle',
            model: 'Kitchen Pro',
            color: 'ستانلس ستيل',
            dimensions: '25 × 15 × 20 سم',
            weight: '1.2 كيلو',
            origin: 'إيطاليا'
        }
    };
    
    return specifications[category] || specifications['Electronics'];
}

// Show tab content
function showTab(tabName) {
    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab content
    document.getElementById(tabName).classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
}

// Toggle wishlist
function toggleWishlist() {
    const btn = document.querySelector('.wishlist-btn');
    const icon = btn.querySelector('i');
    const text = btn.querySelector('span');
    
    if (icon.classList.contains('far')) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        text.textContent = 'تمت الإضافة للمفضلة';
        btn.style.color = '#EF4444';
        
        // Save to localStorage
        let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
        if (!wishlist.includes(currentProduct.id)) {
            wishlist.push(currentProduct.id);
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
        }
    } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        text.textContent = 'إضافة للمفضلة';
        btn.style.color = '';
        
        // Remove from localStorage
        let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
        wishlist = wishlist.filter(id => id !== currentProduct.id);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
    }
}

// تحديث حالة المفضلة
function updateWishlistStatus(productId) {
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    const heartBtn = document.querySelector('.wishlist-btn');
    
    if (heartBtn) {
        if (wishlist.includes(productId)) {
            heartBtn.innerHTML = '❤️ في المفضلة';
            heartBtn.style.background = '#e74c3c';
        } else {
            heartBtn.innerHTML = '🤍 إضافة للمفضلة';
            heartBtn.style.background = '#34495e';
        }
    }
}

// Load related products
function loadRelatedProducts() {
    if (!currentProduct) return;
    
    const savedProducts = localStorage.getItem('products');
    let products = savedProducts ? JSON.parse(savedProducts) : (sampleProducts || []);
    
    // Filter products by same category, excluding current product
    const relatedProducts = products
        .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
        .slice(0, 4); // Show only 4 related products
    
    const container = document.getElementById('relatedProductsGrid');
    container.innerHTML = '';
    
    relatedProducts.forEach(product => {
        const productCard = createProductCard(product);
        container.appendChild(productCard);
    });
}

// Toggle language
function toggleLanguage() {
    currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
    
    const html = document.documentElement;
    const languageToggle = document.getElementById('languageToggle');
    
    if (currentLanguage === 'ar') {
        html.setAttribute('lang', 'ar');
        html.setAttribute('dir', 'rtl');
        languageToggle.innerHTML = '<i class="fas fa-globe"></i><span>English</span>';
    } else {
        html.setAttribute('lang', 'en');
        html.setAttribute('dir', 'ltr');
        languageToggle.innerHTML = '<i class="fas fa-globe"></i><span>العربية</span>';
    }
    
    // Reload product details with new language
    displayProductDetails();
    loadRelatedProducts();
}

// Utility functions
function calculateDiscountedPrice(price, discount) {
    return Math.round(price - (price * discount / 100));
}

function formatPrice(price) {
    return `${price} ${currentCurrency}`;
}

// Check if product is in wishlist on page load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        if (currentProduct) {
            const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
            if (wishlist.includes(currentProduct.id)) {
                const btn = document.querySelector('.wishlist-btn');
                const icon = btn.querySelector('i');
                const text = btn.querySelector('span');
                
                icon.classList.remove('far');
                icon.classList.add('fas');
                text.textContent = 'تمت الإضافة للمفضلة';
                btn.style.color = '#EF4444';
            }
        }
    }, 500);
});