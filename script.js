// ===================================
//          GLOBAL VARIABLES
// ===================================
let currentLanguage = 'ar';
let currentCurrency = 'SAR';
let currentCountry = 'Saudi Arabia';
let products = [];
let flashSaleProducts = [];
let currentSlideIndex = 0;
let slideInterval;

// ===================================
//          SAMPLE DATA
// ===================================
const sampleProducts = [
    {
        id: '1', name: 'Wireless Bluetooth Headphones', nameAr: 'سماعات بلوتوث لاسلكية',
        description: 'Premium wireless headphones with noise cancellation', descriptionAr: 'سماعات لاسلكية فاخرة مع إلغاء الضوضاء النشط وبطارية تدوم 30 ساعة',
        price: 299, discount: 20, image: 'https://images.pexels.com/photos/3394659/pexels-photo-3394659.jpeg',
        additionalImages: [], affiliateLink: 'https://s.click.aliexpress.com/e/_DkMNLTL', category: 'Electronics',
        isFlashSale: true, isFeatured: true, flashSaleEnd: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '2', name: 'Smart Fitness Watch', nameAr: 'ساعة ذكية للرياضة',
        description: 'Advanced fitness tracker with heart rate monitor and GPS', descriptionAr: 'متتبع لياقة متطور مع مراقب نبضات، GPS، وبطارية تدوم 7 أيام',
        price: 599, discount: 15, image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg',
        affiliateLink: 'https://s.click.aliexpress.com/e/_DdHJKmN', category: 'Sports', isFlashSale: false, isFeatured: true
    },
    {
        id: '3', name: 'Elegant Designer Dress', nameAr: 'فستان أنيق من تصميم مميز',
        description: 'Elegant evening dress made from premium fabric', descriptionAr: 'فستان مسائي أنيق من قماش فاخر، مثالي للمناسبات الخاصة',
        price: 450, discount: 25, image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg',
        affiliateLink: 'https://s.click.aliexpress.com/e/_DeFGHiJ', category: 'Fashion', isFlashSale: true, isFeatured: false,
        flashSaleEnd: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '4', name: 'Luxury Skincare Set', nameAr: 'مجموعة العناية بالبشرة الفاخرة',
        description: 'Complete skincare routine with natural ingredients', descriptionAr: 'روتين عناية كامل من 5 خطوات بمكونات طبيعية وتركيبة مضادة للشيخوخة',
        price: 199, discount: 30, image: 'https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg',
        affiliateLink: 'https://s.click.aliexpress.com/e/_DcABCdE', category: 'Beauty', isFlashSale: false, isFeatured: false
    },
    {
        id: '5', name: 'Modern Coffee Maker', nameAr: 'آلة صنع القهوة العصرية',
        description: 'Professional coffee maker with programmable timer', descriptionAr: 'آلة قهوة احترافية مع مؤقت قابل للبرمجة وإبريق حراري',
        price: 799, discount: 10, image: 'https://images.pexels.com/photos/4226796/pexels-photo-4226796.jpeg',
        affiliateLink: 'https://s.click.aliexpress.com/e/_DfGHiJkL', category: 'Home & Kitchen', isFlashSale: false, isFeatured: false
    }
    
];

const translations = {
    ar: { 'search': 'البحث عن المنتجات...', 'allProducts': 'جميع المنتجات', 'flashSales': 'عروض فلاش', 'shopNow': 'تسوق الآن', 'hours': 'ساعة', 'minutes': 'دقيقة', 'seconds': 'ثانية' },
    en: { 'search': 'Search products...', 'allProducts': 'All Products', 'flashSales': 'Flash Sales', 'shopNow': 'Shop Now', 'hours': 'Hours', 'minutes': 'Minutes', 'seconds': 'Seconds' }
};

// ===================================
//          INITIALIZATION
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    loadProducts();
    initSlider();
    setupEventListeners();
    updateLanguageUI();
    renderProducts();
    setupFlashSales();
    document.body.classList.add('loaded');
}

// ===================================
//          SLIDER FUNCTIONS
// ===================================
function initSlider() {
    const slides = document.querySelectorAll('.hero-slider .slide');
    const dotsContainer = document.querySelector('.slider-dots');
    if (!slides.length || !dotsContainer) return;

    dotsContainer.innerHTML = '';
    slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.classList.add('dot');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    updateSlideUI();
    startSlideShow();
}


function updateSlideUI() {
    const slides = document.querySelectorAll('.hero-slider .slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    if (slides.length === 0) return;

    slides.forEach((slide, index) => slide.classList.toggle('active', index === currentSlideIndex));
    dots.forEach((dot, index) => dot.classList.toggle('active', index === currentSlideIndex));
}

function changeSlide(direction) {
    const slides = document.querySelectorAll('.hero-slider .slide');
    if (slides.length === 0) return;
    currentSlideIndex = (currentSlideIndex + direction + slides.length) % slides.length;
    updateSlideUI();
}

function goToSlide(index) {
    currentSlideIndex = index;
    updateSlideUI();
    resetSlideInterval();
}

function startSlideShow() {
    clearInterval(slideInterval);
    slideInterval = setInterval(() => changeSlide(1), 5000);
}

function resetSlideInterval() {
    startSlideShow();
}

// ===================================
//          DATA & UI FUNCTIONS
// ===================================
function t(key) {
    return translations[currentLanguage][key] || key;
}

function formatPrice(price) {
    let convertedPrice = (currentCurrency === 'AED') ? Math.round(price * 0.98) : price;
    return `${convertedPrice} ${currentCurrency}`;
}

function calculateDiscountedPrice(price, discount) {
    const discounted = Math.round(price - (price * discount / 100));
    return (currentCurrency === 'AED') ? Math.round(discounted * 0.98) : discounted;
}

function loadProducts() {
    const savedProducts = localStorage.getItem('products');
    products = savedProducts ? JSON.parse(savedProducts) : sampleProducts;
    if (!savedProducts || JSON.parse(savedProducts).length === 0) {
        localStorage.setItem('products', JSON.stringify(sampleProducts));
    }
    window.products = products;
    flashSaleProducts = products.filter(p => p.isFlashSale);
}

function setupEventListeners() {
    document.getElementById('languageToggle').addEventListener('click', toggleLanguage);
    
    document.getElementById('countrySelect').addEventListener('change', function(e) {
        currentCountry = e.target.value;
        currentCurrency = (currentCountry === 'Saudi Arabia') ? 'SAR' : 'AED';
        document.getElementById('currencySelect').value = currentCurrency;
        renderProducts();
    });
    
    document.getElementById('currencySelect').addEventListener('change', function(e) {
        currentCurrency = e.target.value;
        renderProducts();
    });
    
    document.getElementById('mobileMenuToggle').addEventListener('click', function() {
        document.getElementById('categories').classList.toggle('show');
    });
    
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            filterProducts(this.dataset.category);
        });
    });
    
    let searchTimeout;
    document.getElementById('searchInput').addEventListener('input', function(e) {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => searchProducts(e.target.value), 300);
    });
}

function toggleLanguage() {
    currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
    updateLanguageUI();
    renderProducts();
}
    // Mobile Menu Toggle
    document.getElementById('mobileMenuToggle').addEventListener('click', function() {
        const categories = document.getElementById('categories');
        categories.classList.toggle('show');
    });
// Smooth Scrolling for Internal Links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}
// Lazy Loading for Images
function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}
// Performance Optimization
function optimizePerformance() {
    // Debounce search input
    let searchTimeout;
    const searchInput = document.getElementById('searchInput');
    
    searchInput.addEventListener('input', function(e) {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            searchProducts(e.target.value);
        }, 300);
    });
}

// Error Handling
function handleErrors() {
    window.addEventListener('error', function(e) {
        console.error('JavaScript Error:', e.error);
        // You can implement error reporting here
    });
    
    // Handle image loading errors
    document.addEventListener('error', function(e) {
        if (e.target.tagName === 'IMG') {
            e.target.src = 'https://via.placeholder.com/300x200?text=Image+Not+Found';
        }
    }, true);
}

// Initialize Application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initApp();
    setupNewsletter();
    setupSmoothScrolling();
    setupLazyLoading();
    optimizePerformance();
    handleErrors();
    
    // Add loading animation
    document.body.classList.add('loaded');
});

// Service Worker Registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}
// Show all products function
function showAllProducts() {
    document.getElementById('allProductsSection').style.display = 'block';
    document.querySelector('.featured-products').style.display = 'none';
    renderProductsGrid(products, 'allProductsGrid');
    
    // Update section title based on language
    const allProductsTitle = document.querySelector('#allProductsSection .section-title');
    allProductsTitle.textContent = currentLanguage === 'ar' ? 'جميع المنتجات' : 'All Products';
    
    // Scroll to section
    document.getElementById('allProductsSection').scrollIntoView({ behavior: 'smooth' });
}

// Show featured products function
function showFeaturedProducts() {
    document.getElementById('allProductsSection').style.display = 'none';
    document.querySelector('.featured-products').style.display = 'block';
    renderProducts(); // This will show featured products
    
    // Scroll to section
    document.querySelector('.featured-products').scrollIntoView({ behavior: 'smooth' });
}
// Load Products from localStorage or use sample data
function loadProducts() {
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
        products = JSON.parse(savedProducts);
    } else {
        products = sampleProducts;
        localStorage.setItem('products', JSON.stringify(products));
    }
    
    flashSaleProducts = products.filter(p => p.isFlashSale);
}

function updateLanguageUI() {
    const html = document.documentElement;
    html.lang = currentLanguage;
    html.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    
    document.getElementById('languageToggle').innerHTML = (currentLanguage === 'ar') 
        ? '<i class="fas fa-globe"></i><span>English</span>' 
        : '<i class="fas fa-globe"></i><span>العربية</span>';
        
    document.getElementById('searchInput').placeholder = t('search');
    
    const productsTitle = document.querySelector('.products-section .section-title');
    if (productsTitle) {
        productsTitle.textContent = t('allProducts');
    }
    
    const flashSalesTitle = document.querySelector('#flashSalesSection .section-title');
    if (flashSalesTitle) {
        flashSalesTitle.textContent = t('flashSales');
    }
}

function renderProducts() {
    // عرض جميع المنتجات مباشرة في الشبكة الرئيسية
    renderProductsGrid(products, 'productsGrid');
    
    const flashSalesSection = document.getElementById('flashSalesSection');
    if (flashSaleProducts.length > 0) {
        flashSalesSection.style.display = 'block';
        renderProductsGrid(flashSaleProducts, 'flashSalesGrid');
    } else {
        flashSalesSection.style.display = 'none';
    }
}

function renderProductsGrid(productList, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const fragment = document.createDocumentFragment();
    productList.forEach(product => {
        fragment.appendChild(createProductCard(product));
    });

    container.innerHTML = '';
    container.appendChild(fragment);
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.addEventListener('click', () => {
        window.location.href = `product-details.html?id=${product.id}`;
    });

    const name = currentLanguage === 'ar' ? product.nameAr : product.name;
    const discountedPrice = calculateDiscountedPrice(product.price, product.discount);
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${name}" loading="lazy">
            ${product.discount > 0 ? `<div class="discount-badge">-${product.discount}%</div>` : ''}
        </div>
        <div class="product-content">
            <h3 class="product-title">${name}</h3>
            <div class="product-price">
                <span class="current-price">${formatPrice(discountedPrice)}</span>
                ${product.discount > 0 ? `<span class="original-price">${formatPrice(product.price)}</span>` : ''}
            </div>
        </div>
    `;
    return card;
}

function filterProducts(category) {
    const filtered = (category === 'all') ? products : products.filter(p => p.category === category);
    renderProductsGrid(filtered, 'productsGrid');
    
    document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
    const activeButton = document.querySelector(`.category-btn[data-category="${category}"]`);
    if (activeButton) {
        activeButton.classList.add('active');
    }
}

function searchProducts(query) {
    if (!query.trim()) {
        renderProducts();
        return;
    }
    const lowerQuery = query.toLowerCase();
    const filtered = products.filter(p => {
        const name = (currentLanguage === 'ar' ? p.nameAr : p.name).toLowerCase();
        return name.includes(lowerQuery) || p.category.toLowerCase().includes(lowerQuery);
    });
    renderProductsGrid(filtered, 'productsGrid');
}

function setupFlashSales() {
    if (flashSaleProducts.length === 0) return;
    
    const firstFlashSale = flashSaleProducts[0];
    if (!firstFlashSale.flashSaleEnd) return;
    
    const endDate = new Date(firstFlashSale.flashSaleEnd);
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = endDate.getTime() - now;
        
        if (distance > 0) {
            const hours = Math.floor(distance / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            document.getElementById('hours').textContent = String(hours).padStart(2, '0');
            document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
            document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        } else {
            // Flash sale ended
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            
            // Remove flash sale status
            flashSaleProducts.forEach(product => {
                product.isFlashSale = false;
                delete product.flashSaleEnd;
            });
            
            // Update localStorage
            localStorage.setItem('products', JSON.stringify(products));
            
            // Hide flash sales section
            document.getElementById('flashSalesSection').style.display = 'none';
        }
    }
    
    // Update countdown every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ===================================
//          GLOBAL EXPORTS
// ===================================
window.changeSlide = changeSlide;
window.filterProducts = filterProducts;
