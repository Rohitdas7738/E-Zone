        /* ================================================================
         * DYNAMIC UPI PAYMENT QR
         * Same UPI account as the original QR: 9330507738@ybl
         * The amount is generated from the exact final cart total.
         * ================================================================ */
        function updateDynamicPaymentQR(grandTotal) {
            const qrImage = document.getElementById('payment-qr-image');
            const amountLabel = document.getElementById('payment-qr-amount');
            if (!qrImage || !Number.isFinite(Number(grandTotal)) || Number(grandTotal) <= 0) return;

            const exactAmount = Math.round(Number(grandTotal) * 100) / 100;
            const upiPayload =
                'upi://pay?pa=' + encodeURIComponent('9330507738@ybl') +
                '&pn=' + encodeURIComponent('ROHIT DAS') +
                '&am=' + encodeURIComponent(exactAmount.toFixed(2)) +
                '&cu=INR' +
                '&tn=' + encodeURIComponent('E-ZONE Electric Order');

            if (amountLabel) {
                amountLabel.textContent = 'Scan to pay exact final amount: ₹' + exactAmount.toLocaleString('en-IN') + '/-';
            }

            /* Keep the original QR visible if the external QR engine is unavailable.
               Retry once after the CDN has had time to finish loading. */
            if (typeof QRCode === 'undefined') {
                if (!qrImage.dataset.qrRetryScheduled) {
                    qrImage.dataset.qrRetryScheduled = '1';
                    setTimeout(function(){
                        qrImage.dataset.qrRetryScheduled = '';
                        updateDynamicPaymentQR(grandTotal);
                    }, 700);
                }
                return;
            }

            let generator = document.getElementById('payment-qr-generator');
            if (!generator) {
                generator = document.createElement('div');
                generator.id = 'payment-qr-generator';
                document.body.appendChild(generator);
            }

            try {
                generator.innerHTML = '';
                new QRCode(generator, {
                    text: upiPayload,
                    width: 250,
                    height: 250,
                    colorDark: '#000000',
                    colorLight: '#ffffff',
                    correctLevel: QRCode.CorrectLevel.M
                });

                const canvas = generator.querySelector('canvas');
                const generatedImg = generator.querySelector('img');

                if (canvas && canvas.toDataURL) {
                    qrImage.src = canvas.toDataURL('image/png');
                    qrImage.removeAttribute('srcset');
                } else if (generatedImg && generatedImg.src) {
                    qrImage.src = generatedImg.src;
                    qrImage.removeAttribute('srcset');
                }

                qrImage.dataset.upiPayload = upiPayload;
                qrImage.dataset.paymentAmount = exactAmount.toFixed(2);
            } catch (e) {
                /* Fallback is intentionally silent: the original static QR remains usable. */
                console.warn('Dynamic UPI QR generation failed; original QR retained.', e);
            }
        }

        function renderCartSummary() {
            const list = document.getElementById('cart-summary-items');
            const empty = document.getElementById('cart-summary-empty');
            const totalBox = document.getElementById('cart-summary-total');
            const totalEl = document.getElementById('cart-summary-grand-total');
            if (!list || !empty || !totalBox || !totalEl) return;

            if (cart.length === 0) {
                list.innerHTML = '';
                empty.classList.remove('hidden');
                totalBox.classList.add('hidden');
                totalEl.innerText = '₹0/-';
                return;
            }

            empty.classList.add('hidden');
            totalBox.classList.remove('hidden');

            let mrpGrandTotal = 0;
            let grandTotal = 0;
            let totalSavings = 0;

            list.innerHTML = cart.map((item, index) => {
                const qty = Math.max(1, Number(item.qty) || 1);
                const info = getDiscountInfo(item);
                const itemTotal = info.salePrice * qty;
                const itemMrpTotal = info.mrp * qty;
                const itemSavings = info.savings * qty;

                mrpGrandTotal += itemMrpTotal;
                grandTotal += itemTotal;
                totalSavings += itemSavings;

                const safeName = String(item.name || 'Product').replace(/[<>&"]/g, ch => ({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[ch]));
                const safeBrand = String(item.brand || '—').replace(/[<>&"]/g, ch => ({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[ch]));
                const safeVariant = item.selectedVariant
                    ? `<div class="text-[10px] text-teal-700 font-bold mt-0.5">${String(item.selectedVariant).replace(/[<>&"]/g, ch => ({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[ch]))}</div>`
                    : '';

                const pList = (typeof products !== 'undefined' && Array.isArray(products)) ? products :
                              ((typeof originalProducts !== 'undefined' && Array.isArray(originalProducts)) ? originalProducts : []);
                const baseProd = pList.find(x => x.id === item.id);
                const safeImg = (item.image && typeof item.image === 'string' && item.image.trim()) 
                    ? item.image.trim() 
                    : ((typeof getProductCartImage === 'function' && baseProd) ? getProductCartImage(baseProd, item.selectedVariant) : (baseProd ? (baseProd.images?.[0] || baseProd.image || `product-images/${item.id}.webp`) : `product-images/${item.id}.webp`));

                return `
                    <div class="rounded-2xl border border-gray-200 bg-white p-3 md:p-4 shadow-sm flex gap-3 items-center">
                        <div class="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-slate-100 overflow-hidden flex-shrink-0 flex items-center justify-center relative">
                            ${safeImg
                                ? `<img src="${safeImg}" alt="" class="w-full h-full object-contain" onerror="if(window.handleCartImageError){handleCartImageError(this, '${item.emoji || '💡'}');}else{this.style.display='none';}">`
                                : `<span class="text-2xl">${item.emoji || '📦'}</span>`}
                            ${info.discountPercent > 0 ? `<span class="absolute top-0.5 right-0.5 bg-yellow-300 text-yellow-950 text-[8px] font-black px-1.5 py-0.5 rounded shadow">${info.discountPercent}% OFF</span>` : ''}
                        </div>
                        <div class="min-w-0 flex-1">
                            <div class="font-black text-cyan-950 text-sm md:text-base truncate">${safeName}</div>
                            <div class="text-[10px] md:text-xs text-gray-500 font-bold">${safeBrand}</div>
                            ${safeVariant}
                            <div class="flex flex-wrap items-baseline gap-2 mt-1">
                                ${info.discountPercent > 0 ? `<span class="text-[10px] text-gray-400 line-through">₹${info.mrp.toLocaleString('en-IN')}</span>` : ''}
                                <span class="text-sm text-emerald-700 font-black">₹${info.salePrice.toLocaleString('en-IN')}</span>
                                ${info.discountPercent > 0 ? `<span class="text-[9px] font-black text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">${info.discountPercent}% OFF</span>` : ''}
                            </div>
                            <div class="text-[10px] text-gray-500 font-semibold mt-0.5">₹${info.salePrice.toLocaleString('en-IN')} × ${qty} = <b class="text-teal-800">₹${itemTotal.toLocaleString('en-IN')}</b></div>
                            ${info.discountPercent > 0 ? `<div class="text-[9px] text-emerald-700 font-bold mt-0.5">You save ₹${itemSavings.toLocaleString('en-IN')}</div>` : ''}
                        </div>
                        <div class="flex flex-col items-end gap-2">
                            <div class="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                                <button type="button" onclick="changeCartItemQty(${index}, -1)" class="w-7 h-7 bg-gray-50 hover:bg-gray-100 font-black cursor-pointer">−</button>
                                <span class="w-8 text-center text-xs font-black">${qty}</span>
                                <button type="button" onclick="changeCartItemQty(${index}, 1)" class="w-7 h-7 bg-gray-50 hover:bg-gray-100 font-black cursor-pointer">+</button>
                            </div>
                            <button type="button" onclick="removeFromCart(${index})" class="text-red-600 hover:text-red-800 text-[10px] font-black uppercase flex items-center gap-1 cursor-pointer">
                                <i class="fas fa-trash-alt"></i> Remove
                            </button>
                        </div>
                    </div>
                `;
            }).join('');

            totalEl.innerText = `₹${grandTotal.toLocaleString('en-IN')}/-`;
            updateDynamicPaymentQR(grandTotal);

            // Add a professional marketplace-style savings breakdown without changing the existing modal structure.
            let breakdown = document.getElementById('discount-summary-breakdown');
            if (!breakdown) {
                breakdown = document.createElement('div');
                breakdown.id = 'discount-summary-breakdown';
                totalBox.appendChild(breakdown);
            }
            breakdown.innerHTML = `
                <div class="mt-3 pt-3 border-t border-amber-200 space-y-1.5 text-xs">
                    <div class="flex justify-between gap-3"><span class="text-gray-500">Total MRP</span><span class="font-bold text-gray-500 line-through">₹${Math.round(mrpGrandTotal).toLocaleString('en-IN')}</span></div>
                    <div class="flex justify-between gap-3"><span class="text-amber-700 font-black">Total Discount</span><span class="font-black text-amber-700">− ₹${Math.round(totalSavings).toLocaleString('en-IN')}</span></div>
                    <div class="flex justify-between gap-3 pt-1"><span class="font-black text-cyan-950">You Pay</span><span class="font-black text-emerald-700">₹${Math.round(grandTotal).toLocaleString('en-IN')}/-</span></div>
                </div>`;
        }

        let selectedPaymentMethod = 'online'; // 'online' (Pay Now) or 'cod' (Cash on Delivery)

        function selectPaymentMethod(method) {
            selectedPaymentMethod = method === 'cod' ? 'cod' : 'online';
            window.selectedPaymentMethod = selectedPaymentMethod;

            const codBtn = document.getElementById('pay-option-cod');
            const onlineBtn = document.getElementById('pay-option-online');
            const qrBox = document.getElementById('payment-qr-container') || document.getElementById('payment-qr-wrapper');
            const codBox = document.getElementById('cod-info-container');

            if (selectedPaymentMethod === 'online') {
                // Highlight Pay Now
                if (onlineBtn) {
                    onlineBtn.className = "pay-method-card relative p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between border-teal-600 bg-teal-50/80 shadow-sm ring-2 ring-teal-600/20";
                    const radio = onlineBtn.querySelector('.radio-inner');
                    if (radio) radio.className = "radio-inner w-2 h-2 rounded-full bg-teal-600";
                    const radioBorder = onlineBtn.querySelector('.pay-method-radio');
                    if (radioBorder) radioBorder.className = "pay-method-radio w-4 h-4 rounded-full border-2 border-teal-600 flex items-center justify-center bg-white";
                }
                // Unhighlight COD
                if (codBtn) {
                    codBtn.className = "pay-method-card relative p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between border-slate-200 bg-slate-50/70 hover:border-teal-400 hover:bg-teal-50/30";
                    const radio = codBtn.querySelector('.radio-inner');
                    if (radio) radio.className = "radio-inner w-2 h-2 rounded-full bg-transparent";
                    const radioBorder = codBtn.querySelector('.pay-method-radio');
                    if (radioBorder) radioBorder.className = "pay-method-radio w-4 h-4 rounded-full border-2 border-slate-300 flex items-center justify-center";
                }

                // Show QR & hide COD box
                if (qrBox) qrBox.classList.remove('hidden');
                if (codBox) codBox.classList.add('hidden');
            } else {
                // Highlight COD
                if (codBtn) {
                    codBtn.className = "pay-method-card relative p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between border-amber-600 bg-amber-50/80 shadow-sm ring-2 ring-amber-500/20";
                    const radio = codBtn.querySelector('.radio-inner');
                    if (radio) radio.className = "radio-inner w-2 h-2 rounded-full bg-amber-600";
                    const radioBorder = codBtn.querySelector('.pay-method-radio');
                    if (radioBorder) radioBorder.className = "pay-method-radio w-4 h-4 rounded-full border-2 border-amber-600 flex items-center justify-center bg-white";
                }
                // Unhighlight Pay Now
                if (onlineBtn) {
                    onlineBtn.className = "pay-method-card relative p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between border-slate-200 bg-slate-50/70 hover:border-teal-400 hover:bg-teal-50/30";
                    const radio = onlineBtn.querySelector('.radio-inner');
                    if (radio) radio.className = "radio-inner w-2 h-2 rounded-full bg-transparent";
                    const radioBorder = onlineBtn.querySelector('.pay-method-radio');
                    if (radioBorder) radioBorder.className = "pay-method-radio w-4 h-4 rounded-full border-2 border-slate-300 flex items-center justify-center";
                }

                // Hide QR & show COD box
                if (qrBox) qrBox.classList.add('hidden');
                if (codBox) codBox.classList.remove('hidden');
            }
        }

        async function placeOrderOnWhatsApp(customMethod) {
            if (!cart || cart.length === 0) {
                alert("Your cart is empty! Please add products first.");
                return;
            }

            const method = customMethod || selectedPaymentMethod || window.selectedPaymentMethod || 'online';

            const nameEl = document.getElementById('order-customer-name');
            const phoneEl = document.getElementById('order-customer-phone');
            const altPhoneEl = document.getElementById('order-customer-altphone');
            const addressEl = document.getElementById('order-customer-address');
            const cityEl = document.getElementById('order-customer-city');
            const pinEl = document.getElementById('order-customer-pincode');
            const notesEl = document.getElementById('order-customer-notes');

            // Check delivery type if available (pickup vs delivery)
            const deliveryTypeEl = document.querySelector('input[name="order-delivery-type"]:checked') || document.getElementById('order-delivery-type');
            const deliveryType = deliveryTypeEl ? deliveryTypeEl.value : 'delivery';

            const customerName = nameEl ? nameEl.value.trim() : '';
            const customerPhone = phoneEl ? phoneEl.value.trim() : '';
            const customerAltPhone = altPhoneEl ? altPhoneEl.value.trim() : '';
            let customerAddress = addressEl ? addressEl.value.trim() : '';
            const customerCity = cityEl ? cityEl.value.trim() : '';
            const customerPin = pinEl ? pinEl.value.trim() : '';
            const orderNotes = notesEl ? notesEl.value.trim() : '';

            if (!customerName) {
                alert("Please enter your Full Name before proceeding.");
                if (nameEl) nameEl.focus();
                return;
            }

            if (!customerPhone) {
                alert("Please enter your WhatsApp / Phone number before proceeding.");
                if (phoneEl) phoneEl.focus();
                return;
            }

            const digitsOnly = customerPhone.replace(/\D/g, '');
            if (digitsOnly.length < 10) {
                alert("Please enter a valid 10-digit phone number.");
                if (phoneEl) phoneEl.focus();
                return;
            }

            if (deliveryType === 'delivery' && !customerAddress) {
                alert("Please enter your Delivery Address & Landmark.");
                if (addressEl) addressEl.focus();
                return;
            }

            if (deliveryType === 'pickup' && !customerAddress) {
                customerAddress = "Self Store Pickup at E-ZONE Shop (Bedibhawan, Kataganj)";
            }

            let canonicalServerOrder = null;
            // Server-side authoritative price & stock validation + atomic stock decrement
            try {
                if (typeof window.ensureEZoneCustomerSession === 'function') {
                    await window.ensureEZoneCustomerSession();
                }
                const idemKey = window.__ezoneCheckoutIdemKey || ('idem-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8));
                window.__ezoneCheckoutIdemKey = idemKey;
                const headers = { 'Content-Type': 'application/json' };
                if (typeof firebase !== 'undefined' && firebase.auth && firebase.auth().currentUser) {
                    try {
                        const idToken = await firebase.auth().currentUser.getIdToken();
                        if (idToken) headers['Authorization'] = `Bearer ${idToken}`;
                    } catch (_) {}
                }
                const serverRes = await fetch('/api/orders', {
                    method: 'POST',
                    headers,
                    credentials: 'same-origin',
                    body: JSON.stringify({
                        idempotency_key: idemKey,
                        customer_name: customerName,
                        customer_phone: customerPhone,
                        customer_address: customerAddress,
                        delivery_type: deliveryType,
                        payment_method: method === 'online' ? 'Online (UPI/QR)' : 'Cash on Delivery (COD)',
                        payment_status: method === 'online' ? 'paid' : 'pending',
                        confirm: true,
                        items: cart.map(it => ({
                            product_id: it.id,
                            quantity: Math.max(1, Number(it.qty) || 1),
                            client_price: Number(it.price) || 0
                        }))
                    })
                });
                if (!serverRes.ok) {
                    const errData = await serverRes.json().catch(() => ({}));
                    alert(errData.error || 'Could not place order on server. Please try again.');
                    if (serverRes.status === 409 && typeof window.syncAuthoritativeCatalog === 'function') {
                        window.syncAuthoritativeCatalog();
                    }
                    return;
                }
                const orderResp = await serverRes.json();
                canonicalServerOrder = orderResp.order || null;
                window.__ezoneCheckoutIdemKey = null;
                if (orderResp.priceChanged && Array.isArray(orderResp.priceChanges) && orderResp.priceChanges.length > 0) {
                    const summary = orderResp.priceChanges.map(pc => `${pc.name}: ₹${pc.old_price} → ₹${pc.new_price}`).join('\n');
                    if (typeof window.syncAuthoritativeCatalog === 'function') await window.syncAuthoritativeCatalog();
                    alert(`Some product prices were updated to the latest store rates:\n${summary}\n\nYour order total has been updated.`);
                }
            } catch (e) {
                alert('Network error while creating your order. Your order was not placed — please try again.');
                return;
            }

            const ordersUrl = (window.location && /^https?:/i.test(window.location.origin) && !window.location.hostname.includes('127.0.0.1') && !window.location.hostname.includes('localhost'))
                ? `${window.location.origin}/orders.html`
                : 'https://e-zone-electrosphere.vercel.app/orders.html';

            let msg = "⚡ *E-ZONE ELECTRIC — NEW ORDER REQUEST*\n";
            msg += "━━━━━━━━━━━━━━━━━━━━━━\n\n";
            if (canonicalServerOrder && canonicalServerOrder.id) {
                msg += `🆔 *Order ID:* ${canonicalServerOrder.id}\n`;
            }
            msg += "👤 *CUSTOMER & DELIVERY DETAILS*\n";
            msg += `• *Name:* ${customerName}\n`;
            msg += `• *Phone:* ${customerPhone}\n`;
            if (customerAltPhone) msg += `• *Alt Contact:* ${customerAltPhone}\n`;
            msg += `• *Delivery Option:* ${deliveryType === 'pickup' ? '🏬 Self Store Pickup (Kataganj Hub)' : '🚚 Doorstep Delivery'}\n`;
            msg += `• *Address:* ${customerAddress}\n`;
            if (customerCity) msg += `• City / Town: ${customerCity}\n`;
            if (customerPin) msg += `• PIN Code: ${customerPin}\n`;
            const activeGps = window.userGpsCoordinates || (function(){
                try {
                    const raw = localStorage.getItem('ezone_checkout_customer') || localStorage.getItem('ezone_customer_details');
                    if (raw) return JSON.parse(raw).gps;
                } catch(e) {}
                return null;
            })();
            let mapPinUrl = '';
            if (deliveryType === 'pickup') {
                mapPinUrl = 'https://maps.google.com/?q=22.95540,88.43440';
            } else if (activeGps && activeGps.lat && activeGps.lon) {
                mapPinUrl = `https://maps.google.com/?q=${activeGps.lat.toFixed(5)},${activeGps.lon.toFixed(5)}`;
            } else if (customerAddress) {
                const locQuery = [customerAddress, customerCity, customerPin].filter(Boolean).join(', ');
                mapPinUrl = `https://maps.google.com/?q=${encodeURIComponent(locQuery)}`;
            }
            if (mapPinUrl) {
                msg += `• 📍 Live GPS Map Pin: ${mapPinUrl}\n`;
            }
            if (orderNotes) msg += `• Special Notes: ${orderNotes}\n`;
            msg += "\n🛒 ORDER SUMMARY WITH DISCOUNT:\n";

            let mrpGrandTotal = 0;
            let grandTotal = 0;
            let totalSavings = 0;

            cart.forEach((item, index) => {
                const qty = Math.max(1, Number(item.qty) || 1);
                const info = (typeof getDiscountInfo === 'function') ? getDiscountInfo(item) : { salePrice: Number(item.price) || 0, mrp: Number(item.price) || 0, savings: 0, discountPercent: 0 };
                const itemTotal = info.salePrice * qty;
                const itemMrpTotal = info.mrp * qty;
                const itemSavings = info.savings * qty;

                mrpGrandTotal += itemMrpTotal;
                grandTotal += itemTotal;
                totalSavings += itemSavings;

                msg += `${index + 1}. ${item.name}`;
                if (item.brand) msg += ` (${item.brand})`;
                if (item.selectedVariant) msg += ` - ${item.selectedVariant}`;
                msg += `\n   Quantity: ${qty} Pcs\n`;
                if (info.discountPercent > 0) {
                    msg += `   MRP: ₹${Math.round(info.mrp)}/-\n`;
                    msg += `   Discount: ${info.discountPercent}% OFF\n`;
                }
                msg += `   Unit Price: ₹${info.salePrice}/-\n`;
                msg += `   Item Total: ₹${Math.round(itemTotal)}/-\n\n`;
            });

            let deliveryFee = 0;
            let deliveryDistText = '';
            if (deliveryType === 'delivery') {
                if (window.currentDeliveryCalc && window.currentDeliveryCalc.isAvailable) {
                    deliveryFee = window.currentDeliveryCalc.fee || 0;
                    deliveryDistText = `~${window.currentDeliveryCalc.dist} km (${window.currentDeliveryCalc.tierLabel})`;
                } else if (activeGps && activeGps.lat && activeGps.lon) {
                    const R = 6371;
                    const dLat = (Number(activeGps.lat) - 22.9554) * Math.PI / 180;
                    const dLon = (Number(activeGps.lon) - 88.4344) * Math.PI / 180;
                    const a = Math.sin(dLat/2)**2 + Math.cos(22.9554*Math.PI/180) * Math.cos(Number(activeGps.lat)*Math.PI/180) * Math.sin(dLon/2)**2;
                    const d = Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)) * 10) / 10;
                    if (d <= 3) deliveryFee = 0;
                    else if (d <= 5) deliveryFee = 30;
                    else if (d <= 10) deliveryFee = 60;
                    else if (d <= 11) deliveryFee = 80;
                    else if (d <= 15) deliveryFee = 90;
                    else if (d <= 20) deliveryFee = 120;
                    else if (d <= 25) deliveryFee = 150;
                    else if (d <= 30) deliveryFee = 180;
                    else if (d <= 35) deliveryFee = 210;
                    else if (d <= 40) deliveryFee = 240;
                    else if (d <= 45) deliveryFee = 270;
                    else if (d <= 50) deliveryFee = 300;
                    deliveryDistText = `~${d} km`;
                }
            }

            msg += "----------------------------------\n";
            msg += `Total MRP: ₹${Math.round(mrpGrandTotal)}/-\n`;
            msg += `Total Discount: ₹${Math.round(totalSavings)}/-\n`;
            if (deliveryType === 'pickup') {
                msg += `Delivery Option: Self Store Pickup (FREE)\n`;
            } else {
                if (deliveryDistText) msg += `Delivery Distance: ${deliveryDistText}\n`;
                msg += `Delivery Charges: ${deliveryFee === 0 ? 'FREE' : '₹' + deliveryFee}\n`;
            }
            const grandTotalWithDelivery = grandTotal + deliveryFee;
            msg += `FINAL PAYABLE AMOUNT: ₹${Math.round(grandTotalWithDelivery)}/-\n\n`;

            if (method === 'online') {
                const utrInput = document.getElementById('order-upi-utr');
                const utrValue = utrInput ? utrInput.value.trim() : '';

                msg += "💳 PAYMENT DETAILS (PAID ONLINE):\n";
                msg += "• Method: Pay Now (Instant UPI QR)\n";
                msg += "• Payment Status: ✅ SUCCESSFUL (Paid via UPI)\n";
                msg += "• UPI ID Paid To: 9330507738@ybl (ROHIT DAS)\n";
                msg += `• Amount Paid: ₹${Math.round(grandTotal).toLocaleString('en-IN')}/-\n`;
                if (utrValue) {
                    msg += `• UPI Reference / UTR No: ${utrValue}\n`;
                }
                msg += "• Note: Payment completed successfully. Screenshot is attached in this WhatsApp chat for immediate confirmation and fast dispatch!";
            } else {
                msg += "💵 PAYMENT DETAILS (CASH ON DELIVERY):\n";
                msg += "• Method: Cash on Delivery (COD)\n";
                msg += "• Payment Status: ⏳ PENDING (To be paid in cash on delivery/pickup)\n";
                msg += `• Total Cash to Collect: ₹${Math.round(grandTotal).toLocaleString('en-IN')}/-\n`;
                msg += "• Advance Paid: ₹0 (No advance payment needed)\n";
                msg += "• Note: Please confirm delivery schedule and dispatch my order!";
            }
            msg += `\n\n🔗 *Track / View My Orders:*\n${ordersUrl}`;

            // Save order into customer order history
            try {
                const currentUser = (typeof getStoredUser === 'function') ? getStoredUser() : ((typeof window.getEZoneUser === 'function') ? window.getEZoneUser() : null);
                const orderData = {
                    id: (canonicalServerOrder && canonicalServerOrder.id) || undefined,
                    status: (canonicalServerOrder && canonicalServerOrder.order_status) || 'confirmed',
                    total: (canonicalServerOrder && Number(canonicalServerOrder.total_amount)) || grandTotalWithDelivery,
                    items: cart.map(it => ({
                        id: it.id,
                        name: it.name,
                        brand: it.brand || 'E-ZONE',
                        price: it.price,
                        qty: it.qty || 1,
                        variant: it.selectedVariant || '',
                        image: it.image || ''
                    })),
                    customerName: customerName,
                    customerPhone: customerPhone,
                    customerAddress: customerAddress,
                    customerCity: customerCity,
                    customerPin: customerPin,
                    deliveryType: deliveryType,
                    fulfillment: deliveryType === 'pickup' ? 'Store Pickup' : 'Doorstep Delivery',
                    paymentMethod: method === 'online' ? 'Online (UPI/QR)' : 'Cash on Delivery (COD)',
                    userEmail: (currentUser && currentUser.email) || '',
                    userId: (currentUser && currentUser.uid) || ''
                };
                if (typeof window.recordEZoneOrder === 'function') {
                    window.recordEZoneOrder(orderData);
                } else {
                    const raw = localStorage.getItem('ezone_order_history');
                    let orders = raw ? JSON.parse(raw) : [];
                    if (!Array.isArray(orders)) orders = [];
                    const orderId = 'EZ-' + Math.floor(10000 + Math.random() * 90000);
                    const now = new Date();
                    orders.unshift({
                        id: orderId,
                        date: now.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) + ', ' + now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
                        timestamp: now.getTime(),
                        status: 'Confirmed on WhatsApp',
                        fulfillment: orderData.fulfillment,
                        paymentMethod: orderData.paymentMethod,
                        customerName: orderData.customerName,
                        customerPhone: orderData.customerPhone,
                        customerAddress: orderData.customerAddress,
                        userEmail: orderData.userEmail,
                        userId: orderData.userId,
                        items: orderData.items,
                        total: Math.round(orderData.total)
                    });
                    localStorage.setItem('ezone_order_history', JSON.stringify(orders));
                }
            } catch(e) {
                console.warn('Could not record order history:', e);
            }

            const encoded = encodeURIComponent(msg);
            window.open(`https://api.whatsapp.com/send?phone=919330507738&text=${encoded}`, '_blank');

            if (typeof showToastMessage === 'function') {
                showToastMessage(method === 'online' ? "✅ Order & Payment details sent to WhatsApp!" : "📦 COD Order details sent to WhatsApp!");
            }
        }

        if (typeof window !== "undefined") {
            window.selectedPaymentMethod = selectedPaymentMethod;
            window.selectPaymentMethod = selectPaymentMethod;
            window.renderCartSummary = renderCartSummary;
            window.updateDynamicPaymentQR = updateDynamicPaymentQR;
            window.placeOrderOnWhatsApp = placeOrderOnWhatsApp;
        }
