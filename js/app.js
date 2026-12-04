// ================================================================
// E-ZONE MAIN APPLICATION ENTRY POINT & PRODUCT GRID RENDERER
// ================================================================

        
        function toggleLangMenu(e, menuId) {
            if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
            let target = null;
            if (menuId) {
                target = document.getElementById(menuId);
            }
            if (!target) {
                target = document.getElementById('topbar-lang-menu') || document.getElementById('lang-menu');
            }
            const isCurrentlyHidden = target ? target.classList.contains('hidden') : true;

            // Close all dropdown menus first
            document.querySelectorAll('.lang-dropdown-menu, #lang-menu, #topbar-lang-menu').forEach(m => {
                m.classList.add('hidden');
            });
            const btn = document.getElementById('topbar-lang-btn') || document.querySelector('#lang-dropdown-container button');
            const chevron = document.getElementById('topbar-lang-chevron');
            if (btn) btn.setAttribute('aria-expanded', 'false');
            if (chevron) chevron.classList.remove('rotate-180');

            // Toggle target
            if (target && isCurrentlyHidden) {
                target.classList.remove('hidden');
                if (btn) btn.setAttribute('aria-expanded', 'true');
                if (chevron) chevron.classList.add('rotate-180');
            }
        }

        function changeLanguage(langCode, options = {}) {
            currentLang = langCode || 'en';
            window.currentLang = currentLang;
            try { localStorage.setItem('ezone_language', currentLang); } catch(e) {}
            
            // Hide all language menus
            document.querySelectorAll('.lang-dropdown-menu, #lang-menu, #topbar-lang-menu').forEach(m => {
                m.classList.add('hidden');
            });
            const btn = document.getElementById('topbar-lang-btn') || document.querySelector('#lang-dropdown-container button');
            const chevron = document.getElementById('topbar-lang-chevron');
            if (btn) btn.setAttribute('aria-expanded', 'false');
            if (chevron) chevron.classList.remove('rotate-180');
            
            let labelText = "English";
            if (currentLang === "bn") { labelText = "বাংলা"; }
            else if (currentLang === "hi") { labelText = "हिंदी"; }
            else { labelText = "English"; }

            document.querySelectorAll("#current-lang-label, .current-lang-label").forEach(el => {
                el.innerText = labelText;
            });

            // Update active checkmarks inside all dropdowns
            document.querySelectorAll('.lang-dropdown-menu button[data-lang], #topbar-lang-menu button[data-lang], #lang-menu button[data-lang]').forEach(btn => {
                const isSelected = btn.dataset.lang === currentLang;
                const checkIcon = (typeof btn.querySelector === 'function') ? btn.querySelector('.lang-check-icon') : null;
                if (isSelected) {
                    btn.classList.add('lang-active', 'bg-teal-50', 'text-teal-900', 'font-black');
                    if (checkIcon) {
                        checkIcon.classList.remove('hidden');
                        checkIcon.style.display = 'inline-block';
                    }
                } else {
                    btn.classList.remove('lang-active', 'bg-teal-50', 'text-teal-900', 'font-black');
                    if (checkIcon) {
                        checkIcon.classList.add('hidden');
                        checkIcon.style.display = 'none';
                    }
                }
            });

            document.querySelectorAll('[data-key]').forEach(el => {
                const key = el.getAttribute('data-key');
                if (key === 'nav-login') {
                    const u = (typeof window.getEZoneUser === 'function') ? window.getEZoneUser() : (function() {
                        try {
                            const raw = localStorage.getItem('ezone_auth_user');
                            return raw ? JSON.parse(raw) : null;
                        } catch(e) { return null; }
                    })();
                    if (u && (u.name || u.email || u.uid || u.phone)) {
                        return; // Preserve authenticated user button state
                    }
                }
                const dict = (typeof locales !== 'undefined' && locales[currentLang]) ? locales[currentLang] : (window.locales ? window.locales[currentLang] : null);
                if(dict && dict[key]) {
                    el.innerText = dict[key];
                }
            });

            if (typeof window.updateNavLoginUI === 'function') {
                window.updateNavLoginUI();
            }
            
            if (typeof renderCategoryCards === 'function') renderCategoryCards();
            if (!options.skipRender && typeof renderProducts === 'function') renderProducts();
            if (typeof roxLang !== 'undefined') roxLang = currentLang;
            if (window.setRoxxLanguageSilently) {
                window.setRoxxLanguageSilently(currentLang);
            }
        }

        function getLocalizedProductName(originalName) {
            if (!originalName) return '';
            let raw = String(originalName).trim();
            const lang = window.currentLang || (typeof currentLang !== 'undefined' ? currentLang : 
                         ((typeof localStorage !== 'undefined') ? (localStorage.getItem('ezone_language') || 'en') : 'en'));
            const bnDict = typeof translationsBn !== 'undefined' ? translationsBn : (window.translationsBn || {});
            const hiDict = typeof translationsHi !== 'undefined' ? translationsHi : (window.translationsHi || {});

            if(lang === 'bn') {
                if(bnDict[raw]) return bnDict[raw];
                if(bnDict[originalName]) return bnDict[originalName];
            }
            if(lang === 'hi') {
                if(hiDict[raw]) return hiDict[raw];
                if(hiDict[originalName]) return hiDict[originalName];
            }

            // Check if name has appended "[Option: ...]" or "(Option: ...)"
            const optionMatch = raw.match(/^(.*?)\s*(\[(?:Option|ভ্যারিয়েন্ট|विकल्प|অপশন):\s*([^\]]+)\]|\((?:Option|ভ্যারিয়েন্ট|विकल्प|অপশন):\s*([^)]+)\))$/i);
            if (optionMatch) {
                const baseName = optionMatch[1].trim();
                const optionVal = (optionMatch[3] || optionMatch[4] || '').trim();
                
                let translatedBase = baseName;
                if (lang === 'bn' && bnDict && (bnDict[baseName] || bnDict[baseName.trim()])) {
                    translatedBase = bnDict[baseName] || bnDict[baseName.trim()];
                } else if (lang === 'hi' && hiDict && (hiDict[baseName] || hiDict[baseName.trim()])) {
                    translatedBase = hiDict[baseName] || hiDict[baseName.trim()];
                }

                const colorTranslations = {
                    bn: { 
                        'Pink': 'গোলাপি', 'Green': 'সবুজ', 'Warm White': 'ওয়ার্ম হোয়াইট', 'White': 'সাদা', 
                        'Blue': 'নীল', 'Red': 'লাল', 'Yellow': 'হলুদ', 'Ice Blue': 'আইস ব্লু', 'RGB': 'আরজিবি',
                        '25 Meter': '২৫ মিটার', '50 Meter': '৫০ মিটার', '15 Meter': '১৫ মিটার', '10 Meter': '১০ মিটার'
                    },
                    hi: { 
                        'Pink': 'गुलाबी', 'Green': 'हरा', 'Warm White': 'वार्म व्हाइट', 'White': 'सफेद', 
                        'Blue': 'नीला', 'Red': 'लाल', 'Yellow': 'पीला', 'Ice Blue': 'आइस ब्लू', 'RGB': 'आरजीबी',
                        '25 Meter': '25 मीटर', '50 Meter': '50 मीटर', '15 Meter': '15 मीटर', '10 Meter': '10 मीटर'
                    }
                };
                let translatedOpt = optionVal;
                if (colorTranslations[lang] && colorTranslations[lang][optionVal]) {
                    translatedOpt = colorTranslations[lang][optionVal];
                }

                const optionWord = (lang === 'bn') ? 'অপশন' : ((lang === 'hi') ? 'विकल्प' : 'Option');
                return `${translatedBase} [${optionWord}: ${translatedOpt}]`;
            }

            return originalName;
        }

        const PAGE_SIZE = 36;
        window.currentPage = 1;
        window.PAGE_SIZE = PAGE_SIZE;

        function openProductPage(productId) {
            if (!productId) return;
            try {
                if (typeof window.saveCatalogReturnState === 'function') {
                    window.saveCatalogReturnState(productId);
                } else {
                    const searchInput = document.getElementById('search-input');
                    const state = {
                        version: 3,
                        productId: productId,
                        scrollY: window.scrollY || window.pageYOffset || 0,
                        scrollX: window.scrollX || window.pageXOffset || 0,
                        category: (typeof selectedCategory !== 'undefined' ? selectedCategory : 'All'),
                        brand: (typeof selectedBrand !== 'undefined' ? selectedBrand : 'All'),
                        search: searchInput ? searchInput.value : '',
                        sort: (window.currentSort || 'default'),
                        page: (window.currentPage || 1),
                        pageSize: PAGE_SIZE,
                        lang: (typeof currentLang !== 'undefined' ? currentLang : 'en'),
                        timestamp: Date.now()
                    };
                    sessionStorage.setItem('ezone_catalog_return_state', JSON.stringify(state));
                }
                sessionStorage.setItem('ezone_return_product_id', productId);
                sessionStorage.setItem('ezone_return_scroll_y', String(window.scrollY || window.pageYOffset || 0));
                sessionStorage.setItem('ezone_return_category', (typeof selectedCategory !== 'undefined' ? selectedCategory : 'All'));
                sessionStorage.setItem('ezone_return_brand', (typeof selectedBrand !== 'undefined' ? selectedBrand : 'All'));
                const searchInput = document.getElementById('search-input');
                if (searchInput) sessionStorage.setItem('ezone_return_search', searchInput.value || '');
                sessionStorage.setItem('ezone_return_from_product', 'true');
            } catch(e) {}
            window.location.href = `product.html?id=${encodeURIComponent(productId)}`;
        }

        function setProductSort(sortType) {
            window.currentSort = sortType || 'default';
            window.currentPage = 1;
            
            // Sync dropdown
            const selectEl = document.getElementById('product-sort-select');
            if (selectEl) {
                selectEl.value = (sortType === 'alpha-asc' || sortType === 'alphabetical') ? 'alphabetical' : sortType;
            }

            // Sync button styles
            const btnPills = [
                { id: 'sort-btn-recently-added', match: 'recently-added' },
                { id: 'sort-btn-date', match: 'date' },
                { id: 'sort-btn-alphabetical', match: ['alphabetical', 'alpha-asc'] }
            ];

            btnPills.forEach(item => {
                const btn = document.getElementById(item.id);
                if (btn) {
                    const isMatch = Array.isArray(item.match) ? item.match.includes(window.currentSort) : window.currentSort === item.match;
                    if (isMatch) {
                        btn.className = "sort-filter-btn px-2.5 py-1 rounded-md text-[11px] font-bold transition flex items-center gap-1 bg-teal-700 text-white border border-teal-800 shadow-sm cursor-pointer";
                    } else {
                        btn.className = "sort-filter-btn px-2.5 py-1 rounded-md text-[11px] font-bold transition flex items-center gap-1 bg-white hover:bg-teal-50 text-slate-700 border border-slate-200 hover:border-teal-500 cursor-pointer shadow-2xs";
                    }
                }
            });

            renderProducts();
        }

        function renderPaginationControls(totalPages, totalCount, startIndex, endIndex) {
            const container = document.getElementById('products-pagination-container');
            if (container) container.innerHTML = "";
        }

        function goToProductPage(page) {
            // Deprecated: all products are rendered directly
        }

        function renderProducts() {
            const grid = document.getElementById('products-grid-container');
            if (!grid) return;

            const searchInput = document.getElementById('search-input');
            const rawQuery = searchInput ? searchInput.value.trim() : "";
            const query = (typeof normalizeSearchText === 'function') ? normalizeSearchText(rawQuery) : rawQuery.toLowerCase();

            const prodList = window.products || (typeof products !== 'undefined' ? products : []);
            const curCat = window.selectedCategory || (typeof selectedCategory !== 'undefined' ? selectedCategory : "All");
            const curBrand = window.selectedBrand || (typeof selectedBrand !== 'undefined' ? selectedBrand : "All");

            const baseFiltered = prodList.filter(p => {
                const matchesCat = (curCat === "All" || p.category === curCat);
                const matchesBrand = (curBrand === "All" || String(p.brand || '').toLowerCase() === curBrand.toLowerCase());
                return matchesCat && matchesBrand;
            });

            let directResults = [];
            let similarResults = [];

            if (!query) {
                directResults = baseFiltered.map((p, index) => ({ product: p, meta: { score: 0 }, index }));
            } else {
                baseFiltered.forEach((p, index) => {
                    const meta = (typeof getSearchMeta === 'function') ? getSearchMeta(p, query) : { direct: p.name.toLowerCase().includes(query), score: 1000 };
                    if (meta.direct || meta.score >= 700) {
                        const entry = { product: p, meta, index };
                        if (meta.direct) directResults.push(entry);
                        else similarResults.push(entry);
                    }
                });

                const sorter = (a, b) => {
                    if (b.meta.score !== a.meta.score) return b.meta.score - a.meta.score;
                    if (b.meta.nameTokenHits !== a.meta.nameTokenHits) return b.meta.nameTokenHits - a.meta.nameTokenHits;
                    return a.index - b.index;
                };
                directResults.sort(sorter);
                similarResults.sort(sorter);
            }

            // Apply selected Sorting Mode
            const sortMode = window.currentSort || 'default';
            if (sortMode === 'recently-added' || sortMode === 'date') {
                directResults.sort((a, b) => b.index - a.index);
                if (similarResults.length) similarResults.sort((a, b) => b.index - a.index);
            } else if (sortMode === 'alphabetical' || sortMode === 'alpha-asc') {
                directResults.sort((a, b) => a.product.name.localeCompare(b.product.name, undefined, { numeric: true, sensitivity: 'base' }));
                if (similarResults.length) similarResults.sort((a, b) => a.product.name.localeCompare(b.product.name, undefined, { numeric: true, sensitivity: 'base' }));
            } else if (sortMode === 'alpha-desc') {
                directResults.sort((a, b) => b.product.name.localeCompare(a.product.name, undefined, { numeric: true, sensitivity: 'base' }));
                if (similarResults.length) similarResults.sort((a, b) => b.product.name.localeCompare(a.product.name, undefined, { numeric: true, sensitivity: 'base' }));
            }

            const showingRelatedOnly = Boolean(query && directResults.length === 0 && similarResults.length > 0);
            const orderedResults = query
                ? (directResults.length > 0 ? directResults : similarResults)
                : directResults;
            const dispCountEl = document.getElementById('displayed-count');
            if (dispCountEl) dispCountEl.innerText = orderedResults.length;

            const totalCountEl = document.getElementById('total-count');
            if (totalCountEl) totalCountEl.innerText = prodList.length;

            const totalResults = orderedResults.length;

            grid.innerHTML = "";
            if (showingRelatedOnly) {
                const safeQ = rawQuery.replace(/[<>&"']/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' }[c]));
                grid.innerHTML = `<div class="col-span-full bg-amber-50 border border-amber-200 text-amber-800 px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2">
                    <i class="fas fa-circle-info"></i>
                    <span>No exact matches for &ldquo;${safeQ}&rdquo; &mdash; showing ${totalResults} related/broad result${totalResults === 1 ? '' : 's'}.</span>
                </div>`;
            }

            if (prodList.length === 0) {
                if (dispCountEl) dispCountEl.innerText = '—';
                if (totalCountEl) totalCountEl.innerText = '—';
                grid.innerHTML = `<div class="col-span-full text-center py-10 text-red-600 bg-red-50 rounded-xl border border-red-200 text-xs">
                    <i class="fas fa-triangle-exclamation text-3xl mb-1.5 text-red-400"></i>
                    <p class="font-bold">Unable to load product catalog right now.</p>
                    <p class="mt-1 text-[11px] text-red-500">Please refresh the page or try again shortly.</p>
                </div>`;
                renderPaginationControls(0, 0, 0, 0);
                return;
            }

            if (totalResults === 0) {
                grid.innerHTML = `<div class="col-span-full text-center py-10 text-gray-400 bg-white rounded-xl border border-dashed border-gray-200 text-xs">
                    <i class="fas fa-search-minus text-3xl mb-1.5 text-gray-300"></i>
                    <p class="font-bold">No items match your active filters.</p>
                    ${query ? `<p class="mt-1 text-[10px] text-gray-400">Try the product name, brand, category or a shorter keyword.</p>` : ''}
                </div>`;
                renderPaginationControls(0, 0, 0, 0);
                return;
            }

            const activeLang = window.currentLang || (typeof currentLang !== 'undefined' ? currentLang : 'bn');
            const locDict = (typeof locales !== 'undefined' && locales[activeLang]) ? locales[activeLang] : (window.locales ? window.locales[activeLang] : {});

            const renderOneProduct = (p, renderIndex = 0) => {
                const card = document.createElement('div');
                card.id = `product-card-${p.id}`;
                card.dataset.productId = p.id;
                card.className = `product-card relative group bg-white border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-teal-500/40 transition-all duration-300 flex flex-col justify-between cursor-pointer active:scale-[0.99] select-none ${deleteModeActive ? 'border-red-500 ring-2 ring-red-300 bg-red-50/10' : 'border-slate-200/90'}`;

                const isUnknownPrice = (p.price === '??' || isNaN(Number(p.price)));
                const discountInfo = (typeof getDiscountInfo === 'function') ? getDiscountInfo(p) : { discountPercent: 0, mrp: p.price };
                const discountPercent = discountInfo ? (discountInfo.discountPercent || 0) : 0;
                const originalEstimatePrice = isUnknownPrice ? '??' : Math.round((discountInfo.mrp || p.price) * 100) / 100;

                let imgHtml = "";
                let displayName = getLocalizedProductName(p.name);

                const embeddedImage = (typeof getEmbeddedProductImage === 'function') ? getEmbeddedProductImage(p) : ((typeof window !== 'undefined' && typeof window.getEmbeddedProductImage === 'function') ? window.getEmbeddedProductImage(p) : '');
                const imgMap = (typeof PRODUCT_IMAGES !== 'undefined') ? PRODUCT_IMAGES : (typeof window !== 'undefined' && window.PRODUCT_IMAGES ? window.PRODUCT_IMAGES : {});
                const configuredImageName = (typeof imgMap[p.id] === 'string') ? imgMap[p.id].trim() : '';
                const productImage = p.customImage || (Array.isArray(p.images) && p.images.length > 0 && p.images[0]) || p.image || embeddedImage;
                const imageBase = configuredImageName && !/^(data:|https?:|blob:|\.\.\/|\/)/i.test(configuredImageName)
                    ? configuredImageName.replace(/\.(jpe?g|png|webp|avif)$/i, '') : (p.id || '');

                if (productImage) {
                    const safeImage = String(productImage).replace(/'/g, "\\'");
                    const isPriority = renderIndex < 6;
                    const priorityAttrs = isPriority 
                        ? 'loading="eager" fetchpriority="high" decoding="async"' 
                        : 'loading="lazy" decoding="async"';
                    imgHtml = `<div class="product-card-img-box w-full aspect-square min-h-[190px] sm:min-h-[220px] md:min-h-[250px] bg-slate-50/90 flex items-center justify-center relative overflow-hidden">
                        <img src="${safeImage}" alt="${displayName}" width="300" height="300" class="main-prod-img w-full h-full object-contain p-2.5 sm:p-3.5 transition-transform duration-300 group-hover:scale-105" ${priorityAttrs} onload="this.classList.add('loaded')" data-image-base="${imageBase}" data-ext-index="0" data-emoji="${String(p.emoji || '💡').replace(/"/g, '&quot;')}" onerror="tryNextProductImage(this)">
                    </div>`;
                } else {
                    const placeholderInner = (typeof getComingSoonPlaceholderHtml === 'function')
                        ? getComingSoonPlaceholderHtml()
                        : `<div class="prod-placeholder-inner">
                            <div class="prod-placeholder-icon-wrap">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                </svg>
                            </div>
                            <span class="prod-coming-soon-badge">
                                <span class="pulse-dot"></span>
                                <span>Coming Soon</span>
                            </span>
                        </div>`;
                    imgHtml = `<div class="product-card-img-box w-full aspect-square min-h-[190px] sm:min-h-[220px] md:min-h-[250px] bg-slate-50/90 flex items-center justify-center relative overflow-hidden">
                        ${placeholderInner}
                    </div>`;
                }

                let deleteBadgeOrButton = "";
                if (deleteModeActive) {
                    deleteBadgeOrButton = `
                        <div class="bg-red-600 p-2 text-center" onclick="event.stopPropagation()">
                            <button onclick="deleteSpecificProduct('${p.id}')" class="w-full bg-white hover:bg-red-50 text-red-700 font-black text-xs py-1.5 px-3 rounded shadow cursor-pointer uppercase tracking-wider flex items-center justify-center gap-1.5">
                                <i class="fas fa-trash-alt"></i> Delete This Product
                            </button>
                        </div>
                    `;
                }

                const isWish = (typeof isProductWishlisted === 'function') ? isProductWishlisted(p.id) : false;
                const stockMeta = (typeof window.getProductStockMeta === 'function')
                    ? window.getProductStockMeta(p)
                    : (Number.isFinite(Number(p.available_quantity ?? p.stock))
                        ? (() => {
                            const q = Math.max(0, Math.floor(Number(p.available_quantity ?? p.stock)));
                            if (q === 0) return { tracked: true, qty: 0, status: 'out_of_stock', label: 'Out of stock' };
                            if (q <= 10) return { tracked: true, qty: q, status: 'low_stock', label: `Only ${q} left` };
                            return { tracked: true, qty: q, status: 'available', label: '' };
                        })()
                        : { tracked: false, qty: null, status: 'available', label: '' });

                const stockBadgeHtml = (stockMeta.tracked && stockMeta.status === 'out_of_stock')
                    ? `<span class="product-card-stock-badge inline-block text-[10px] font-black text-red-700 bg-red-50 border border-red-200 px-2 py-0.5 rounded-full">Out of stock</span>`
                    : ((stockMeta.tracked && stockMeta.status === 'low_stock')
                        ? `<span class="product-card-stock-badge inline-block text-[10px] font-black px-2 py-0.5 rounded-full border" style="color:#b91c1c !important;background:#fee2e2 !important;border-color:#fca5a5 !important;">${stockMeta.label}</span>`
                        : '');

                card.innerHTML = `
                    ${deleteBadgeOrButton}
                    <div class="flex flex-col h-full justify-between">
                        <div class="product-card-img-wrapper relative w-full overflow-hidden bg-slate-50 border-b border-slate-100">
                            ${imgHtml}
                            <!-- Top Left: Brand Mention -->
                            <span class="product-card-brand-badge absolute top-2.5 left-2.5 z-10 bg-slate-900/90 backdrop-blur text-amber-300 border border-teal-500/40 text-[9.5px] font-black px-2.5 py-0.5 rounded-full shadow uppercase tracking-wider max-w-[120px] truncate select-none" title="Brand: ${p.brand || 'E-ZONE'}">
                                ${p.brand || 'E-ZONE'}
                            </span>
                            <!-- Top Right: Wishlist Button -->
                            <button type="button" 
                                    class="product-wishlist-btn absolute top-2.5 right-2.5 z-20 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer ${isWish ? 'wishlisted' : ''}" 
                                    data-wishlist-id="${p.id}" 
                                    onclick="event.stopPropagation(); toggleWishlistItem('${p.id}', event);" 
                                    title="${isWish ? 'Remove from Wishlist' : 'Add to Wishlist'}" 
                                    aria-label="Wishlist">
                                <i class="${isWish ? 'fas fa-heart text-rose-600' : 'far fa-heart text-slate-500'} text-sm"></i>
                            </button>
                        </div>
                        <div class="product-card-details p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
                            <div>
                                <div class="product-card-brand-text text-[10px] font-black uppercase tracking-wider text-teal-700 truncate">
                                    ${p.brand || 'E-ZONE'}
                                </div>
                                <h4 class="product-card-title font-bold text-xs sm:text-sm text-slate-900 leading-snug line-clamp-2 mt-0.5 group-hover:text-teal-700 transition-colors">
                                    ${displayName}
                                </h4>
                                ${stockBadgeHtml ? `<div class="mt-1">${stockBadgeHtml}</div>` : ''}
                            </div>
                            <div class="pt-2 mt-auto border-t border-slate-100 flex items-baseline justify-between gap-1">
                                <div class="flex items-baseline gap-1.5 flex-wrap">
                                    <span class="product-card-price text-base sm:lg font-black text-slate-900">
                                        ${isUnknownPrice ? '??' : `₹${Number(p.price).toLocaleString('en-IN')}/-`}
                                    </span>
                                    ${(!isUnknownPrice && discountPercent > 0) ? `<span class="product-card-mrp text-[10px] text-slate-400 line-through">₹${Number(originalEstimatePrice).toLocaleString('en-IN')}</span>` : ''}
                                </div>
                                ${(!isUnknownPrice && discountPercent > 0) ? `<span class="product-card-discount-badge text-[10px] font-black text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 shrink-0">${discountPercent}% OFF</span>` : `<span class="product-card-view-btn text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full shrink-0 group-hover:bg-teal-700 group-hover:text-white transition-colors">View <i class="fas fa-arrow-right text-[8px] ml-0.5"></i></span>`}
                            </div>
                        </div>
                    </div>`;
                return card;
            };

            const fragment = document.createDocumentFragment();
            let renderedIndex = 0;
            orderedResults.forEach(entry => {
                const card = renderOneProduct(entry.product, renderedIndex++);
                if (card) fragment.appendChild(card);
            });
            grid.appendChild(fragment);

            renderPaginationControls(1, totalResults, 0, totalResults);
        }

        if (typeof window !== "undefined") {
            window.toggleLangMenu = toggleLangMenu;
            window.changeLanguage = changeLanguage;
            window.getLocalizedProductName = getLocalizedProductName;
            window.renderProducts = renderProducts;
            window.setProductSort = setProductSort;
            window.openProductPage = openProductPage;
            window.goToProductPage = goToProductPage;
            window.PAGE_SIZE = PAGE_SIZE;
        }

        function initFixedNavbarScroll() {
            const nav = document.getElementById('main-navbar') || document.querySelector('nav.main-navigation-bar');
            if (!nav) return;
            const onScroll = () => {
                if (window.scrollY > 15) {
                    nav.classList.add('nav-scrolled');
                } else {
                    nav.classList.remove('nav-scrolled');
                }
            };
            window.addEventListener('scroll', onScroll, { passive: true });
            onScroll();
        }

        function restoreSelectedProductPosition() {
            let state = null;
            if (typeof window.getCatalogReturnState === 'function') {
                state = window.getCatalogReturnState();
            } else {
                try {
                    const raw = sessionStorage.getItem('ezone_catalog_return_state');
                    if (raw) state = JSON.parse(raw);
                } catch(e) {}
            }

            let returnProductId = state ? state.productId : sessionStorage.getItem('ezone_return_product_id');
            let returnScrollY = state ? state.scrollY : sessionStorage.getItem('ezone_return_scroll_y');
            let returnCategory = state ? state.category : sessionStorage.getItem('ezone_return_category');
            let returnBrand = state ? state.brand : sessionStorage.getItem('ezone_return_brand');
            let returnSearch = state ? state.search : sessionStorage.getItem('ezone_return_search');
            let returnSort = state ? state.sort : null;
            let returnPage = state ? state.page : null;
            let returnFromProduct = sessionStorage.getItem('ezone_return_from_product') === 'true' || !!(state && (state.productId || state.fromDirect));

            const hash = (typeof window !== 'undefined' && window.location && window.location.hash) ? window.location.hash : '';
            if (hash && hash.startsWith('#product-card-')) {
                returnProductId = decodeURIComponent(hash.replace('#product-card-', ''));
                returnFromProduct = true;
            } else if (hash && hash.startsWith('#product-')) {
                returnProductId = decodeURIComponent(hash.replace('#product-', ''));
                returnFromProduct = true;
            }

            if (!returnFromProduct && !returnProductId && (returnScrollY === null || returnScrollY === '0')) {
                renderProducts();
                document.documentElement.classList.remove('ezone-restoring-state', 'ezone-preserve-reload');
                return;
            }

            // Immediately skip startup splash when returning
            const splash = document.getElementById('rox-splash');
            if (splash) {
                splash.classList.add('rox-splash-hide');
                if (splash.parentNode) splash.remove();
            }

            // Restore filters if needed
            if (returnCategory && typeof selectedCategory !== 'undefined') {
                selectedCategory = returnCategory;
            }
            if (returnBrand && typeof selectedBrand !== 'undefined') {
                selectedBrand = returnBrand;
            }
            if (returnSearch) {
                const searchInput = document.getElementById('search-input');
                if (searchInput) searchInput.value = returnSearch;
            }
            if (returnSort) {
                window.currentSort = returnSort;
                const selectEl = document.getElementById('product-sort-select');
                if (selectEl) selectEl.value = (returnSort === 'alpha-asc' || returnSort === 'alphabetical') ? 'alphabetical' : returnSort;
            }
            if (returnPage) {
                window.currentPage = Number(returnPage) || 1;
            }

            if (typeof updateFilterButtonsHighlight === 'function') updateFilterButtonsHighlight();
            if (typeof renderCategoryCards === 'function') renderCategoryCards();

            // Set pending target product so renderProducts selects the exact pagination page
            if (returnProductId) {
                window._pendingRestoreProductId = returnProductId;
            }

            // Render catalog grid immediately
            renderProducts();

            // Instant scroll to the product card or scroll position
            const card = returnProductId ? document.getElementById(`product-card-${returnProductId}`) : null;
            if (card) {
                card.scrollIntoView({ behavior: 'instant', block: 'center' });
            } else if (returnScrollY !== null && Number(returnScrollY) > 0) {
                window.scrollTo({ left: 0, top: Number(returnScrollY), behavior: 'instant' });
            }

            // Remove pre-paint concealment so user sees restored view immediately
            document.documentElement.classList.remove('ezone-restoring-state', 'ezone-preserve-reload');

            // Trigger smooth visual highlight ring on the target card
            if (card) {
                requestAnimationFrame(() => {
                    card.classList.add('ring-4', 'ring-amber-400', 'shadow-2xl', 'scale-[1.02]', 'ezone-returned-product-highlight');
                    setTimeout(() => {
                        card.classList.remove('ring-4', 'ring-amber-400', 'shadow-2xl', 'scale-[1.02]', 'ezone-returned-product-highlight');
                    }, 2400);
                });
            }

            try {
                sessionStorage.removeItem('ezone_return_from_product');
                window._pendingRestoreProductId = null;
            } catch(e) {}
        }

        function initApp() {
            try {
                const saved = localStorage.getItem('ezone_language');
                if (saved && ['bn', 'en', 'hi'].includes(saved)) {
                    currentLang = saved;
                }
            } catch(e) {}

            initFixedNavbarScroll();
            if (typeof initFilters === 'function') initFilters();
            if (typeof renderCategoryCards === 'function') renderCategoryCards();

            // Setup delegated click handler on product grid once
            const grid = document.getElementById('products-grid-container');
            if (grid && !grid._hasDelegatedClick) {
                grid._hasDelegatedClick = true;
                grid.addEventListener('click', function(e) {
                    if (e.target.closest('button, input, select, textarea, a, .product-wishlist-btn, [data-prevent-card-click]')) {
                        return;
                    }
                    const card = e.target.closest('.product-card');
                    if (card && card.dataset.productId) {
                        openProductPage(card.dataset.productId);
                    }
                });
            }

            // Restore catalog state synchronously
            restoreSelectedProductPosition();

            // Update UI language without triggering duplicate grid render
            changeLanguage(currentLang || 'en', { skipRender: true });

            if (typeof keepBagFixedOnPhysicalScreen === 'function') keepBagFixedOnPhysicalScreen();

            const totalCountEl = document.getElementById('total-count');
            const pList = window.products || (typeof products !== 'undefined' ? products : []);
            if (totalCountEl) totalCountEl.innerText = pList.length;

            const searchInput = document.getElementById('search-input');
            if (searchInput) {
                searchInput.addEventListener('keypress', function (e) {
                    if (e.key === 'Enter') {
                        triggerSearch();
                    }
                });
            }

            // Safety removal of pre-paint restoring state after maximum 350ms
            setTimeout(() => {
                document.documentElement.classList.remove('ezone-restoring-state', 'ezone-preserve-reload');
            }, 350);

            document.addEventListener('click', function(e) {
                if (!e.target.closest('.lang-dropdown-container, #lang-dropdown-container')) {
                    document.querySelectorAll('.lang-dropdown-menu, #lang-menu, #topbar-lang-menu').forEach(m => {
                        m.classList.add('hidden');
                    });
                    const btn = document.getElementById('topbar-lang-btn') || document.querySelector('#lang-dropdown-container button');
                    const chevron = document.getElementById('topbar-lang-chevron');
                    if (btn) btn.setAttribute('aria-expanded', 'false');
                    if (chevron) chevron.classList.remove('rotate-180');
                }
            });

            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    document.querySelectorAll('.lang-dropdown-menu, #lang-menu, #topbar-lang-menu').forEach(m => {
                        m.classList.add('hidden');
                    });
                    const btn = document.getElementById('topbar-lang-btn') || document.querySelector('#lang-dropdown-container button');
                    const chevron = document.getElementById('topbar-lang-chevron');
                    if (btn) btn.setAttribute('aria-expanded', 'false');
                    if (chevron) chevron.classList.remove('rotate-180');
                }
            });
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initApp);
        } else {
            initApp();
        }

        window.addEventListener('pageshow', (event) => {
            restoreSelectedProductPosition();
        });
