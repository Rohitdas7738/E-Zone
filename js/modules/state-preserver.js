// ================================================================
// E-ZONE UNIFIED CATALOG STATE & RETURN PRESERVER
// ================================================================

(function(){
    try {
        const path = (typeof window !== 'undefined' && window.location && window.location.pathname) ? window.location.pathname.toLowerCase() : '';
        const isProduct = path.includes('product') || (typeof document !== 'undefined' && document.body && document.body.classList.contains('product-details-page'));
        if (isProduct) {
            if (typeof document !== 'undefined' && document.documentElement) {
                document.documentElement.classList.remove('ezone-restoring-state');
            }
            return;
        }

        const hasReturn = sessionStorage.getItem('ezone_catalog_return_state') || 
                          sessionStorage.getItem('ezone_view_state_v2') || 
                          sessionStorage.getItem('ezone_return_from_product') || 
                          sessionStorage.getItem('ezone_return_product_id');
        if (hasReturn) {
            document.documentElement.classList.add('ezone-preserve-reload', 'ezone-restoring-state');
            if ('scrollRestoration' in history) {
                history.scrollRestoration = 'manual';
            }
        }
    } catch(e) {}
})();

(function(){
    const STATE_KEY = 'ezone_catalog_return_state';
    const LEGACY_KEY = 'ezone_view_state_v2';

    function isStorePage() {
        if (typeof window === 'undefined' || !window.location) return false;
        const path = (window.location.pathname || '').toLowerCase();
        // Explicitly check for product detail pages (cleanUrls /product or /product.html)
        if (path.includes('product') || path.includes('cart') || path.includes('checkout') || path.includes('login') || path.includes('wishlist') || path.includes('catalogue')) {
            return false;
        }
        return true;
    }

    function safeCartSnapshot() {
        try {
            const activeCart = (typeof cart !== 'undefined' && Array.isArray(cart)) ? cart : 
                               ((typeof window !== 'undefined' && Array.isArray(window.cart)) ? window.cart : []);
            if (!Array.isArray(activeCart)) return [];
            return activeCart.map(function(item){
                return {
                    id: item.id,
                    name: item.name,
                    brand: item.brand,
                    category: item.category,
                    price: (item.price === '??' || isNaN(Number(item.price))) ? '??' : Number(item.price),
                    qty: Math.max(1, Number(item.qty) || 1),
                    selectedVariant: item.selectedVariant || null,
                    discountPercent: Number(item.discountPercent) || 0,
                    image: item.image || (item.images && item.images[0]) || '',
                    images: item.images || [],
                    emoji: item.emoji || '📦'
                };
            });
        } catch(e) {
            return [];
        }
    }

    function saveCatalogState(targetProductId) {
        if (!isStorePage()) return;
        try {
            const modal = document.getElementById('cart-summary-modal');
            const searchInput = document.getElementById('search-input');
            const pId = targetProductId || sessionStorage.getItem('ezone_return_product_id') || null;

            const state = {
                version: 3,
                url: window.location.href,
                pathname: window.location.pathname,
                productId: pId,
                scrollY: window.scrollY || window.pageYOffset || 0,
                scrollX: window.scrollX || window.pageXOffset || 0,
                category: (typeof selectedCategory !== 'undefined' ? selectedCategory : 'All'),
                brand: (typeof selectedBrand !== 'undefined' ? selectedBrand : 'All'),
                search: searchInput ? searchInput.value : '',
                sort: (window.currentSort || 'default'),
                page: (window.currentPage || 1),
                pageSize: 36,
                lang: (typeof currentLang !== 'undefined' ? currentLang : 'en'),
                cart: safeCartSnapshot(),
                cartModalOpen: !!(modal && modal.classList.contains('flex')),
                timestamp: Date.now()
            };

            sessionStorage.setItem(STATE_KEY, JSON.stringify(state));
            sessionStorage.setItem(LEGACY_KEY, JSON.stringify(state));

            if (pId) sessionStorage.setItem('ezone_return_product_id', pId);
            sessionStorage.setItem('ezone_return_scroll_y', String(state.scrollY));
            sessionStorage.setItem('ezone_return_category', state.category);
            sessionStorage.setItem('ezone_return_brand', state.brand);
            sessionStorage.setItem('ezone_return_search', state.search);
        } catch(e) {}
    }

    function getCatalogState() {
        try {
            const raw = sessionStorage.getItem(STATE_KEY) || sessionStorage.getItem(LEGACY_KEY);
            if (raw) return JSON.parse(raw);
        } catch(e) {}
        return null;
    }

    function clearCatalogState() {
        try {
            sessionStorage.removeItem(STATE_KEY);
            sessionStorage.removeItem(LEGACY_KEY);
            sessionStorage.removeItem('ezone_return_product_id');
            sessionStorage.removeItem('ezone_return_scroll_y');
            sessionStorage.removeItem('ezone_return_from_product');
            sessionStorage.removeItem('ezone_return_category');
            sessionStorage.removeItem('ezone_return_brand');
            sessionStorage.removeItem('ezone_return_search');
        } catch(e) {}
    }

    if (typeof window !== 'undefined') {
        window.safeCartSnapshot = safeCartSnapshot;
        window.saveCatalogReturnState = saveCatalogState;
        window.getCatalogReturnState = getCatalogState;
        window.clearCatalogReturnState = clearCatalogState;
    }

    window.addEventListener('beforeunload', () => saveCatalogState(), {capture:true});
    window.addEventListener('pagehide', () => saveCatalogState(), {capture:true});

    document.addEventListener('visibilitychange', function(){
        if (document.visibilityState === 'hidden') {
            saveCatalogState();
        } else if (document.visibilityState === 'visible') {
            if (typeof loadCartFromStorage === 'function') loadCartFromStorage();
            if (typeof loadWishlist === 'function') loadWishlist();
            if (typeof updateCartCount === 'function') updateCartCount();
        }
    }, {capture:true});

    window.addEventListener('focus', function(){
        if (typeof loadCartFromStorage === 'function') loadCartFromStorage();
        if (typeof loadWishlist === 'function') loadWishlist();
        if (typeof updateCartCount === 'function') updateCartCount();
    });
})();