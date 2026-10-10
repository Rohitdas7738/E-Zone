// ================================================================
// E-ZONE EARLY STATE RELOAD
// ================================================================
    (function(){
        try{
            if(sessionStorage.getItem('ezone_view_state_v2') || sessionStorage.getItem('ezone_return_from_product') || sessionStorage.getItem('ezone_return_product_id')){
                document.documentElement.classList.add('ezone-preserve-reload');
            }
        }catch(e){}
    })();

// ================================================================
// E-ZONE VIEW-SWITCH & PRODUCT RETURN PRESERVER
// ================================================================
    (function(){
        const STATE_KEY = 'ezone_view_state_v2';

        function isStorePage() {
            const path = (typeof window !== 'undefined' && window.location && window.location.pathname) ? window.location.pathname.toLowerCase() : '';
            return !path.includes('product.html') && !path.includes('catalogue');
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
        if (typeof window !== 'undefined') {
            window.safeCartSnapshot = safeCartSnapshot;
        }

        function saveViewState() {
            if (!isStorePage()) return; // Never overwrite store state from product details page
            try {
                const modal = document.getElementById('cart-summary-modal');
                const state = {
                    version: 2,
                    scrollX: window.scrollX || 0,
                    scrollY: window.scrollY || 0,
                    lang: (typeof currentLang !== 'undefined' ? currentLang : 'en'),
                    selectedCategory: (typeof selectedCategory !== 'undefined' ? selectedCategory : 'All'),
                    selectedBrand: (typeof selectedBrand !== 'undefined' ? selectedBrand : 'All'),
                    search: document.getElementById('search-input')?.value || '',
                    cart: safeCartSnapshot(),
                    cartModalOpen: !!(modal && modal.classList.contains('flex')),
                    savedAt: Date.now()
                };
                sessionStorage.setItem(STATE_KEY, JSON.stringify(state));
            } catch(e) {}
        }

        function restoreViewState() {
            if (!isStorePage()) return;

            let returnProductId = null;
            let returnScrollY = null;
            let returnFromProduct = false;
            try {
                returnProductId = sessionStorage.getItem('ezone_return_product_id');
                returnScrollY = sessionStorage.getItem('ezone_return_scroll_y');
                returnFromProduct = sessionStorage.getItem('ezone_return_from_product') === 'true';
            } catch(e) {}

            const hash = (typeof window !== 'undefined' && window.location && window.location.hash) ? window.location.hash : '';
            if (hash && hash.startsWith('#product-card-')) {
                returnProductId = hash.replace('#product-card-', '');
                returnFromProduct = true;
            } else if (hash && hash.startsWith('#product-')) {
                returnProductId = hash.replace('#product-', '');
                returnFromProduct = true;
            }

            let raw = null;
            try {
                raw = sessionStorage.getItem(STATE_KEY);
                if (raw) sessionStorage.removeItem(STATE_KEY);
            } catch(e) {}

            let state = null;
            if (raw) {
                try { state = JSON.parse(raw); } catch(e) {}
            }

            try {
                if (state && state.version === 2) {
                    if (typeof currentLang !== 'undefined' && ['bn','en','hi'].includes(state.lang)) {
                        currentLang = state.lang;
                    }
                    if (typeof selectedCategory !== 'undefined') {
                        selectedCategory = state.selectedCategory || 'All';
                    }
                    if (typeof selectedBrand !== 'undefined') {
                        selectedBrand = state.selectedBrand || 'All';
                    }

                    const search = document.getElementById('search-input');
                    if (search) search.value = state.search || '';

                    try {
                        const localRaw = localStorage.getItem('ezone_cart');
                        if (localRaw) {
                            const localCart = JSON.parse(localRaw);
                            if (Array.isArray(localCart)) {
                                cart = localCart;
                            }
                        } else if (Array.isArray(state.cart) && typeof cart !== 'undefined') {
                            cart = state.cart.map(function(item){
                                return {
                                    ...item,
                                    qty: Math.max(1, Number(item.qty) || 1),
                                    price: (item.price === '??' || isNaN(Number(item.price))) ? '??' : Number(item.price)
                                };
                            });
                            localStorage.setItem('ezone_cart', JSON.stringify(cart));
                        }
                    } catch(e) {}

                    if (typeof changeLanguage === 'function' && ['bn','en','hi'].includes(state.lang)) {
                        try {
                            changeLanguage(state.lang);
                            if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                        } catch(e) {}
                    } else if (typeof renderProducts === 'function') {
                        renderProducts();
                    }

                    if (typeof updateFilterButtonsHighlight === 'function') updateFilterButtonsHighlight();
                    if (typeof renderCategoryCards === 'function') renderCategoryCards();
                    if (typeof renderProducts === 'function') renderProducts();
                    if (typeof updateCartCount === 'function') updateCartCount();
                }

                // Immediately dismiss splash screen when returning
                if (returnFromProduct || returnProductId || (state && state.version === 2)) {
                    const splash = document.getElementById('rox-splash');
                    if (splash) {
                        splash.classList.add('rox-splash-hide');
                        setTimeout(function(){
                            if (splash && splash.parentNode) splash.remove();
                        }, 40);
                    }
                    document.documentElement.classList.remove('ezone-preserve-reload');
                }

                const targetX = (state && Number.isFinite(Number(state.scrollX))) ? Number(state.scrollX) : 0;
                let targetY = (state && Number.isFinite(Number(state.scrollY))) ? Number(state.scrollY) : 0;
                if (returnScrollY !== null && Number(returnScrollY) > 0) {
                    targetY = Number(returnScrollY);
                }

                const performScroll = function() {
                    const card = returnProductId ? document.getElementById(`product-card-${returnProductId}`) : null;
                    if (card) {
                        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        card.classList.add('ring-4', 'ring-amber-400', 'shadow-2xl', 'scale-[1.02]');
                        setTimeout(function(){
                            card.classList.remove('ring-4', 'ring-amber-400', 'shadow-2xl', 'scale-[1.02]');
                        }, 2200);
                    } else if (targetY > 0) {
                        window.scrollTo({ left: targetX, top: targetY, behavior: 'auto' });
                    }
                    if (state && state.cartModalOpen && cart.length && typeof openCartWhatsApp === 'function') {
                        openCartWhatsApp();
                    }
                };

                requestAnimationFrame(function(){
                    performScroll();
                    setTimeout(performScroll, 120);
                    setTimeout(performScroll, 350);
                });

                try {
                    sessionStorage.removeItem('ezone_return_product_id');
                    sessionStorage.removeItem('ezone_return_scroll_y');
                    sessionStorage.removeItem('ezone_return_from_product');
                } catch(e) {}
            } catch(e) {
                document.documentElement.classList.remove('ezone-preserve-reload');
            }
        }

        window.addEventListener('beforeunload', saveViewState, {capture:true});
        window.addEventListener('pagehide', saveViewState, {capture:true});
        document.addEventListener('visibilitychange', function(){
            if (document.visibilityState === 'hidden') {
                saveViewState();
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

        window.addEventListener('DOMContentLoaded', function(){
            setTimeout(restoreViewState, 40);
        });
    })();