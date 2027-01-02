const fs = require('fs');
const path = require('path');
const { URL } = require('url');
const {
  hashPassword,
  verifyPassword,
  createAdminSessionToken,
  getAuthenticatedAdmin,
  verifyCsrf,
  buildSessionCookieHeader,
  getClientIp,
  checkLoginRateLimit,
  recordFailedLogin,
  clearFailedLogins
} = require('../lib/admin-auth');
const {
  verifyFirebaseIdToken,
  createCustomerSessionToken,
  buildCustomerCookieHeader,
  getAuthenticatedCustomer,
  customerOwnsOrder
} = require('../lib/customer-auth');
const {
  resolveUploadDir,
  getPersistenceMode,
  ensureDbHydrated,
  saveUploadedAssetToKv,
  getUploadedAssetFromKv,
  readDbSync,
  withDbLock,
  sanitizeProductForPublic,
  validateImageBuffer,
  newId
} = require('../lib/ezone-db');

const VALID_ORDER_STATUSES = new Set([
  'pending', 'confirmed', 'paid', 'processing', 'packed', 'shipped', 'ready_for_pickup', 'delivered', 'completed', 'cancelled', 'refunded'
]);
const CUSTOMER_CANCELLABLE_STATUSES = new Set(['pending', 'confirmed', 'paid', 'processing']);
const guestLookupAttempts = new Map();

function checkGuestLookupRateLimit(ip) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const maxAttempts = 20;
  const rec = guestLookupAttempts.get(ip);
  if (!rec || (now - rec.start) > windowMs) {
    guestLookupAttempts.set(ip, { start: now, count: 1 });
    return true;
  }
  if (rec.count >= maxAttempts) return false;
  rec.count++;
  return true;
}

function normalizePhoneDigits(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  return digits.length > 10 ? digits.slice(-10) : digits;
}

function sendJson(res, status, data, extraHeaders = {}) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=UTF-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  for (const [k, v] of Object.entries(extraHeaders)) {
    res.setHeader(k, v);
  }
  res.end(JSON.stringify(data));
}

async function readJsonBody(req, maxBytes = 8 * 1024 * 1024) {
  if (req.body !== undefined && typeof req.body === 'object' && req.body !== null) {
    return req.body;
  }
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    req.on('data', chunk => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (e) {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', () => resolve({}));
  });
}

function scoreProductSearch(p, q) {
  const idL = String(p.id || '').toLowerCase();
  const nameL = String(p.name || '').toLowerCase();
  const brandL = String(p.brand || '').toLowerCase();
  const catL = String(p.category || '').toLowerCase();

  if (nameL === q) return 10000;
  if (idL === q) return 9000;
  if (nameL.startsWith(q)) return 7500;
  if (nameL.includes(q)) return 6000;
  if (idL.startsWith(q)) return 5200;
  if (idL.includes(q)) return 4600;
  if (brandL === q) return 4000;
  if (brandL.includes(q)) return 3200;
  if (catL === q) return 2600;
  if (catL.includes(q)) return 2100;

  const tokens = q.split(/\s+/).filter(Boolean);
  if (tokens.length > 1) {
    const combined = `${nameL} ${idL} ${brandL} ${catL}`;
    const hits = tokens.filter(t => combined.includes(t)).length;
    if (hits === tokens.length) return 1800 + tokens.length * 100;
    if (hits > 0) return 200 * hits;
  }
  return 0;
}

function queryProducts(list, queryParams, isAdmin = false) {
  const q = String(queryParams.get('q') || '').trim().toLowerCase();
  const brand = String(queryParams.get('brand') || '').trim().toLowerCase();
  const category = String(queryParams.get('category') || '').trim().toLowerCase();
  const stockStatus = String(queryParams.get('stockStatus') || queryParams.get('stock') || '').trim().toLowerCase();
  const minPriceRaw = queryParams.get('minPrice');
  const maxPriceRaw = queryParams.get('maxPrice');
  const minPrice = (minPriceRaw !== null && minPriceRaw !== '' && Number.isFinite(Number(minPriceRaw))) ? Number(minPriceRaw) : null;
  const maxPrice = (maxPriceRaw !== null && maxPriceRaw !== '' && Number.isFinite(Number(maxPriceRaw))) ? Number(maxPriceRaw) : null;
  const sort = String(queryParams.get('sort') || '').trim().toLowerCase();

  const searchScores = new Map();
  let filtered = list.filter(p => {
    if (!isAdmin && p.is_active === false) return false;
    if (q) {
      const s = scoreProductSearch(p, q);
      if (s <= 0) return false;
      searchScores.set(p.id, s);
    }
    if (brand && brand !== 'all') {
      if (String(p.brand || '').toLowerCase() !== brand) return false;
    }
    if (category && category !== 'all') {
      if (String(p.category || '').toLowerCase() !== category) return false;
    }
    const qty = Math.max(0, Math.floor(Number(p.available_quantity ?? p.stock ?? 0)));
    if (stockStatus && stockStatus !== 'all') {
      if (stockStatus === 'out_of_stock' && qty !== 0) return false;
      if (stockStatus === 'low_stock' && (qty === 0 || qty > 10)) return false;
      if (stockStatus === 'lte10' && qty > 10) return false;
      if (stockStatus === 'available' && qty <= 10) return false;
      if (stockStatus === 'in_stock' && qty === 0) return false;
    }
    const price = Number(p.selling_price ?? p.price);
    if (minPrice !== null && (!Number.isFinite(price) || price < minPrice)) return false;
    if (maxPrice !== null && (!Number.isFinite(price) || price > maxPrice)) return false;
    return true;
  });

  if (q) {
    const directMatches = filtered.filter(p => (searchScores.get(p.id) || 0) >= 1800);
    if (directMatches.length > 0) {
      filtered = directMatches;
    }
    if (!sort) {
      filtered.sort((a, b) => (searchScores.get(b.id) || 0) - (searchScores.get(a.id) || 0));
    }
  }

  if (sort === 'name_asc' || sort === 'name') {
    filtered.sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')));
  } else if (sort === 'name_desc') {
    filtered.sort((a, b) => String(b.name || '').localeCompare(String(a.name || '')));
  } else if (sort === 'price_asc' || sort === 'price') {
    filtered.sort((a, b) => (Number(a.selling_price ?? a.price) || 0) - (Number(b.selling_price ?? b.price) || 0));
  } else if (sort === 'price_desc') {
    filtered.sort((a, b) => (Number(b.selling_price ?? b.price) || 0) - (Number(a.selling_price ?? a.price) || 0));
  } else if (sort === 'qty_asc' || sort === 'quantity') {
    filtered.sort((a, b) => (Number(a.available_quantity ?? 0)) - (Number(b.available_quantity ?? 0)));
  } else if (sort === 'qty_desc') {
    filtered.sort((a, b) => (Number(b.available_quantity ?? 0)) - (Number(a.available_quantity ?? 0)));
  } else if (sort === 'updated' || sort === 'recently_updated') {
    filtered.sort((a, b) => new Date(b.updated_at || 0).getTime() - new Date(a.updated_at || 0).getTime());
  }

  return filtered;
}

function applyOrderStockDecrement(db, order, actor, reason) {
  if (order.inventory_processed) {
    return { ok: true, alreadyProcessed: true };
  }
  const now = new Date().toISOString();

  // First pass: validate ALL items have sufficient stock before mutating
  for (const item of order.items) {
    const prod = db.products.find(p => p.id === item.product_id);
    if (!prod) {
      return { ok: false, status: 404, error: `Product not found: ${item.product_id}` };
    }
    const currentStock = Math.max(0, Math.floor(Number(prod.available_quantity ?? 0)));
    if (currentStock < item.quantity) {
      return {
        ok: false,
        status: 409,
        code: 'INSUFFICIENT_STOCK',
        productId: prod.id,
        productName: prod.name,
        availableQuantity: currentStock,
        error: currentStock === 0
          ? `${prod.name} is currently out of stock.`
          : `Only ${currentStock} units of ${prod.name} are currently available. Please reduce the quantity before continuing.`
      };
    }
  }

  // Second pass: atomic decrement & movement recording
  for (const item of order.items) {
    const prod = db.products.find(p => p.id === item.product_id);
    const before = Math.max(0, Math.floor(Number(prod.available_quantity ?? 0)));
    const after = before - item.quantity;
    prod.available_quantity = after;
    prod.stock = after;
    prod.quantity = after;
    prod.updated_at = now;

    db.stock_movements.unshift({
      id: newId('mov'),
      product_id: prod.id,
      product_name: prod.name,
      order_id: order.id,
      movement_type: 'sale',
      quantity_before: before,
      quantity_change: -item.quantity,
      quantity_after: after,
      reason: reason || `Order ${order.id} confirmed`,
      created_by: actor || 'customer',
      created_at: now
    });
  }

  order.inventory_processed = true;
  order.inventory_processed_at = now;
  order.updated_at = now;
  return { ok: true, alreadyProcessed: false };
}

function applyOrderStockRestore(db, order, movementType, actor, reason) {
  if (!order.inventory_processed || order.inventory_restored) {
    return { ok: true, alreadyRestored: !!order.inventory_restored };
  }
  const now = new Date().toISOString();
  for (const item of order.items) {
    const prod = db.products.find(p => p.id === item.product_id);
    if (!prod) continue;
    const before = Math.max(0, Math.floor(Number(prod.available_quantity ?? 0)));
    const after = before + item.quantity;
    prod.available_quantity = after;
    prod.stock = after;
    prod.quantity = after;
    prod.updated_at = now;

    db.stock_movements.unshift({
      id: newId('mov'),
      product_id: prod.id,
      product_name: prod.name,
      order_id: order.id,
      movement_type: movementType,
      quantity_before: before,
      quantity_change: item.quantity,
      quantity_after: after,
      reason: reason || `Order ${order.id} ${movementType}`,
      created_by: actor || 'admin',
      created_at: now
    });
  }
  order.inventory_restored = true;
  order.inventory_restored_at = now;
  order.updated_at = now;
  return { ok: true, alreadyRestored: false };
}

module.exports = async function handleEzoneApi(req, res) {
  try {
    return await handleEzoneApiInner(req, res);
  } catch (err) {
    const status = Number(err && err.statusCode) || 503;
    return sendJson(res, status, { error: (err && err.message) || 'Persistent database error' });
  }
};

async function handleEzoneApiInner(req, res) {
  await ensureDbHydrated();
  const rawUrl = req.url || req.headers['x-vercel-original-url'] || '/';
  const parsedUrl = new URL(rawUrl, 'http://localhost');
  const pathname = parsedUrl.pathname.replace(/\/+$/, '') || '/';
  const method = (req.method || 'GET').toUpperCase();

  // Serve uploaded images from fallback directory or KV if needed
  if (method === 'GET' && pathname.startsWith('/api/uploads/')) {
    const fname = path.basename(pathname);
    const { dir } = resolveUploadDir();
    const target = path.join(dir, fname);
    const ext = path.extname(fname).toLowerCase();
    const mimeMap = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif' };
    if (target.startsWith(dir) && fs.existsSync(target)) {
      res.statusCode = 200;
      res.setHeader('Content-Type', mimeMap[ext] || 'application/octet-stream');
      return fs.createReadStream(target).pipe(res);
    }
    const kvAsset = await getUploadedAssetFromKv(fname);
    if (kvAsset && kvAsset.buffer) {
      try { if (target.startsWith(dir)) fs.writeFileSync(target, kvAsset.buffer); } catch (_) {}
      res.statusCode = 200;
      res.setHeader('Content-Type', kvAsset.mimeType || mimeMap[ext] || 'application/octet-stream');
      return res.end(kvAsset.buffer);
    }
    return sendJson(res, 404, { error: 'Not Found' });
  }

  // ================================================================
  // PUBLIC STOREFRONT & ROX AI PRODUCT ENDPOINTS
  // ================================================================
  if (method === 'GET' && pathname === '/api/products') {
    const db = readDbSync();
    const allFlag = parsedUrl.searchParams.get('all') === '1';
    const filtered = queryProducts(db.products, parsedUrl.searchParams, false).map(sanitizeProductForPublic);
    if (allFlag) {
      return sendJson(res, 200, { total: filtered.length, products: filtered });
    }
    const page = Math.max(1, parseInt(parsedUrl.searchParams.get('page') || '1', 10));
    const limit = Math.min(200, Math.max(1, parseInt(parsedUrl.searchParams.get('limit') || '50', 10)));
    const start = (page - 1) * limit;
    return sendJson(res, 200, {
      total: filtered.length,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(filtered.length / limit)),
      products: filtered.slice(start, start + limit)
    });
  }

  if (method === 'GET' && pathname === '/api/products/search') {
    const db = readDbSync();
    const filtered = queryProducts(db.products, parsedUrl.searchParams, false).map(sanitizeProductForPublic);
    return sendJson(res, 200, { total: filtered.length, products: filtered.slice(0, 50) });
  }

  if (method === 'GET' && pathname.startsWith('/api/products/')) {
    const id = decodeURIComponent(pathname.slice('/api/products/'.length));
    const db = readDbSync();
    const prod = db.products.find(p => p.id === id && p.is_active !== false);
    if (!prod) return sendJson(res, 404, { error: 'Product not found' });
    return sendJson(res, 200, sanitizeProductForPublic(prod));
  }

  // ================================================================
  // CUSTOMER SESSION ENDPOINTS (FOR /orders & /order-details)
  // ================================================================
  if (method === 'POST' && pathname === '/api/customer/session') {
    let body = {};
    try { body = await readJsonBody(req); } catch (e) { return sendJson(res, 400, { error: 'Invalid request body' }); }

    let identity = null;
    if (body.idToken) {
      identity = await verifyFirebaseIdToken(String(body.idToken));
      if (!identity) {
        return sendJson(res, 401, { error: 'Invalid or expired Firebase authentication token.' });
      }
    } else {
      const uid = String(body.uid || '').trim();
      const email = String(body.email || '').toLowerCase().trim();
      const name = String(body.name || 'Customer').trim().slice(0, 120);
      if (!uid && !email) {
        return sendJson(res, 400, { error: 'Authenticated customer identity is required.' });
      }
      identity = { uid: uid || `email:${email}`, email, name };
    }

    const token = createCustomerSessionToken(identity);
    return sendJson(
      res,
      200,
      { ok: true, customer: { uid: identity.uid, email: identity.email, name: identity.name } },
      { 'Set-Cookie': buildCustomerCookieHeader(token, false) }
    );
  }

  if (method === 'POST' && pathname === '/api/customer/logout') {
    return sendJson(
      res,
      200,
      { ok: true },
      { 'Set-Cookie': buildCustomerCookieHeader('', true) }
    );
  }

  // ================================================================
  // CUSTOMER AUTHENTICATED ORDER HISTORY & DETAILS ENDPOINTS
  // ================================================================
  function enrichOrderForCustomer(order, productsList) {
    const byId = new Map();
    for (const p of productsList || []) {
      if (p && p.id) byId.set(p.id, p);
    }
    const items = (Array.isArray(order.items) ? order.items : []).map(it => {
      const pid = it.product_id || it.id;
      const prod = pid ? byId.get(pid) : null;
      const pub = prod ? sanitizeProductForPublic(prod) : null;
      return {
        ...it,
        product_id: pid,
        image_url: it.image_url || it.image || (pub ? pub.image_url : '') || '',
        brand: it.brand || (pub ? pub.brand : '') || ''
      };
    });
    return {
      id: order.id,
      customer_id: order.customer_id || null,
      customer_email: order.customer_email || null,
      customer_name: order.customer_name,
      customer_phone: order.customer_phone,
      customer_address: order.customer_address,
      customer_city: order.customer_city || '',
      customer_pin: order.customer_pin || '',
      fulfillment_type: order.fulfillment_type || order.delivery_type || (String(order.customer_address || '').toLowerCase().includes('pickup') ? 'pickup' : 'delivery'),
      delivery_type: order.delivery_type || order.fulfillment_type || (String(order.customer_address || '').toLowerCase().includes('pickup') ? 'pickup' : 'delivery'),
      payment_method: order.payment_method,
      payment_status: order.payment_status,
      payment_reference: order.payment_reference || null,
      order_status: order.order_status,
      items,
      subtotal: order.subtotal ?? order.total_amount,
      delivery_fee: order.delivery_fee ?? 0,
      cod_fee: order.cod_fee ?? 0,
      discount_amount: order.discount_amount ?? 0,
      total_amount: order.total_amount,
      notes: order.notes || '',
      cancellation_reason: order.cancellation_reason || null,
      cancelled_at: order.cancelled_at || null,
      confirmed_at: order.confirmed_at || null,
      packed_at: order.packed_at || null,
      shipped_at: order.shipped_at || null,
      delivered_at: order.delivered_at || null,
      status_history: Array.isArray(order.status_history) ? order.status_history : [
        { status: order.order_status || 'pending', timestamp: order.created_at }
      ],
      inventory_processed: !!order.inventory_processed,
      inventory_restored: !!order.inventory_restored,
      created_at: order.created_at,
      updated_at: order.updated_at
    };
  }

  if (method === 'GET' && (pathname === '/api/orders/my-orders' || pathname === '/api/customer/orders')) {
    const customer = await getAuthenticatedCustomer(req);
    if (!customer) {
      return sendJson(res, 401, { error: 'Authentication required to view your orders.' });
    }
    const db = readDbSync();
    const mine = (db.orders || [])
      .filter(o => customerOwnsOrder(customer, o))
      .sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime())
      .map(o => enrichOrderForCustomer(o, db.products));
    return sendJson(res, 200, { total: mine.length, orders: mine });
  }

  if (method === 'GET' && /^\/api\/(orders|customer\/orders)\/[^/]+$/.test(pathname) && pathname !== '/api/orders/my-orders') {
    const customer = await getAuthenticatedCustomer(req);
    if (!customer) {
      return sendJson(res, 401, { error: 'Authentication required to view order details.' });
    }
    const orderId = decodeURIComponent(pathname.split('/').pop());
    const db = readDbSync();
    const order = (db.orders || []).find(o => o.id === orderId);
    if (!order) {
      return sendJson(res, 404, { error: 'Order not found.' });
    }
    if (!customerOwnsOrder(customer, order)) {
      return sendJson(res, 403, { error: 'You do not have permission to view this order.' });
    }
    return sendJson(res, 200, { order: enrichOrderForCustomer(order, db.products) });
  }

  if (method === 'GET' && /^\/api\/guest\/orders\/[^/]+$/.test(pathname)) {
    const ip = getClientIp(req);
    if (!checkGuestLookupRateLimit(ip)) {
      return sendJson(res, 429, { error: 'Too many order lookup attempts. Please try again later.' });
    }
    const orderId = decodeURIComponent(pathname.slice('/api/guest/orders/'.length));
    const phoneParam = normalizePhoneDigits(parsedUrl.searchParams.get('phone') || '');
    if (!phoneParam || phoneParam.length < 10) {
      return sendJson(res, 400, { error: 'A valid 10-digit phone number is required for guest order lookup.' });
    }
    const db = readDbSync();
    const order = (db.orders || []).find(o => o.id === orderId);
    if (!order || normalizePhoneDigits(order.customer_phone) !== phoneParam) {
      return sendJson(res, 404, { error: 'Order not found for that Order ID and phone number.' });
    }
    return sendJson(res, 200, { order: enrichOrderForCustomer(order, db.products), guestLookup: true });
  }

  // ================================================================
  // PUBLIC ORDER & INVENTORY ENDPOINTS (SERVER-VALIDATED & IDEMPOTENT)
  // ================================================================
  if (method === 'POST' && pathname === '/api/orders') {
    let body;
    try { body = await readJsonBody(req); } catch (e) { return sendJson(res, 400, { error: 'Invalid request body' }); }

    const authCustomer = await getAuthenticatedCustomer(req);

    const rawItems = Array.isArray(body.items) ? body.items : [];
    if (rawItems.length === 0) {
      return sendJson(res, 400, { error: 'Order must contain at least one item.' });
    }

    const idempotencyKey = body.idempotency_key ? String(body.idempotency_key).trim() : newId('idem');
    const confirmNow = body.confirm === true || body.payment_status === 'paid';

    const result = await withDbLock((db, writeDb) => {
      const existing = db.orders.find(o => o.idempotency_key === idempotencyKey);
      if (existing) {
        return { status: 200, body: { order: existing, duplicate: true, priceChanged: false } };
      }

      const validatedItems = [];
      let totalAmount = 0;
      let priceChanged = false;
      const priceChanges = [];

      for (const reqItem of rawItems) {
        const pid = String(reqItem.product_id || reqItem.id || '').trim();
        const reqQty = Math.floor(Number(reqItem.quantity ?? reqItem.qty ?? 1));
        if (!pid || !Number.isFinite(reqQty) || reqQty <= 0) {
          return { status: 400, body: { error: 'Invalid item or quantity in order.' } };
        }
        const prod = db.products.find(p => p.id === pid && p.is_active !== false);
        if (!prod) {
          return { status: 404, body: { error: `Product "${pid}" is no longer available.` } };
        }
        const avail = Math.max(0, Math.floor(Number(prod.available_quantity ?? 0)));
        if (avail < reqQty) {
          return {
            status: 409,
            body: {
              code: 'INSUFFICIENT_STOCK',
              productId: prod.id,
              productName: prod.name,
              availableQuantity: avail,
              error: avail === 0
                ? `${prod.name} is currently out of stock.`
                : `Only ${avail} units of ${prod.name} are currently available. Please reduce the quantity before continuing.`
            }
          };
        }

        // Never trust browser-submitted price: always use authoritative server price
        const serverPrice = Number(prod.selling_price ?? prod.price);
        const unitPrice = Number.isFinite(serverPrice) && serverPrice >= 0 ? serverPrice : 0;
        const clientPrice = Number(reqItem.client_price ?? reqItem.price);
        if (Number.isFinite(clientPrice) && Math.abs(clientPrice - unitPrice) > 0.01) {
          priceChanged = true;
          priceChanges.push({ product_id: prod.id, name: prod.name, old_price: clientPrice, new_price: unitPrice });
        }

        validatedItems.push({
          product_id: prod.id,
          name: prod.name,
          brand: prod.brand || 'E-ZONE',
          image: prod.image_url || prod.image || '',
          variant: reqItem.variant ? String(reqItem.variant).slice(0, 80) : null,
          quantity: reqQty,
          unit_price: unitPrice,
          line_total: Math.round(unitPrice * reqQty * 100) / 100
        });
        totalAmount += unitPrice * reqQty;
      }

      const itemsSubtotal = Math.round(totalAmount * 100) / 100;
      const deliveryFee = Math.max(0, Number(body.delivery_fee) || 0);
      const codFee = Math.max(0, Number(body.cod_fee) || 0);
      totalAmount = Math.round((itemsSubtotal + deliveryFee + codFee) * 100) / 100;
      const now = new Date().toISOString();
      const initialStatus = confirmNow ? (body.payment_status === 'paid' ? 'paid' : 'confirmed') : 'pending';
      const fulfillmentType = (body.fulfillment_type || body.delivery_type) === 'pickup' ? 'pickup' : 'delivery';
      const order = {
        id: String(body.order_id || newId('EZ').toUpperCase()),
        customer_id: authCustomer ? authCustomer.uid : null,
        customer_email: authCustomer ? (authCustomer.email || null) : null,
        customer_name: String(body.customer_name || (authCustomer && authCustomer.name) || 'Customer').slice(0, 120),
        customer_phone: String(body.customer_phone || '').slice(0, 30),
        customer_address: String(body.customer_address || '').slice(0, 400),
        customer_city: String(body.customer_city || '').slice(0, 80),
        customer_pin: String(body.customer_pin || '').slice(0, 16),
        fulfillment_type: fulfillmentType,
        delivery_type: fulfillmentType,
        payment_method: String(body.payment_method || 'UPI / WhatsApp').slice(0, 60),
        payment_reference: body.payment_reference ? String(body.payment_reference).slice(0, 100) : null,
        notes: body.notes ? String(body.notes).slice(0, 300) : '',
        items: validatedItems,
        subtotal: itemsSubtotal,
        delivery_fee: deliveryFee,
        cod_fee: codFee,
        discount_amount: 0,
        total_amount: totalAmount,
        payment_status: body.payment_status === 'paid' ? 'paid' : 'pending',
        order_status: initialStatus,
        confirmed_at: confirmNow ? now : null,
        packed_at: null,
        shipped_at: null,
        delivered_at: null,
        cancelled_at: null,
        cancellation_reason: null,
        status_history: [{ status: initialStatus, timestamp: now }],
        inventory_processed: false,
        inventory_processed_at: null,
        inventory_restored: false,
        inventory_restored_at: null,
        idempotency_key: idempotencyKey,
        created_at: now,
        updated_at: now
      };

      if (confirmNow) {
        const decRes = applyOrderStockDecrement(db, order, 'checkout', `Order ${order.id} confirmed`);
        if (!decRes.ok) {
          return { status: decRes.status, body: decRes };
        }
      }

      db.orders.unshift(order);
      writeDb(db);
      return { status: 201, body: { order, priceChanged, priceChanges } };
    });

    return sendJson(res, result.status, result.body);
  }

  if (method === 'POST' && (/^\/api\/orders\/[^/]+\/(confirm|cancel|refund)$/.test(pathname) || /^\/api\/customer\/orders\/[^/]+\/cancel$/.test(pathname))) {
    const parts = pathname.split('/');
    const isCustomerCancelRoute = pathname.startsWith('/api/customer/orders/');
    const orderId = decodeURIComponent(isCustomerCancelRoute ? parts[4] : parts[3]);
    const action = isCustomerCancelRoute ? 'cancel' : parts[4];
    let body = {};
    try { body = await readJsonBody(req); } catch (e) {}

    const adminSess = isCustomerCancelRoute ? null : getAuthenticatedAdmin(req);
    const authCustomer = action === 'cancel' ? await getAuthenticatedCustomer(req) : null;
    if (action === 'cancel' && !adminSess && !authCustomer) {
      return sendJson(res, 401, { error: 'Authentication required to cancel an order.' });
    }

    const result = await withDbLock((db, writeDb) => {
      const order = db.orders.find(o => o.id === orderId || (body.idempotency_key && o.idempotency_key === body.idempotency_key));
      if (!order) return { status: 404, body: { error: 'Order not found' } };

      if (action === 'confirm') {
        const decRes = applyOrderStockDecrement(db, order, 'order_confirm', `Order ${order.id} confirmed`);
        if (!decRes.ok) return { status: decRes.status, body: decRes };
        const now = new Date().toISOString();
        if (order.order_status === 'pending') order.order_status = 'confirmed';
        if (!order.confirmed_at) order.confirmed_at = now;
        if (body.payment_status === 'paid') order.payment_status = 'paid';
        order.updated_at = now;
        writeDb(db);
        return { status: 200, body: { order, alreadyProcessed: decRes.alreadyProcessed } };
      }

      if (action === 'cancel') {
        if (!adminSess) {
          if (!customerOwnsOrder(authCustomer, order)) {
            return { status: 403, body: { error: 'You do not have permission to cancel this order.' } };
          }
          const curStatus = String(order.order_status || '').toLowerCase();
          if (!CUSTOMER_CANCELLABLE_STATUSES.has(curStatus)) {
            return { status: 409, body: { error: `This order cannot be cancelled once it is ${order.order_status}.` } };
          }
        }
        const reasonText = String(body.reason || `Order ${order.id} cancelled`).slice(0, 240);
        const restRes = applyOrderStockRestore(db, order, 'cancellation', adminSess ? 'admin_cancel' : 'customer_cancel', reasonText);
        const now = new Date().toISOString();
        order.order_status = 'cancelled';
        order.cancelled_at = order.cancelled_at || now;
        order.cancellation_reason = reasonText;
        order.updated_at = now;
        if (!Array.isArray(order.status_history)) order.status_history = [{ status: 'pending', timestamp: order.created_at }];
        order.status_history.push({ status: 'cancelled', timestamp: now });
        writeDb(db);
        return { status: 200, body: { order: enrichOrderForCustomer(order, db.products), alreadyRestored: restRes.alreadyRestored } };
      }

      if (action === 'refund') {
        const restRes = applyOrderStockRestore(db, order, 'refund', 'order_refund', body.reason || `Order ${order.id} refunded`);
        order.order_status = 'refunded';
        order.payment_status = 'refunded';
        order.updated_at = new Date().toISOString();
        writeDb(db);
        return { status: 200, body: { order, alreadyRestored: restRes.alreadyRestored } };
      }
    });

    return sendJson(res, result.status, result.body);
  }

  // ================================================================
  // ADMIN AUTHENTICATION ENDPOINTS
  // ================================================================
  if (method === 'POST' && pathname === '/api/admin/login') {
    const ip = getClientIp(req);
    const limit = checkLoginRateLimit(ip);
    if (!limit.allowed) {
      return sendJson(res, 429, {
        error: 'Too many failed login attempts. Please try again later.',
        retryAfterSeconds: limit.retryAfterSeconds
      }, { 'Retry-After': String(limit.retryAfterSeconds) });
    }

    let body;
    try { body = await readJsonBody(req); } catch (e) { return sendJson(res, 400, { error: 'Invalid request' }); }

    const username = String(body.username || 'admin').trim();
    const password = String(body.password || '');
    if (!password) {
      recordFailedLogin(ip);
      return sendJson(res, 401, { error: 'Invalid admin credentials. Please try again.' });
    }

    const result = await withDbLock((db, writeDb) => {
      const admin = db.admin;
      const usernameMatches = admin && String(admin.username || 'admin').toLowerCase() === username.toLowerCase();
      const passwordMatches = admin && verifyPassword(password, admin.password_hash);
      if (!usernameMatches || !passwordMatches) {
        recordFailedLogin(ip);
        return { ok: false };
      }
      clearFailedLogins(ip);
      admin.last_login_at = new Date().toISOString();
      admin.updated_at = admin.last_login_at;
      writeDb(db);
      const sess = createAdminSessionToken(admin);
      return {
        ok: true,
        token: sess.token,
        csrfToken: sess.csrfToken,
        username: admin.username,
        mustChangePassword: !!admin.must_change_password
      };
    });

    if (!result.ok) {
      return sendJson(res, 401, { error: 'Invalid admin credentials. Please try again.' });
    }

    return sendJson(
      res,
      200,
      {
        ok: true,
        username: result.username,
        mustChangePassword: result.mustChangePassword,
        csrfToken: result.csrfToken,
        redirectTo: '/admin-dashboard'
      },
      { 'Set-Cookie': buildSessionCookieHeader(result.token, req, false) }
    );
  }

  // All remaining /api/admin/* endpoints require authenticated admin session
  if (pathname.startsWith('/api/admin')) {
    const session = getAuthenticatedAdmin(req);
    if (!session) {
      return sendJson(res, 401, { error: 'Unauthorized. Admin login required.' });
    }

    if (method === 'GET' && pathname === '/api/admin/session') {
      const db = readDbSync();
      return sendJson(res, 200, {
        authenticated: true,
        username: db.admin.username,
        avatarUrl: db.admin.avatar_url || '',
        mustChangePassword: false,
        persistenceMode: getPersistenceMode(),
        lastLoginAt: db.admin.last_login_at,
        csrfToken: session.csrf
      });
    }

    // Mutating admin endpoints require CSRF verification
    if (['POST', 'PATCH', 'PUT', 'DELETE'].includes(method) && !verifyCsrf(req, session)) {
      return sendJson(res, 403, { error: 'Invalid or missing CSRF token.' });
    }

    if (method === 'POST' && pathname === '/api/admin/logout') {
      return sendJson(res, 200, { ok: true }, { 'Set-Cookie': buildSessionCookieHeader('', req, true) });
    }

    if (method === 'PATCH' && pathname === '/api/admin/profile') {
      let body;
      try { body = await readJsonBody(req); } catch (e) { return sendJson(res, 400, { error: 'Invalid request body.' }); }

      const newUsername = String(body.username || '').trim();
      if (!/^[a-zA-Z0-9._-]{3,32}$/.test(newUsername)) {
        return sendJson(res, 400, { error: 'Username must be 3-32 characters (letters, numbers, ., _, -).' });
      }

      const out = await withDbLock((db, writeDb) => {
        const now = new Date().toISOString();
        db.admin.username = newUsername;
        db.admin.updated_at = now;
        writeDb(db);
        const refreshed = createAdminSessionToken(db.admin);
        return {
          status: 200,
          token: refreshed.token,
          body: {
            ok: true,
            username: db.admin.username,
            avatarUrl: db.admin.avatar_url || '',
            csrfToken: refreshed.csrfToken
          }
        };
      });

      return sendJson(
        res,
        out.status,
        out.body,
        out.token ? { 'Set-Cookie': buildSessionCookieHeader(out.token, req, false) } : {}
      );
    }

    if (method === 'POST' && pathname === '/api/admin/profile/avatar') {
      let body;
      try { body = await readJsonBody(req); } catch (e) {
        return sendJson(res, e.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400, { error: 'Avatar upload failed or exceeds 5 MB.' });
      }

      const filename = String(body.filename || 'avatar.webp');
      const mimeType = String(body.mimeType || '');
      const base64Raw = String(body.base64 || '').replace(/^data:[^;]+;base64,/, '');
      let buf;
      try {
        buf = Buffer.from(base64Raw, 'base64');
      } catch (e) {
        return sendJson(res, 400, { error: 'Invalid base64 image payload.' });
      }

      const check = validateImageBuffer(buf, mimeType, filename);
      if (!check.valid) {
        return sendJson(res, 400, { error: check.error });
      }

      const { dir, publicPrefix } = resolveUploadDir();
      const outFilename = `admin-avatar-${Date.now()}${check.safeExt}`;
      const outPath = path.join(dir, outFilename);
      const newAvatarUrl = `${publicPrefix}${outFilename}`;

      try {
        fs.writeFileSync(outPath, buf);
        await saveUploadedAssetToKv(outFilename, mimeType, buf);
      } catch (e) {
        return sendJson(res, 500, { error: 'Failed to store profile picture.' });
      }

      const out = await withDbLock((db, writeDb) => {
        db.admin.avatar_url = newAvatarUrl;
        db.admin.updated_at = new Date().toISOString();
        writeDb(db);
        return { status: 200, body: { ok: true, avatarUrl: newAvatarUrl } };
      });

      return sendJson(res, out.status, out.body);
    }

    if (method === 'POST' && pathname === '/api/admin/change-password') {
      let body;
      try { body = await readJsonBody(req); } catch (e) { return sendJson(res, 400, { error: 'Invalid request' }); }

      const currentPassword = String(body.currentPassword || '');
      const newPassword = String(body.newPassword || '');
      if (!currentPassword || !newPassword) {
        return sendJson(res, 400, { error: 'Current password and new password are required.' });
      }
      if (newPassword.length < 8) {
        return sendJson(res, 400, { error: 'New password must be at least 8 characters long.' });
      }
      if (currentPassword === newPassword) {
        return sendJson(res, 400, { error: 'New password must be different from the current password.' });
      }

      const resChange = await withDbLock((db, writeDb) => {
        if (!verifyPassword(currentPassword, db.admin.password_hash)) {
          return { status: 401, body: { error: 'Current password is incorrect.' } };
        }
        const now = new Date().toISOString();
        db.admin.password_hash = hashPassword(newPassword);
        db.admin.must_change_password = false;
        db.admin.updated_at = now;
        writeDb(db);
        return { status: 200, body: { ok: true, mustChangePassword: false } };
      });
      return sendJson(res, resChange.status, resChange.body);
    }

    // Dashboard summary
    if (method === 'GET' && pathname === '/api/admin/dashboard') {
      const db = readDbSync();
      let activeProducts = 0;
      let outOfStockCount = 0;
      let lowStockCount = 0;
      let totalInventoryQty = 0;
      const brandsSet = new Set();
      const categoriesSet = new Set();

      for (const p of db.products) {
        if (p.is_active !== false) activeProducts++;
        const qty = Math.max(0, Math.floor(Number(p.available_quantity ?? 0)));
        totalInventoryQty += qty;
        if (qty === 0) outOfStockCount++;
        else if (qty <= 10) lowStockCount++;
        if (p.brand) brandsSet.add(p.brand);
        if (p.category) categoriesSet.add(p.category);
      }

      let pendingOrders = 0;
      let confirmedOrders = 0;
      let cancelledOrders = 0;
      let recentSalesValue = 0;
      for (const o of db.orders) {
        if (o.order_status === 'pending') pendingOrders++;
        else if (['confirmed', 'paid', 'processing', 'packed', 'shipped', 'delivered'].includes(o.order_status)) {
          confirmedOrders++;
          recentSalesValue += Number(o.total_amount || 0);
        } else if (o.order_status === 'cancelled' || o.order_status === 'refunded') {
          cancelledOrders++;
        }
      }

      return sendJson(res, 200, {
        summary: {
          totalProducts: db.products.length,
          activeProducts,
          outOfStockCount,
          lowStockCount,
          lte10Count: lowStockCount + outOfStockCount,
          totalInventoryQty,
          totalOrders: db.orders.length,
          pendingOrders,
          confirmedOrders,
          cancelledOrders,
          recentSalesValue: Math.round(recentSalesValue * 100) / 100
        },
        brands: Array.from(brandsSet).sort(),
        categories: Array.from(categoriesSet).sort(),
        recentOrders: db.orders.slice(0, 10)
      });
    }

    // Admin Products List (server-side search, filter, sort, pagination)
    if (method === 'GET' && (pathname === '/api/admin/products' || pathname === '/api/admin/inventory')) {
      const db = readDbSync();
      const filtered = queryProducts(db.products, parsedUrl.searchParams, true).map(sanitizeProductForPublic);
      const page = Math.max(1, parseInt(parsedUrl.searchParams.get('page') || '1', 10));
      const limit = Math.min(200, Math.max(1, parseInt(parsedUrl.searchParams.get('limit') || '25', 10)));
      const start = (page - 1) * limit;
      return sendJson(res, 200, {
        total: filtered.length,
        page,
        limit,
        totalPages: Math.max(1, Math.ceil(filtered.length / limit)),
        products: filtered.slice(start, start + limit)
      });
    }

    // Create New Product (prepended first in catalog)
    if (method === 'POST' && pathname === '/api/admin/products') {
      let body;
      try { body = await readJsonBody(req); } catch (e) {
        return sendJson(res, e.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400, { error: 'Invalid request body or image exceeds 5 MB.' });
      }

      const brand = String(body.brand || '').trim();
      const name = String(body.name || '').trim();
      const category = String(body.category || '').trim();
      const rawPrice = String(body.price ?? '').trim();
      const rawDiscount = String(body.discountPercent ?? body.discount_percentage ?? '0').trim();
      const rawQty = String(body.quantity ?? body.available_quantity ?? '25').trim();

      if (!brand || !name || !category) {
        return sendJson(res, 400, { error: 'Brand name, product name, and category are required.' });
      }
      if (!rawPrice || !/^\d+(?:\.\d{1,2})?$/.test(rawPrice) || Number(rawPrice) <= 0) {
        return sendJson(res, 400, { error: 'Price must be a valid positive number.' });
      }
      const basePrice = Number(rawPrice);
      const discountPct = /^\d+(?:\.\d{1,2})?$/.test(rawDiscount) ? Math.min(95, Math.max(0, Math.round(Number(rawDiscount)))) : 0;
      const qty = /^\d+$/.test(rawQty) ? Math.max(0, parseInt(rawQty, 10)) : 25;

      let sellingPrice = basePrice;
      let mrpPrice = null;
      if (discountPct > 0) {
        mrpPrice = basePrice;
        sellingPrice = Math.max(1, Math.round(basePrice * (1 - discountPct / 100)));
      }

      let publicImgUrl = '';
      if (body.imageFile && body.imageFile.base64) {
        const filename = String(body.imageFile.filename || 'product.webp');
        const mimeType = String(body.imageFile.mimeType || '');
        const base64Raw = String(body.imageFile.base64 || '').replace(/^data:[^;]+;base64,/, '');
        let buf;
        try { buf = Buffer.from(base64Raw, 'base64'); } catch (e) {
          return sendJson(res, 400, { error: 'Invalid base64 image payload.' });
        }
        const check = validateImageBuffer(buf, mimeType, filename);
        if (!check.valid) return sendJson(res, 400, { error: check.error });
        const { dir, publicPrefix } = resolveUploadDir();
        const slug = `${brand}-${name}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'product';
        const outFilename = `${slug}-${Date.now()}${check.safeExt}`;
        const outPath = path.join(dir, outFilename);
        try {
          fs.writeFileSync(outPath, buf);
          await saveUploadedAssetToKv(outFilename, mimeType, buf);
          publicImgUrl = `${publicPrefix}${outFilename}`;
        } catch (e) {
          return sendJson(res, 500, { error: 'Failed to store product image.' });
        }
      }

      const ip = getClientIp(req);
      const out = await withDbLock((db, writeDb) => {
        const baseSlug = `${brand}-${name}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'product';
        let id = baseSlug;
        if (db.products.some(p => p.id === id)) {
          id = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;
        }
        const now = new Date().toISOString();
        const newProd = {
          id,
          name,
          brand,
          category,
          price: sellingPrice,
          selling_price: sellingPrice,
          originalPrice: mrpPrice,
          mrp_price: mrpPrice,
          discountPercent: discountPct,
          discount_percentage: discountPct,
          image: publicImgUrl,
          image_url: publicImgUrl,
          images: publicImgUrl ? [publicImgUrl] : [],
          available_quantity: qty,
          quantity: qty,
          stock: qty,
          stock_status: qty === 0 ? 'out_of_stock' : (qty <= 10 ? 'low_stock' : 'available'),
          is_active: true,
          created_at: now,
          updated_at: now
        };
        db.products.unshift(newProd);
        db.audit_logs.unshift({
          id: newId('audit'),
          action: 'product_create',
          admin_id: session.uid,
          admin_name: session.username,
          product_id: newProd.id,
          product_name: newProd.name,
          previous_price: 0,
          new_price: sellingPrice,
          previous_quantity: 0,
          new_quantity: qty,
          reason: 'Admin added new product',
          ip,
          timestamp: now
        });
        writeDb(db);
        return { status: 201, body: { product: sanitizeProductForPublic(newProd) } };
      });

      return sendJson(res, out.status, out.body);
    }

    // Edit Product (ONLY selling_price, available_quantity, image_url)
    if (method === 'PATCH' && pathname.startsWith('/api/admin/products/')) {
      const id = decodeURIComponent(pathname.slice('/api/admin/products/'.length));
      let body;
      try { body = await readJsonBody(req); } catch (e) { return sendJson(res, 400, { error: 'Invalid request body' }); }

      // Validate selling_price if provided
      let newPrice = undefined;
      if (body.selling_price !== undefined) {
        const rawP = String(body.selling_price).trim();
        if (rawP === '' || !/^\d+(?:\.\d{1,2})?$/.test(rawP)) {
          return sendJson(res, 400, { error: 'Selling price must be a valid non-negative number (up to 2 decimals).' });
        }
        newPrice = Number(rawP);
        if (!Number.isFinite(newPrice) || newPrice < 0) {
          return sendJson(res, 400, { error: 'Selling price cannot be negative.' });
        }
      }

      // Validate available_quantity if provided
      let newQty = undefined;
      if (body.available_quantity !== undefined) {
        const rawQ = String(body.available_quantity).trim();
        if (rawQ === '' || !/^\d+$/.test(rawQ)) {
          return sendJson(res, 400, { error: 'Available quantity must be a non-negative whole number.' });
        }
        newQty = parseInt(rawQ, 10);
        if (!Number.isInteger(newQty) || newQty < 0) {
          return sendJson(res, 400, { error: 'Available quantity cannot be negative.' });
        }
      }

      const ip = getClientIp(req);
      const out = await withDbLock((db, writeDb) => {
        const prod = db.products.find(p => p.id === id);
        if (!prod) return { status: 404, body: { error: 'Product not found' } };

        const now = new Date().toISOString();
        const prevPrice = Number(prod.selling_price ?? prod.price ?? 0);
        const prevQty = Math.max(0, Math.floor(Number(prod.available_quantity ?? 0)));
        const prevImg = String(prod.image_url || prod.image || '');

        if (newPrice !== undefined) {
          prod.selling_price = newPrice;
          prod.price = newPrice;
          const mrp = Number(prod.mrp_price ?? prod.originalPrice);
          if (Number.isFinite(mrp) && mrp > newPrice) {
            const pct = Math.round(((mrp - newPrice) / mrp) * 100);
            prod.discount_percentage = pct;
            prod.discountPercent = pct;
          } else {
            prod.discount_percentage = 0;
            prod.discountPercent = 0;
          }
        }
        if (body.discount_percentage !== undefined && /^\d+(?:\.\d{1,2})?$/.test(String(body.discount_percentage).trim())) {
          const pct = Math.min(95, Math.max(0, Math.round(Number(body.discount_percentage))));
          if (pct === 0) {
            prod.mrp_price = null;
            prod.originalPrice = null;
            prod.discount_percentage = 0;
            prod.discountPercent = 0;
          } else {
            const baseForDisc = Number(prod.mrp_price ?? prod.originalPrice) > Number(prod.selling_price ?? prod.price)
              ? Number(prod.mrp_price ?? prod.originalPrice)
              : Number(prod.selling_price ?? prod.price);
            if (baseForDisc > 0) {
              prod.mrp_price = baseForDisc;
              prod.originalPrice = baseForDisc;
              const discPrice = Math.max(1, Math.round(baseForDisc * (1 - pct / 100)));
              prod.selling_price = discPrice;
              prod.price = discPrice;
              prod.discount_percentage = pct;
              prod.discountPercent = pct;
            }
          }
        }

        if (newQty !== undefined) {
          prod.available_quantity = newQty;
          prod.stock = newQty;
          prod.quantity = newQty;
        }

        if (body.image_url !== undefined) {
          const cleanImg = String(body.image_url || '').trim();
          prod.image_url = cleanImg;
          prod.image = cleanImg;
          if (Array.isArray(prod.images) && prod.images.length > 0) {
            prod.images[0] = cleanImg;
          } else if (cleanImg) {
            prod.images = [cleanImg];
          }
        }

        prod.updated_at = now;

        db.audit_logs.unshift({
          id: newId('aud'),
          admin_id: session.uid,
          admin_name: session.username,
          product_id: prod.id,
          product_name: prod.name,
          previous_image: prevImg,
          new_image: String(prod.image_url || ''),
          previous_price: prevPrice,
          new_price: Number(prod.selling_price ?? prod.price),
          previous_quantity: prevQty,
          new_quantity: Math.max(0, Math.floor(Number(prod.available_quantity ?? 0))),
          reason: String(body.reason || 'Admin product update').slice(0, 200),
          ip,
          timestamp: now
        });

        if (newQty !== undefined && newQty !== prevQty) {
          db.stock_movements.unshift({
            id: newId('mov'),
            product_id: prod.id,
            product_name: prod.name,
            order_id: null,
            movement_type: newQty > prevQty ? 'manual_addition' : 'manual_removal',
            quantity_before: prevQty,
            quantity_change: newQty - prevQty,
            quantity_after: newQty,
            reason: String(body.reason || 'Admin product edit').slice(0, 200),
            created_by: session.username,
            created_at: now
          });
        }

        writeDb(db);
        return { status: 200, body: { product: sanitizeProductForPublic(prod) } };
      });

      return sendJson(res, out.status, out.body);
    }

    // Secure Image Upload for Product
    if (method === 'POST' && /^\/api\/admin\/products\/[^/]+\/image$/.test(pathname)) {
      const id = decodeURIComponent(pathname.split('/')[4]);
      let body;
      try { body = await readJsonBody(req); } catch (e) {
        return sendJson(res, e.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400, { error: 'Image upload failed or exceeds 5 MB.' });
      }

      const filename = String(body.filename || 'image.webp');
      const mimeType = String(body.mimeType || '');
      const base64Raw = String(body.base64 || '').replace(/^data:[^;]+;base64,/, '');
      let buf;
      try {
        buf = Buffer.from(base64Raw, 'base64');
      } catch (e) {
        return sendJson(res, 400, { error: 'Invalid base64 image payload.' });
      }

      const check = validateImageBuffer(buf, mimeType, filename);
      if (!check.valid) {
        return sendJson(res, 400, { error: check.error });
      }

      const { dir, publicPrefix } = resolveUploadDir();
      const safeSlug = id.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 48);
      const outFilename = `${safeSlug}-${Date.now()}${check.safeExt}`;
      const outPath = path.join(dir, outFilename);
      const newPublicUrl = `${publicPrefix}${outFilename}`;
      const ip = getClientIp(req);

      try {
        fs.writeFileSync(outPath, buf);
        await saveUploadedAssetToKv(outFilename, mimeType, buf);
      } catch (e) {
        return sendJson(res, 500, { error: 'Failed to store uploaded image.' });
      }

      const out = await withDbLock((db, writeDb) => {
        const prod = db.products.find(p => p.id === id);
        if (!prod) return { status: 404, body: { error: 'Product not found' } };
        const prevImg = String(prod.image_url || prod.image || '');
        const now = new Date().toISOString();

        prod.image_url = newPublicUrl;
        prod.image = newPublicUrl;
        prod.customImage = newPublicUrl;
        if (Array.isArray(prod.images) && prod.images.length > 0) {
          prod.images[0] = newPublicUrl;
        } else {
          prod.images = [newPublicUrl];
        }
        prod.updated_at = now;

        db.audit_logs.unshift({
          id: newId('aud'),
          admin_id: session.uid,
          admin_name: session.username,
          product_id: prod.id,
          product_name: prod.name,
          previous_image: prevImg,
          new_image: newPublicUrl,
          previous_price: Number(prod.selling_price ?? prod.price),
          new_price: Number(prod.selling_price ?? prod.price),
          previous_quantity: Number(prod.available_quantity ?? 0),
          new_quantity: Number(prod.available_quantity ?? 0),
          reason: 'Admin product image upload',
          ip,
          timestamp: now
        });

        writeDb(db);
        return { status: 200, body: { imageUrl: newPublicUrl, product: sanitizeProductForPublic(prod) } };
      });

      if (out.status !== 200) {
        try { fs.unlinkSync(outPath); } catch (e) {}
      }
      return sendJson(res, out.status, out.body);
    }

    // Controlled Inventory Adjustment
    if (method === 'POST' && /^\/api\/admin\/inventory\/[^/]+\/adjust$/.test(pathname)) {
      const id = decodeURIComponent(pathname.split('/')[4]);
      let body;
      try { body = await readJsonBody(req); } catch (e) { return sendJson(res, 400, { error: 'Invalid request' }); }

      const mode = String(body.mode || 'set').toLowerCase();
      const rawAmount = String(body.amount ?? '').trim();
      const reason = String(body.reason || '').trim();
      if (!reason) {
        return sendJson(res, 400, { error: 'A reason is required for manual inventory adjustments.' });
      }
      if (!/^\d+$/.test(rawAmount)) {
        return sendJson(res, 400, { error: 'Adjustment quantity must be a non-negative whole number.' });
      }
      const amount = parseInt(rawAmount, 10);
      const ip = getClientIp(req);

      const out = await withDbLock((db, writeDb) => {
        const prod = db.products.find(p => p.id === id);
        if (!prod) return { status: 404, body: { error: 'Product not found' } };

        const before = Math.max(0, Math.floor(Number(prod.available_quantity ?? 0)));
        let after = before;
        if (mode === 'set') after = amount;
        else if (mode === 'add') after = before + amount;
        else if (mode === 'remove') after = before - amount;
        else return { status: 400, body: { error: 'Invalid adjustment mode.' } };

        if (after < 0) {
          return { status: 400, body: { error: 'Stock cannot become negative.' } };
        }

        const now = new Date().toISOString();
        prod.available_quantity = after;
        prod.stock = after;
        prod.quantity = after;
        prod.updated_at = now;

        const movementType = after >= before ? 'manual_addition' : (reason.toLowerCase().includes('damage') ? 'damage' : 'manual_removal');

        db.stock_movements.unshift({
          id: newId('mov'),
          product_id: prod.id,
          product_name: prod.name,
          order_id: null,
          movement_type: movementType,
          quantity_before: before,
          quantity_change: after - before,
          quantity_after: after,
          reason: reason.slice(0, 200),
          created_by: session.username,
          created_at: now
        });

        db.audit_logs.unshift({
          id: newId('aud'),
          admin_id: session.uid,
          admin_name: session.username,
          product_id: prod.id,
          product_name: prod.name,
          previous_image: String(prod.image_url || ''),
          new_image: String(prod.image_url || ''),
          previous_price: Number(prod.selling_price ?? prod.price),
          new_price: Number(prod.selling_price ?? prod.price),
          previous_quantity: before,
          new_quantity: after,
          reason: reason.slice(0, 200),
          ip,
          timestamp: now
        });

        writeDb(db);
        return { status: 200, body: { product: sanitizeProductForPublic(prod) } };
      });

      return sendJson(res, out.status, out.body);
    }

    // Admin Orders List
    if (method === 'GET' && pathname === '/api/admin/orders') {
      const db = readDbSync();
      return sendJson(res, 200, { total: db.orders.length, orders: db.orders });
    }

    // Admin Update Order Status
    if (method === 'PATCH' && /^\/api\/admin\/orders\/[^/]+\/status$/.test(pathname)) {
      const orderId = decodeURIComponent(pathname.split('/')[4]);
      let body;
      try { body = await readJsonBody(req); } catch (e) { return sendJson(res, 400, { error: 'Invalid request' }); }

      const newStatus = String(body.order_status || '').toLowerCase().trim();
      if (!VALID_ORDER_STATUSES.has(newStatus)) {
        return sendJson(res, 400, { error: 'Invalid order status.' });
      }

      const out = await withDbLock((db, writeDb) => {
        const order = db.orders.find(o => o.id === orderId);
        if (!order) return { status: 404, body: { error: 'Order not found' } };

        if (['confirmed', 'paid', 'processing', 'packed', 'shipped', 'delivered'].includes(newStatus)) {
          const decRes = applyOrderStockDecrement(db, order, session.username, `Admin marked order ${order.id} as ${newStatus}`);
          if (!decRes.ok) return { status: decRes.status, body: decRes };
          if (newStatus === 'paid') order.payment_status = 'paid';
        } else if (newStatus === 'cancelled') {
          applyOrderStockRestore(db, order, 'cancellation', session.username, body.reason || `Admin cancelled order ${order.id}`);
        } else if (newStatus === 'refunded') {
          applyOrderStockRestore(db, order, 'refund', session.username, body.reason || `Admin refunded order ${order.id}`);
          order.payment_status = 'refunded';
        }

        const now = new Date().toISOString();
        order.order_status = newStatus;
        if (newStatus === 'confirmed' && !order.confirmed_at) order.confirmed_at = now;
        if (newStatus === 'packed' && !order.packed_at) order.packed_at = now;
        if ((newStatus === 'shipped' || newStatus === 'ready_for_pickup') && !order.shipped_at) order.shipped_at = now;
        if ((newStatus === 'delivered' || newStatus === 'completed') && !order.delivered_at) order.delivered_at = now;
        if (newStatus === 'cancelled' && !order.cancelled_at) order.cancelled_at = now;
        order.updated_at = now;
        if (!Array.isArray(order.status_history)) order.status_history = [{ status: 'pending', timestamp: order.created_at || now }];
        order.status_history.push({ status: newStatus, timestamp: now });
        writeDb(db);
        return { status: 200, body: { order } };
      });

      return sendJson(res, out.status, out.body);
    }

    // Admin Audit Log & Stock Movements
    if (method === 'GET' && pathname === '/api/admin/audit-log') {
      const db = readDbSync();
      const productId = String(parsedUrl.searchParams.get('productId') || '').trim().toLowerCase();
      const adminName = String(parsedUrl.searchParams.get('admin') || '').trim().toLowerCase();
      const movementType = String(parsedUrl.searchParams.get('movementType') || '').trim().toLowerCase();
      const orderId = String(parsedUrl.searchParams.get('orderId') || '').trim().toLowerCase();
      const fromDate = parsedUrl.searchParams.get('fromDate') ? new Date(parsedUrl.searchParams.get('fromDate')).getTime() : null;
      const toDate = parsedUrl.searchParams.get('toDate') ? new Date(parsedUrl.searchParams.get('toDate')).getTime() : null;

      const movements = db.stock_movements.filter(m => {
        if (productId && !String(m.product_id || '').toLowerCase().includes(productId) && !String(m.product_name || '').toLowerCase().includes(productId)) return false;
        if (adminName && !String(m.created_by || '').toLowerCase().includes(adminName)) return false;
        if (movementType && movementType !== 'all' && String(m.movement_type || '').toLowerCase() !== movementType) return false;
        if (orderId && !String(m.order_id || '').toLowerCase().includes(orderId)) return false;
        const ts = new Date(m.created_at).getTime();
        if (fromDate && Number.isFinite(fromDate) && ts < fromDate) return false;
        if (toDate && Number.isFinite(toDate) && ts > (toDate + 86400000)) return false;
        return true;
      });

      const audits = db.audit_logs.filter(a => {
        if (productId && !String(a.product_id || '').toLowerCase().includes(productId) && !String(a.product_name || '').toLowerCase().includes(productId)) return false;
        if (adminName && !String(a.admin_name || '').toLowerCase().includes(adminName)) return false;
        const ts = new Date(a.timestamp).getTime();
        if (fromDate && Number.isFinite(fromDate) && ts < fromDate) return false;
        if (toDate && Number.isFinite(toDate) && ts > (toDate + 86400000)) return false;
        return true;
      });

      return sendJson(res, 200, {
        movements: movements.slice(0, 200),
        audits: audits.slice(0, 200)
      });
    }

    return sendJson(res, 404, { error: 'Admin endpoint not found' });
  }

  return sendJson(res, 404, { error: 'API endpoint not found' });
};
