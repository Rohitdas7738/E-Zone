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

        function changeLanguage(langCode) {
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
                const dict = (typeof locales !== 'undefined' && locales[currentLang]) ? locales[currentLang] : (window.locales ? window.locales[currentLang] : null);
                if(dict && dict[key]) {
                    el.innerText = dict[key];
                }
            });
            
            if (typeof renderCategoryCards === 'function') renderCategoryCards();
            if (typeof renderProducts === 'function') renderProducts();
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

        function openProductPage(productId) {
            if (!productId) return;
            try {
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

        if (typeof window !== "undefined") {
            window.toggleLangMenu = toggleLangMenu;
            window.changeLanguage = changeLanguage;
            window.getLocalizedProductName = getLocalizedProductName;
            window.renderProducts = renderProducts;
            window.setProductSort = setProductSort;
            window.openProductPage = openProductPage;
        }

        function setProductSort(sortType) {
            window.currentSort = sortType || 'default';
            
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

        function renderProducts() {
            const grid = document.getElementById('products-grid-container');
            if (!grid) return;
            grid.innerHTML = "";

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
                // Newest additions first (higher original index in catalog)
                directResults.sort((a, b) => b.index - a.index);
                if (similarResults.length) similarResults.sort((a, b) => b.index - a.index);
            } else if (sortMode === 'alphabetical' || sortMode === 'alpha-asc') {
                directResults.sort((a, b) => a.product.name.localeCompare(b.product.name, undefined, { numeric: true, sensitivity: 'base' }));
                if (similarResults.length) similarResults.sort((a, b) => a.product.name.localeCompare(b.product.name, undefined, { numeric: true, sensitivity: 'base' }));
            } else if (sortMode === 'alpha-desc') {
                directResults.sort((a, b) => b.product.name.localeCompare(a.product.name, undefined, { numeric: true, sensitivity: 'base' }));
                if (similarResults.length) similarResults.sort((a, b) => b.product.name.localeCompare(a.product.name, undefined, { numeric: true, sensitivity: 'base' }));
            }

            const orderedResults = [...directResults, ...similarResults];
            const dispCountEl = document.getElementById('displayed-count');
            if (dispCountEl) dispCountEl.innerText = orderedResults.length;

            const totalCountEl = document.getElementById('total-count');
            if (totalCountEl) totalCountEl.innerText = prodList.length;

            if (orderedResults.length === 0) {
                grid.innerHTML = `<div class="col-span-full text-center py-10 text-gray-400 bg-white rounded-xl border border-dashed border-gray-200 text-xs">
                    <i class="fas fa-search-minus text-3xl mb-1.5 text-gray-300"></i>
                    <p class="font-bold">No items match your active filters.</p>
                    ${query ? `<p class="mt-1 text-[10px] text-gray-400">Try the product name, brand, category or a shorter keyword.</p>` : ''}
                </div>`;
                return;
            }

            const activeLang = window.currentLang || (typeof currentLang !== 'undefined' ? currentLang : 'bn');
            const locDict = (typeof locales !== 'undefined' && locales[activeLang]) ? locales[activeLang] : (window.locales ? window.locales[activeLang] : {});
            const enqButtonLabel = locDict["btn-enquiry"] || "WhatsApp Enquiry";
            const qtyLabel = locDict["qty-lbl"] || "Quantity:";

            const renderOneProduct = (p, renderIndex = 0) => {
                const card = document.createElement('div');
                card.id = `product-card-${p.id}`;
                card.dataset.productId = p.id;
                card.onclick = () => openProductPage(p.id);
                card.className = `product-card group bg-white border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-teal-500/40 transition-all duration-300 flex flex-col justify-between cursor-pointer active:scale-[0.99] select-none ${deleteModeActive ? 'border-red-500 ring-2 ring-red-300 bg-red-50/10' : 'border-slate-200/90'}`;

                const currentQty = p.qty || 1;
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

                if(productImage) {
                    const safeImage = String(productImage).replace(/'/g, "\\'");
                    const isPriority = renderIndex < 8;
                    const priorityAttrs = isPriority 
                        ? 'loading="eager" fetchpriority="high" decoding="async"' 
                        : 'loading="lazy" decoding="async"';
                    imgHtml = `<div class="product-card-img-box w-full aspect-square min-h-[190px] sm:min-h-[220px] md:min-h-[250px] bg-slate-50/90 flex items-center justify-center relative overflow-hidden">
                        <img src="${safeImage}" alt="${displayName}" class="main-prod-img w-full h-full object-contain p-2.5 sm:p-3.5 transition-transform duration-300 group-hover:scale-105" ${priorityAttrs} onload="this.classList.add('loaded')" data-image-base="${imageBase}" data-ext-index="0" data-emoji="${String(p.emoji || '💡').replace(/"/g, '&quot;')}" onerror="tryNextProductImage(this)">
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
                if(deleteModeActive) {
                    deleteBadgeOrButton = `
                        <div class="bg-red-600 p-2 text-center" onclick="event.stopPropagation()">
                            <button onclick="deleteSpecificProduct('${p.id}')" class="w-full bg-white hover:bg-red-50 text-red-700 font-black text-xs py-1.5 px-3 rounded shadow cursor-pointer uppercase tracking-wider flex items-center justify-center gap-1.5">
                                <i class="fas fa-trash-alt"></i> Delete This Product
                            </button>
                        </div>
                    `;
                }

                const isWish = (typeof isProductWishlisted === 'function') ? isProductWishlisted(p.id) : false;

                card.className = `product-card relative group bg-white border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-teal-500/40 transition-all duration-300 flex flex-col justify-between cursor-pointer active:scale-[0.99] select-none ${deleteModeActive ? 'border-red-500 ring-2 ring-red-300 bg-red-50/10' : 'border-slate-200/90'}`;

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
                                    onclick="toggleWishlistItem('${p.id}', event)" 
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
                            </div>
                            <div class="pt-2 mt-auto border-t border-slate-100 flex items-baseline justify-between gap-1">
                                <div class="flex items-baseline gap-1.5 flex-wrap">
                                    <span class="product-card-price text-base sm:text-lg font-black text-slate-900">
                                        ${isUnknownPrice ? '??' : `₹${Number(p.price).toLocaleString('en-IN')}/-`}
                                    </span>
                                    ${(!isUnknownPrice && discountPercent > 0) ? `<span class="product-card-mrp text-[10px] text-slate-400 line-through">₹${Number(originalEstimatePrice).toLocaleString('en-IN')}</span>` : ''}
                                </div>
                                ${(!isUnknownPrice && discountPercent > 0) ? `<span class="product-card-discount-badge text-[10px] font-black text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200 shrink-0">${discountPercent}% OFF</span>` : `<span class="product-card-view-btn text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full shrink-0 group-hover:bg-teal-700 group-hover:text-white transition-colors">View <i class="fas fa-arrow-right text-[8px] ml-0.5"></i></span>`}
                            </div>
                        </div>
                    </div>`;
                grid.appendChild(card);
            };

            let renderedIndex = 0;
            if (query && directResults.length) {
                grid.appendChild(createSearchGroupHeading('Main Search Results', directResults.length, 'main'));
                directResults.forEach(entry => renderOneProduct(entry.product, renderedIndex++));
            } else if (query && !directResults.length && similarResults.length) {
                grid.appendChild(createSearchGroupHeading('Closest Matches', similarResults.length, 'similar'));
            }

            if (query && similarResults.length) {
                if (directResults.length) grid.appendChild(createSearchGroupHeading('Similar Products', similarResults.length, 'similar'));
                similarResults.forEach(entry => renderOneProduct(entry.product, renderedIndex++));
            }

            if (!query) {
                directResults.forEach(entry => renderOneProduct(entry.product, renderedIndex++));
            }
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
            let returnProductId = null;
            let returnScrollY = null;
            let returnCategory = null;
            let returnBrand = null;
            let returnSearch = null;
            let returnFromProduct = false;

            try {
                returnProductId = sessionStorage.getItem('ezone_return_product_id');
                returnScrollY = sessionStorage.getItem('ezone_return_scroll_y');
                returnCategory = sessionStorage.getItem('ezone_return_category');
                returnBrand = sessionStorage.getItem('ezone_return_brand');
                returnSearch = sessionStorage.getItem('ezone_return_search');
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

            if (!returnFromProduct && !returnProductId && (returnScrollY === null || returnScrollY === '0')) return;

            // Immediately skip startup splash
            const splash = document.getElementById('rox-splash');
            if (splash) {
                splash.classList.add('rox-splash-hide');
                setTimeout(() => { if (splash && splash.parentNode) splash.remove(); }, 30);
            }
            document.documentElement.classList.remove('ezone-preserve-reload');

            // Restore filters if needed
            let needsReRender = false;
            if (returnCategory && typeof selectedCategory !== 'undefined' && returnCategory !== 'All' && selectedCategory === 'All') {
                selectedCategory = returnCategory;
                needsReRender = true;
            }
            if (returnBrand && typeof selectedBrand !== 'undefined' && returnBrand !== 'All' && selectedBrand === 'All') {
                selectedBrand = returnBrand;
                needsReRender = true;
            }
            if (returnSearch) {
                const searchInput = document.getElementById('search-input');
                if (searchInput && !searchInput.value) {
                    searchInput.value = returnSearch;
                    needsReRender = true;
                }
            }

            if (needsReRender) {
                if (typeof updateFilterButtonsHighlight === 'function') updateFilterButtonsHighlight();
                if (typeof renderCategoryCards === 'function') renderCategoryCards();
                renderProducts();
            }

            const scrollToCard = () => {
                const card = returnProductId ? document.getElementById(`product-card-${returnProductId}`) : null;
                if (card) {
                    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    card.classList.add('ring-4', 'ring-amber-400', 'shadow-2xl', 'scale-[1.02]');
                    setTimeout(() => {
                        card.classList.remove('ring-4', 'ring-amber-400', 'shadow-2xl', 'scale-[1.02]');
                    }, 2400);
                } else if (returnScrollY !== null && Number(returnScrollY) > 0) {
                    window.scrollTo({ top: Number(returnScrollY), behavior: 'smooth' });
                }
            };

            requestAnimationFrame(() => {
                setTimeout(scrollToCard, 60);
                setTimeout(scrollToCard, 220);
                setTimeout(scrollToCard, 500);
            });

            try {
                sessionStorage.removeItem('ezone_return_product_id');
                sessionStorage.removeItem('ezone_return_scroll_y');
                sessionStorage.removeItem('ezone_return_from_product');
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
            changeLanguage(currentLang || 'en');
            if (typeof keepBagFixedOnPhysicalScreen === 'function') keepBagFixedOnPhysicalScreen();
            restoreSelectedProductPosition();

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
