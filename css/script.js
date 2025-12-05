

document.addEventListener('DOMContentLoaded', () => {
    const itemContainerElement = document.querySelector('.items-container');
    if (!itemContainerElement) {
        console.warn('No element with class ".items-container" found in the page.');
        return;
    }
    // Helper: abbreviate review counts (e.g. 1400 -> 1.4k)
    function abbreviateNumber(num) {
        if (typeof num !== 'number') return String(num);
        if (num >= 1000000) return (num / 1000000).toFixed(num % 1000000 ? 1 : 0) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(num % 1000 ? 1 : 0) + 'k';
        return String(num);
    }

    function normalize(item) {
        return {
            id: item.id || item.sku || '',
            image: item.image || item.item_image || '',
            company: item.company || item.company_name || '',
            name: item.item_name || item.itemName || '',
            currentPrice: item.current_price ?? item.currentPrice ?? item.current_price ?? '',
            originalPrice: item.original_price ?? item.originalPrice ?? item.original_price ?? '',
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
        <div class="product" data-id="${it.id}">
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
            <button class="btn-add-bag" data-id="${it.id}">Add to Bag</button>
        </div>`;
    }

    if (typeof items === 'undefined' || !Array.isArray(items)) {
        console.warn('`items` is not defined or not an array. Make sure data/items.js is loaded before this script.');
        return;
    }

    itemContainerElement.innerHTML = items.map(renderItem).join('\n');

    // Attach click handlers for Add to Bag buttons
    function addToBagHandler(e) {
        const id = e.currentTarget.getAttribute('data-id');
        // Placeholder behaviour: store id in localStorage or log
        console.log('Add to bag clicked for id:', id);
        // Example: increment a simple counter in localStorage
        try {
            const key = 'bag-items';
            const bag = JSON.parse(localStorage.getItem(key) || '[]');
            bag.push(id);
            localStorage.setItem(key, JSON.stringify(bag));
        } catch (err) {
            console.warn('Could not update bag in localStorage', err);
        }
    }

    const buttons = itemContainerElement.querySelectorAll('.btn-add-bag');
    buttons.forEach(btn => btn.addEventListener('click', addToBagHandler));
});



    