// ================================================================
// E-ZONE CART & SUB-ITEM VARIANTS ENGINE
// ================================================================
        function keepBagFixedOnPhysicalScreen() {
            const cartContainer = document.getElementById('cart-icon-container');
            if (!cartContainer) return;

            if (window.visualViewport) {
                const vv = window.visualViewport;
                const scale = vv.scale || 1;
                
                const offsetRight = (window.innerWidth - (vv.offsetLeft + vv.width));
                const offsetBottom = (window.innerHeight - (vv.offsetTop + vv.height));

                cartContainer.style.right = `${Math.max(16, offsetRight + 24)}px`;
                cartContainer.style.bottom = `${Math.max(16, offsetBottom + 24)}px`;
                cartContainer.style.transform = `scale(${1 / scale})`;
            }
        }

        if (typeof window !== 'undefined' && window.visualViewport && typeof window.visualViewport.addEventListener === 'function') {
            window.visualViewport.addEventListener('resize', keepBagFixedOnPhysicalScreen);
            window.visualViewport.addEventListener('scroll', keepBagFixedOnPhysicalScreen);
        }
        if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
            window.addEventListener('scroll', keepBagFixedOnPhysicalScreen, { passive: true });
            window.addEventListener('resize', keepBagFixedOnPhysicalScreen);
        }

        function toggleSubSectionInputs() {
            const isChecked = document.getElementById('enable-sub-section-toggle').checked;
            const wrap = document.getElementById('sub-section-inputs-wrap');
            if(isChecked) {
                wrap.classList.remove('hidden');
            } else {
                wrap.classList.add('hidden');
            }
        }

        function handleCardClickForVariants(id, event, isBuyNow) {
            const p = products.find(item => item.id === id);
            if(!p) return;
            
            selectedSubItemData = { id, p, isBuyNow: !!isBuyNow };
            const titleEl = document.getElementById('modal-subitem-title');
            const listEl = document.getElementById('customer-variants-list');
            
            titleEl.innerText = p.name;
            listEl.innerHTML = "";
            
            let variantsMap = p.subVariantPrices || {};
            let keys = Object.keys(variantsMap);
            if(keys.length === 0) {
                if(p.isGiBox) keys = ["4*4", "4*6", "4*8", "4*10", "4*12"];
                else if(p.isShuttleClips) keys = ["4mm", "5mm", "6mm", "8mm", "10mm", "12mm", "14mm", "16mm", "20mm"];
                else if(p.isZipTie) keys = ["50mm", "100mm", "150mm", "200mm", "250mm", "300mm"];
                else if(p.isMcb) keys = ["6Amp", "10Amp", "16Amp", "20Amp", "25Amp", "32Amp", "40Amp"];
                else if(p.isDbBox) keys = ["2 Way", "4 Way", "6 Way", "8 Way", "10 Way", "12 Way", "18 Way"];
                else if(p.isBattery) keys = ["Pencil Battery (AA)", "AAA Battery", "C Battery", "D Battery", "9 Volt", "12 Volt"];
                else if(p.isWattBulb) keys = ["3W", "5W", "7W", "9W", "12W", "15W", "18W", "20W", "30W", "50W"];
                else if(p.isColorBulb) keys = ["Cool Day Light", "Warm White", "Red", "Blue", "Green", "Pink", "RGB Multi-Color"];
                else keys = ["Standard"];
            }

            const actionText = isBuyNow ? 'Buy Now' : 'Add to Cart';
            const actionIcon = isBuyNow ? 'fa-bolt' : 'fa-cart-plus';
            const btnBg = isBuyNow ? 'bg-amber-500 hover:bg-amber-600 text-slate-950 font-black' : 'bg-teal-700 hover:bg-teal-800 text-white font-bold';

            keys.forEach(k => {
                let price = variantsMap[k] !== undefined ? variantsMap[k] : p.price;
                let isUnknown = (price === '??' || isNaN(Number(price)));
                let priceDisplay = isUnknown ? '??' : `₹${price}/-`;
                let variantImg = (p.variantImages && p.variantImages[k]) || (p.subVariantImages && p.subVariantImages[k]) || '';
                let thumbHtml = variantImg ? `<img src="${variantImg}" class="w-10 h-10 object-contain bg-white rounded-lg border border-gray-200 p-0.5 shrink-0 shadow-xs" alt="${k}" onerror="this.style.display='none'">` : '';

                let colorDotHtml = '';
                const kLower = k.toLowerCase().trim();
                if (kLower.includes('warm white') || kLower.includes('warm')) colorDotHtml = '<span class="w-3 h-3 rounded-full inline-block shrink-0 bg-amber-400 shadow-[0_0_6px_#f59e0b]"></span>';
                else if (kLower === 'white' || kLower.includes('cool day') || kLower.includes('cool white')) colorDotHtml = '<span class="w-3 h-3 rounded-full inline-block shrink-0 bg-white border border-slate-300 shadow-[0_0_6px_#ffffff]"></span>';
                else if (kLower.includes('ice blue')) colorDotHtml = '<span class="w-3 h-3 rounded-full inline-block shrink-0 bg-cyan-300 shadow-[0_0_6px_#06b6d4]"></span>';
                else if (kLower.includes('blue')) colorDotHtml = '<span class="w-3 h-3 rounded-full inline-block shrink-0 bg-blue-500 shadow-[0_0_6px_#3b82f6]"></span>';
                else if (kLower.includes('green')) colorDotHtml = '<span class="w-3 h-3 rounded-full inline-block shrink-0 bg-emerald-500 shadow-[0_0_6px_#10b981]"></span>';
                else if (kLower.includes('pink')) colorDotHtml = '<span class="w-3 h-3 rounded-full inline-block shrink-0 bg-pink-500 shadow-[0_0_6px_#ec4899]"></span>';
                else if (kLower.includes('amber')) colorDotHtml = '<span class="w-3 h-3 rounded-full inline-block shrink-0 bg-amber-600 shadow-[0_0_6px_#d97706]"></span>';
                else if (kLower.includes('red')) colorDotHtml = '<span class="w-3 h-3 rounded-full inline-block shrink-0 bg-red-500 shadow-[0_0_6px_#ef4444]"></span>';
                else if (kLower.includes('rgb') || kLower.includes('multi')) colorDotHtml = '<span class="w-3 h-3 rounded-full inline-block shrink-0 bg-gradient-to-r from-red-400 via-green-400 to-blue-400 shadow-[0_0_6px_#a855f7]"></span>';

                let btn = document.createElement('div');
                btn.className = "flex justify-between items-center bg-gray-50 hover:bg-teal-50 border border-gray-200 hover:border-teal-600 p-2 rounded-xl cursor-pointer transition shadow-sm gap-2.5";
                btn.innerHTML = `
                    <div class="flex items-center gap-2.5 min-w-0">
                        ${thumbHtml}
                        ${colorDotHtml}
                        <span class="font-bold text-xs text-cyan-950 truncate">${k}</span>
                    </div>
                    <div class="flex items-center gap-2.5 shrink-0">
                        <span class="font-black text-xs text-amber-600">${priceDisplay}</span>
                        <span class="${btnBg} text-[10px] px-2.5 py-1 rounded-lg shadow flex items-center gap-1">${actionText} <i class="fas ${actionIcon} ml-0.5"></i></span>
                    </div>
                `;
                btn.onclick = (e) => {
                    e.stopPropagation();
                    addToCartWithVariant(id, k, price, event);
                    closeSubItemModal();
                    if (isBuyNow) {
                        const p = (typeof products !== 'undefined' && products.find(item => item.id === id)) || 
                                  (typeof originalProducts !== 'undefined' && originalProducts.find(item => item.id === id));
                        const currentQty = (p && p.qty) ? p.qty : 1;
                        const variantImg = (p && p.variantImages && p.variantImages[k]) || 
                                           (p && p.subVariantImages && p.subVariantImages[k]) || 
                                           (p ? getProductCartImage(p, k) : '');
                        const buyItem = {
                            id: id,
                            name: p ? `${p.name} [Option: ${k}]` : `${k}`,
                            brand: (p && p.brand) || 'E-ZONE',
                            category: (p && p.category) || '',
                            price: price,
                            originalPrice: p ? p.originalPrice : undefined,
                            discountPercent: p ? p.discountPercent : undefined,
                            qty: currentQty,
                            selectedVariant: k,
                            image: variantImg
                        };
                        setBuyNowSession([buyItem]);
                        try {
                            sessionStorage.removeItem('ezone_user_emptied_cart');
                        } catch(e) {}
                        saveCartToStorage();
                        setTimeout(() => {
                            window.location.href = 'checkout.html?buynow=1';
                        }, 50);
                    }
                };
                listEl.appendChild(btn);
            });

            document.getElementById('subitem-modal').classList.remove('hidden');
        }

        function closeSubItemModal() {
            document.getElementById('subitem-modal').classList.add('hidden');
            selectedSubItemData = null;
        }

        function setBuyNowSession(items) {
            try {
                const list = Array.isArray(items) ? items : [items];
                sessionStorage.setItem('ezone_buynow_items', JSON.stringify(list));
                sessionStorage.setItem('ezone_buynow_mode', 'true');
                sessionStorage.removeItem('ezone_user_emptied_cart');
            } catch(e) {}
        }

        function clearBuyNowSession() {
            try {
                sessionStorage.removeItem('ezone_buynow_items');
                sessionStorage.removeItem('ezone_buynow_mode');
            } catch(e) {}
        }

        function buyNow(id, event) {
            loadCartFromStorage();
            const p = (typeof products !== 'undefined' && products.find(item => item.id === id)) || 
                      (typeof originalProducts !== 'undefined' && originalProducts.find(item => item.id === id));
            if (!p) return;
            const currentQty = p.qty || 1;
            const prodImg = getProductCartImage(p, null);

            // Save to cart as well so item remains in shopping cart
            addToCart(id, event);

            const buyItem = {
                id: p.id,
                name: p.name,
                brand: p.brand || 'E-ZONE',
                category: p.category || '',
                price: p.price,
                originalPrice: p.originalPrice,
                discountPercent: p.discountPercent,
                qty: currentQty,
                selectedVariant: null,
                image: prodImg
            };
            setBuyNowSession([buyItem]);

            try {
                sessionStorage.removeItem('ezone_user_emptied_cart');
            } catch(e) {}
            saveCartToStorage();
            setTimeout(() => {
                window.location.href = 'checkout.html?buynow=1';
            }, 50);
        }

        function saveCartToStorage() {
            try {
                localStorage.setItem('ezone_cart', JSON.stringify(cart));
                if (typeof window !== "undefined") window.cart = cart;
            } catch(e) {}
        }

        function loadCartFromStorage() {
            try {
                const raw = localStorage.getItem('ezone_cart');
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (Array.isArray(parsed)) {
                        cart = parsed;
                        if (typeof window !== "undefined") window.cart = cart;
                    } else {
                        cart = [];
                        if (typeof window !== "undefined") window.cart = cart;
                    }
                } else {
                    cart = [];
                    if (typeof window !== "undefined") window.cart = cart;
                }
            } catch(e) {
                cart = [];
                if (typeof window !== "undefined") window.cart = cart;
            }
            updateCartCount();
        }

        function getProductCartImage(p, variantName, activeImage) {
            if (activeImage && typeof activeImage === 'string' && activeImage.trim() && !activeImage.startsWith('data:image/svg')) {
                return activeImage.trim();
            }
            if (!p) return '';

            // Check variant-specific images first if variant is chosen
            if (variantName) {
                if (p.variantImages && p.variantImages[variantName] && typeof p.variantImages[variantName] === 'string') {
                    return p.variantImages[variantName].trim();
                }
                if (p.subVariantImages && p.subVariantImages[variantName] && typeof p.subVariantImages[variantName] === 'string') {
                    return p.subVariantImages[variantName].trim();
                }
            }

            // Direct custom or primary images
            if (p.customImage && typeof p.customImage === 'string' && p.customImage.trim()) {
                return p.customImage.trim();
            }
            if (Array.isArray(p.images) && p.images.length > 0 && p.images[0]) {
                return String(p.images[0]).trim();
            }
            if (p.image && typeof p.image === 'string' && p.image.trim()) {
                return p.image.trim();
            }

            // Variant image map first entry fallback
            if (p.variantImages && typeof p.variantImages === 'object') {
                const firstVal = Object.values(p.variantImages)[0];
                if (firstVal && typeof firstVal === 'string' && firstVal.trim()) return firstVal.trim();
            }
            if (p.subVariantImages && typeof p.subVariantImages === 'object') {
                const firstVal = Object.values(p.subVariantImages)[0];
                if (firstVal && typeof firstVal === 'string' && firstVal.trim()) return firstVal.trim();
            }

            const embeddedImage = (typeof getEmbeddedProductImage === 'function') ? getEmbeddedProductImage(p) : ((typeof window !== 'undefined' && typeof window.getEmbeddedProductImage === 'function') ? window.getEmbeddedProductImage(p) : '');
            if (embeddedImage && typeof embeddedImage === 'string' && embeddedImage.trim()) {
                return embeddedImage.trim();
            }

            return p.id ? `product-images/${p.id}.webp` : '';
        }

        function checkProductStockForCart(p, requestedToAdd) {
            if (!p) return { allowed: false, message: 'Product not found.' };
            const raw = (p.available_quantity !== undefined && p.available_quantity !== null)
                ? p.available_quantity
                : ((p.stock !== undefined && p.stock !== null) ? p.stock : null);
            if (raw === null || !Number.isFinite(Number(raw))) return { allowed: true };
            const avail = Math.max(0, Math.floor(Number(raw)));
            if (avail === 0) {
                return { allowed: false, message: `${p.name} is currently out of stock.` };
            }
            const existingQty = cart
                .filter(item => item.id === p.id)
                .reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
            if (existingQty + requestedToAdd > avail) {
                return { allowed: false, message: `Only ${avail} units of ${p.name} are currently available. Please reduce the quantity before continuing.` };
            }
            return { allowed: true };
        }

        function addToCart(id, event, activeImage) {
            loadCartFromStorage();
            const p = (typeof products !== 'undefined' && products.find(item => item.id === id)) || 
                      (typeof originalProducts !== 'undefined' && originalProducts.find(item => item.id === id));
            if(!p) return;
            const currentQty = p.qty || 1;
            const stockCheck = checkProductStockForCart(p, currentQty);
            if (!stockCheck.allowed) {
                alert(stockCheck.message);
                return;
            }
            const prodImg = getProductCartImage(p, null, activeImage);
            
            let existing = cart.find(item => item.id === id && !item.selectedVariant);
            if(existing) {
                existing.qty += currentQty;
                if (!existing.image && prodImg) existing.image = prodImg;
            } else {
                cart.push({ ...p, image: prodImg, qty: currentQty, selectedVariant: null });
            }
            saveCartToStorage();
            updateCartCount(true);
            const triggerEl = event ? (event.currentTarget || event.target) : null;
            animateToBagMacGenie(triggerEl, prodImg, currentQty);
        }

        function addToCartWithVariant(id, variantName, variantPrice, event, activeImage) {
            loadCartFromStorage();
            const p = (typeof products !== 'undefined' && products.find(item => item.id === id)) || 
                      (typeof originalProducts !== 'undefined' && originalProducts.find(item => item.id === id));
            if(!p) return;
            const currentQty = p.qty || 1;
            const stockCheck = checkProductStockForCart(p, currentQty);
            if (!stockCheck.allowed) {
                alert(stockCheck.message);
                return;
            }
            const prodImg = getProductCartImage(p, variantName, activeImage);
            
            let variantLabel = `[Option: ${variantName}]`;
            let existing = cart.find(item => item.id === id && item.selectedVariant === variantName);
            if(existing) {
                existing.qty += currentQty;
                existing.price = variantPrice;
                if (!existing.image && prodImg) existing.image = prodImg;
            } else {
                cart.push({ 
                    ...p, 
                    image: prodImg,
                    name: `${p.name} ${variantLabel}`, 
                    price: variantPrice, 
                    qty: currentQty, 
                    selectedVariant: variantName 
                });
            }
            saveCartToStorage();
            updateCartCount(true);
            const triggerEl = event ? (event.currentTarget || event.target) : null;
            animateToBagMacGenie(triggerEl, prodImg, currentQty);
        }

        function openAdminPricingModal(id) {
            if(isPermanentlySaved) {
                alert("Website is permanently locked. Unlock system to configure prices.");
                return;
            }
            const p = products.find(item => item.id === id);
            if(!p) return;

            currentAdminPricingId = id;
            document.getElementById('admin-modal-title').innerText = `Configure Prices: ${p.name}`;
            const fieldsContainer = document.getElementById('admin-pricing-fields-container');
            fieldsContainer.innerHTML = "";

            let variantsMap = p.subVariantPrices || {};
            let keys = Object.keys(variantsMap);
            if(keys.length === 0) {
                if(p.isGiBox) keys = ["4*4", "4*6", "4*8", "4*10", "4*12"];
                else if(p.isShuttleClips) keys = ["4mm", "5mm", "6mm", "8mm", "10mm", "12mm", "14mm", "16mm", "20mm"];
                else if(p.isZipTie) keys = ["50mm", "100mm", "150mm", "200mm", "250mm", "300mm"];
                else if(p.isMcb) keys = ["6Amp", "10Amp", "16Amp", "20Amp", "25Amp", "32Amp", "40Amp"];
                else if(p.isDbBox) keys = ["2 Way", "4 Way", "6 Way", "8 Way", "10 Way", "12 Way", "18 Way"];
                else if(p.isBattery) keys = ["Pencil Battery (AA)", "AAA Battery", "C Battery", "D Battery", "9 Volt", "12 Volt"];
                else if(p.isWattBulb) keys = ["3W", "5W", "7W", "9W", "12W", "15W", "18W", "20W", "30W", "50W"];
                else if(p.isColorBulb) keys = ["Cool Day Light", "Warm White", "Red", "Blue", "Green", "Pink", "RGB Multi-Color"];
                else keys = ["Standard"];
            }

            keys.forEach(k => {
                let currentVal = variantsMap[k] !== undefined ? variantsMap[k] : p.price;
                let row = document.createElement('div');
                row.className = "flex items-center justify-between gap-3 bg-gray-50 p-2 rounded-lg border border-gray-200 text-xs";
                row.innerHTML = `
                    <span class="font-bold text-cyan-950 w-36">${k}</span>
                    <div class="flex items-center gap-1">
                        <span class="font-bold text-gray-500">₹</span>
                        <input type="number" id="variant-price-input-${k.replace(/\s+/g, '-')}" value="${currentVal}" class="w-24 px-2 py-1 border border-teal-600 rounded text-center font-bold text-cyan-950 bg-white focus:outline-none focus:ring-1 focus:ring-teal-700">
                    </div>
                `;
                fieldsContainer.appendChild(row);
            });

            document.getElementById('admin-pricing-modal').classList.remove('hidden');
        }

        function closeAdminPricingModal() {
            document.getElementById('admin-pricing-modal').classList.add('hidden');
            currentAdminPricingId = null;
        }

        function saveAdminPricingVariants() {
            if(!currentAdminPricingId) return;
            const p = products.find(item => item.id === currentAdminPricingId);
            if(!p) return;

            let variantsMap = p.subVariantPrices || {};
            let keys = Object.keys(variantsMap);
            if(keys.length === 0) {
                if(p.isGiBox) keys = ["4*4", "4*6", "4*8", "4*10", "4*12"];
                else if(p.isShuttleClips) keys = ["4mm", "5mm", "6mm", "8mm", "10mm", "12mm", "14mm", "16mm", "20mm"];
                else if(p.isZipTie) keys = ["50mm", "100mm", "150mm", "200mm", "250mm", "300mm"];
                else if(p.isMcb) keys = ["6Amp", "10Amp", "16Amp", "20Amp", "25Amp", "32Amp", "40Amp"];
                else if(p.isDbBox) keys = ["2 Way", "4 Way", "6 Way", "8 Way", "10 Way", "12 Way", "18 Way"];
                else if(p.isBattery) keys = ["Pencil Battery (AA)", "AAA Battery", "C Battery", "D Battery", "9 Volt", "12 Volt"];
                else if(p.isWattBulb) keys = ["3W", "5W", "7W", "9W", "12W", "15W", "18W", "20W", "30W", "50W"];
                else if(p.isColorBulb) keys = ["Cool Day Light", "Warm White", "Red", "Blue", "Green", "Pink", "RGB Multi-Color"];
                else keys = ["Standard"];
            }

            if(!p.subVariantPrices) p.subVariantPrices = {};

            keys.forEach(k => {
                const inputEl = document.getElementById(`variant-price-input-${k.replace(/\s+/g, '-')}`);
                if(inputEl) {
                    let val = parseFloat(inputEl.value);
                    if(!isNaN(val)) {
                        p.subVariantPrices[k] = val;
                    }
                }
            });

            saveDataToStorage();
            closeAdminPricingModal();
            renderProducts();
            updateAllWhatsAppLinks();
            alert("Variant prices saved successfully!");
        }

        function updateCartCount(animate = false) {
            let totalItems = 0;
            cart.forEach(item => totalItems += (Number(item.qty) || 1));
            document.querySelectorAll('#cart-count, #nav-cart-count, #mobile-bottom-cart-count, #mobile-nav-cart-count').forEach(el => {
                el.innerText = totalItems;
                if (animate && totalItems > 0) {
                    el.classList.remove('badge-pop-pulse');
                    void el.offsetWidth;
                    el.classList.add('badge-pop-pulse');
                    setTimeout(() => el.classList.remove('badge-pop-pulse'), 500);
                }
            });
        }

        function getVisibleCartTarget() {
            const candidates = [
                document.getElementById('mobile-bottom-cart-count'),
                document.querySelector('#mobile-bottom-nav button[aria-label="Cart"], #mobile-bottom-nav a[aria-label="Cart"]'),
                document.getElementById('nav-cart-count'),
                document.getElementById('nav-cart-btn'),
                document.getElementById('cart-icon'),
                document.querySelector('button[onclick*="openCartWhatsApp"]'),
                document.querySelector('a[href*="cart.html"]')
            ];

            for (let el of candidates) {
                if (!el) continue;
                const r = el.getBoundingClientRect();
                if (r.width > 0 && r.height > 0 && r.bottom >= 0 && r.top <= window.innerHeight) {
                    if (window.innerWidth < 768) {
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

        function triggerButtonSuccessState(btn) {
            if (!btn || !(btn instanceof HTMLElement)) return;
            const targetBtn = btn.tagName === 'BUTTON' ? btn : btn.closest('button');
            if (!targetBtn || targetBtn.dataset.animatingSuccess) return;

            targetBtn.dataset.animatingSuccess = 'true';
            const originalHtml = targetBtn.innerHTML;
            const originalClasses = targetBtn.className;

            targetBtn.classList.add('btn-add-cart-success');
            const isSmall = targetBtn.offsetWidth < 80;
            if (isSmall) {
                targetBtn.innerHTML = '<i class="fas fa-check text-xs"></i>';
            } else {
                targetBtn.innerHTML = '<i class="fas fa-check-circle text-xs mr-1"></i> <span>Added!</span>';
            }

            setTimeout(() => {
                targetBtn.innerHTML = originalHtml;
                targetBtn.className = originalClasses;
                delete targetBtn.dataset.animatingSuccess;
            }, 1000);
        }

        function animateToBagMacGenie(triggerEl, productImg, qty = 1) {
            if (triggerEl) {
                triggerButtonSuccessState(triggerEl);
            }

            const cartTarget = getVisibleCartTarget();
            if (!cartTarget) return;

            const cartRect = cartTarget.getBoundingClientRect();
            let startX = window.innerWidth / 2;
            let startY = window.innerHeight / 2;

            if (triggerEl && triggerEl instanceof HTMLElement) {
                const rect = triggerEl.getBoundingClientRect();
                if (rect.width > 0 && rect.height > 0) {
                    startX = rect.left + rect.width / 2;
                    startY = rect.top + rect.height / 2;
                }
            } else {
                const mainImg = document.getElementById('product-main-image');
                if (mainImg) {
                    const rect = mainImg.getBoundingClientRect();
                    if (rect.width > 0 && rect.height > 0) {
                        startX = rect.left + rect.width / 2;
                        startY = rect.top + rect.height / 2;
                    }
                }
            }

            const targetX = cartRect.left + cartRect.width / 2;
            const targetY = cartRect.top + cartRect.height / 2;

            const tx = targetX - startX;
            const ty = targetY - startY;

            let imgSrc = productImg || '';
            if (!imgSrc && triggerEl && triggerEl instanceof HTMLElement) {
                const card = triggerEl.closest('.product-card') || document.getElementById('main-image-container');
                if (card) {
                    const img = card.querySelector('img');
                    if (img && img.src && !img.src.startsWith('data:image/svg')) {
                        imgSrc = img.src;
                    }
                }
            }
            if (!imgSrc) {
                const mainImg = document.getElementById('product-main-image');
                if (mainImg && mainImg.src && !mainImg.src.startsWith('data:image/svg')) {
                    imgSrc = mainImg.src;
                }
            }

            const orb = document.createElement('div');
            orb.className = 'flying-cart-orb';
            orb.style.left = (startX - 29) + 'px';
            orb.style.top = (startY - 29) + 'px';
            orb.style.setProperty('--tx', `${tx}px`);
            orb.style.setProperty('--ty', `${ty}px`);

            if (imgSrc) {
                orb.innerHTML = `
                    <img src="${imgSrc}" alt="Cart Item" onerror="this.src='images/logo.png'">
                    <span class="orb-badge">+${qty}</span>
                `;
            } else {
                orb.innerHTML = `
                    <div class="flex flex-col items-center justify-center text-teal-800">
                        <i class="fas fa-box-open text-xl text-teal-700"></i>
                    </div>
                    <span class="orb-badge">+${qty}</span>
                `;
            }

            document.body.appendChild(orb);

            setTimeout(() => {
                document.querySelectorAll('#nav-cart-btn, #nav-cart-count, #mobile-bottom-cart-count, #cart-icon').forEach(badge => {
                    badge.classList.remove('bag-bounce', 'badge-pop-pulse');
                    void badge.offsetWidth;
                    badge.classList.add('bag-bounce', 'badge-pop-pulse');
                    setTimeout(() => badge.classList.remove('bag-bounce', 'badge-pop-pulse'), 500);
                });
                cartTarget.classList.add('badge-ripple-active');
                setTimeout(() => cartTarget.classList.remove('badge-ripple-active'), 650);
            }, 420);

            setTimeout(() => {
                orb.remove();
            }, 600);
        }

        function openCartWhatsApp() {
            window.location.href = 'cart.html';
        }

        function openCartPage() {
            window.location.href = 'cart.html';
        }

        function closeCartSummary() {
            const modal = document.getElementById('cart-summary-modal');
            if (modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
            document.body.classList.remove('overflow-hidden');

            const cartContainer = document.getElementById('cart-icon-container');
            if (cartContainer && document.body.classList.contains('home-loaded')) {
                cartContainer.style.opacity = '1';
                cartContainer.style.visibility = 'visible';
                cartContainer.style.pointerEvents = 'auto';
            }
        }

        function removeFromCart(index) {
            if (index < 0 || index >= cart.length) return;
            cart.splice(index, 1);
            saveCartToStorage();
            updateCartCount();

            if (typeof renderCartPage === 'function') {
                renderCartPage();
            }
            if (typeof renderCartSummary === 'function') {
                renderCartSummary();
            }
        }

        function changeCartItemQty(index, delta) {
            if (index < 0 || index >= cart.length) return;
            const item = cart[index];
            item.qty = Math.max(1, (Number(item.qty) || 1) + delta);
            saveCartToStorage();
            updateCartCount();

            if (typeof renderCartPage === 'function') {
                renderCartPage();
            }
            if (typeof renderCartSummary === 'function') {
                renderCartSummary();
            }
        }

        function clearCart() {
            if (cart.length === 0) return;
            if (confirm("Are you sure you want to empty your shopping cart?")) {
                cart = [];
                saveCartToStorage();
                updateCartCount();
                if (typeof renderCartPage === 'function') {
                    renderCartPage();
                }
                if (typeof renderCartSummary === 'function') {
                    renderCartSummary();
                }
            }
        }

        function buyOnlyThisItem(index) {
            loadCartFromStorage();
            const currentCart = (typeof cart !== 'undefined' && Array.isArray(cart)) ? cart : [];
            const targetItem = currentCart[index];
            if (!targetItem) return;

            const buyItem = {
                id: targetItem.id,
                name: targetItem.name,
                brand: targetItem.brand || 'E-ZONE',
                price: targetItem.price,
                originalPrice: targetItem.originalPrice || targetItem.price,
                discountPercent: targetItem.discountPercent || 0,
                selectedVariant: targetItem.selectedVariant || null,
                qty: Math.max(1, Number(targetItem.qty) || 1),
                image: targetItem.image || '',
                emoji: targetItem.emoji || '📦'
            };

            setBuyNowSession([buyItem]);
            window.location.href = 'checkout.html?buynow=1';
        }

        function getDiscountInfo(item) {
            if (item?.price === '??' || (typeof item?.price === 'string' && isNaN(Number(item?.price)))) {
                return {
                    discountPercent: 0,
                    salePrice: 0,
                    mrp: 0,
                    savings: 0,
                    isUnknown: true
                };
            }
            const d = Number(item?.discountPercent);
            const discountPercent = Number.isFinite(d) ? Math.min(90, Math.max(0, d)) : 20;
            const salePrice = Math.max(0, Number(item?.price) || 0);

            /*
             * The website stores the customer-facing Selling Price + Discount %.
             * MRP is reconstructed from those two values, so the same MRP remains
             * stable after a price edit when the discount is recalculated automatically.
             */
            const mrp = discountPercent > 0
                ? (salePrice / (1 - discountPercent / 100))
                : salePrice;

            const savings = Math.max(0, mrp - salePrice);
            return {
                discountPercent,
                salePrice,
                mrp,
                savings
            };
        }

        function calculateDiscountFromMrp(mrp, sellingPrice) {
            const baseMrp = Number(mrp);
            const newPrice = Number(sellingPrice);

            if (!Number.isFinite(baseMrp) || baseMrp <= 0 || !Number.isFinite(newPrice) || newPrice < 0) {
                return 0;
            }

            const raw = ((baseMrp - newPrice) / baseMrp) * 100;
            return Math.min(90, Math.max(0, Math.round(raw * 100) / 100));
        }

        // Initialize cart from localStorage immediately
        loadCartFromStorage();
        if (typeof window !== "undefined") {
            window.addEventListener('storage', function(e) {
                if (e.key === 'ezone_cart') {
                    loadCartFromStorage();
                    if (typeof renderCartPage === 'function') renderCartPage();
                }
            });
            document.addEventListener('visibilitychange', function() {
                if (document.visibilityState === 'visible') {
                    loadCartFromStorage();
                    if (typeof renderCartPage === 'function') renderCartPage();
                }
            });
            window.addEventListener('focus', function() {
                loadCartFromStorage();
                if (typeof renderCartPage === 'function') renderCartPage();
            });
            document.addEventListener('DOMContentLoaded', loadCartFromStorage);
        }

        if (typeof window !== "undefined") {
            window.keepBagFixedOnPhysicalScreen = keepBagFixedOnPhysicalScreen;
            window.toggleSubSectionInputs = toggleSubSectionInputs;
            window.handleCardClickForVariants = handleCardClickForVariants;
            window.addToCart = addToCart;
            window.addToCartWithVariant = addToCartWithVariant;
            window.getProductCartImage = getProductCartImage;
            window.buyNow = buyNow;
            window.updateCartCount = updateCartCount;
            window.openCartWhatsApp = openCartWhatsApp;
            window.openCartPage = openCartPage;
            window.closeCartSummary = closeCartSummary;
            window.removeFromCart = removeFromCart;
            window.changeCartItemQty = changeCartItemQty;
            window.clearCart = clearCart;
            window.saveCartToStorage = saveCartToStorage;
            window.loadCartFromStorage = loadCartFromStorage;
            window.getDiscountInfo = getDiscountInfo;
            window.calculateDiscountFromMrp = calculateDiscountFromMrp;
            window.setBuyNowSession = setBuyNowSession;
            window.clearBuyNowSession = clearBuyNowSession;
            window.buyOnlyThisItem = buyOnlyThisItem;
        }
