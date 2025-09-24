// Global Variables
let currentLanguage = 'ar';
let currentCurrency = 'SAR';
let currentCountry = 'Saudi Arabia';
let products = [];
let flashSaleProducts = [];

// Sample Products Data
const sampleProducts = [
    {
        id: '1',
        name: 'Wireless Bluetooth Headphones',
        nameAr: 'سماعات بلوتوث لاسلكية',
        description: 'Premium wireless headphones with noise cancellation',
        descriptionAr: 'سماعات لاسلكية فاخرة مع إلغاء الضوضاء النشط وبطارية تدوم 30 ساعة',
        price: 299,
        discount: 20,
        image: 'https://images.pexels.com/photos/3394659/pexels-photo-3394659.jpeg',
        additionalImages: [
            'https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg?auto=compress&cs=tinysrgb&w=500',
            'https://images.pexels.com/photos/3394652/pexels-photo-3394652.jpeg?auto=compress&cs=tinysrgb&w=500',
            'https://images.pexels.com/photos/3394653/pexels-photo-3394653.jpeg?auto=compress&cs=tinysrgb&w=500'
        ],
        affiliateLink: 'https://s.click.aliexpress.com/e/_DkMNLTL',
        category: 'Electronics',
        isFlashSale: true,
        isFeatured: true,
        flashSaleEnd: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '2',
        name: 'Smart Fitness Watch',
        nameAr: 'ساعة ذكية للرياضة',
        description: 'Advanced fitness tracker with heart rate monitor and GPS',
        descriptionAr: 'متتبع لياقة متطور مع مراقب نبضات، GPS، وبطارية تدوم 7 أيام',
        price: 599,
        discount: 15,
        image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg',
        affiliateLink: 'https://s.click.aliexpress.com/e/_DdHJKmN',
        category: 'Sports',
        isFlashSale: false,
        isFeatured: true
    },
    {
        id: '3',
        name: 'Elegant Designer Dress',
        nameAr: 'فستان أنيق من تصميم مميز',
        description: 'Elegant evening dress made from premium fabric',
        descriptionAr: 'فستان مسائي أنيق من قماش فاخر، مثالي للمناسبات الخاصة',
        price: 450,
        discount: 25,
        image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg',
        affiliateLink: 'https://s.click.aliexpress.com/e/_DeFGHiJ',
        category: 'Fashion',
        isFlashSale: true,
        isFeatured: false,
        flashSaleEnd: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '4',
        name: 'Luxury Skincare Set',
        nameAr: 'مجموعة العناية بالبشرة الفاخرة',
        description: 'Complete skincare routine with natural ingredients',
        descriptionAr: 'روتين عناية كامل من 5 خطوات بمكونات طبيعية وتركيبة مضادة للشيخوخة',
        price: 199,
        discount: 30,
        image: 'https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg',
        affiliateLink: 'https://s.click.aliexpress.com/e/_DcABCdE',
        category: 'Beauty',
        isFlashSale: false,
        isFeatured: false
    },
    {
        id: '5',
        name: 'Modern Coffee Maker',
        nameAr: 'آلة صنع القهوة العصرية',
        description: 'Professional coffee maker with programmable timer',
        descriptionAr: 'آلة قهوة احترافية مع مؤقت قابل للبرمجة وإبريق حراري',
        price: 799,
        discount: 10,
        image: 'https://images.pexels.com/photos/4226796/pexels-photo-4226796.jpeg',
        affiliateLink: 'https://s.click.aliexpress.com/e/_DfGHiJkL',
        category: 'Home & Kitchen',
        isFlashSale: false,
        isFeatured: false
    },
    {
        id: '6',
        name: 'Wireless Phone Charger',
        nameAr: 'شاحن هاتف لاسلكي',
        description: 'Fast wireless charging pad for all devices',
        descriptionAr: 'قاعدة شحن لاسلكي سريع متوافقة مع جميع الأجهزة المدعومة',
        price: 89,
        discount: 35,
        image: 'https://images.pexels.com/photos/4219654/pexels-photo-4219654.jpeg',
        affiliateLink: 'https://s.click.aliexpress.com/e/_DmNoPqR',
        category: 'Electronics',
        isFlashSale: false,
        isFeatured: true
    },
    {
        id: '7',
        name: 'Premium Yoga Mat',
        nameAr: 'سجادة يوغا فاخرة',
        description: 'Non-slip eco-friendly yoga mat with alignment lines',
        descriptionAr: 'سجادة يوغا صديقة للبيئة مع خطوط التوجيه وحزام حمل',
        price: 129,
        discount: 20,
        image: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg',
        affiliateLink: 'https://s.click.aliexpress.com/e/_DsTuVwX',
        category: 'Sports',
        isFlashSale: false,
        isFeatured: false
    },
    {
        id: '8',
        name: 'LED Desk Lamp',
        nameAr: 'مصباح مكتب LED',
        description: 'Adjustable LED desk lamp with USB charging port',
        descriptionAr: 'مصباح مكتب LED قابل للتعديل مع منفذ شحن USB وتحكم باللمس',
        price: 159,
        discount: 15,
        image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg',
        affiliateLink: 'https://s.click.aliexpress.com/e/_DyZaBcD',
        category: 'Home & Kitchen',
        isFlashSale: false,
        isFeatured: false
    }
];

// Translations
const translations = {
    ar: {
        'search': 'البحث عن المنتجات...',
        'buyNow': 'اشتر الآن',
        'flashSales': 'عروض فلاش',
        'endsIn': 'ينتهي في',
        'discount': 'خصم',
        'featuredProducts': 'منتجات مميزة',
        'exclusiveOffers': 'عروض حصرية',
        'shopNow': 'تسوق الآن',
        'bestDeals': 'أفضل العروض للسوق الخليجي',
        'hours': 'ساعة',
        'minutes': 'دقيقة',
        'seconds': 'ثانية'
    },
    en: {
        'search': 'Search products...',
        'buyNow': 'Buy Now',
        'flashSales': 'Flash Sales',
        'endsIn': 'Ends in',
        'discount': 'OFF',
        'featuredProducts': 'Featured Products',
        'exclusiveOffers': 'Exclusive Offers',
        'shopNow': 'Shop Now',
        'bestDeals': 'Best Deals for Gulf Markets',
        'hours': 'Hours',
        'minutes': 'Minutes',
        'seconds': 'Seconds'
    }
};

// Utility Functions
function t(key) {
    return translations[currentLanguage][key] || key;
}

function formatPrice(price) {
    return `${price} ${currentCurrency}`;
}

function calculateDiscountedPrice(price, discount) {
    return Math.round(price - (price * discount / 100));
}

// Initialize Application
function initApp() {
    loadProducts();
    setupEventListeners();
    updateLanguage();
    renderProducts();
    setupFlashSales();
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

// Setup Event Listeners
function setupEventListeners() {
    // Language Toggle
    document.getElementById('languageToggle').addEventListener('click', toggleLanguage);
    
    // Country and Currency Selectors
    document.getElementById('countrySelect').addEventListener('change', function(e) {
        currentCountry = e.target.value;
        if (currentCountry === 'Saudi Arabia') {
            currentCurrency = 'SAR';
            document.getElementById('currencySelect').value = 'SAR';
        } else {
            currentCurrency = 'AED';
            document.getElementById('currencySelect').value = 'AED';
        }
        renderProducts();
    });
    
    document.getElementById('currencySelect').addEventListener('change', function(e) {
        currentCurrency = e.target.value;
        renderProducts();
    });
    
    // Mobile Menu Toggle
    document.getElementById('mobileMenuToggle').addEventListener('click', function() {
        const categories = document.getElementById('categories');
        categories.classList.toggle('show');
    });
    
    // Category Filters
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.category;
            filterProducts(category);
            
            // Update active state
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Search Functionality
    document.getElementById('searchInput').addEventListener('input', function(e) {
        searchProducts(e.target.value);
    });
}

// Toggle Language
function toggleLanguage() {
    currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
    updateLanguage();
    renderProducts();
}

// Update Language
function updateLanguage() {
    const html = document.documentElement;
    const languageToggle = document.getElementById('languageToggle');
    
    if (currentLanguage === 'ar') {
        html.setAttribute('lang', 'ar');
        html.setAttribute('dir', 'rtl');
        languageToggle.innerHTML = '<i class="fas fa-globe"></i><span>English</span>';
        
        // Update placeholders and text
        document.getElementById('searchInput').placeholder = t('search');
        document.querySelector('.hero-title').textContent = 'عروض حصرية';
        document.querySelector('.hero-subtitle').textContent = t('bestDeals');
        document.querySelector('.hero-btn').textContent = t('shopNow');
        
        // Update section titles
        const featuredTitle = document.querySelector('.featured-products .section-title');
        if (featuredTitle) featuredTitle.textContent = t('featuredProducts');
        
    } else {
        html.setAttribute('lang', 'en');
        html.setAttribute('dir', 'ltr');
        languageToggle.innerHTML = '<i class="fas fa-globe"></i><span>العربية</span>';
        
        // Update placeholders and text
        document.getElementById('searchInput').placeholder = t('search');
        document.querySelector('.hero-title').textContent = 'Exclusive Offers';
        document.querySelector('.hero-subtitle').textContent = t('bestDeals');
        document.querySelector('.hero-btn').textContent = t('shopNow');
        
        // Update section titles
        const featuredTitle = document.querySelector('.featured-products .section-title');
        if (featuredTitle) featuredTitle.textContent = t('featuredProducts');
    }
}

// Filter Products by Category
function filterProducts(category) {
    let filteredProducts = products;
    
    if (category !== 'all') {
        filteredProducts = products.filter(p => p.category === category);
    }
    
    renderProductsGrid(filteredProducts, 'productsGrid');
}

// Search Products
function searchProducts(query) {
    if (!query.trim()) {
        renderProducts();
        return;
    }
    
    const filteredProducts = products.filter(product => {
        const name = currentLanguage === 'ar' ? product.nameAr : product.name;
        const description = currentLanguage === 'ar' ? product.descriptionAr : product.description;
        
        return name.toLowerCase().includes(query.toLowerCase()) ||
               description.toLowerCase().includes(query.toLowerCase()) ||
               product.category.toLowerCase().includes(query.toLowerCase());
    });
    
    renderProductsGrid(filteredProducts, 'productsGrid');
}

// Render Products
function renderProducts() {
    // Render featured products first
    const featuredProducts = products.filter(p => p.isFeatured);
    if (featuredProducts.length > 0) {
        renderProductsGrid(featuredProducts, 'productsGrid');
    } else {
        // If no featured products, show first 8 products
        renderProductsGrid(products.slice(0, 8), 'productsGrid');
    }
    
    if (flashSaleProducts.length > 0) {
        document.getElementById('flashSalesSection').style.display = 'block';
        renderProductsGrid(flashSaleProducts, 'flashSalesGrid');
    }
}

// Render Products Grid
function renderProductsGrid(productList, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    productList.forEach(product => {
        const productCard = createProductCard(product);
        container.appendChild(productCard);
    });
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card fade-in';
    card.style.cursor = 'pointer';
    
    const name = currentLanguage === 'ar' ? product.nameAr : product.name;
    const description = currentLanguage === 'ar' ? product.descriptionAr : product.description;
    const discountedPrice = calculateDiscountedPrice(product.price, product.discount);
    
    // Add click event to redirect to product details
    card.addEventListener('click', function(e) {
        // Don't redirect if clicking on the buy button
        if (!e.target.closest('.affiliate-buy-btn')) {
            window.location.href = `product-details.html?id=${product.id}`;
        }
    });
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${name}" loading="lazy">
            <div class="delivery-badge">🚚 توصيل خلال 2–5 أيام</div>
            ${product.discount > 0 ? `<div class="discount-badge">-${product.discount}% ${t('discount')}</div>` : ''}
            ${product.isFlashSale ? `<div class="flash-sale-badge">🔥 Flash Sale</div>` : ''}
            ${product.isFeatured ? `<div class="featured-badge">⭐ ${currentLanguage === 'ar' ? 'مميز' : 'Featured'}</div>` : ''}
        </div>
        <div class="product-content">
            <h3 class="product-title" onclick="goToProductDetails('${product.id}')" style="cursor: pointer;">${name}</h3>
            <p class="product-description">${description}</p>
            <div class="product-price">
                <span class="current-price">${formatPrice(discountedPrice)}</span>
                ${product.discount > 0 ? `<span class="original-price">${formatPrice(product.price)}</span>` : ''}
            </div>
            <div class="product-actions">
                <button onclick="goToProductDetails('${product.id}')" class="view-details-btn">عرض التفاصيل 👁️</button>
                <a href="${product.affiliateLink}" target="_blank" rel="noopener noreferrer" class="buy-now-btn">
                    <span>اشترِ الآن</span>
                    <span class="rocket-icon">🚀</span>
                </a>
            </div>
        </div>
    `;
    
    return card;
}

// Buy Product (Redirect to Affiliate Link)
function buyProduct(affiliateLink) {
    window.open(affiliateLink, '_blank');
}

// Setup Flash Sales Countdown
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

// Newsletter Subscription
function setupNewsletter() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('.newsletter-input').value;
            if (email) {
                alert(currentLanguage === 'ar' ? 'تم الاشتراك بنجاح!' : 'Successfully subscribed!');
                this.querySelector('.newsletter-input').value = '';
            }
        });
    }
}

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
    initSlider();
    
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

// Export functions for use in other files
window.GulfMart = {
    buyProduct,
    formatPrice,
    t,
    products,
    currentLanguage,
    currentCurrency,
    changeSlide,
    currentSlide,
    filterProducts,
    showAllProducts,
    showFeaturedProducts
};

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

// Slider Functions
let currentSlideIndex = 0;
let slideInterval;

function initSlider() {
    // Auto-play slider
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 5000);
    
    // Pause on hover
    const slider = document.querySelector('.hero-slider');
    if (slider) {
        slider.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        slider.addEventListener('mouseleave', () => {
            slideInterval = setInterval(() => {
                changeSlide(1);
            }, 5000);
        });
    }
}

function changeSlide(direction) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    if (slides.length === 0) return;
    
    // Remove active class from current slide and dot
    slides[currentSlideIndex].classList.remove('active');
    dots[currentSlideIndex].classList.remove('active');
    
    // Calculate new slide index
    currentSlideIndex += direction;
    
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    }
    
    // Add active class to new slide and dot
    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
}

function currentSlide(slideIndex) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    if (slides.length === 0) return;
    
    // Remove active class from current slide and dot
    slides[currentSlideIndex].classList.remove('active');
    dots[currentSlideIndex].classList.remove('active');
    
    // Set new slide index
    currentSlideIndex = slideIndex - 1;
    
    // Add active class to new slide and dot
    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
    
    // Reset auto-play timer
    clearInterval(slideInterval);
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 5000);
}