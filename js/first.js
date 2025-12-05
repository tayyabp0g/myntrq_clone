document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.items-container');
    if (!container) {
        console.warn('No element with class ".items-container" found in the page.');
        return;
    }

    function abbreviateNumber(num) {
        if (typeof num !== 'number') return String(num);
        if (num >= 1000000) return (num / 1000000).toFixed(num % 1000000 ? 1 : 0) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(num % 1000 ? 1 : 0) + 'k';
        return String(num);
    }

    function normalize(item) {
        return {
            image: item.image || item.item_image || '',
            company: item.company || item.company_name || '',
            name: item.item_name || item.itemName || '',
            currentPrice: item.current_price ?? item.currentPrice ?? '',
            originalPrice: item.original_price ?? item.originalPrice ?? '',
            discount: item.discount ?? item.discount_percentage ?? 0,
            stars: (item.rating && (item.rating.stars ?? item.rating.star)) ?? 0,
            reviews: (item.rating && (item.rating.count ?? item.rating.reviews)) ?? 0,
        };
    }

    function renderItem(item) {
        const it = normalize(item);
        const reviewsText = abbreviateNumber(Number(it.reviews) || 0);
        const ratingText = `${it.stars} ⭐ | ${reviewsText}`;
        const currentPriceText = it.currentPrice !== '' ? `Rs ${it.currentPrice}` : '';
        const originalPriceText = it.originalPrice !== '' ? `Rs ${it.originalPrice}` : '';
        const discountText = it.discount ? `(${it.discount}% OFF)` : '';

        return `
        <div class="product">
            <div class="item-container">
                <img class="item-image" src="${it.image}" alt="${it.name}">
                <div class="rating">${ratingText}</div>
            </div>
            <div class="company-name">${it.company}</div>
            <div class="item-name">${it.name}</div>
            <div class="price">
                <span class="current-price">${currentPriceText}</span>
                <span class="original-price">${originalPriceText}</span>
                <span class="discount">${discountText}</span>
            </div>
            <button class="btn-add-bag">Add to Bag</button>
        </div>`;
    }

    if (typeof items === 'undefined' || !Array.isArray(items)) {
        console.warn('`items` is not defined or not an array. Make sure data/items.js is loaded before this script.');
        return;
    }

    container.innerHTML = items.map(renderItem).join('\n');
});
