
let currentProduct = null;
let selectedVariantName = null;
let currentQuantity = 1;
const document = {
    getElementById: () => ({ classList: { add: () => {}, remove: () => {} }, innerHTML: '', textContent: '', style: {} }),
    querySelector: () => ({}),
    addEventListener: () => {}
};
/* -------------------------------------------------------------
           STRIP & ROPE LIGHT DRIVER / CONTROLLER SUGGESTION & BUY NOW UPSELL ENGINE
           ------------------------------------------------------------- */
        let selectedSuggestedDriverVariant = '5 AMP Driver';

        function isRgbStripLightProduct(prod) {
            if (!prod) return false;
            const id = (prod.id || '').toLowerCase();
            const name = (prod.name || '').toLowerCase();
            return id === 'jj-strip-light-rgb-25m' || 
                   (id.includes('strip') && id.includes('rgb')) ||
                   (name.includes('strip') && name.includes('rgb'));
        }

        function isStandardStripLightProduct(prod) {
            if (!prod) return false;
            if (isRgbStripLightProduct(prod)) return false;
            const id = (prod.id || '').toLowerCase();
            const name = (prod.name || '').toLowerCase();
            return id === 'jj-ultra-strip-lights-120-leds' || 
                   id === 'jj-ultra-strips-240-leds' || 
                   (id.includes('strip') && (id.includes('120') || id.includes('240'))) ||
                   (name.includes('strip') && (name.includes('120') || name.includes('240')));
        }

        function isStripLightProduct(prod) {
            return isStandardStripLightProduct(prod) || isRgbStripLightProduct(prod);
        }

        function isRgbRopeLightProduct(prod) {
            if (!prod) return false;
            const id = (prod.id || '').toLowerCase();
            const name = (prod.name || '').toLowerCase();
            return id === 'jj-rope-60leds-50m' ||
                   (id.includes('rope') && (id.includes('60leds') || (id.includes('60') && id.includes('rgb')))) ||
                   (name.includes('rope') && (name.includes('60 leds') || name.includes('60leds') || name.includes('rgb')));
        }

        function isStandardRopeLightProduct(prod) {
            if (!prod) return false;
            if (isRgbRopeLightProduct(prod)) return false;
            const id = (prod.id || '').toLowerCase();
            const name = (prod.name || '').toLowerCase();
            return id === 'jj-rope-light-25m' ||
                   id === 'jj-rope-light-50m' ||
                   (id.includes('rope') && (id.includes('120') || id.includes('25m') || id.includes('50m'))) ||
                   (name.includes('rope') && (name.includes('120') || name.includes('25 meter') || name.includes('50 meter')));
        }

        function isRopeLightProduct(prod) {
            return isStandardRopeLightProduct(prod) || isRgbRopeLightProduct(prod);
        }

        function isLightRequiringDriver(prod) {
            return isStripLightProduct(prod) || isRopeLightProduct(prod);
        }

        function getPairedDriverConfig(prod) {
            if (!prod) return null;

            // 1. RGB Rope Light (Rope Light RGB 60 LEDs 50 meter) -> Recommends RGB Controller 15 Meter
            if (isRgbRopeLightProduct(prod)) {
                return {
                    type: 'rope-rgb',
                    driverId: 'jj-led-driver-rope-light',
                    driverName: 'LED Driver for Rope Light',
                    driverImage: 'product-images/jj-led-driver-rope.webp',
                    defaultVariant: 'RGB Controller 15 Meter',
                    variants: [
                        { name: 'RGB Controller 15 Meter', title: 'RGB Controller', sub: '15M Multi-Color (₹299)', isRecommended: true, isRgb: true },
                        { name: 'Rope Controller 25 Meter', title: 'Rope Controller', sub: '25–50M Standard', isRecommended: false, isRgb: false }
                    ],
                    badgeHtml: '<i class="fas fa-palette text-xs"></i> RGB Controller Pairing',
                    badgeClass: 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500 text-white shadow-xs',
                    safeTagHtml: '<i class="fas fa-wand-magic-sparkles text-xs"></i> Multi-Color Control',
                    cardTitle: 'Recommended: Buy RGB Controller with this Rope Light',
                    cardDesc: 'Rope Light RGB (60 LEDs 50 meter) requires an RGB Controller to operate dynamic color patterns, smooth transitions, and safe power supply.',
                    guideBoxHtml: `
                        <div class="flex items-start gap-1.5">
                            <i class="fas fa-sparkles text-purple-600 dark:text-purple-400 mt-0.5 shrink-0 text-xs"></i>
                            <div class="space-y-0.5 leading-snug">
                                <p><strong class="text-slate-900 dark:text-white">RGB Controller 15 Meter:</strong> Specially built for RGB multi-color rope lights with color cycling & safe power delivery (★ Recommended).</p>
                                <p><strong class="text-slate-900 dark:text-white">Rope Controller 25 Meter:</strong> Standard single-channel controller cord for standard monochrome rope lights.</p>
                            </div>
                        </div>
                    `,
                    modalTitle: 'Add Rope Light RGB Controller?',
                    modalSubtitle: 'Recommended RGB controller for Rope Light RGB 60 LEDs 50 meter',
                    modalInfoNoteHtml: '<i class="fas fa-info-circle text-purple-600 dark:text-purple-400 mr-1"></i> RGB Rope lights require an RGB controller to operate color effects and power on safely. If you already have one, tap <strong>Skip</strong> below.'
                };
            }

            // 2. Standard Rope Lights (120 LEDs 25M & 50M) -> Recommends Rope Controller 25 Meter
            if (isStandardRopeLightProduct(prod)) {
                return {
                    type: 'rope-standard',
                    driverId: 'jj-led-driver-rope-light',
                    driverName: 'LED Driver for Rope Light',
                    driverImage: 'product-images/jj-led-driver-rope.webp',
                    defaultVariant: 'Rope Controller 25 Meter',
                    variants: [
                        { name: 'Rope Controller 25 Meter', title: 'Rope Controller', sub: '25–50M Standard', isRecommended: true, isRgb: false },
                        { name: 'RGB Controller 15 Meter', title: 'RGB Controller', sub: '15M Multi-Color', isRecommended: false, isRgb: true }
                    ],
                    badgeHtml: '<i class="fas fa-plug text-xs"></i> Essential Pairing',
                    badgeClass: 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-500 text-slate-950 shadow-xs',
                    safeTagHtml: '<i class="fas fa-shield-alt text-xs"></i> Safe Power Connection',
                    cardTitle: 'Recommended: Buy Rope Controller with this Rope Light',
                    cardDesc: 'Rope lights (120 LEDs) require a heavy-duty rope controller & rectifier power cord to plug into power and run safely without overheating.',
                    guideBoxHtml: `
                        <div class="flex items-start gap-1.5">
                            <i class="fas fa-plug text-amber-600 dark:text-amber-400 mt-0.5 shrink-0 text-xs"></i>
                            <div class="space-y-0.5 leading-snug">
                                <p><strong class="text-slate-900 dark:text-white">Rope Controller 25 Meter:</strong> Standard heavy-duty controller cord for single or continuous rope light runs (★ Recommended for 120 LEDs 25M & 50M).</p>
                                <p><strong class="text-slate-900 dark:text-white">RGB Controller 15 Meter:</strong> Multi-color controller cord designed for RGB rope lights.</p>
                            </div>
                        </div>
                    `,
                    modalTitle: 'Add Rope Light Controller?',
                    modalSubtitle: 'Recommended accessory for Rope Lights (120 LEDs 25M & 50M)',
                    modalInfoNoteHtml: '<i class="fas fa-info-circle text-teal-600 dark:text-teal-400 mr-1"></i> Rope lights require a rope controller/driver to connect to power safely. If you already have one, tap <strong>Skip</strong> below.'
                };
            }

            // 3. RGB Strip Light (25 MTR) -> Recommends RGB Controller
            if (isRgbStripLightProduct(prod)) {
                return {
                    type: 'strip-rgb',
                    driverId: 'jj-rgb-controller',
                    driverName: 'RGB Controller for RGB Strip Lights',
                    driverImage: 'product-images/jj-rgb-controller.webp',
                    defaultVariant: 'RGB Controller',
                    variants: [
                        { name: 'RGB Controller', title: 'RGB Controller', sub: '★ 24-Key Remote (₹149)', isRecommended: true, isRgb: true }
                    ],
                    badgeHtml: '<i class="fas fa-palette text-xs"></i> RGB Controller Pairing',
                    badgeClass: 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500 text-white shadow-xs',
                    safeTagHtml: '<i class="fas fa-wand-magic-sparkles text-xs"></i> Color Changing Control',
                    cardTitle: 'Recommended: Buy RGB Controller with this Strip Light',
                    cardDesc: 'Strip Lights RGB (25 Meter) require an RGB Controller to change colors, sync lighting effects, and operate safely.',
                    guideBoxHtml: `
                        <div class="flex items-start gap-1.5">
                            <i class="fas fa-sparkles text-purple-600 dark:text-purple-400 mt-0.5 shrink-0 text-xs"></i>
                            <div class="space-y-0.5 leading-snug">
                                <p><strong class="text-slate-900 dark:text-white">RGB Controller:</strong> Specially built for 25M RGB Strip Light with 24-key wireless remote, multi-color cycling, fade & flash modes (★ Recommended • ₹149).</p>
                            </div>
                        </div>
                    `,
                    modalTitle: 'Add Strip Light RGB Controller?',
                    modalSubtitle: 'Recommended wireless remote controller for Strip Lights RGB 25 MTR',
                    modalInfoNoteHtml: '<i class="fas fa-info-circle text-purple-600 dark:text-purple-400 mr-1"></i> RGB Strip lights require an RGB controller to operate colors. If you already have one, tap <strong>Skip</strong> below.'
                };
            }

            // 4. Standard Strip Lights (120 & 240 LEDs) -> Recommends 5 AMP Driver
            if (isStandardStripLightProduct(prod)) {
                return {
                    type: 'strip-standard',
                    driverId: 'jj-led-driver-strip-lights',
                    driverName: 'LED Driver for Strip Lights',
                    driverImage: 'product-images/jj-led-driver-strip.webp',
                    defaultVariant: '5 AMP Driver',
                    variants: [
                        { name: '3 AMP Driver', title: '3 AMP', sub: '1–5M (₹249)', isRecommended: false, isRgb: false },
                        { name: '5 AMP Driver', title: '5 AMP', sub: '5–10M (₹399)', isRecommended: true, isRgb: false },
                        { name: '10 AMP Driver', title: '10 AMP', sub: '10M+ Heavy (₹529)', isRecommended: false, isRgb: false }
                    ],
                    badgeHtml: '<i class="fas fa-plug text-xs"></i> Essential Pairing',
                    badgeClass: 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-500 text-slate-950 shadow-xs',
                    safeTagHtml: '<i class="fas fa-shield-alt text-xs"></i> 12V DC Safe Operation',
                    cardTitle: 'Recommended: Buy Strip Light Driver with this Strip Light',
                    cardDesc: 'Strip lights (120 & 240 LEDs) require a 12V DC LED power driver to illuminate safely without flickering or burning out.',
                    guideBoxHtml: `
                        <div class="flex items-start gap-1.5">
                            <i class="fas fa-info-circle text-amber-600 dark:text-amber-400 mt-0.5 shrink-0 text-xs"></i>
                            <div class="space-y-0.5 leading-snug">
                                <p><strong class="text-slate-900 dark:text-white">3 AMP Driver:</strong> Compact driver for single strip runs (1m to 5m) • ₹249.</p>
                                <p><strong class="text-slate-900 dark:text-white">5 AMP Driver:</strong> Standard driver for 5m to 10m false ceiling runs (★ Recommended • ₹399).</p>
                                <p><strong class="text-slate-900 dark:text-white">10 AMP Driver:</strong> Heavy duty high-amp driver for continuous 10m–20m+ runs • ₹529.</p>
                            </div>
                        </div>
                    `,
                    modalTitle: 'Add Strip Light Driver?',
                    modalSubtitle: 'Recommended accessory for Strip Lights (120 & 240 LEDs)',
                    modalInfoNoteHtml: '<i class="fas fa-info-circle text-teal-600 dark:text-teal-400 mr-1"></i> Strip lights require a driver to power on. If you already have one, tap <strong>Skip</strong> below.'
                };
            }

            return null;
        }

        function getDriverVariantDescription(variantName, cfg) {
            if (!cfg) return '';
            if (variantName === 'Rope Controller 25 Meter') {
                return '<strong>Rope Controller 25 Meter:</strong> Heavy-duty rectifier power cord & controller for 25m–50m standard rope lights (★ Recommended).';
            }
            if (variantName === 'RGB Controller 15 Meter') {
                return '<strong>RGB Controller 15 Meter:</strong> Multi-color RGB controller with lighting effect modes for decorative RGB rope lights (★ Recommended for RGB • ₹299).';
            }
            if (variantName === 'RGB Controller' || variantName === 'RGB Driver') {
                return '<strong>RGB Controller:</strong> Specially built for RGB multi-color strip lights with 24-key wireless remote, color cycling, fade/flash modes, and safe 12V DC power output (★ Recommended for 25M RGB • ₹149).';
            }
            if (variantName.includes('3 AMP')) {
                return '<strong>3 AMP Driver:</strong> Compact driver for single strip runs (1m to 5m) or small decorative shelves (₹249).';
            }
            if (variantName.includes('10 AMP')) {
                return '<strong>10 AMP Driver:</strong> High-capacity heavy-duty driver for long 10m–20m+ runs, whole-room coves, and commercial setups (₹529).';
            }
            return '<strong>5 AMP Driver:</strong> Standard heavy-duty driver, ideal for up to 2 rolls (5M to 10M) in false ceilings (★ Recommended for Single Color • ₹399).';
        }

        function setupStripDriverSuggestion() {
            const card = document.getElementById('strip-driver-suggestion-card');
            if (!card) return;
            const cfg = getPairedDriverConfig(currentProduct);
            if (!cfg) {
                card.classList.add('hidden');
                return;
            }

            selectedSuggestedDriverVariant = cfg.defaultVariant;

            // Update preview mini-card
            const previewImg = document.getElementById('suggestion-driver-preview-img');
            if (previewImg) previewImg.src = cfg.driverImage;

            const previewTitle = document.getElementById('suggestion-driver-preview-title');
            if (previewTitle) previewTitle.textContent = cfg.driverName;

            const previewLink = document.getElementById('suggestion-driver-preview-link');
            if (previewLink) previewLink.href = `product.html?id=${cfg.driverId}`;

            // Update badge & tags
            const badge = document.getElementById('strip-driver-badge-text');
            if (badge) {
                badge.innerHTML = cfg.badgeHtml;
                badge.className = cfg.badgeClass;
            }

            const safeTag = document.getElementById('strip-driver-safe-tag');
            if (safeTag) {
                safeTag.innerHTML = cfg.safeTagHtml;
            }

            // Update title & subtitle
            const titleEl = document.getElementById('strip-driver-suggestion-title');
            if (titleEl) {
                titleEl.textContent = cfg.cardTitle;
            }

            const descEl = document.getElementById('strip-driver-suggestion-desc');
            if (descEl) {
                descEl.textContent = cfg.cardDesc;
            }

            // Update guide box
            const guideBox = document.getElementById('strip-driver-guide-box');
            if (guideBox) {
                guideBox.innerHTML = cfg.guideBoxHtml;
            }

            renderDriverVariantButtons(cfg);
            syncDriverVariantSelection();
            card.classList.remove('hidden');
        }

        function renderDriverVariantButtons(cfg) {
            if (!cfg) cfg = getPairedDriverConfig(currentProduct);
            if (!cfg) return;
            const variants = cfg.variants;
            const suggGrid = document.getElementById('suggestion-driver-buttons-grid');
            const modalGrid = document.getElementById('modal-driver-buttons-grid');

            const gridColClass = variants.length === 1 ? 'grid grid-cols-1 gap-2' : (variants.length === 2 ? 'grid grid-cols-2 gap-2' : 'grid grid-cols-3 gap-2');

            if (suggGrid) {
                suggGrid.className = gridColClass;
                suggGrid.innerHTML = '';
                variants.forEach(v => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.id = `btn-suggest-driver-${v.name.replace(/\s+/g, '-').toLowerCase()}`;
                    btn.className = 'suggest-driver-opt-btn p-2 rounded-xl border text-center transition cursor-pointer';
                    btn.onclick = () => selectSuggestionDriverVariant(v.name);
                    const recIcon = v.isRecommended ? (v.isRgb ? '<i class="fas fa-sparkles text-[9px] text-amber-500"></i>' : '<i class="fas fa-star text-[9px] text-amber-500"></i>') : '';
                    btn.innerHTML = `
                        <span class="block text-xs font-black text-slate-900 dark:text-white flex items-center justify-center gap-1">${v.title} ${recIcon}</span>
                        <span class="block text-[10px] text-slate-500 dark:text-slate-400 font-medium">${v.sub}</span>
                    `;
                    suggGrid.appendChild(btn);
                });
            }

            if (modalGrid) {
                modalGrid.className = gridColClass;
                modalGrid.innerHTML = '';
                variants.forEach(v => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.id = `modal-btn-driver-${v.name.replace(/\s+/g, '-').toLowerCase()}`;
                    btn.className = 'modal-driver-opt-btn p-2.5 rounded-xl border text-center transition cursor-pointer';
                    btn.onclick = () => selectModalDriverVariant(v.name);
                    const recIcon = v.isRecommended ? (v.isRgb ? '<i class="fas fa-sparkles text-[9px] text-amber-500"></i>' : '<i class="fas fa-star text-[9px] text-amber-500"></i>') : '';
                    btn.innerHTML = `
                        <span class="block text-xs font-black text-slate-900 dark:text-white flex items-center justify-center gap-1">${v.title} ${recIcon}</span>
                        <span class="block text-[10px] text-slate-500 dark:text-slate-400 font-medium">${v.sub}</span>
                    `;
                    modalGrid.appendChild(btn);
                });
            }
        }

        function selectSuggestionDriverVariant(variantName) {
            selectedSuggestedDriverVariant = variantName;
            syncDriverVariantSelection();
        }

        function selectModalDriverVariant(variantName) {
            selectedSuggestedDriverVariant = variantName;
            syncDriverVariantSelection();
        }

        function syncDriverVariantSelection() {
            const cfg = getPairedDriverConfig(currentProduct);
            // Update suggestion label
            const suggLabel = document.getElementById('suggestion-driver-variant-label');
            if (suggLabel) suggLabel.textContent = selectedSuggestedDriverVariant;

            // Update suggestion button text
            const suggBtnText = document.getElementById('suggest-btn-text');
            if (suggBtnText) suggBtnText.textContent = `Add ${selectedSuggestedDriverVariant} to Cart`;

            // Update modal 'Add and buy now' button text
            const modalAddBtnLabel = document.getElementById('modal-add-buynow-btn-label');
            if (modalAddBtnLabel) modalAddBtnLabel.textContent = `Add and buy now (${selectedSuggestedDriverVariant})`;

            // Update modal description text
            const descEl = document.getElementById('modal-driver-desc-text');
            if (descEl && cfg) {
                descEl.innerHTML = getDriverVariantDescription(selectedSuggestedDriverVariant, cfg);
            }

            // Sync suggestion card & modal buttons styling
            const variants = cfg ? cfg.variants : [];
            variants.forEach(v => {
                const isSelected = (v.name === selectedSuggestedDriverVariant);
                const btnId = `btn-suggest-driver-${v.name.replace(/\s+/g, '-').toLowerCase()}`;
                const btn = document.getElementById(btnId);
                if (btn) {
                    if (isSelected) {
                        if (v.isRgb) {
                            btn.className = 'suggest-driver-opt-btn p-2 rounded-xl border-2 border-purple-500 bg-gradient-to-r from-red-500/15 via-emerald-500/15 to-blue-500/15 ring-2 ring-purple-500/40 text-center transition cursor-pointer shadow-xs';
                        } else {
                            btn.className = 'suggest-driver-opt-btn p-2 rounded-xl border-2 border-amber-500 bg-amber-500/15 dark:bg-amber-500/25 ring-2 ring-amber-500/30 text-center transition cursor-pointer shadow-xs';
                        }
                    } else {
                        btn.className = 'suggest-driver-opt-btn p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-center transition cursor-pointer';
                    }
                }

                const modalBtnId = `modal-btn-driver-${v.name.replace(/\s+/g, '-').toLowerCase()}`;
                const modalBtn = document.getElementById(modalBtnId);
                if (modalBtn) {
                    if (isSelected) {
                        if (v.isRgb) {
                            modalBtn.className = 'modal-driver-opt-btn p-2.5 rounded-xl border-2 border-purple-500 bg-gradient-to-r from-red-500/15 via-emerald-500/15 to-blue-500/15 ring-2 ring-purple-500/40 text-center transition cursor-pointer shadow-xs';
                        } else {
                            modalBtn.className = 'modal-driver-opt-btn p-2.5 rounded-xl border-2 border-amber-500 bg-amber-500/15 dark:bg-amber-500/25 ring-2 ring-amber-500/30 text-center transition cursor-pointer shadow-xs';
                        }
                    } else {
                        modalBtn.className = 'modal-driver-opt-btn p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-center transition cursor-pointer';
                    }
                }
            });
        }

        function addSuggestedDriverToCart(event) {
            if (event) event.stopPropagation();
            const cfg = getPairedDriverConfig(currentProduct);
            if (!cfg) return;

            const driverProd = (typeof products !== 'undefined' ? products : (typeof originalProducts !== 'undefined' ? originalProducts : [])).find(x => x.id === cfg.driverId);
            if (driverProd) driverProd.qty = 1;
            const btnEl = event ? (event.currentTarget || event.target) : null;
            const variantPrice = (driverProd && driverProd.subVariantPrices && driverProd.subVariantPrices[selectedSuggestedDriverVariant]) 
                ? driverProd.subVariantPrices[selectedSuggestedDriverVariant] 
                : (driverProd ? driverProd.price : '??');
            if (typeof addToCartWithVariant === 'function') {
                addToCartWithVariant(cfg.driverId, selectedSuggestedDriverVariant, variantPrice, btnEl, cfg.driverImage);
            }
            if (typeof showToastMessage === 'function') {
                showToastMessage(`🛒 Added 1x "${selectedSuggestedDriverVariant}" to cart!`);
            }
        }

        function openStripDriverModal() {
            const modal = document.getElementById('strip-driver-buynow-modal');
            if (!modal) return;

            const cfg = getPairedDriverConfig(currentProduct);
            if (!cfg) return;

            // Modal Title & Subtitle
            const modalTitle = document.getElementById('strip-driver-modal-title');
            if (modalTitle) modalTitle.textContent = cfg.modalTitle;

            const modalSub = document.getElementById('strip-driver-modal-subtitle');
            if (modalSub) modalSub.textContent = cfg.modalSubtitle;

            const modalInfoNote = document.getElementById('modal-driver-info-note');
            if (modalInfoNote) modalInfoNote.innerHTML = cfg.modalInfoNoteHtml;

            // Driver card preview in modal
            const offerImg = document.getElementById('modal-driver-offer-img');
            if (offerImg) offerImg.src = cfg.driverImage;

            const offerTitle = document.getElementById('modal-driver-title');
            if (offerTitle) offerTitle.textContent = cfg.driverName;

            // Sync selected light details in modal
            const imgEl = document.getElementById('modal-striplight-img');
            const mainImg = document.getElementById('product-main-image');
            if (imgEl && mainImg) {
                imgEl.src = mainImg.src || 'images/logo.webp';
            }

            const titleEl = document.getElementById('modal-striplight-title');
            if (titleEl && currentProduct) {
                const optText = selectedVariantName ? ` (${selectedVariantName})` : '';
                titleEl.textContent = `${currentProduct.name}${optText}`;
            }

            const subEl = document.getElementById('modal-striplight-sub');
            if (subEl) {
                const subtotalText = document.getElementById('detail-subtotal-price')?.innerText || '';
                subEl.textContent = `Quantity: ${currentQuantity} • Subtotal: ${subtotalText}`;
            }

            renderDriverVariantButtons(cfg);
            syncDriverVariantSelection();

            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        }

        function closeStripDriverModal() {
            const modal = document.getElementById('strip-driver-buynow-modal');
            if (!modal) return;
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = '';
        }

        function proceedToCheckoutDirectly() {
            setTimeout(() => {
                try {
                    const rawUser = localStorage.getItem('ezone_auth_user');
                    const user = rawUser ? JSON.parse(rawUser) : null;
                    if (!user || (!user.uid && !user.email && !user.name)) {
                        window.location.href = 'login.html?redirect=' + encodeURIComponent('checkout.html');
                        return;
                    }
                } catch (e) {
                    window.location.href = 'login.html?redirect=' + encodeURIComponent('checkout.html');
                    return;
                }
                window.location.href = 'checkout.html';
            }, 120);
        }

        function buyProductNow(event) {
            if (getPairedDriverConfig(currentProduct)) {
                openStripDriverModal();
                return;
            }
            addProductToBag(event, true);
            proceedToCheckoutDirectly();
        }

        function skipDriverAndBuyNow() {
            closeStripDriverModal();
            addProductToBag(null, true);
            proceedToCheckoutDirectly();
        }

        function addDriverAndBuyNow() {
            closeStripDriverModal();
            // 1. Add current light product silently
            addProductToBag(null, true);

            // 2. Add driver with selected variant silently
            const cfg = getPairedDriverConfig(currentProduct);
            if (cfg) {
                const driverProd = (typeof products !== 'undefined' ? products : (typeof originalProducts !== 'undefined' ? originalProducts : [])).find(x => x.id === cfg.driverId);
                if (driverProd) driverProd.qty = 1;
                const variantPrice = (driverProd && driverProd.subVariantPrices && driverProd.subVariantPrices[selectedSuggestedDriverVariant]) 
                    ? driverProd.subVariantPrices[selectedSuggestedDriverVariant] 
                    : (driverProd ? driverProd.price : '??');
                if (typeof addToCartWithVariant === 'function') {
                    addToCartWithVariant(cfg.driverId, selectedSuggestedDriverVariant, variantPrice, null, cfg.driverImage);
                }
            }

            // 3. Toast notification
            if (typeof showToastMessage === 'function') {
                showToastMessage(`🛒 Added ${currentProduct.name} + ${selectedSuggestedDriverVariant} to cart!`);
            }

            // 4. Proceed to checkout
            proceedToCheckoutDirectly();
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const modal = document.getElementById('strip-driver-buynow-modal');
                if (modal && !modal.classList.contains('hidden')) {
                    closeStripDriverModal();
                }
            }
        });

        

module.exports = {
    isRgbStripLightProduct,
    isStandardStripLightProduct,
    isStripLightProduct,
    isRgbRopeLightProduct,
    isStandardRopeLightProduct,
    isRopeLightProduct,
    getPairedDriverConfig,
    getDriverVariantDescription
};
