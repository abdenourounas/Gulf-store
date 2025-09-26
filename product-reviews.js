document.addEventListener('DOMContentLoaded', () => {
    loadProducts(); // From script.js
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    const product = products.find(p => p.id === productId);

    if (product) {
        displayProductDetails(product);
    } else {
        document.querySelector('.product-details').innerHTML = '<h1>المنتج غير موجود</h1>';
    }
});

function displayProductDetails(product) {
    // ... (هنا ستكون بقية دوال عرض تفاصيل المنتج مثل السعر والصور)

    renderProductReviews(product);
}

function renderProductReviews(product) {
    const reviewsList = document.querySelector('.reviews-list');
    const reviewsSummary = document.querySelector('.reviews-summary');
    reviewsList.innerHTML = '';

    if (product.reviews && product.reviews.length > 0) {
        let totalRating = 0;
        const ratingCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

        product.reviews.forEach(review => {
            totalRating += review.rating;
            ratingCounts[review.rating]++;
            
            reviewsList.innerHTML += `
                <div class="review-item">
                    <div class="review-header">
                        <div class="reviewer-info">
                            <strong>${review.reviewer}</strong>
                            <div class="review-stars">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
                        </div>
                        <span class="review-date">${review.date}</span>
                    </div>
                    <p class="review-text">${review.text}</p>
                </div>
            `;
        });

        const avgRating = (totalRating / product.reviews.length).toFixed(1);
        // تحديث ملخص التقييمات (يمكنك تطويره لاحقاً)
        reviewsSummary.querySelector('.rating-number').textContent = avgRating;
        reviewsSummary.querySelector('.overall-rating p').textContent = `من أصل ${product.reviews.length} تقييم`;

    } else {
        reviewsList.innerHTML = '<p>لا توجد تقييمات لهذا المنتج بعد. كن أول من يكتب تقييماً!</p>';
    }
}