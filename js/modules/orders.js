// ================================================================
// E-ZONE ORDER MANAGEMENT & HISTORY MODULE
// Handles saving, tracking, re-ordering, and displaying customer orders
// ================================================================

(function () {
    const ORDERS_STORAGE_KEY = 'ezone_order_history';

    // Retrieve all or user-specific orders
    function getStoredOrders(user) {
        try {
            const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) return [];

            // If user provided, filter by email or uid, or include legacy guest orders
            if (user && (user.email || user.uid)) {
                const targetEmail = (user.email || '').toLowerCase().trim();
                const targetUid = user.uid || '';
                return parsed.filter(o => {
                    if (!o.userEmail && !o.userId) return true; // legacy/guest orders on this browser
                    if (targetEmail && o.userEmail && o.userEmail.toLowerCase().trim() === targetEmail) return true;
                    if (targetUid && o.userId && o.userId === targetUid) return true;
                    return false;
                });
            }
            return parsed;
        } catch (e) {
            console.warn('Could not parse orders storage:', e);
            return [];
        }
    }

    // Save a newly placed order to localStorage
    function recordOrder(orderData) {
        try {
            const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
            let orders = raw ? JSON.parse(raw) : [];
            if (!Array.isArray(orders)) orders = [];

            // Generate order ID if not provided
            const orderId = orderData.id || ('EZ-' + Math.floor(10000 + Math.random() * 90000));
            const now = new Date();
            const formattedDate = now.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) + ', ' +
                                  now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });

            const newOrder = {
                id: orderId,
                date: orderData.date || formattedDate,
                timestamp: orderData.timestamp || now.getTime(),
                status: orderData.status || 'Confirmed on WhatsApp',
                fulfillment: orderData.fulfillment || (orderData.deliveryType === 'pickup' ? 'Store Pickup' : 'Doorstep Delivery'),
                paymentMethod: orderData.paymentMethod || 'Online (Instant UPI/QR)',
                customerName: orderData.customerName || 'Customer',
                customerPhone: orderData.customerPhone || '',
                customerAddress: orderData.customerAddress || '',
                customerCity: orderData.customerCity || '',
                customerPin: orderData.customerPin || '',
                userEmail: orderData.userEmail || '',
                userId: orderData.userId || '',
                items: Array.isArray(orderData.items) ? orderData.items : [],
                total: Math.round(Number(orderData.total) || 0)
            };

            orders.unshift(newOrder); // Newest order first
            localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));

            // Notify open listeners (auth modal, account pages, etc.)
            try {
                window.dispatchEvent(new CustomEvent('ezone:orders-updated', { detail: { order: newOrder } }));
            } catch (e) {}

            return newOrder;
        } catch (e) {
            console.warn('Failed to record order:', e);
            return null;
        }
    }

    // Delete a single order from history
    function deleteOrder(orderId) {
        try {
            const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
            if (!raw) return;
            let orders = JSON.parse(raw);
            if (!Array.isArray(orders)) return;
            orders = orders.filter(o => o.id !== orderId);
            localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
            try {
                window.dispatchEvent(new CustomEvent('ezone:orders-updated', { detail: { deletedId: orderId } }));
            } catch (e) {}
        } catch (e) {}
    }

    // Clear all orders for current user (used on account deletion)
    function clearUserOrders(user) {
        try {
            if (!user || (!user.email && !user.uid)) {
                localStorage.removeItem(ORDERS_STORAGE_KEY);
                return;
            }
            const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
            if (!raw) return;
            let orders = JSON.parse(raw);
            if (!Array.isArray(orders)) return;
            const targetEmail = (user.email || '').toLowerCase().trim();
            const targetUid = user.uid || '';
            orders = orders.filter(o => {
                const matchEmail = targetEmail && o.userEmail && o.userEmail.toLowerCase().trim() === targetEmail;
                const matchUid = targetUid && o.userId && o.userId === targetUid;
                return !matchEmail && !matchUid;
            });
            localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
        } catch (e) {}
    }

    // Track an order via WhatsApp
    function trackOrderOnWhatsApp(orderId) {
        const orders = getStoredOrders();
        const o = orders.find(x => x.id === orderId);
        const name = (o && o.customerName) ? o.customerName : 'Customer';
        const msg = `Hi Rohit Das (E-ZONE Electric),\n\nI want to check the status of my Order:\n• Order ID: ${orderId}\n• Customer Name: ${name}\n${o ? `• Order Total: ₹${o.total}/-\n• Placed On: ${o.date}\n` : ''}Please provide delivery & dispatch updates!`;
        const encoded = encodeURIComponent(msg);
        window.open(`https://api.whatsapp.com/send?phone=918276969741&text=${encoded}`, '_blank');
    }

    // Reorder items: add back to cart
    function reorderItems(orderId) {
        const orders = getStoredOrders();
        const o = orders.find(x => x.id === orderId);
        if (!o || !o.items || !o.items.length) {
            if (typeof alert === 'function') alert('Order items not available for reordering.');
            return;
        }

        try {
            let cart = [];
            const raw = localStorage.getItem('ezone_cart');
            if (raw) cart = JSON.parse(raw) || [];
            if (!Array.isArray(cart)) cart = [];

            let addedCount = 0;
            o.items.forEach(it => {
                const existing = cart.find(c => String(c.id) === String(it.id) && (c.selectedVariant || null) === (it.variant || null));
                if (existing) {
                    existing.qty = (Number(existing.qty) || 1) + (Number(it.qty) || 1);
                } else {
                    cart.push({
                        id: it.id,
                        name: it.name,
                        brand: it.brand || 'E-ZONE',
                        price: it.price,
                        qty: Number(it.qty) || 1,
                        selectedVariant: it.variant || null,
                        image: it.image || ''
                    });
                }
                addedCount += (Number(it.qty) || 1);
            });

            localStorage.setItem('ezone_cart', JSON.stringify(cart));
            if (typeof window.updateCartCount === 'function') window.updateCartCount();

            const toastMsg = `🛒 Added ${addedCount} items from ${orderId} back to your cart!`;
            if (typeof window.showToastMessage === 'function') {
                window.showToastMessage(toastMsg);
            } else if (typeof window.showToast === 'function') {
                window.showToast(toastMsg);
            } else if (typeof alert === 'function') {
                alert(toastMsg);
            } else {
                console.log(toastMsg);
            }

            // If cart modal available, open it
            if (typeof window.openCartWhatsApp === 'function') {
                window.openCartWhatsApp();
            }
        } catch (e) {
            console.warn('Reorder error:', e);
        }
    }

    // Generate HTML for order list display
    function renderOrdersHtml(orders) {
        if (!orders || orders.length === 0) {
            return `
                <div class="py-8 px-4 text-center select-none">
                    <div class="w-16 h-16 mx-auto mb-3.5 rounded-3xl bg-teal-50 dark:bg-teal-950/70 border border-teal-200/80 dark:border-teal-800/60 flex items-center justify-center text-teal-600 dark:text-teal-400 shadow-sm">
                        <i class="fas fa-box-open text-2xl"></i>
                    </div>
                    <h4 class="text-sm sm:text-base font-black text-slate-900 dark:text-white">No Orders Placed Yet</h4>
                    <p class="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto mt-1 mb-5">Browse our catalogue of lights, fans, switches & wire accessories and place your first order!</p>
                    <a href="index.html" onclick="if(typeof closeAuthModal==='function') closeAuthModal();" class="inline-flex items-center gap-2 bg-gradient-to-r from-teal-700 to-teal-900 hover:from-teal-800 hover:to-teal-950 text-white font-bold text-xs py-2.5 px-5 rounded-xl shadow-md active:scale-95 transition cursor-pointer">
                        <i class="fas fa-store text-amber-300"></i>
                        <span>Start Shopping</span>
                    </a>
                </div>
            `;
        }

        return `
            <div class="space-y-3.5 max-h-[380px] sm:max-h-[440px] overflow-y-auto pr-1 text-left select-none">
                ${orders.map(o => {
                    const itemCount = o.items ? o.items.reduce((sum, it) => sum + (Number(it.qty) || 1), 0) : 0;
                    const isDelivery = (o.fulfillment || '').toLowerCase().includes('delivery');
                    
                    const itemsHtml = (o.items || []).map(it => {
                        const fallbackImg = "images/logo.png";
                        const img = it.image || fallbackImg;
                        return `
                            <div class="flex items-center gap-2.5 py-1.5 border-b border-slate-100 dark:border-slate-800/80 last:border-b-0">
                                <div class="w-10 h-10 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 p-1 shrink-0 overflow-hidden flex items-center justify-center">
                                    <img src="${img}" alt="${it.name}" class="w-full h-full object-contain" onerror="this.onerror=null; this.src='images/logo.png';">
                                </div>
                                <div class="flex-1 min-w-0">
                                    <div class="flex items-center justify-between gap-1">
                                        <h5 class="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">${it.name}</h5>
                                        <span class="text-xs font-black text-teal-800 dark:text-teal-300 shrink-0">₹${Number(it.price || 0) * (Number(it.qty) || 1)}</span>
                                    </div>
                                    <div class="flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400">
                                        <span class="font-semibold text-teal-700 dark:text-teal-400">${it.brand || 'E-ZONE'}</span>
                                        ${it.variant ? `<span>• ${it.variant}</span>` : ''}
                                        <span>• Qty: ${it.qty || 1}</span>
                                    </div>
                                </div>
                            </div>
                        `;
                    }).join('');

                    return `
                        <div class="order-card-box bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-teal-900/60 rounded-2xl p-3.5 sm:p-4 shadow-sm hover:shadow-md transition">
                            <!-- Header: Order ID & Date -->
                            <div class="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-slate-100 dark:border-slate-800/80">
                                <div class="flex items-center gap-2">
                                    <span class="font-mono text-xs font-black text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-lg border border-slate-200/70 dark:border-slate-700/60">${o.id}</span>
                                    <span class="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200/80 dark:border-emerald-800/60 px-2 py-0.5 rounded-md flex items-center gap-1">
                                        <i class="fas fa-check-circle text-[9px]"></i> ${o.status || 'Confirmed'}
                                    </span>
                                </div>
                                <span class="text-[10px] text-slate-400 dark:text-slate-500 font-medium">${o.date}</span>
                            </div>

                            <!-- Items Summary -->
                            <div class="space-y-0.5 mb-3">
                                ${itemsHtml}
                            </div>

                            <!-- Fulfillment & Payment Info Strip -->
                            <div class="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-2.5 text-[10.5px] text-slate-600 dark:text-slate-300 space-y-1 mb-3 border border-slate-100 dark:border-slate-700/50">
                                <div class="flex items-center justify-between">
                                    <span class="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                                        <i class="fas ${isDelivery ? 'fa-truck' : 'fa-store'} text-teal-600 dark:text-teal-400"></i>
                                        <span>${isDelivery ? 'Doorstep Delivery' : 'Store Pickup'}</span>
                                    </span>
                                    <span class="font-bold text-slate-700 dark:text-slate-200">${o.paymentMethod || 'Online'}</span>
                                </div>
                                ${o.customerAddress ? `
                                    <div class="truncate text-[10px] text-slate-500 dark:text-slate-400">
                                        <i class="fas fa-map-marker-alt text-rose-500 mr-1"></i> ${o.customerAddress}
                                    </div>
                                ` : ''}
                            </div>

                            <!-- Footer: Total & Actions -->
                            <div class="flex items-center justify-between gap-2 pt-1 border-t border-slate-100 dark:border-slate-800/60">
                                <div>
                                    <span class="text-[10px] text-slate-400 uppercase font-bold block leading-none">Total Amount</span>
                                    <span class="text-sm font-black text-teal-900 dark:text-teal-300">₹${Number(o.total).toLocaleString('en-IN')}/-</span>
                                </div>

                                <div class="flex items-center gap-2">
                                    <button type="button" onclick="trackOrderOnWhatsApp('${o.id}')" class="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-1.5 px-3 rounded-xl shadow-xs transition active:scale-95 cursor-pointer" title="Track on WhatsApp">
                                        <i class="fab fa-whatsapp text-xs"></i>
                                        <span>Track</span>
                                    </button>
                                    <button type="button" onclick="reorderItems('${o.id}')" class="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs py-1.5 px-3 rounded-xl border border-slate-200/80 dark:border-slate-700 transition active:scale-95 cursor-pointer" title="Add items to cart">
                                        <i class="fas fa-redo text-[10px] text-teal-600"></i>
                                        <span>Reorder</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }

    // Server-validated Reorder: checks live stock & uses current authoritative prices
    async function reorderFromServerOrder(order) {
        if (!order || !Array.isArray(order.items) || order.items.length === 0) {
            return { ok: false, addedCount: 0, warnings: ['Order items not available for reordering.'] };
        }
        let cart = [];
        try {
            const raw = localStorage.getItem('ezone_cart');
            if (raw) cart = JSON.parse(raw) || [];
            if (!Array.isArray(cart)) cart = [];
        } catch { cart = []; }

        let addedCount = 0;
        const warnings = [];

        for (const it of order.items) {
            const pid = it.product_id || it.id;
            const reqQty = Math.max(1, Math.floor(Number(it.quantity ?? it.qty ?? 1)));
            if (!pid) continue;
            try {
                const res = await fetch(`/api/products/${encodeURIComponent(pid)}`, { cache: 'no-store' });
                if (!res.ok) {
                    warnings.push(`${it.name || pid} is no longer available.`);
                    continue;
                }
                const prod = await res.json();
                const avail = Math.max(0, Math.floor(Number(prod.available_quantity ?? prod.stock ?? 0)));
                if (!prod || prod.is_active === false || avail <= 0) {
                    warnings.push(`${it.name || pid} is currently out of stock.`);
                    continue;
                }
                const existing = cart.find(c => String(c.id) === String(prod.id) && (c.selectedVariant || null) === (it.variant || null));
                const alreadyInCart = existing ? (Number(existing.qty) || 0) : 0;
                const canAdd = Math.min(reqQty, Math.max(0, avail - alreadyInCart));
                if (canAdd <= 0) {
                    warnings.push(`Maximum available stock (${avail}) for ${prod.name} is already in your cart.`);
                    continue;
                }
                if (canAdd < reqQty) {
                    warnings.push(`Only ${avail} unit(s) of ${prod.name} available; added ${canAdd}.`);
                }
                const livePrice = Number(prod.selling_price ?? prod.price ?? 0);
                if (existing) {
                    existing.qty = alreadyInCart + canAdd;
                    existing.price = livePrice;
                    existing.image = prod.image_url || prod.image || existing.image;
                } else {
                    cart.push({
                        id: prod.id,
                        name: prod.name,
                        brand: prod.brand || 'E-ZONE',
                        price: livePrice,
                        qty: canAdd,
                        selectedVariant: it.variant || null,
                        image: prod.image_url || prod.image || ''
                    });
                }
                addedCount += canAdd;
            } catch {
                warnings.push(`Could not verify live stock for ${it.name || pid}.`);
            }
        }

        if (addedCount > 0) {
            localStorage.setItem('ezone_cart', JSON.stringify(cart));
            if (typeof window.updateCartCount === 'function') window.updateCartCount();
        }
        return { ok: addedCount > 0, addedCount, warnings };
    }

    // Expose APIs globally
    window.getEZoneOrders = getStoredOrders;
    window.recordEZoneOrder = recordOrder;
    window.deleteEZoneOrder = deleteOrder;
    window.clearUserEZoneOrders = clearUserOrders;
    window.trackOrderOnWhatsApp = trackOrderOnWhatsApp;
    window.reorderItems = reorderItems;
    window.reorderFromServerOrder = reorderFromServerOrder;
    window.renderOrdersHtml = renderOrdersHtml;
})();
