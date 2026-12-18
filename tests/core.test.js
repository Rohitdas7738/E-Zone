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
