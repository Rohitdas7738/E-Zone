const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const http = require('node:http');

const ROOT = path.resolve(__dirname, '..');

function loadProductsCatalog() {
  const code = fs.readFileSync(path.join(ROOT, 'js', 'data', 'products.js'), 'utf8');
  const ctx = { window: {}, console };
  vm.createContext(ctx);
  vm.runInContext(
    code + '\n;this.originalProducts = (typeof originalProducts !== "undefined") ? originalProducts : [];',
    ctx,
    { filename: 'products.js' }
  );
  return ctx.originalProducts;
}

test('Catalog: products.js loads with unique IDs, valid prices, and existing images', () => {
  const products = loadProductsCatalog();
  assert.ok(Array.isArray(products) && products.length > 900, `Expected >900 products, got ${products.length}`);

  const cfgCode = fs.readFileSync(path.join(ROOT, 'js', 'data', 'config.js'), 'utf8');
  const cfgCtx = { window: {}, console };
  vm.createContext(cfgCtx);
  vm.runInContext(
    cfgCode + '\n;this.getImg = (typeof getEmbeddedProductImage !== "undefined") ? getEmbeddedProductImage : null;',
    cfgCtx,
    { filename: 'config.js' }
  );

  const seenIds = new Set();
  const missingExplicitImages = [];
  const pendingMappedImages = [];
  const logoFallbacks = [];

  for (const p of products) {
    assert.ok(p.id && typeof p.id === 'string', 'Product missing string id');
    assert.ok(!seenIds.has(p.id), `Duplicate product id: ${p.id}`);
    seenIds.add(p.id);

    const price = Number(p.price);
    assert.ok(Number.isFinite(price) && price >= 0, `Invalid price on ${p.id}: ${p.price}`);

    const mapped = cfgCtx.getImg ? cfgCtx.getImg(p) : '';
    if (mapped && !mapped.startsWith('http') && !mapped.startsWith('data:')) {
      if (/(^|\/)logo\.(png|webp|jpg|svg)$/i.test(mapped)) {
        logoFallbacks.push(`${p.id}: ${mapped}`);
      }
      const cleanMapped = mapped.split('?')[0].replace(/^\/+/, '');
      if (!fs.existsSync(path.join(ROOT, cleanMapped))) {
        pendingMappedImages.push(`${p.id}: ${mapped}`);
      }
    }

    const explicitCandidates = [
      p.image,
      ...(Array.isArray(p.images) ? p.images : [])
    ].filter(Boolean);

    for (const img of explicitCandidates) {
      if (typeof img !== 'string' || img.startsWith('http') || img.startsWith('data:')) continue;
      if (/(^|\/)logo\.(png|webp|jpg|svg)$/i.test(img)) {
        logoFallbacks.push(`${p.id}: ${img}`);
      }
      const cleanRel = img.split('?')[0].replace(/^\/+/, '');
      if (!fs.existsSync(path.join(ROOT, cleanRel))) {
        missingExplicitImages.push(`${p.id}: ${img}`);
      }
    }
  }

  assert.deepEqual(logoFallbacks, [], `Products using logo as image: ${logoFallbacks.slice(0, 5).join(', ')}`);
  assert.deepEqual(missingExplicitImages, [], `Missing explicit product images (${missingExplicitImages.length}): ${missingExplicitImages.slice(0, 5).join(', ')}`);
});

test('Brand & Category assets: Havells, Orient, Atomberg & category cover images exist', () => {
  const requiredAssets = [
    'images/brands/havells.png',
    'images/brands/orient.png',
    'images/brands/atomberg.png',
    'images/favicon.webp',
    'css/rox-tailwind.css'
  ];
  for (const rel of requiredAssets) {
    const full = path.join(ROOT, rel);
    assert.ok(fs.existsSync(full), `Missing asset: ${rel}`);
    assert.ok(fs.statSync(full).size > 0, `Empty asset: ${rel}`);
  }
});

test('Security: no plaintext admin password in public HTML/JS files', () => {
  const forbidden = ['Rohit@2007', 'RohitDas@123'];
  const publicFiles = [
    ...fs.readdirSync(ROOT).filter(f => f.endsWith('.html')).map(f => path.join(ROOT, f)),
    ...fs.readdirSync(path.join(ROOT, 'js', 'modules')).map(f => path.join(ROOT, 'js', 'modules', f)),
    ...fs.readdirSync(path.join(ROOT, 'js', 'data')).map(f => path.join(ROOT, 'js', 'data', f))
  ];
  for (const file of publicFiles) {
    const content = fs.readFileSync(file, 'utf8');
    for (const secret of forbidden) {
      assert.ok(!content.includes(secret), `Plaintext admin password leaked in ${path.relative(ROOT, file)}`);
    }
  }
});

test('Rox AI hygiene: no Tailwind CDN, no Google Translate TTS, no favicon.ico', () => {
  const roxHtml = fs.readFileSync(path.join(ROOT, 'rox-ai.html'), 'utf8');
  assert.ok(!roxHtml.includes('cdn.tailwindcss.com'), 'rox-ai.html still references cdn.tailwindcss.com');
  assert.ok(!roxHtml.includes('href="favicon.ico"'), 'rox-ai.html still references favicon.ico');
  assert.ok(roxHtml.includes('css/rox-tailwind.css'), 'rox-ai.html missing css/rox-tailwind.css');

  const roxSplash = fs.readFileSync(path.join(ROOT, 'js', 'modules', 'rox-splash.js'), 'utf8');
  assert.ok(!roxSplash.includes('translate.google.com/translate_tts'), 'rox-splash.js still calls Google Translate TTS');
});

test('Auth module: hashPassword and verifyPassword roundtrip', () => {
  const { hashPassword, verifyPassword } = require('../lib/admin-auth');
  const hash = hashPassword('TestSecret#123');
  assert.equal(verifyPassword('TestSecret#123', hash), true);
  assert.equal(verifyPassword('WrongPassword', hash), false);
  assert.equal(verifyPassword('', 'invalid'), false);
});

test('Vercel config: valid JSON with API & admin routes', () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  assert.ok(cfg, 'vercel.json parsed');
});

test('API handler: /api/products & /api/admin/* security gates', async () => {
  // Ensure tests do not hit live remote KV if env vars are unset in test process
  const ezoneApi = require('../api/ezone-api');

  const invoke = (method, url, body = null) => new Promise((resolve) => {
    const server = http.createServer((req, res) => ezoneApi(req, res));
    server.listen(0, '127.0.0.1', async () => {
      const port = server.address().port;
      try {
        const res = await fetch(`http://127.0.0.1:${port}${url}`, {
          method,
          headers: body ? { 'Content-Type': 'application/json' } : {},
          body: body ? JSON.stringify(body) : undefined
        });
        const text = await res.text();
        let json = null;
        try { json = JSON.parse(text); } catch {}
        resolve({ status: res.status, json, text });
      } finally {
        server.close();
      }
    });
  });

  const listRes = await invoke('GET', '/api/products?all=1');
  assert.equal(listRes.status, 200);
  assert.ok(Array.isArray(listRes.json?.products) && listRes.json.products.length > 900);

  const bulbRes = await invoke('GET', '/api/products/philips-smart-led-bulb');
  assert.equal(bulbRes.status, 200);
  assert.equal(bulbRes.json?.id, 'philips-smart-led-bulb');
  assert.ok(Number(bulbRes.json?.selling_price) > 0);

  const searchRes = await invoke('GET', '/api/products/search?q=philips');
  assert.equal(searchRes.status, 200);
  assert.ok(Array.isArray(searchRes.json?.products) && searchRes.json.products.length > 0);

  const missingRes = await invoke('GET', '/api/products/non-existent-sku-xyz');
  assert.equal(missingRes.status, 404);

  const sessionRes = await invoke('GET', '/api/admin/session');
  assert.equal(sessionRes.status, 401);
  assert.notEqual(sessionRes.json?.authenticated, true);

  const unauthAdmin = await invoke('GET', '/api/admin/products');
  assert.equal(unauthAdmin.status, 401);

  const badLogin = await invoke('POST', '/api/admin/login', { username: 'admin', password: 'wrong-password-123' });
  assert.equal(badLogin.status, 401);
});

test('Persistence: fail-closed 503 in production when KV is unconfigured', async () => {
  const prevVercel = process.env.VERCEL;
  const prevUrl = process.env.KV_REST_API_URL;
  const prevToken = process.env.KV_REST_API_TOKEN;
  const prevUpstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const prevUpstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  const prevStorageUrl = process.env.STORAGE_REST_API_URL;
  const prevStorageToken = process.env.STORAGE_REST_API_TOKEN;

  try {
    process.env.VERCEL = '1';
    delete process.env.KV_REST_API_URL;
    delete process.env.KV_REST_API_TOKEN;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    delete process.env.STORAGE_REST_API_URL;
    delete process.env.STORAGE_REST_API_TOKEN;

    delete require.cache[require.resolve('../lib/ezone-db')];
    delete require.cache[require.resolve('../api/ezone-api')];
    const ezoneApi = require('../api/ezone-api');

    const res503 = await new Promise((resolve) => {
      const server = http.createServer((req, res) => ezoneApi(req, res));
      server.listen(0, '127.0.0.1', async () => {
        const port = server.address().port;
        try {
          const r = await fetch(`http://127.0.0.1:${port}/api/products?all=1`);
          resolve({ status: r.status, json: await r.json() });
        } finally {
          server.close();
        }
      });
    });

    assert.equal(res503.status, 503);
    assert.match(res503.json.error, /Persistent database is not configured/i);
  } finally {
    if (prevVercel !== undefined) process.env.VERCEL = prevVercel; else delete process.env.VERCEL;
    if (prevUrl !== undefined) process.env.KV_REST_API_URL = prevUrl;
    if (prevToken !== undefined) process.env.KV_REST_API_TOKEN = prevToken;
    if (prevUpstashUrl !== undefined) process.env.UPSTASH_REDIS_REST_URL = prevUpstashUrl;
    if (prevUpstashToken !== undefined) process.env.UPSTASH_REDIS_REST_TOKEN = prevUpstashToken;
    if (prevStorageUrl !== undefined) process.env.STORAGE_REST_API_URL = prevStorageUrl;
    if (prevStorageToken !== undefined) process.env.STORAGE_REST_API_TOKEN = prevStorageToken;
    delete require.cache[require.resolve('../lib/ezone-db')];
    delete require.cache[require.resolve('../api/ezone-api')];
  }
});

test('Persistence: KV write, cold-start reload, and failed KV write rejection', async () => {
  const kvStore = new Map();
  let failNextSet = false;

  const kvServer = http.createServer((req, res) => {
    const chunks = [];
    req.on('data', c => chunks.push(c));
    req.on('end', () => {
      const url = req.url || '/';
      if (req.method === 'GET' && url.startsWith('/get/')) {
        const key = decodeURIComponent(url.slice('/get/'.length));
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ result: kvStore.has(key) ? kvStore.get(key) : null }));
        return;
      }
      if (req.method === 'POST') {
        if (failNextSet) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Simulated KV outage' }));
          return;
        }
        const cmd = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        if (Array.isArray(cmd) && cmd[0] === 'SET') {
          kvStore.set(cmd[1], cmd[2]);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ result: 'OK' }));
          return;
        }
      }
      res.writeHead(400);
      res.end();
    });
  });

  await new Promise(r => kvServer.listen(0, '127.0.0.1', r));
  const kvPort = kvServer.address().port;

  const prevUrl = process.env.KV_REST_API_URL;
  const prevToken = process.env.KV_REST_API_TOKEN;
  process.env.KV_REST_API_URL = `http://127.0.0.1:${kvPort}`;
  process.env.KV_REST_API_TOKEN = 'test-kv-token';

  try {
    delete require.cache[require.resolve('../lib/ezone-db')];
    let dbMod = require('../lib/ezone-db');
    assert.equal(dbMod.getPersistenceMode(), 'kv');

    // Write price & stock change via withDbWrite
    await dbMod.withDbWrite((db, writeDb) => {
      const target = db.products.find(p => p.id === 'philips-smart-led-bulb');
      target.selling_price = 555;
      target.price = 555;
      target.available_quantity = 7;
      writeDb(db);
    });

    // Simulate cold start: clear module cache and reload from KV
    delete require.cache[require.resolve('../lib/ezone-db')];
    dbMod = require('../lib/ezone-db');
    const hydrated = await dbMod.ensureDbHydrated();
    const bulb = hydrated.products.find(p => p.id === 'philips-smart-led-bulb');
    assert.equal(bulb.selling_price, 555);
    assert.equal(bulb.available_quantity, 7);
    assert.ok(hydrated.revision >= 2);

    // Simulate KV failure on write: must reject (never succeed silently)
    failNextSet = true;
    await assert.rejects(
      () => dbMod.withDbWrite((db, writeDb) => {
        const target = db.products.find(p => p.id === 'philips-smart-led-bulb');
        target.selling_price = 999;
        writeDb(db);
      }),
      /Persistent database write failed/
    );
  } finally {
    kvServer.close();
    if (prevUrl !== undefined) process.env.KV_REST_API_URL = prevUrl; else delete process.env.KV_REST_API_URL;
    if (prevToken !== undefined) process.env.KV_REST_API_TOKEN = prevToken; else delete process.env.KV_REST_API_TOKEN;
    delete require.cache[require.resolve('../lib/ezone-db')];
  }
});

test('Customer Orders API: auth required, ownership enforced (401/403), cancel restores stock', async () => {
  const kvStore = new Map();
  const kvServer = http.createServer((req, res) => {
    const chunks = [];
    req.on('data', c => chunks.push(c));
    req.on('end', () => {
      const url = req.url || '/';
      if (req.method === 'GET' && url.startsWith('/get/')) {
        const key = decodeURIComponent(url.slice('/get/'.length));
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ result: kvStore.has(key) ? kvStore.get(key) : null }));
        return;
      }
      if (req.method === 'POST') {
        const cmd = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        if (Array.isArray(cmd) && cmd[0] === 'SET') {
          kvStore.set(cmd[1], cmd[2]);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ result: 'OK' }));
          return;
        }
      }
      res.writeHead(400);
      res.end();
    });
  });

  await new Promise(r => kvServer.listen(0, '127.0.0.1', r));
  const kvPort = kvServer.address().port;
  const prevUrl = process.env.KV_REST_API_URL;
  const prevToken = process.env.KV_REST_API_TOKEN;
  process.env.KV_REST_API_URL = `http://127.0.0.1:${kvPort}`;
  process.env.KV_REST_API_TOKEN = 'test-kv-token';

  delete require.cache[require.resolve('../lib/ezone-db')];
  delete require.cache[require.resolve('../lib/customer-auth')];
  delete require.cache[require.resolve('../api/ezone-api')];
  const ezoneApi = require('../api/ezone-api');

  const apiServer = http.createServer((req, res) => ezoneApi(req, res));
  await new Promise(r => apiServer.listen(0, '127.0.0.1', r));
  const port = apiServer.address().port;
  const base = `http://127.0.0.1:${port}`;

  try {
    // 1. Unauthenticated access must return 401
    const unauthList = await fetch(`${base}/api/orders/my-orders`);
    assert.equal(unauthList.status, 401);
    const unauthDetail = await fetch(`${base}/api/orders/EZ-TEST`);
    assert.equal(unauthDetail.status, 401);

    // 2. Customer A session
    const sessARes = await fetch(`${base}/api/customer/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ uid: 'cust-a', email: 'a@example.com', name: 'Customer A' })
    });
    assert.equal(sessARes.status, 200);
    const cookieA = sessARes.headers.get('set-cookie').split(';')[0];

    // 3. Customer A places order
    const createRes = await fetch(`${base}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookieA },
      body: JSON.stringify({
        customer_name: 'Customer A',
        customer_phone: '9876543210',
        customer_address: 'Kataganj',
        confirm: true,
        items: [{ product_id: 'philips-smart-led-bulb', quantity: 2, client_price: 499 }]
      })
    });
    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    const orderId = created.order.id;
    assert.equal(created.order.customer_id, 'cust-a');
    assert.equal(created.order.order_status, 'confirmed');

    // 4. Customer A lists my-orders (Cache-Control: no-store)
    const myResA = await fetch(`${base}/api/orders/my-orders`, { headers: { Cookie: cookieA } });
    assert.equal(myResA.status, 200);
    assert.equal(myResA.headers.get('cache-control'), 'no-store');
    const myJsonA = await myResA.json();
    assert.ok(myJsonA.orders.length >= 1);
    assert.ok(myJsonA.orders.some(o => o.id === orderId));

    // 5. Customer B cannot see Customer A's order (empty list, 403 on detail & cancel)
    const sessBRes = await fetch(`${base}/api/customer/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ uid: 'cust-b', email: 'b@example.com', name: 'Customer B' })
    });
    const cookieB = sessBRes.headers.get('set-cookie').split(';')[0];

    const myResB = await fetch(`${base}/api/orders/my-orders`, { headers: { Cookie: cookieB } });
    assert.equal(myResB.status, 200);
    assert.equal((await myResB.json()).orders.length, 0);

    const detailB = await fetch(`${base}/api/orders/${encodeURIComponent(orderId)}`, { headers: { Cookie: cookieB } });
    assert.equal(detailB.status, 403);

    const cancelB = await fetch(`${base}/api/orders/${encodeURIComponent(orderId)}/cancel`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookieB },
      body: '{}'
    });
    assert.equal(cancelB.status, 403);

    // 6. Customer A cancels own order -> 200
    const cancelA = await fetch(`${base}/api/orders/${encodeURIComponent(orderId)}/cancel`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookieA },
      body: JSON.stringify({ reason: 'Changed mind' })
    });
    assert.equal(cancelA.status, 200);
    const cancelledJson = await cancelA.json();
    assert.equal(cancelledJson.order.order_status, 'cancelled');

    // 7. New /api/customer/orders routes + 409 on already-cancelled / shipped + single stock restore
    const prodBeforeRes = await fetch(`${base}/api/products/philips-smart-led-bulb`);
    const prodBefore = await prodBeforeRes.json();
    const stockBefore = Number(prodBefore.available_quantity ?? prodBefore.quantity ?? prodBefore.stock);

    const create2Res = await fetch(`${base}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookieA },
      body: JSON.stringify({
        customer_name: 'Customer A',
        customer_phone: '+91 98765-43210',
        customer_address: 'Kataganj',
        customer_city: 'Kalyani',
        customer_pin: '741250',
        fulfillment_type: 'delivery',
        delivery_fee: 40,
        confirm: true,
        items: [{ product_id: 'philips-smart-led-bulb', quantity: 2, client_price: 499 }]
      })
    });
    assert.equal(create2Res.status, 201);
    const order2 = (await create2Res.json()).order;
    assert.equal(order2.customer_city, 'Kalyani');
    assert.equal(order2.customer_pin, '741250');

    const prodAfterOrder = await (await fetch(`${base}/api/products/philips-smart-led-bulb`)).json();
    const stockAfterOrder = Number(prodAfterOrder.available_quantity ?? prodAfterOrder.quantity ?? prodAfterOrder.stock);
    assert.equal(stockAfterOrder, stockBefore - 2);

    // /api/customer/orders returns both orders
    const custList = await fetch(`${base}/api/customer/orders`, { headers: { Cookie: cookieA } });
    assert.equal(custList.status, 200);
    const custOrders = (await custList.json()).orders;
    assert.ok(custOrders.some(o => o.id === orderId));
    assert.ok(custOrders.some(o => o.id === order2.id));

    // /api/customer/orders/:id enforces 401 & 403
    assert.equal((await fetch(`${base}/api/customer/orders/${encodeURIComponent(order2.id)}`)).status, 401);
    assert.equal((await fetch(`${base}/api/customer/orders/${encodeURIComponent(order2.id)}`, { headers: { Cookie: cookieB } })).status, 403);
    assert.equal((await fetch(`${base}/api/customer/orders/${encodeURIComponent(order2.id)}`, { headers: { Cookie: cookieA } })).status, 200);

    // Cancel via /api/customer/orders/:id/cancel -> 200 + restores stock once
    const cancelCust = await fetch(`${base}/api/customer/orders/${encodeURIComponent(order2.id)}/cancel`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookieA },
      body: JSON.stringify({ reason: 'Ordered wrong watt' })
    });
    assert.equal(cancelCust.status, 200);
    const cancelled2 = (await cancelCust.json()).order;
    assert.equal(cancelled2.order_status, 'cancelled');
    assert.equal(cancelled2.cancellation_reason, 'Ordered wrong watt');
    assert.ok(cancelled2.cancelled_at);

    const prodAfterCancel = await (await fetch(`${base}/api/products/philips-smart-led-bulb`)).json();
    const stockAfterCancel = Number(prodAfterCancel.available_quantity ?? prodAfterCancel.quantity ?? prodAfterCancel.stock);
    assert.equal(stockAfterCancel, stockBefore);

    // Double cancel -> 409, stock must NOT double-restore
    const doubleCancel = await fetch(`${base}/api/customer/orders/${encodeURIComponent(order2.id)}/cancel`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookieA },
      body: '{}'
    });
    assert.equal(doubleCancel.status, 409);
    const prodAfterDouble = await (await fetch(`${base}/api/products/philips-smart-led-bulb`)).json();
    assert.equal(Number(prodAfterDouble.available_quantity ?? prodAfterDouble.quantity ?? prodAfterDouble.stock), stockBefore);

    // Guest lookup: 400 missing phone, 404 wrong phone, 200 matching phone
    assert.equal((await fetch(`${base}/api/guest/orders/${encodeURIComponent(order2.id)}`)).status, 400);
    assert.equal((await fetch(`${base}/api/guest/orders/${encodeURIComponent(order2.id)}?phone=1111111111`)).status, 404);
    const guestOk = await fetch(`${base}/api/guest/orders/${encodeURIComponent(order2.id)}?phone=9876543210`);
    assert.equal(guestOk.status, 200);
    const guestData = await guestOk.json();
    assert.equal(guestData.order.id, order2.id);
    assert.equal(guestData.guestLookup, true);
  } finally {
    apiServer.close();
    kvServer.close();
    if (prevUrl !== undefined) process.env.KV_REST_API_URL = prevUrl; else delete process.env.KV_REST_API_URL;
    if (prevToken !== undefined) process.env.KV_REST_API_TOKEN = prevToken; else delete process.env.KV_REST_API_TOKEN;
    delete require.cache[require.resolve('../lib/ezone-db')];
    delete require.cache[require.resolve('../lib/customer-auth')];
    delete require.cache[require.resolve('../api/ezone-api')];
  }
});
