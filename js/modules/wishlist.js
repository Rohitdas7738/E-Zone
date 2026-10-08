// ================================================================
// E-ZONE WISHLIST MODULE
// ================================================================

(function(){
    let wishlist = [];

    function loadWishlist() {
        try {
            const stored = localStorage.getItem('ezone_wishlist');
            wishlist = stored ? JSON.parse(stored) : [];
            if (!Array.isArray(wishlist)) wishlist = [];
        } catch(e) {
            wishlist = [];
        }
        updateWishlistCount();
        if (typeof renderWishlistPage === 'function') {
            renderWishlistPage();
        }
    }

    function saveWishlist() {
        try {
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
        const countText = document.getElementById('wishlist-items-count-text');
        if (countText) {
            countText.textContent = `${count} ${count === 1 ? 'item' : 'items'} saved`;
        }
        const pageBadge = document.getElementById('wishlist-page-count-badge');
        if (pageBadge) {
            pageBadge.textContent = `${count} ${count === 1 ? 'item' : 'items'}`;
        }
        const addAllBtn = document.getElementById('wishlist-add-all-btn');
        if (addAllBtn) {
            addAllBtn.style.display = count > 0 ? 'inline-flex' : 'none';
        }
        const clearAllBtn = document.getElementById('wishlist-clear-all-btn');
        if (clearAllBtn) {
            clearAllBtn.style.display = count > 0 ? 'inline-flex' : 'none';
        }
    }

    function spawnWishlistSparkleBurst(originEl) {
        if (!originEl || !(originEl instanceof HTMLElement)) return;
        const rect = originEl.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const colors = ['#f43f5e', '#fb7185', '#f59e0b', '#ec4899', '#14b8a6', '#f43f5e', '#fbbf24', '#e11d48'];

        for (let i = 0; i < 8; i++) {
            const p = document.createElement('div');
            p.className = 'ezone-burst-particle';
            const angle = (i * 45) * (Math.PI / 180);
            const dist = 28 + Math.random() * 18;
            const dx = Math.cos(angle) * dist;
            const dy = Math.sin(angle) * dist;
            p.style.left = centerX + 'px';
            p.style.top = centerY + 'px';
            p.style.setProperty('--dx', `${dx}px`);
            p.style.setProperty('--dy', `${dy}px`);
            p.style.backgroundColor = colors[i % colors.length];
            p.style.boxShadow = `0 0 8px ${colors[i % colors.length]}`;
            document.body.appendChild(p);
            setTimeout(() => p.remove(), 550);
        }
    }

    function getVisibleWishlistTarget() {
        const candidates = [
            document.getElementById('mobile-bottom-wishlist-count'),
            document.querySelector('#mobile-bottom-nav button[aria-label="Wishlist"]'),
            document.getElementById('nav-wishlist-btn'),
            document.getElementById('nav-wishlist-count'),
            document.querySelector('button[onclick*="openWishlistModal"]')
        ];

        for (let el of candidates) {
            if (!el) continue;
            const r = el.getBoundingClientRect();
            if (r.width > 0 && r.height > 0 && r.bottom >= 0 && r.top <= window.innerHeight) {
                if (window.innerWidth < 1280) {
                    if (el.closest('#mobile-bottom-nav')) return el;
                } else {
                    if (!el.closest('#mobile-bottom-nav')) return el;
                }
            }
        }

        for (let el of candidates) {
            if (!el) continue;
            const r = el.getBoundingClientRect();
            if (r.width > 0 && r.height > 0) return el;
        }
        return candidates.find(c => !!c) || null;
    }

    function flyHeartToTarget(originEl) {
        if (!originEl || !(originEl instanceof HTMLElement)) return;
        const targetEl = getVisibleWishlistTarget();
        if (!targetEl) return;

        const startRect = originEl.getBoundingClientRect();
        const targetRect = targetEl.getBoundingClientRect();

        const startX = startRect.left + startRect.width / 2 - 16;
        const startY = startRect.top + startRect.height / 2 - 16;

        const targetX = targetRect.left + targetRect.width / 2 - 16;
        const targetY = targetRect.top + targetRect.height / 2 - 16;

        const tx = targetX - startX;
        const ty = targetY - startY;

        const heartOrb = document.createElement('div');
        heartOrb.className = 'flying-heart-orb';
        heartOrb.style.left = startX + 'px';
        heartOrb.style.top = startY + 'px';
        heartOrb.style.setProperty('--tx', `${tx}px`);
        heartOrb.style.setProperty('--ty', `${ty}px`);
        heartOrb.innerHTML = '<i class="fas fa-heart"></i>';

        document.body.appendChild(heartOrb);

        setTimeout(() => {
            document.querySelectorAll('#nav-wishlist-count, #mobile-bottom-wishlist-count, #nav-wishlist-btn').forEach(badge => {
                badge.classList.remove('badge-pop-pulse', 'bag-bounce');
                void badge.offsetWidth;
                badge.classList.add('badge-pop-pulse');
                setTimeout(() => badge.classList.remove('badge-pop-pulse'), 500);
            });
            targetEl.classList.add('badge-ripple-active');
            setTimeout(() => targetEl.classList.remove('badge-ripple-active'), 650);
        }, 380);

        setTimeout(() => {
            heartOrb.remove();
        }, 550);
    }

    function isUserLoggedIn() {
        try {
            const raw = localStorage.getItem('ezone_auth_user');
            if (!raw) return false;
            const u = JSON.parse(raw);
            return !!(u && (u.uid || u.email || u.name));
        } catch(e) {
            return false;
        }
    }

    let wishlistBannerTimeout = null;

    window.closeWishlistLoginBanner = function() {
        const banner = document.getElementById('wishlist-login-first-banner');
        if (!banner) return;
        banner.style.transform = 'translateY(-30px)';
        banner.style.opacity = '0';
        clearTimeout(wishlistBannerTimeout);
        setTimeout(() => {
            if (banner && banner.parentNode) banner.remove();
        }, 320);
    };

    function showWishlistLoginBanner(prodName, triggerBtn) {
        let existing = document.getElementById('wishlist-login-first-banner');
        if (existing) existing.remove();

        const redirectUrl = encodeURIComponent(window.location.pathname + window.location.search);
        const safeName = prodName ? String(prodName).replace(/[<>&"]/g, ch => ({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[ch])) : 'this item';

        const banner = document.createElement('div');
        banner.id = 'wishlist-login-first-banner';
        banner.className = 'fixed top-4 inset-x-3 sm:inset-x-auto sm:right-6 sm:max-w-md z-[99999999] bg-slate-950/95 backdrop-blur-xl border-2 border-rose-500/70 rounded-3xl p-4 sm:p-5 text-white shadow-2xl shadow-rose-950/60 transition-all duration-300 transform translate-y-0 opacity-100 animate-slide-down-banner';
        
        banner.innerHTML = `
            <div class="flex items-start gap-3.5">
                <div class="w-11 h-11 rounded-2xl bg-gradient-to-tr from-rose-600 via-pink-600 to-amber-500 flex items-center justify-center text-white shrink-0 shadow-lg shadow-rose-600/40">
                    <i class="fas fa-heart text-xl animate-pulse"></i>
                </div>
                <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-1.5">
                            <span class="text-[11px] font-black uppercase tracking-wider text-rose-300 bg-rose-950/90 border border-rose-500/40 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                                <i class="fas fa-lock text-[10px]"></i> Login First
                            </span>
                            <span class="text-[10px] text-amber-300 font-bold hidden sm:inline">• E-ZONE Account</span>
                        </div>
                        <button type="button" onclick="closeWishlistLoginBanner()" class="text-slate-400 hover:text-white transition p-1 cursor-pointer rounded-lg hover:bg-slate-800" title="Close" aria-label="Close banner">
                            <i class="fas fa-times text-xs"></i>
                        </button>
                    </div>

                    <h4 class="text-sm sm:text-base font-black text-white mt-1.5 leading-snug">
                        Please Log In to Save to Wishlist!
                    </h4>
                    <p class="text-xs text-slate-300 mt-1 leading-relaxed">
                        Please log in first to add <strong class="text-rose-300 font-bold">"${safeName}"</strong> to your wishlist and save your favorites across all devices.
                    </p>

                    <div class="mt-3.5 flex items-center gap-2 flex-wrap">
                        <a href="login.html?redirect=${redirectUrl}" class="bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white font-black text-xs py-2 px-4 rounded-xl shadow-md shadow-rose-900/40 transition active:scale-95 flex items-center gap-1.5 cursor-pointer">
                            <i class="fas fa-sign-in-alt text-xs"></i>
                            <span>Log In Now</span>
                            <i class="fas fa-arrow-right text-[10px] ml-0.5"></i>
                        </a>
                        <a href="login.html?redirect=${redirectUrl}#signup" class="bg-slate-800/90 hover:bg-slate-700 text-slate-200 font-bold text-xs py-2 px-3 rounded-xl border border-slate-700 transition cursor-pointer">
                            Create Account
                        </a>
                        <button type="button" onclick="closeWishlistLoginBanner()" class="text-[11px] text-slate-400 hover:text-slate-200 font-semibold py-1 px-2 ml-auto cursor-pointer">
                            Dismiss
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(banner);

        clearTimeout(wishlistBannerTimeout);
        wishlistBannerTimeout = setTimeout(() => {
            closeWishlistLoginBanner();
        }, 8000);
    }
    window.showWishlistLoginBanner = showWishlistLoginBanner;

    window.toggleWishlistItem = function(id, event) {
        if (event) event.stopPropagation();
        const strId = String(id);
        const index = wishlist.indexOf(strId);

        // Find primary clicked button
        let triggerBtn = event ? (event.currentTarget || event.target.closest('button') || event.target) : null;
        if (!triggerBtn || !(triggerBtn instanceof HTMLElement)) {
            triggerBtn = document.querySelector(`[data-wishlist-id="${strId}"]`);
        }

        // AUTH GUARD: If user is not logged in, prevent adding to wishlist and display "Login First" banner
        if (index === -1 && !isUserLoggedIn()) {
            if (triggerBtn && triggerBtn instanceof HTMLElement) {
                triggerBtn.classList.remove('heart-lock-shake');
                void triggerBtn.offsetWidth;
                triggerBtn.classList.add('heart-lock-shake');
                setTimeout(() => triggerBtn.classList.remove('heart-lock-shake'), 600);
            }
            const pList = (typeof products !== 'undefined' && Array.isArray(products)) ? products :
                          ((typeof originalProducts !== 'undefined' && Array.isArray(originalProducts)) ? originalProducts : []);
            const p = pList.find(x => String(x.id) === strId) || (typeof currentProduct !== 'undefined' && currentProduct && String(currentProduct.id) === strId ? currentProduct : null);
            const name = p ? p.name : 'Item';

            showWishlistLoginBanner(name, triggerBtn);
            if (typeof showToastMessage === 'function') {
                showToastMessage("🔒 Please login first to add items to your wishlist");
            }
            return;
        }

        let added = false;
        if (index > -1) {
            wishlist.splice(index, 1);
        } else {
            wishlist.push(strId);
            added = true;
        }

        saveWishlist();
        updateWishlistCount(added);

        // Update all heart icons and buttons on page
        document.querySelectorAll(`[data-wishlist-id="${strId}"]`).forEach(btn => {
            const icon = btn.querySelector('i');
            if (icon) {
                if (added) {
                    icon.className = 'fas fa-heart text-rose-600 text-sm';
                    btn.classList.add('wishlisted');
                } else {
                    icon.className = 'far fa-heart text-gray-400 hover:text-rose-500 text-sm';
                    btn.classList.remove('wishlisted');
                }
            }
            if (added) {
                btn.classList.remove('heart-spring-pop');
                void btn.offsetWidth;
                btn.classList.add('heart-spring-pop');
                setTimeout(() => btn.classList.remove('heart-spring-pop'), 550);
            }
        });

        // Trigger micro-sparkle burst & flying heart if adding
        if (added && triggerBtn) {
            spawnWishlistSparkleBurst(triggerBtn);
            flyHeartToTarget(triggerBtn);
        }

        // Show toast
        const p = typeof products !== 'undefined' ? products.find(x => String(x.id) === strId) : null;
        const name = p ? p.name : 'Item';
        if (typeof showToastMessage === 'function') {
            showToastMessage(added ? `❤️ Added "${name}" to Wishlist` : `Removed from Wishlist`);
        }

        // If on dedicated wishlist page, re-render
        if (typeof renderWishlistPage === 'function') {
            renderWishlistPage();
        }

        // If modal open, re-render
        const modal = document.getElementById('wishlist-modal');
        if (modal && !modal.classList.contains('hidden')) {
            renderWishlistItems();
        }
    };

    window.openWishlistPage = function() {
        window.location.href = 'wishlist.html';
    };

    window.openWishlistModal = function() {
        if (window.location.pathname.endsWith('wishlist.html') || window.location.pathname.includes('wishlist.html')) {
            if (typeof renderWishlistPage === 'function') renderWishlistPage();
            return;
        }
        // Seamlessly navigate to dedicated wishlist page
        window.location.href = 'wishlist.html';
    };

    window.closeWishlistModal = function() {
        const modal = document.getElementById('wishlist-modal');
        if (!modal) return;
        modal.classList.remove('flex');
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    };

    function renderWishlistItems() {
        const container = document.getElementById('wishlist-items-container');
        if (!container) return;

        if (wishlist.length === 0) {
            const loggedIn = isUserLoggedIn();
            const guestPrompt = !loggedIn ? `
                <div class="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-2xl text-left flex items-start gap-2.5">
                    <i class="fas fa-lock text-amber-600 text-xs mt-0.5 shrink-0"></i>
                    <div class="text-[11px] text-amber-900 leading-tight">
                        <strong class="font-bold text-amber-950">Login Required:</strong> You are not logged in. <a href="login.html" class="underline font-bold text-teal-800 hover:text-teal-950">Sign in</a> to save and sync items to your wishlist.
                    </div>
                </div>
            ` : '';

            container.innerHTML = `
                <div class="text-center py-10 px-4 space-y-3">
                    <div class="w-16 h-16 bg-rose-50 text-rose-400 rounded-full flex items-center justify-center mx-auto text-2xl shadow-inner">
                        <i class="far fa-heart"></i>
                    </div>
                    <h4 class="text-base font-black text-gray-800">Your Wishlist is Empty</h4>
                    <p class="text-xs text-gray-500 max-w-xs mx-auto">Explore our store and tap the heart icon on any product to save your favorite electrical goods here!</p>
                    ${guestPrompt}
                    <div class="pt-2 flex items-center justify-center gap-2">
                        <button type="button" onclick="closeWishlistModal()" class="bg-gradient-to-r from-rose-600 to-teal-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow hover:opacity-95 transition cursor-pointer">
                            Browse Products
                        </button>
                        ${!loggedIn ? `<a href="login.html" class="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-4 py-2.5 rounded-xl transition cursor-pointer">Log In</a>` : ''}
                    </div>
                </div>
            `;
            return;
        }

        let html = '';
        wishlist.forEach(id => {
            const p = typeof products !== 'undefined' ? products.find(x => String(x.id) === String(id)) : null;
            if (!p) return;

            const mrp = (p.price * 1.25).toFixed(0);
            const discount = p.discountPercent || 20;
            const imgUrl = p.customImage || (typeof getEmbeddedProductImage === 'function' ? getEmbeddedProductImage(p) : 'images/logo.webp') || 'images/logo.webp';
            const displayName = typeof getLocalizedProductName === 'function' ? getLocalizedProductName(p.name) : p.name;

            html += `
                <div class="bg-white rounded-2xl p-3.5 border border-gray-200 shadow-sm hover:shadow-md transition flex flex-col sm:flex-row items-center gap-3.5">
                    <div class="w-20 h-20 bg-gray-50 rounded-xl border border-gray-100 overflow-hidden flex-shrink-0 flex items-center justify-center">
                        <img src="${imgUrl}" alt="${displayName}" class="w-full h-full object-cover" onerror="this.onerror=null; this.src='images/logo.png';">
                    </div>
                    <div class="flex-1 min-w-0 text-center sm:text-left">
                        <div class="text-[10px] font-black text-teal-700 uppercase tracking-wider">${p.brand || 'E-ZONE'} • ${p.category}</div>
                        <h4 class="font-bold text-xs text-gray-900 leading-tight truncate mt-0.5" title="${displayName}">${displayName}</h4>
                        <div class="flex items-center justify-center sm:justify-start gap-2 mt-1.5">
                            <span class="text-sm font-black text-emerald-700">₹${Number(p.price).toLocaleString('en-IN')}/-</span>
                            <span class="text-[10px] text-gray-400 line-through">₹${mrp}</span>
                            <span class="text-[9px] bg-rose-100 text-rose-700 font-bold px-1.5 py-0.5 rounded">${discount}% OFF</span>
                        </div>
                    </div>
                    <div class="flex sm:flex-col gap-1.5 w-full sm:w-auto shrink-0 justify-end">
                        <button type="button" onclick="moveWishlistToCart('${p.id}', event)" class="flex-1 sm:flex-none bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold py-1.5 px-3 rounded-xl flex items-center justify-center gap-1.5 shadow transition cursor-pointer">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                        <div class="flex gap-1.5 w-full">
                            <button type="button" onclick="if(window.shareProduct) window.shareProduct('${p.id}', event)" class="flex-1 bg-slate-100 hover:bg-teal-50 text-teal-800 text-xs font-bold py-1.5 px-2.5 rounded-xl border border-slate-200 flex items-center justify-center gap-1 shadow-sm transition cursor-pointer" title="Share Product">
                                <i class="fas fa-share-alt text-teal-700"></i> Share
                            </button>
                            <button type="button" onclick="toggleWishlistItem('${p.id}', event)" class="flex-1 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold py-1.5 px-2.5 rounded-xl flex items-center justify-center gap-1 transition cursor-pointer" title="Remove from Wishlist">
                                <i class="fas fa-trash-alt"></i> Remove
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;
    }

    window.moveWishlistToCart = function(id, event) {
        if (event) event.stopPropagation();
        if (typeof window.addToCart === 'function') {
            window.addToCart(id, event);
        }
        // Remove from wishlist
        const index = wishlist.indexOf(String(id));
        if (index > -1) {
            wishlist.splice(index, 1);
            saveWishlist();
            renderWishlistItems();
            renderWishlistPage();
        }
    };

    window.addAllWishlistToCart = function() {
        if (wishlist.length === 0) return;
        const copy = [...wishlist];
        copy.forEach(id => {
            if (typeof window.addToCart === 'function') {
                window.addToCart(id);
            }
        });
        wishlist = [];
        saveWishlist();
        renderWishlistItems();
        renderWishlistPage();
        if (typeof showToastMessage === 'function') {
            showToastMessage("🎉 All wishlist items moved to your shopping cart!");
        }
    };

    window.clearWishlist = function() {
        if (wishlist.length === 0) return;
        if (confirm("Are you sure you want to clear your entire wishlist?")) {
            wishlist = [];
            saveWishlist();
            renderWishlistItems();
            renderWishlistPage();
            document.querySelectorAll('[data-wishlist-id]').forEach(btn => {
                const icon = btn.querySelector('i');
                if (icon) icon.className = 'far fa-heart text-gray-400 hover:text-rose-500 text-sm';
            });
        }
    };

    /**
     * Render the full dedicated Wishlist page (wishlist.html)
     */
    function renderWishlistPage() {
        const container = document.getElementById('wishlist-page-container');
        if (!container) return;

        updateWishlistCount();

        if (wishlist.length === 0) {
            const loggedIn = isUserLoggedIn();
            const guestPrompt = !loggedIn ? `
                <div class="mt-4 p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-700/60 rounded-2xl text-left flex items-start gap-3 max-w-md mx-auto">
                    <i class="fas fa-lock text-amber-600 dark:text-amber-400 text-sm mt-0.5 shrink-0"></i>
                    <div class="text-xs text-amber-900 dark:text-amber-200 leading-normal">
                        <strong class="font-bold text-amber-950 dark:text-amber-100">Sync with Account:</strong> You are browsing as a guest. <a href="login.html?redirect=wishlist.html" class="underline font-black text-teal-800 dark:text-teal-400 hover:text-teal-950">Log in</a> to keep your wishlist synced across your phone and PC.
                    </div>
                </div>
            ` : '';

            container.innerHTML = `
                <div class="bg-white dark:bg-cyan-950/30 rounded-3xl p-8 sm:p-14 border border-slate-200 dark:border-teal-800/40 text-center shadow-sm max-w-2xl mx-auto my-6">
                    <div class="w-20 h-20 bg-rose-50 dark:bg-rose-950/50 text-rose-500 rounded-3xl flex items-center justify-center mx-auto text-3xl shadow-inner mb-4">
                        <i class="far fa-heart"></i>
                    </div>
                    <h2 class="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">Your Wishlist is Empty</h2>
                    <p class="text-xs sm:text-sm text-slate-500 dark:text-gray-400 max-w-md mx-auto mt-2 leading-relaxed">
                        You have not saved any electrical products yet. Tap the heart button on any wire, conduit, switchboard, or lighting product to keep it saved here!
                    </p>
                    ${guestPrompt}
                    <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
                        <a href="index.html#categories-section" class="bg-gradient-to-r from-rose-600 via-pink-600 to-teal-700 hover:from-rose-500 hover:to-teal-600 text-white font-black text-xs sm:text-sm py-3 px-6 rounded-xl shadow-lg transition active:scale-95 flex items-center gap-2">
                            <i class="fas fa-boxes"></i> <span>Explore Catalog</span>
                        </a>
                        <a href="cart.html" class="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs sm:text-sm py-3 px-5 rounded-xl border border-slate-300 dark:border-slate-700 transition">
                            <i class="fas fa-shopping-cart"></i> <span>View Cart</span>
                        </a>
                    </div>
                </div>
            `;
            return;
        }

        const pList = (typeof products !== 'undefined' && Array.isArray(products)) ? products :
                      ((typeof originalProducts !== 'undefined' && Array.isArray(originalProducts)) ? originalProducts : []);

        let html = '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">';

        wishlist.forEach(id => {
            const p = pList.find(x => String(x.id) === String(id));
            if (!p) return;

            const mrp = Number((p.price * 1.25).toFixed(0));
            const discount = p.discountPercent || Math.round(((mrp - p.price) / mrp) * 100) || 20;
            const imgUrl = p.customImage || (typeof getEmbeddedProductImage === 'function' ? getEmbeddedProductImage(p) : 'images/logo.webp') || 'images/logo.webp';
            const displayName = typeof getLocalizedProductName === 'function' ? getLocalizedProductName(p.name) : p.name;
            const formattedPrice = Number(p.price).toLocaleString('en-IN');
            const formattedMrp = mrp.toLocaleString('en-IN');

            html += `
                <div class="wishlist-product-card bg-white dark:bg-cyan-950/40 rounded-2xl sm:rounded-3xl p-4 border border-slate-200 dark:border-teal-800/50 shadow-sm flex flex-col justify-between relative group">
                    <div>
                        <!-- Top Image Area -->
                        <div class="aspect-square bg-slate-50 dark:bg-cyan-950/60 rounded-xl sm:rounded-2xl overflow-hidden flex items-center justify-center relative p-3">
                            <img src="${imgUrl}" alt="${displayName}" class="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105" onerror="this.onerror=null; this.src='images/logo.png';">
                            
                            <!-- Remove Wishlist Button -->
                            <button type="button" onclick="toggleWishlistItem('${p.id}', event)" class="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 dark:bg-slate-900/90 text-rose-600 hover:bg-rose-600 hover:text-white shadow-md flex items-center justify-center text-xs transition active:scale-90 cursor-pointer" title="Remove from Wishlist" aria-label="Remove from Wishlist">
                                <i class="fas fa-trash-alt"></i>
                            </button>

                            <!-- Discount Tag -->
                            <span class="absolute bottom-2.5 left-2.5 bg-rose-600 text-white font-black text-[10px] px-2 py-0.5 rounded-full shadow-sm">
                                ${discount}% OFF
                            </span>
                        </div>

                        <!-- Product Metadata -->
                        <div class="mt-3">
                            <div class="flex items-center gap-2">
                                <span class="bg-teal-50 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 font-black text-[9.5px] uppercase tracking-wider px-2 py-0.5 rounded-md">
                                    ${p.brand || 'E-ZONE'}
                                </span>
                                <span class="text-[10px] text-slate-400 dark:text-gray-400 font-semibold truncate">
                                    ${p.category || 'Electrical'}
                                </span>
                            </div>

                            <a href="product.html?id=${encodeURIComponent(p.id)}" class="font-bold text-sm text-slate-900 dark:text-white hover:text-teal-600 dark:hover:text-teal-400 line-clamp-2 mt-1.5 transition leading-snug" title="${displayName}">
                                ${displayName}
                            </a>

                            <!-- Pricing -->
                            <div class="flex items-baseline gap-2 mt-2">
                                <span class="text-base sm:text-lg font-black text-emerald-700 dark:text-emerald-400">₹${formattedPrice}/-</span>
                                <span class="text-xs text-slate-400 line-through">₹${formattedMrp}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Card Actions -->
                    <div class="mt-4 pt-3 border-t border-slate-100 dark:border-teal-900/40 space-y-2">
                        <button type="button" onclick="moveWishlistToCart('${p.id}', event)" class="w-full bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 active:scale-95 text-white text-xs font-black py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 shadow-md transition cursor-pointer">
                            <i class="fas fa-cart-plus"></i>
                            <span>Move to Bag</span>
                        </button>
                        <div class="flex items-center gap-2">
                            <a href="product.html?id=${encodeURIComponent(p.id)}" class="flex-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-gray-300 text-xs font-bold py-1.5 px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-1 transition text-center">
                                <i class="fas fa-eye text-teal-600"></i> View Details
                            </a>
                            <button type="button" onclick="if(window.shareProduct) window.shareProduct('${p.id}', event)" class="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-teal-900/40 text-slate-600 dark:text-gray-300 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-xs transition cursor-pointer" title="Share Product">
                                <i class="fas fa-share-alt text-teal-600"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });

        html += '</div>';
        container.innerHTML = html;
    }

    window.renderWishlistPage = renderWishlistPage;

    window.isProductWishlisted = isWishlisted;

    // Toast helper if not present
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
        }, 2600);
    }
    window.showToastMessage = showToastMessage;

    loadWishlist();
    document.addEventListener('DOMContentLoaded', loadWishlist);
    window.loadWishlist = loadWishlist;
})();
