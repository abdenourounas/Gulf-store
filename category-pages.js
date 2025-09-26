// Category Pages JavaScript
// Handles functionality for individual category pages

// Get current page category from URL
function getCurrentCategory() {
    const path = window.location.pathname;
    if (path.includes('electronics')) return 'Electronics';
    if (path.includes('fashion')) return 'Fashion';
    if (path.includes('home-kitchen')) return 'Home & Kitchen';
    if (path.includes('beauty')) return 'Beauty';
    if (path.includes('sports')) return 'Sports';
    return 'all';
}

// Initialize category page
function initCategoryPage() {
    const category = getCurrentCategory();
    if (category === 'all') return; // Skip for main page
    
    loadCategoryProducts(category);
    setupCategoryFilters();
    setupCategorySearch();
}

// Load products for specific category
function loadCategoryProducts(category) {
    const savedProducts = localStorage.getItem('products');
    let allProducts = [];
    
    if (savedProducts) {
        allProducts = JSON.parse(savedProducts);
    } else {
        // Use sample products if no saved products
        allProducts = sampleProducts || [];
    }
    
    // Filter products by category
    const categoryProducts = allProducts.filter(product => product.category === category);
    
    // Render products
    renderCategoryProducts(categoryProducts, category);
    
    // Update results count
    updateResultsCount(categoryProducts.length);
}

// Render category products
function renderCategoryProducts(productList, category) {
    const gridId = getCategoryGridId(category);
    const container = document.getElementById(gridId);
    
    if (!container) return;
    
    container.innerHTML = '';
    
    if (productList.length === 0) {
        container.innerHTML = `
            <div class="no-products">
                <i class="fas fa-box-open"></i>
                <h3>لا توجد منتجات في هذه الفئة حالياً</h3>
                <p>يرجى المحاولة لاحقاً أو تصفح فئات أخرى</p>
                <a href="index.html" class="back-home-btn">العودة للرئيسية</a>
            </div>
        `;
        return;
    }
    
    productList.forEach(product => {
        const productCard = window.createProductCard ? window.createProductCard(product) : createCategoryProductCard(product);
        container.appendChild(productCard);
    });
}

// Create product card for category pages
function createCategoryProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card fade-in';
    
    const name = window.currentLanguage === 'ar' ? product.nameAr : product.name;
    const description = window.currentLanguage === 'ar' ? product.descriptionAr : product.description;
    const discountedPrice = window.calculateDiscountedPrice(product.price, product.discount);
    
    card.innerHTML = `
        <div class="product-image" onclick="goToProductDetails('${product.id}')" style="cursor: pointer;">
            <img src="${product.image}" alt="${name}" loading="lazy">
            <div class="delivery-badge">🚚 توصيل خلال 2–5 أيام</div>
            ${product.discount > 0 ? `<div class="discount-badge">-${product.discount}% خصم</div>` : ''}
            ${product.isFlashSale ? `<div class="flash-sale-badge">🔥 Flash Sale</div>` : ''}
            ${product.isFeatured ? `<div class="featured-badge">⭐ مميز</div>` : ''}
        </div>
        <div class="product-content">
            <h3 class="product-title" onclick="goToProductDetails('${product.id}')" style="cursor: pointer;">${name}</h3>
            <p class="product-description">${description}</p>
            <div class="product-price">
                <span class="current-price">${window.formatPrice(discountedPrice)}</span>
                ${product.discount > 0 ? `<span class="original-price">${window.formatPrice(product.price)}</span>` : ''}
            </div>
            <div class="product-actions">
                <button onclick="goToProductDetails('${product.id}')" class="view-details-btn">عرض التفاصيل 👁️</button>
            </div>
        </div>
    `;
    
    return card;
}

// Get grid ID for category
function getCategoryGridId(category) {
    const gridMap = {
        'Electronics': 'electronicsGrid',
        'Fashion': 'fashionGrid',
        'Home & Kitchen': 'homeKitchenGrid',
        'Beauty': 'beautyGrid',
        'Sports': 'sportsGrid'
    };
    return gridMap[category] || 'productsGrid';
}

// Setup category filters
function setupCategoryFilters() {
    const sortSelect = document.getElementById('sortSelect');
    const priceRangeSelect = document.getElementById('priceRangeSelect');
    
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            applyCategoryFilters();
        });
    }
    
    if (priceRangeSelect) {
        priceRangeSelect.addEventListener('change', function() {
            applyCategoryFilters();
        });
    }
}

// Apply category filters
function applyCategoryFilters() {
    const category = getCurrentCategory();
    const sortValue = document.getElementById('sortSelect')?.value || 'newest';
    const priceRange = document.getElementById('priceRangeSelect')?.value || 'all';
    
    // Get all products
    const savedProducts = localStorage.getItem('products');
    let allProducts = savedProducts ? JSON.parse(savedProducts) : (sampleProducts || []);
    
    // Filter by category
    let filteredProducts = allProducts.filter(product => product.category === category);
    
    // Apply price range filter
    if (priceRange !== 'all') {
        filteredProducts = filterByPriceRange(filteredProducts, priceRange);
    }
    
    // Apply sorting
    filteredProducts = sortProducts(filteredProducts, sortValue);
    
    // Render filtered products
    renderCategoryProducts(filteredProducts, category);
    updateResultsCount(filteredProducts.length);
}

// Filter products by price range
function filterByPriceRange(products, priceRange) {
    return products.filter(product => {
        const price = calculateDiscountedPrice(product.price, product.discount);
        
        switch (priceRange) {
            case '0-100':
                return price < 100;
            case '100-500':
                return price >= 100 && price <= 500;
            case '500-1000':
                return price >= 500 && price <= 1000;
            case '1000+':
                return price > 1000;
            default:
                return true;
        }
    });
}

// Sort products
function sortProducts(products, sortBy) {
    const sortedProducts = [...products];
    
    switch (sortBy) {
        case 'price-low':
            return sortedProducts.sort((a, b) => {
                const priceA = calculateDiscountedPrice(a.price, a.discount);
                const priceB = calculateDiscountedPrice(b.price, b.discount);
                return priceA - priceB;
            });
        case 'price-high':
            return sortedProducts.sort((a, b) => {
                const priceA = calculateDiscountedPrice(a.price, a.discount);
                const priceB = calculateDiscountedPrice(b.price, b.discount);
                return priceB - priceA;
            });
        case 'discount':
            return sortedProducts.sort((a, b) => b.discount - a.discount);
        case 'newest':
        default:
            return sortedProducts.sort((a, b) => new Date(b.id) - new Date(a.id));
    }
}

// Setup category search
function setupCategorySearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', function(e) {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                searchCategoryProducts(e.target.value);
            }, 300);
        });
    }
}

// Search products within category
function searchCategoryProducts(query) {
    const category = getCurrentCategory();
    
    if (!query.trim()) {
        loadCategoryProducts(category);
        return;
    }
    
    const savedProducts = localStorage.getItem('products');
    let allProducts = savedProducts ? JSON.parse(savedProducts) : (sampleProducts || []);
    
    // Filter by category first
    let categoryProducts = allProducts.filter(product => product.category === category);
    
    // Then filter by search query
    const filteredProducts = categoryProducts.filter(product => {
        const name = currentLanguage === 'ar' ? product.nameAr : product.name;
        const description = currentLanguage === 'ar' ? product.descriptionAr : product.description;
        
        return name.toLowerCase().includes(query.toLowerCase()) ||
               description.toLowerCase().includes(query.toLowerCase());
    });
    
    renderCategoryProducts(filteredProducts, category);
    updateResultsCount(filteredProducts.length);
}

// Update results count
function updateResultsCount(count) {
    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) {
        if (currentLanguage === 'ar') {
            resultsCount.textContent = `عرض ${count} منتج`;
        } else {
            resultsCount.textContent = `Showing ${count} products`;
        }
    }
}

// الانتقال لصفحة تفاصيل المنتج
function goToProductDetails(productId) {
    window.location.href = `product-details.html?id=${productId}`;
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Wait a bit for main script to load
    setTimeout(() => {
        initCategoryPage();
    }, 100);
});

// Export functions for global access
window.CategoryPages = {
    getCurrentCategory,
    loadCategoryProducts,
    applyCategoryFilters,
    searchCategoryProducts
};