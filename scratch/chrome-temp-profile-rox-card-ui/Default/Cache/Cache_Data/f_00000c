// ================================================================
// E-ZONE WISHLIST MODULE - ENHANCED MINIMAL & SMOOTH UI
// ================================================================

(function(){
    let wishlist = [];
    const selectedWishlistItems = new Set();
    const wishlistQuantities = {};

    // 5 Default reference items if first time visiting
    const DEFAULT_SEED_WISHLIST = [
        'aroma-a1105-10a-bell-ind',
        'gb-6',
        'aroma-surface-modular-gang-box-white',
        'tl-20w-jj',
        'jj-rope-light-25m'
    ];

    function checkWishlistAuth() {
        if (typeof window.isUserLoggedIn === 'function') {
            return window.isUserLoggedIn();
        }
        try {
            const u = JSON.parse(localStorage.getItem('ezone_auth_user') || 'null');
            return Boolean(u && (u.uid || u.email || u.name));
        } catch(e) {
            return false;
        }
    }

    function getWishlistUserKey() {
        try {
            const authUser = (typeof window.getEZoneUser === 'function') ? window.getEZoneUser() : (function() {
                try { return JSON.parse(localStorage.getItem('ezone_auth_user') || 'null'); } catch(e) { return null; }
            })();
            if (authUser && (authUser.uid || authUser.email)) {
                return 'ezone_user_' + encodeURIComponent(authUser.uid || authUser.email) + '_wishlist';
            }
        } catch(e) {}
        return null;
    }

    function loadWishlist() {
        if (!checkWishlistAuth()) {
            wishlist = [];
            selectedWishlistItems.clear();
            updateWishlistCount();
            syncWishlistHeartButtons();
            if (typeof renderWishlistPage === 'function') {
                renderWishlistPage();
            }
            return;
        }

        try {
            const userKey = getWishlistUserKey();
            let stored = userKey ? localStorage.getItem(userKey) : null;
            if (!stored) {
                stored = localStorage.getItem('ezone_wishlist');
            }
            if (stored === null) {
                wishlist = [];
            } else {
                wishlist = JSON.parse(stored);
                if (!Array.isArray(wishlist)) wishlist = [];
            }
        } catch(e) {
            wishlist = [];
        }

        // Initialize selections and quantities
        wishlist.forEach(id => {
            selectedWishlistItems.add(String(id));
            if (!wishlistQuantities[id]) wishlistQuantities[id] = 1;
        });

        updateWishlistCount();
        syncWishlistHeartButtons();
        if (typeof renderWishlistPage === 'function') {
            renderWishlistPage();
        }
    }

    function syncWishlistHeartButtons() {
        try {
            document.querySelectorAll('.product-wishlist-btn[data-wishlist-id], button[data-wishlist-id]').forEach(btn => {
                const id = btn.getAttribute('data-wishlist-id');
                const isWish = isWishlisted(id);
                if (isWish) {
                    btn.classList.add('wishlisted');
                    btn.title = 'Remove from Wishlist';
                    const icon = btn.querySelector('i');
                    if (icon) icon.className = 'fas fa-heart text-rose-600 text-sm';
                } else {
                    btn.classList.remove('wishlisted');
                    btn.title = 'Add to Wishlist';
                    const icon = btn.querySelector('i');
                    if (icon) icon.className = 'far fa-heart text-slate-500 text-sm';
                }
            });
            const detailWishBtn = document.getElementById('detail-wishlist-btn');
            if (detailWishBtn && typeof currentProduct !== 'undefined' && currentProduct) {
                const isWish = isWishlisted(currentProduct.id);
                if (isWish) {
                    detailWishBtn.classList.add('wishlisted', 'bg-rose-50', 'border-rose-200');
                    detailWishBtn.title = 'Remove from Wishlist';
                    const icon = detailWishBtn.querySelector('i');
                    if (icon) icon.className = 'fas fa-heart text-rose-600 text-base';
                } else {
                    detailWishBtn.classList.remove('wishlisted', 'bg-rose-50', 'border-rose-200');
                    detailWishBtn.title = 'Add to Wishlist';
                    const icon = detailWishBtn.querySelector('i');
                    if (icon) icon.className = 'far fa-heart text-slate-500 text-base';
                }
            }
        } catch(e) {}
    }

    function saveWishlist() {
        if (!checkWishlistAuth()) return;
        try {
            const userKey = getWishlistUserKey();
            if (userKey) {
                localStorage.setItem(userKey, JSON.stringify(wishlist));
            }
            localStorage.setItem('ezone_wishlist', JSON.stringify(wishlist));
        } catch(e) {}
        updateWishlistCount();
    }

    function isWishlisted(id) {
        return wishlist.includes(String(id));
    }

    function updateWishlistCount(animate = false) {
        const count = wishlist.length;
        document.querySelectorAll('#nav-wishlist-count, #mobile-bottom-wishlist-count').forEach(navBadge => {
            navBadge.textContent = count;
            navBadge.style.display = count > 0 ? 'flex' : 'none';
            if (animate && count > 0) {
                navBadge.classList.remove('badge-pop-pulse');
                void navBadge.offsetWidth;
                navBadge.classList.add('badge-pop-pulse');
                setTimeout(() => navBadge.classList.remove('badge-pop-pulse'), 500);
            }
        });

        const lang = (typeof window !== 'undefined' && window.currentLang) ? window.currentLang : ((typeof localStorage !== 'undefined') ? (localStorage.getItem('ezone_language') || 'en') : 'en');
        const countUnit = (lang === 'bn') ? 'টি আইটেম সংরক্ষিত' : ((lang === 'hi') ? 'आइटम सहेजे गए' : (count === 1 ? 'item saved' : 'items saved'));
        const badgeUnit = (lang === 'bn') ? 'টি আইটেম' : ((lang === 'hi') ? 'আइटम' : (count === 1 ? 'item' : 'items'));

        const heroCount = document.getElementById('hero-items-count-text');
        if (heroCount) {
            heroCount.textContent = `${count} ${countUnit}`;
        }

        const countText = document.getElementById('wishlist-items-count-text');
        if (countText) {
            countText.textContent = `${count} ${countUnit}`;
        }

        const pageBadge = document.getElementById('wishlist-page-count-badge');
        if (pageBadge) {
            pageBadge.textContent = `${count} ${badgeUnit}`;
        }
    }

    // Toggle Selection of a single product
    window.toggleWishlistSelection = function(id, event) {
        if (event) event.stopPropagation();
        const strId = String(id);
        if (selectedWishlistItems.has(strId)) {
            selectedWishlistItems.delete(strId);
        } else {
            selectedWishlistItems.add(strId);
        }

        // Update checkbox element UI
        const chk = document.querySelector(`input[data-check-id="${strId}"]`);
        if (chk) chk.checked = selectedWishlistItems.has(strId);

        updateWishlistBottomDock();
    };

    // Toggle Select All checkbox
    window.toggleSelectAllWishlist = function(isChecked) {
        if (isChecked) {
            wishlist.forEach(id => selectedWishlistItems.add(String(id)));
        } else {
            selectedWishlistItems.clear();
        }

        document.querySelectorAll('input[data-check-id]').forEach(chk => {
            chk.checked = isChecked;
        });

        updateWishlistBottomDock();
    };

    // Stepper: Change quantity for a wishlist item
    window.changeWishlistQty = function(id, delta, event) {
        if (event) event.stopPropagation();
        const strId = String(id);
        const current = wishlistQuantities[strId] || 1;
        const next = Math.max(1, current + delta);
        wishlistQuantities[strId] = next;

        const label = document.getElementById(`wishlist-qty-val-${strId}`);
        if (label) label.textContent = next;

        updateWishlistBottomDock();
    };

    // Add single item to cart with its chosen quantity
    window.addWishlistItemToCart = function(id, event) {
        if (event) event.stopPropagation();
        const strId = String(id);
        const qty = wishlistQuantities[strId] || 1;

        const pList = (typeof products !== 'undefined' && Array.isArray(products)) ? products :
                      ((typeof originalProducts !== 'undefined' && Array.isArray(originalProducts)) ? originalProducts : []);
        const p = pList.find(x => String(x.id) === strId);
        if (!p) return;

        if (typeof window.addToCart === 'function') {
            const origQty = p.qty;
            p.qty = qty;
            window.addToCart(strId, event);
            p.qty = origQty;
        }

        showToastMessage(`🛒 Added ${qty}x "${p.name}" to Cart!`);
    };

    // Helper to ensure direct cart persistence even if external state is unready
    function addProductToCartStorage(p, qty) {
        try {
            let c = [];
            const raw = localStorage.getItem('ezone_cart');
            if (raw) c = JSON.parse(raw);
            if (!Array.isArray(c)) c = [];
            const strId = String(p.id);
            let existing = c.find(item => String(item.id) === strId && !item.selectedVariant);
            if (existing) {
                existing.qty = (Number(existing.qty) || 1) + qty;
            } else {
                c.push({
                    id: p.id,
                    name: p.name,
                    brand: p.brand || 'E-Zone',
                    category: p.category || 'Electrical',
                    price: p.price,
                    originalPrice: p.originalPrice || Math.round(Number(p.price || 0) * 1.25),
                    discountPercent: p.discountPercent || 20,
                    qty: qty,
                    selectedVariant: null,
                    image: p.customImage || (Array.isArray(p.images) && p.images[0]) || p.image || 'images/logo.png'
                });
            }
            localStorage.setItem('ezone_cart', JSON.stringify(c));
        } catch(e) {}
    }

    // Buy Now: Add single item and navigate immediately to checkout
    window.buyWishlistItemNow = function(id, event) {
        if (event) event.stopPropagation();

        if (!checkWishlistAuth()) {
            if (typeof showToastMessage === 'function') {
                showToastMessage("🔒 Please sign in to proceed to checkout");
            }
            setTimeout(() => {
                window.location.href = 'login.html?redirect=' + encodeURIComponent('checkout.html?buynow=1');
            }, 250);
            return;
        }

        const strId = String(id);
        const qty = wishlistQuantities[strId] || 1;

        const pList = (typeof products !== 'undefined' && Array.isArray(products)) ? products :
                      ((typeof originalProducts !== 'undefined' && Array.isArray(originalProducts)) ? originalProducts : []);
        const p = pList.find(x => String(x.id) === strId);
        if (!p) return;

        if (typeof window.addToCart === 'function') {
            const origQty = p.qty;
            p.qty = qty;
            window.addToCart(strId, event);
            p.qty = origQty;
        } else {
            addProductToCartStorage(p, qty);
        }

        const prodImg = (typeof getProductCartImage === 'function') ? getProductCartImage(p, null) : (p.image || '');
        const buyItem = {
            id: p.id,
            name: p.name,
            brand: p.brand || 'E-ZONE',
            category: p.category || '',
            price: p.price,
            originalPrice: p.originalPrice,
            discountPercent: p.discountPercent,
            qty: qty,
            selectedVariant: p.selectedVariant || null,
            image: prodImg
        };

        if (typeof setBuyNowSession === 'function') {
            setBuyNowSession([buyItem]);
        } else if (typeof window !== 'undefined' && typeof window.setBuyNowSession === 'function') {
            window.setBuyNowSession([buyItem]);
        } else {
            try {
                sessionStorage.setItem('ezone_buynow_items', JSON.stringify([buyItem]));
                sessionStorage.setItem('ezone_buynow_mode', 'true');
            } catch(e) {}
        }

        try {
            sessionStorage.removeItem('ezone_user_emptied_cart');
        } catch(e) {}
        if (typeof saveCartToStorage === 'function') {
            saveCartToStorage();
        }

        window.location.href = 'checkout.html?buynow=1';
    };

    // Buy Selected items at bottom dock
    window.buySelectedWishlistItems = function() {
        if (!checkWishlistAuth()) {
            if (typeof showToastMessage === 'function') {
                showToastMessage("🔒 Please sign in to proceed to checkout");
            }
            setTimeout(() => {
                window.location.href = 'login.html?redirect=checkout.html';
            }, 250);
            return;
        }

        if (selectedWishlistItems.size === 0) {
            showToastMessage("⚠️ Please select at least one item to purchase.");
            return;
        }

        const pList = (typeof products !== 'undefined' && Array.isArray(products)) ? products :
                      ((typeof originalProducts !== 'undefined' && Array.isArray(originalProducts)) ? originalProducts : []);

        const buyItems = [];
        selectedWishlistItems.forEach(id => {
            const p = pList.find(x => String(x.id) === String(id));
            if (!p) return;
            const qty = wishlistQuantities[id] || 1;
            if (typeof window.addToCart === 'function') {
                const origQty = p.qty;
                p.qty = qty;
                window.addToCart(id);
                p.qty = origQty;
            } else {
                addProductToCartStorage(p, qty);
            }

            const prodImg = (typeof getProductCartImage === 'function') ? getProductCartImage(p, null) : (p.image || '');
            buyItems.push({
                id: p.id,
                name: p.name,
                brand: p.brand || 'E-ZONE',
                category: p.category || '',
                price: p.price,
                originalPrice: p.originalPrice,
                discountPercent: p.discountPercent,
                qty: qty,
                selectedVariant: p.selectedVariant || null,
                image: prodImg
            });
        });

        if (typeof setBuyNowSession === 'function') {
            setBuyNowSession(buyItems);
        } else if (typeof window !== 'undefined' && typeof window.setBuyNowSession === 'function') {
            window.setBuyNowSession(buyItems);
        } else {
            try {
                sessionStorage.setItem('ezone_buynow_items', JSON.stringify(buyItems));
                sessionStorage.setItem('ezone_buynow_mode', 'true');
            } catch(e) {}
        }

        try {
            sessionStorage.removeItem('ezone_user_emptied_cart');
        } catch(e) {}
        if (typeof saveCartToStorage === 'function') {
            saveCartToStorage();
        }

        window.location.href = 'checkout.html?buynow=1';
    };

    // Toggle 3-dots card popover menu
    window.toggleCardMenu = function(id, event) {
        if (event) event.stopPropagation();
        const menu = document.getElementById(`card-menu-${id}`);
        if (!menu) return;
        const isHidden = menu.classList.contains('hidden');
        document.querySelectorAll('.card-popover-menu').forEach(m => m.classList.add('hidden'));
        if (isHidden) {
            menu.classList.remove('hidden');
        }
    };

    // Copy link helper
    window.copyProductLink = function(id, event) {
        if (event) event.stopPropagation();
        document.querySelectorAll('.card-popover-menu').forEach(m => m.classList.add('hidden'));
        const url = `${window.location.origin}/product.html?id=${encodeURIComponent(id)}`;
        if (navigator.clipboard) {
            navigator.clipboard.writeText(url).then(() => {
                showToastMessage("🔗 Product link copied to clipboard!");
            });
        } else {
            showToastMessage("🔗 Link: " + url);
        }
    };

    // Share WhatsApp helper
    window.shareOnWhatsApp = function(id, event) {
        if (event) event.stopPropagation();
        document.querySelectorAll('.card-popover-menu').forEach(m => m.classList.add('hidden'));
        const pList = (typeof products !== 'undefined' && Array.isArray(products)) ? products :
                      ((typeof originalProducts !== 'undefined' && Array.isArray(originalProducts)) ? originalProducts : []);
        const p = pList.find(x => String(x.id) === String(id));
        const name = p ? p.name : 'Product';
        const text = `Check out ${name} at E-ZONE Electric: ${window.location.origin}/product.html?id=${encodeURIComponent(id)}`;
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
    };

    // Hamburger drawer helper
    window.toggleNavMenuDrawer = function() {
        window.location.href = 'index.html#categories-section';
    };

    // Close any popover when tapping outside
    document.addEventListener('click', () => {
        document.querySelectorAll('.card-popover-menu').forEach(m => m.classList.add('hidden'));
    });

    // Helper for deterministic rating and reviews
    function getDeterministicProductMeta(p) {
        let hash = 0;
        const str = String(p.id || p.name);
        for (let i = 0; i < str.length; i++) {
            hash = ((hash << 5) - hash) + str.charCodeAt(i);
            hash |= 0;
        }
        const abs = Math.abs(hash);

        // Specific overrides matching the user's reference mockup
        if (p.id === 'aroma-a1105-10a-bell-ind') {
            return { rating: '4.6', reviews: 120, badgeText: 'Popular', textKey: 'wishlist-popular', badgeIcon: '<i class="fas fa-fire text-amber-500"></i>', badgeStyle: 'bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-700/50' };
        }
        if (p.id === 'gb-6') {
            return { rating: '4.3', reviews: 86, badgeText: 'Best Seller', textKey: 'wishlist-bestseller', badgeIcon: '<i class="fas fa-crown text-emerald-600"></i>', badgeStyle: 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/50' };
        }
        if (p.id === 'aroma-surface-modular-gang-box-white' || String(p.name).toLowerCase().includes('modular box')) {
            return { rating: '4.2', reviews: 64, badgeText: 'Trending', textKey: 'wishlist-trending', badgeIcon: '<i class="fas fa-arrow-trend-up text-teal-600"></i>', badgeStyle: 'bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-700/50' };
        }

        const ratings = ['4.5', '4.6', '4.7', '4.8', '4.4'];
        const rating = ratings[abs % ratings.length];
        const reviews = 40 + (abs % 120);

        const badges = [
            { text: 'Popular', textKey: 'wishlist-popular', icon: '<i class="fas fa-fire text-amber-500"></i>', style: 'bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-700/50' },
            { text: 'Best Seller', textKey: 'wishlist-bestseller', icon: '<i class="fas fa-crown text-emerald-600"></i>', style: 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/50' },
            { text: 'Trending', textKey: 'wishlist-trending', icon: '<i class="fas fa-arrow-trend-up text-teal-600"></i>', style: 'bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-700/50' }
        ];
        const b = badges[abs % badges.length];

        return { rating, reviews, badgeText: b.text, textKey: b.textKey, badgeIcon: b.icon, badgeStyle: b.style };
    }

    // Dynamic calculation of bottom dock values
    function updateWishlistBottomDock() {
        const buyBtn = document.getElementById('buy-selected-btn');
        const buyTitle = document.getElementById('buy-selected-title');
        const buySub = document.getElementById('buy-selected-sub');
        const selectAllCheckbox = document.getElementById('select-all-checkbox');
        const selectedCountSpan = document.getElementById('selected-items-count');
        const batchBar = document.getElementById('wishlist-batch-bar');
        const heroCountText = document.getElementById('hero-items-count-text');

        const lang = (typeof window !== 'undefined' && window.currentLang) ? window.currentLang : ((typeof localStorage !== 'undefined') ? (localStorage.getItem('ezone_language') || 'en') : 'en');
        const countUnit = (lang === 'bn') ? 'টি আইটেম সংরক্ষিত' : ((lang === 'hi') ? 'आइटम सहेजे गए' : (wishlist.length === 1 ? 'item saved' : 'items saved'));

        if (heroCountText) {
            heroCountText.textContent = `${wishlist.length} ${countUnit}`;
        }

        if (batchBar) {
            batchBar.style.display = wishlist.length > 0 ? 'flex' : 'none';
        }

        const selectedCount = selectedWishlistItems.size;
        if (selectedCountSpan) {
            selectedCountSpan.textContent = selectedCount;
        }

        if (selectAllCheckbox) {
            selectAllCheckbox.checked = (selectedCount > 0 && selectedCount === wishlist.length);
            selectAllCheckbox.indeterminate = (selectedCount > 0 && selectedCount < wishlist.length);
        }

        let totalPrice = 0;
        let totalMRP = 0;

        const pList = (typeof products !== 'undefined' && Array.isArray(products)) ? products :
                      ((typeof originalProducts !== 'undefined' && Array.isArray(originalProducts)) ? originalProducts : []);

        selectedWishlistItems.forEach(id => {
            const p = pList.find(x => String(x.id) === String(id));
            if (!p) return;
            const qty = wishlistQuantities[id] || 1;
            const price = Number(p.price) || 0;
            const mrp = p.originalPrice || Math.round(price * 1.25);
            totalPrice += price * qty;
            totalMRP += mrp * qty;
        });

        const totalSavings = Math.max(0, totalMRP - totalPrice);

        const buySelectedLabel = (typeof locales !== 'undefined' && locales[lang] && locales[lang]['wishlist-buy-selected']) 
            ? locales[lang]['wishlist-buy-selected'] 
            : 'Buy Selected';
        const totalLabel = (typeof locales !== 'undefined' && locales[lang] && locales[lang]['wishlist-total-label']) 
            ? locales[lang]['wishlist-total-label'] 
            : 'Total';

        if (buyTitle) {
            buyTitle.textContent = `${buySelectedLabel} (${selectedCount})`;
        }
        if (buySub) {
            buySub.textContent = `${totalLabel}: ₹${totalPrice.toLocaleString('en-IN')}`;
        }

        if (buyBtn) {
            if (selectedCount === 0) {
                buyBtn.classList.add('opacity-50', 'pointer-events-none');
            } else {
                buyBtn.classList.remove('opacity-50', 'pointer-events-none');
            }
        }
    }

    // Toggle item in wishlist (Add/Remove)
    window.toggleWishlistItem = function(id, event) {
        if (event) {
            if (typeof event.stopPropagation === 'function') event.stopPropagation();
            if (typeof event.preventDefault === 'function') event.preventDefault();
        }

        if (!checkWishlistAuth()) {
            const currentPath = window.location.pathname.split('/').pop() || 'index.html';
            const redirectTarget = currentPath + window.location.search;
            if (typeof showToastMessage === 'function') {
                showToastMessage("🔒 Please sign in to save items to your wishlist");
            }
            setTimeout(() => {
                window.location.href = 'login.html?redirect=' + encodeURIComponent(redirectTarget);
            }, 250);
            return;
        }

        const strId = String(id);
        const index = wishlist.indexOf(strId);

        let cardEl = document.getElementById(`wishlist-card-${strId}`);

        if (index > -1) {
            // Remove
            if (cardEl) {
                cardEl.classList.add('wishlist-item-removing');
                setTimeout(() => {
                    const idx2 = wishlist.indexOf(strId);
                    if (idx2 > -1) wishlist.splice(idx2, 1);
                    selectedWishlistItems.delete(strId);
                    delete wishlistQuantities[strId];
                    saveWishlist();
                    renderWishlistPage();
                }, 220);
            } else {
                wishlist.splice(index, 1);
                selectedWishlistItems.delete(strId);
                delete wishlistQuantities[strId];
                saveWishlist();
                renderWishlistPage();
            }
            showToastMessage("Removed from Wishlist");
        } else {
            // Add
            wishlist.push(strId);
            selectedWishlistItems.add(strId);
            wishlistQuantities[strId] = 1;
            saveWishlist();
            renderWishlistPage();
            showToastMessage("❤️ Added to Wishlist");
        }

        // Sync heart icons across the page
        document.querySelectorAll(`[data-wishlist-id="${strId}"]`).forEach(btn => {
            const icon = btn.querySelector('i');
            if (icon) {
                if (wishlist.includes(strId)) {
                    icon.className = 'fas fa-heart text-rose-600 text-sm';
                    btn.classList.add('wishlisted');
                } else {
                    icon.className = 'far fa-heart text-gray-400 hover:text-rose-500 text-sm';
                    btn.classList.remove('wishlisted');
                }
            }
        });
    };

    window.clearWishlist = function() {
        if (wishlist.length === 0) return;
        if (confirm("Are you sure you want to clear your entire wishlist?")) {
            wishlist = [];
            selectedWishlistItems.clear();
            saveWishlist();
            renderWishlistPage();
            document.querySelectorAll('[data-wishlist-id]').forEach(btn => {
                const icon = btn.querySelector('i');
                if (icon) icon.className = 'far fa-heart text-gray-400 hover:text-rose-500 text-sm';
            });
            showToastMessage("Wishlist cleared");
        }
    };

    window.restoreSampleWishlist = function() {
        wishlist = [...DEFAULT_SEED_WISHLIST];
        wishlist.forEach(id => {
            selectedWishlistItems.add(String(id));
            if (!wishlistQuantities[id]) wishlistQuantities[id] = 1;
        });
        saveWishlist();
        renderWishlistPage();
        showToastMessage("Sample items restored to Wishlist!");
    };

    /**
     * Render the full dedicated Wishlist page (wishlist.html)
     * Matches the reference UI with minimal, smooth, and high-fidelity cards
     */
    function renderWishlistPage() {
        const container = document.getElementById('wishlist-page-container');
        if (!container) return;

        updateWishlistCount();

        const lang = (typeof window !== 'undefined' && window.currentLang) ? window.currentLang : ((typeof localStorage !== 'undefined') ? (localStorage.getItem('ezone_language') || 'en') : 'en');
        const emptyTitle = (typeof locales !== 'undefined' && locales[lang] && locales[lang]['wishlist-empty-title']) || 'Your Wishlist is Empty';
        const emptyDesc = (typeof locales !== 'undefined' && locales[lang] && locales[lang]['wishlist-empty-desc']) || 'Explore our store and tap the heart icon on any modular switch, wire, batten, or distribution box to save it here!';
        const browseBtnText = (typeof locales !== 'undefined' && locales[lang] && locales[lang]['wishlist-browse-btn']) || 'Browse Products';
        const sampleBtnText = (typeof locales !== 'undefined' && locales[lang] && locales[lang]['wishlist-sample-btn']) || 'Load Sample Items';

        // 1. Empty State
        if (wishlist.length === 0) {
            container.innerHTML = `
                <div class="bg-white dark:bg-slate-900/90 rounded-3xl p-8 sm:p-14 border border-slate-200 dark:border-teal-900/50 text-center shadow-xs max-w-lg mx-auto my-6 select-none">
                    <div class="w-20 h-20 bg-rose-50 dark:bg-rose-950/50 text-rose-500 rounded-3xl flex items-center justify-center mx-auto text-3xl shadow-inner mb-4">
                        <i class="far fa-heart"></i>
                    </div>
                    <h2 class="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">${emptyTitle}</h2>
                    <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto mt-2 leading-relaxed">
                        ${emptyDesc}
                    </p>
                    <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
                        <a href="index.html#categories-section" class="bg-[#005244] hover:bg-[#004237] text-white font-extrabold text-xs sm:text-sm py-2.5 px-6 rounded-2xl shadow-sm transition active:scale-95 flex items-center gap-2">
                            <i class="fas fa-boxes"></i> <span>${browseBtnText}</span>
                        </a>
                        <button type="button" onclick="restoreSampleWishlist()" class="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs sm:text-sm py-2.5 px-4 rounded-2xl border border-slate-200 dark:border-slate-700 transition cursor-pointer">
                            <i class="fas fa-rotate-left"></i> <span>${sampleBtnText}</span>
                        </button>
                    </div>
                </div>
            `;
            updateWishlistBottomDock();
            return;
        }

        const pList = (typeof products !== 'undefined' && Array.isArray(products)) ? products :
                      ((typeof originalProducts !== 'undefined' && Array.isArray(originalProducts)) ? originalProducts : []);

        let html = '';

        const addBtnText = (typeof locales !== 'undefined' && locales[lang] && locales[lang]['cart-add-to-cart']) 
            ? locales[lang]['cart-add-to-cart'] 
            : 'Add to Cart';
        const buyNowBtnText = (typeof locales !== 'undefined' && locales[lang] && locales[lang]['wishlist-buy-now']) 
            ? locales[lang]['wishlist-buy-now'] 
            : 'Buy Now';
        const viewDetailsText = (typeof locales !== 'undefined' && locales[lang] && locales[lang]['wishlist-view-details']) 
            ? locales[lang]['wishlist-view-details'] 
            : 'View Details';
        const copyLinkText = (typeof locales !== 'undefined' && locales[lang] && locales[lang]['wishlist-copy-link']) 
            ? locales[lang]['wishlist-copy-link'] 
            : 'Copy Link';
        const removeText = (typeof locales !== 'undefined' && locales[lang] && locales[lang]['wishlist-remove']) 
            ? locales[lang]['wishlist-remove'] 
            : 'Remove';
        const reviewsUnit = (typeof locales !== 'undefined' && locales[lang] && locales[lang]['wishlist-reviews']) 
            ? locales[lang]['wishlist-reviews'] 
            : 'reviews';

        wishlist.forEach(id => {
            const p = pList.find(x => String(x.id) === String(id));
            if (!p) return;

            const strId = String(p.id);
            if (!wishlistQuantities[strId]) wishlistQuantities[strId] = 1;
            const qty = wishlistQuantities[strId];
            const isSelected = selectedWishlistItems.has(strId);

            // Calculations & Unknown Price Handling
            const isPriceUnknown = (!p.price || p.price === '??' || String(p.price).trim() === '??' || isNaN(Number(p.price)));
            const price = isPriceUnknown ? 0 : Number(p.price);
            const mrp = p.originalPrice || Math.round(price * 1.25);
            const discount = isPriceUnknown ? 0 : (p.discountPercent || Math.round(((mrp - price) / mrp) * 100) || 20);

            const formattedPrice = price % 1 === 0 ? price : price.toFixed(2);
            const formattedMrp = mrp % 1 === 0 ? mrp : mrp.toFixed(0);

            let priceContentHtml = '';
            if (isPriceUnknown) {
                priceContentHtml = `
                    <span class="text-sm sm:text-base font-black text-amber-500 dark:text-amber-400">Price: ??</span>
                    <span class="text-[9.5px] font-extrabold text-teal-700 bg-teal-50 dark:bg-teal-950/60 dark:text-teal-300 border border-teal-200/80 dark:border-teal-800/40 px-2 py-0.5 rounded-md leading-none">Best Price on Call</span>
                `;
            } else {
                priceContentHtml = `
                    <span class="text-sm sm:text-base font-black text-emerald-700 dark:text-emerald-400">₹${formattedPrice}/-</span>
                    <span class="text-xs text-slate-400 line-through">₹${formattedMrp}</span>
                    <span class="text-[9.5px] font-extrabold text-rose-600 bg-rose-50 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-200/80 dark:border-rose-800/40 px-1.5 py-0.5 rounded-md leading-none">${discount}% OFF</span>
                `;
            }

            // Image
            const embeddedImage = (typeof getEmbeddedProductImage === 'function') ? getEmbeddedProductImage(p) : '';
            const actualImg = p.customImage || (Array.isArray(p.images) && p.images[0]) || p.image || embeddedImage;
            const hasImg = !!actualImg;
            const imgUrl = actualImg || 'images/logo.webp';
            const displayName = typeof getLocalizedProductName === 'function' ? getLocalizedProductName(p.name) : p.name;

            // Metadata & Badges
            const meta = getDeterministicProductMeta(p);
            const localizedBadge = (meta.textKey && locales[lang] && locales[lang][meta.textKey]) 
                ? locales[lang][meta.textKey] 
                : meta.badgeText;
            const brandText = String(p.brand || 'E-ZONE').toUpperCase();
            const catText = String(p.category || 'SWITCHES').toUpperCase();

            html += `
                <div id="wishlist-card-${strId}" class="wishlist-ref-card group bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-teal-900/40 rounded-2xl p-3 sm:p-4 shadow-sm hover:shadow-md transition-all duration-200 relative select-none overflow-hidden">
                    
                    <!-- Top Row: Checkbox + Brand/Category Tag ON LEFT | Heart + 3-Dots Menu ON RIGHT -->
                    <div class="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-slate-100 dark:border-slate-800/80">
                        <div class="flex items-center gap-2.5 min-w-0">
                            <input type="checkbox" data-check-id="${strId}" onchange="toggleWishlistSelection('${strId}', event)" class="wishlist-checkbox shrink-0" ${isSelected ? 'checked' : ''} aria-label="Select ${displayName}">
                            <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-teal-700 dark:text-teal-300 font-bold text-[10px] sm:text-[10.5px] uppercase tracking-wider truncate border border-slate-200/60 dark:border-slate-700/60">
                                <span class="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0"></span>
                                <span class="truncate">${brandText} • ${catText}</span>
                            </div>
                        </div>

                        <div class="flex items-center gap-1 shrink-0">
                            <button type="button" onclick="toggleWishlistItem('${strId}', event)" class="w-8 h-8 rounded-full flex items-center justify-center text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/60 active:scale-90 transition cursor-pointer" title="Remove from Wishlist" aria-label="Remove from Wishlist">
                                <i class="fas fa-heart text-sm sm:text-base text-rose-500"></i>
                            </button>
                            <div class="relative">
                                <button type="button" onclick="toggleCardMenu('${strId}', event)" class="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition cursor-pointer" title="More Options" aria-label="More Options">
                                    <i class="fas fa-ellipsis-vertical text-sm"></i>
                                </button>
                                <div id="card-menu-${strId}" class="card-popover-menu hidden absolute right-0 top-9 z-30 bg-white dark:bg-slate-800 border border-slate-200 dark:border-teal-900 rounded-xl shadow-xl py-1 w-40 text-xs">
                                    <a href="product.html?id=${encodeURIComponent(strId)}" class="flex items-center gap-2 px-3 py-2 text-slate-700 dark:text-gray-200 hover:bg-slate-50 dark:hover:bg-slate-700">
                                        <i class="fas fa-eye text-teal-600"></i> ${viewDetailsText}
                                    </a>
                                    <button type="button" onclick="copyProductLink('${strId}', event)" class="w-full text-left flex items-center gap-2 px-3 py-2 text-slate-700 dark:text-gray-200 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer">
                                        <i class="fas fa-link text-blue-500"></i> ${copyLinkText}
                                    </button>
                                    <button type="button" onclick="shareOnWhatsApp('${strId}', event)" class="w-full text-left flex items-center gap-2 px-3 py-2 text-slate-700 dark:text-gray-200 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer">
                                        <i class="fab fa-whatsapp text-emerald-500"></i> WhatsApp
                                    </button>
                                    <div class="border-t border-slate-100 dark:border-slate-700 my-1"></div>
                                    <button type="button" onclick="toggleWishlistItem('${strId}', event)" class="w-full text-left flex items-center gap-2 px-3 py-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer">
                                        <i class="fas fa-trash-alt"></i> ${removeText}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Middle Row: Product Thumbnail ON LEFT | Details, Ratings, Pricing ON RIGHT -->
                    <div class="flex items-center gap-3.5 sm:gap-4">
                        <div class="relative shrink-0">
                            <div class="w-22 h-22 sm:w-26 sm:h-26 bg-slate-50 dark:bg-slate-800/90 rounded-2xl border border-slate-150 dark:border-slate-700/60 p-1 flex items-center justify-center overflow-hidden cursor-pointer group-hover:border-emerald-400/80 transition" onclick="window.location.href='product.html?id=${encodeURIComponent(strId)}'">
                                ${hasImg 
                                    ? `<img src="${imgUrl}" alt="${displayName}" class="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105" onerror="this.onerror=null; this.src='images/logo.png';">`
                                    : `<div class="prod-placeholder-inner w-full h-full p-1">
                                        <div class="prod-placeholder-icon-wrap w-8 h-8 mb-1">
                                             <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                        </div>
                                        <span class="prod-coming-soon-badge text-[8px] px-1.5 py-0.2">
                                            <span class="pulse-dot"></span>
                                            <span>Coming Soon</span>
                                        </span>
                                       </div>`}
                            </div>
                            <div class="absolute -bottom-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap">
                                <span class="${meta.badgeStyle} text-[8.5px] sm:text-[9px] font-black px-2 py-0.5 rounded-full inline-flex items-center gap-1 shadow-sm leading-none border border-white/20">
                                    ${meta.badgeIcon} ${localizedBadge}
                                </span>
                            </div>
                        </div>

                        <div class="flex-1 min-w-0 pr-1">
                            <a href="product.html?id=${encodeURIComponent(strId)}" class="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white hover:text-emerald-700 dark:hover:text-emerald-400 line-clamp-2 leading-snug transition block" title="${displayName}">
                                ${displayName}
                            </a>

                            <div class="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                                <span class="text-amber-400 font-black flex items-center gap-1">
                                    <i class="fas fa-star text-[11px]"></i> ${meta.rating}
                                </span>
                                <span class="text-[11px] text-slate-400">(${meta.reviews} ${reviewsUnit})</span>
                            </div>

                            <div class="flex items-baseline gap-2 mt-2 flex-wrap">
                                ${priceContentHtml}
                            </div>
                        </div>
                    </div>

                    <!-- Bottom Row: Quantity Stepper ON LEFT | Add to Cart & Buy Now ON RIGHT -->
                    <div class="flex items-center justify-between gap-1.5 sm:gap-2.5 pt-3 mt-3 border-t border-slate-100 dark:border-slate-800/80 min-w-0">
                        <div class="inline-flex items-center justify-between border border-emerald-200/90 dark:border-teal-800/80 bg-emerald-50/60 dark:bg-teal-950/50 rounded-xl px-1 sm:px-1.5 py-1 w-20 sm:w-24 shrink-0 select-none shadow-xs">
                            <button type="button" onclick="changeWishlistQty('${strId}', -1, event)" class="w-5.5 h-5.5 sm:w-6 sm:h-6 rounded-lg text-emerald-800 dark:text-emerald-300 font-black flex items-center justify-center hover:bg-emerald-100 dark:hover:bg-teal-800/60 active:scale-90 transition cursor-pointer" aria-label="Decrease Quantity">
                                <i class="fas fa-minus text-[9px] sm:text-[10px]"></i>
                            </button>
                            <span id="wishlist-qty-val-${strId}" class="text-[11px] sm:text-xs font-black text-slate-800 dark:text-white px-0.5 sm:px-1">${qty}</span>
                            <button type="button" onclick="changeWishlistQty('${strId}', 1, event)" class="w-5.5 h-5.5 sm:w-6 sm:h-6 rounded-lg text-emerald-800 dark:text-emerald-300 font-black flex items-center justify-center hover:bg-emerald-100 dark:hover:bg-teal-800/60 active:scale-90 transition cursor-pointer" aria-label="Increase Quantity">
                                <i class="fas fa-plus text-[9px] sm:text-[10px]"></i>
                            </button>
                        </div>

                        <div class="flex items-center gap-1.5 sm:gap-2 grow min-w-0 justify-end">
                            <button type="button" onclick="addWishlistItemToCart('${strId}', event)" class="flex-1 sm:flex-initial max-w-[125px] sm:max-w-none bg-[#005244] hover:bg-[#004237] text-white text-[11px] sm:text-xs font-bold py-2 px-2 sm:px-3.5 rounded-xl shadow-xs hover:shadow transition flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap active:scale-98 cursor-pointer shrink min-w-0">
                                <i class="fas fa-shopping-cart text-[10px] sm:text-[11px] shrink-0"></i>
                                <span class="truncate">${addBtnText}</span>
                            </button>

                            <button type="button" onclick="buyWishlistItemNow('${strId}', event)" class="flex-1 sm:flex-initial max-w-[110px] sm:max-w-none bg-[#d7f5ea] hover:bg-[#c3eedd] text-[#005244] text-[11px] sm:text-xs font-bold py-2 px-2 sm:px-3.5 rounded-xl transition flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap active:scale-98 cursor-pointer shrink min-w-0">
                                <i class="fas fa-bolt text-[10px] sm:text-[11px] text-[#005244] shrink-0"></i>
                                <span class="truncate">${buyNowBtnText}</span>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;
        updateWishlistBottomDock();
    }

    window.renderWishlistPage = renderWishlistPage;
    window.isProductWishlisted = isWishlisted;

    // Toast helper
    function showToastMessage(msg) {
        let toast = document.getElementById('ezone-global-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'ezone-global-toast';
            toast.className = 'fixed top-5 left-1/2 -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0 z-[20000000] bg-slate-950/95 backdrop-blur-md text-white text-xs font-bold px-4 py-2.5 rounded-2xl shadow-2xl border border-teal-500/50 transition-all duration-300 transform opacity-0 pointer-events-none flex items-center gap-2 max-w-[90vw] whitespace-normal';
            document.body.appendChild(toast);
        }
        toast.innerHTML = msg;
        toast.style.transform = window.innerWidth < 640 ? 'translateX(-50%) translateY(0)' : 'translateY(0)';
        toast.style.opacity = '1';
        
        clearTimeout(toast._timeout);
        toast._timeout = setTimeout(() => {
            toast.style.transform = window.innerWidth < 640 ? 'translateX(-50%) translateY(-20px)' : 'translateY(-20px)';
            toast.style.opacity = '0';
        }, 2500);
    }
    window.showToastMessage = showToastMessage;

    // Modal backward compatibility
    window.openWishlistPage = function() { window.location.href = 'wishlist.html'; };
    window.openWishlistModal = function() { window.location.href = 'wishlist.html'; };
    window.closeWishlistModal = function() { window.location.href = 'index.html'; };

    loadWishlist();
    document.addEventListener('DOMContentLoaded', loadWishlist);
    window.addEventListener('storage', function(e) {
        if (e.key === 'ezone_wishlist') {
            loadWishlist();
        } else if (e.key === 'ezone_language') {
            if (typeof renderWishlistPage === 'function') renderWishlistPage();
            if (typeof updateWishlistCount === 'function') updateWishlistCount();
        }
    });
    document.addEventListener('visibilitychange', function() {
        if (document.visibilityState === 'visible') {
            loadWishlist();
        }
    });
    window.addEventListener('focus', function() {
        loadWishlist();
    });
    window.loadWishlist = loadWishlist;
})();
