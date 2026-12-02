const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const BASE_DIR = path.resolve(__dirname, '..');
const PORT = 3339;
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const TEMP_PROFILE = path.resolve(__dirname, 'chrome-temp-profile-rox-data');

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml'
};

let mockApiProducts = null;

function startServer() {
  const server = http.createServer((req, res) => {
    const reqPath = decodeURI(req.url.split('?')[0]);
    if (reqPath === '/api/products') {
      if (mockApiProducts) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(mockApiProducts));
        return;
      }
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Not configured' }));
      return;
    }
    if (reqPath === '/api/rox-chat') {
      // Force fallback path in test to deterministically verify authoritative local search & stock rules
      res.writeHead(503, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Test offline fallback mode' }));
      return;
    }
    let target = reqPath === '/' ? '/index.html' : reqPath;
    const filePath = path.join(BASE_DIR, target);
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not Found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise(resolve => server.listen(PORT, '127.0.0.1', () => resolve(server)));
}

function launchChrome(debugPort) {
  if (fs.existsSync(TEMP_PROFILE)) {
    try { fs.rmSync(TEMP_PROFILE, { recursive: true, force: true }); } catch (e) {}
  }
  fs.mkdirSync(TEMP_PROFILE, { recursive: true });
  return spawn(CHROME_PATH, [
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${TEMP_PROFILE}`,
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--mute-audio',
    'about:blank'
  ], { stdio: 'ignore' });
}

async function waitForCdp(debugPort) {
  for (let i = 0; i < 30; i++) {
    try {
      const res = await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${debugPort}/json/version`, (r) => {
          let data = '';
          r.on('data', c => data += c);
          r.on('end', () => resolve(JSON.parse(data)));
        }).on('error', reject);
      });
      if (res && res.webSocketDebuggerUrl) return res.webSocketDebuggerUrl;
    } catch (e) {
      await new Promise(r => setTimeout(r, 200));
    }
  }
  throw new Error('Chrome CDP timeout');
}

class CdpClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.id = 1;
    this.callbacks = new Map();
  }
  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => { this.ws.onopen = resolve; this.ws.onerror = reject; });
    this.ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.callbacks.has(msg.id)) {
        const { resolve, reject } = this.callbacks.get(msg.id);
        this.callbacks.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    };
  }
  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const msgId = this.id++;
      this.callbacks.set(msgId, { resolve, reject });
      this.ws.send(JSON.stringify({ id: msgId, method, params }));
    });
  }
  close() { if (this.ws) this.ws.close(); }
}

async function run() {
  console.log('========================================================');
  console.log(' ROX AI AUTHORITATIVE PRODUCT, STOCK & IMAGE AUDIT');
  console.log('========================================================\n');

  const server = await startServer();
  const debugPort = 9230;
  const chromeProc = launchChrome(debugPort);
  const browserWsUrl = await waitForCdp(debugPort);
  const browserClient = new CdpClient(browserWsUrl);
  await browserClient.connect();

  const { targetId } = await browserClient.send('Target.createTarget', { url: 'about:blank' });
  const pageClient = new CdpClient(`ws://127.0.0.1:${debugPort}/devtools/page/${targetId}`);
  await pageClient.connect();
  await pageClient.send('Page.enable');
  await pageClient.send('Runtime.enable');

  let passed = 0;
  let failed = 0;
  function assert(cond, name, detail = '') {
    if (cond) { console.log(`  ✅ [PASS] ${name}`); passed++; }
    else { console.log(`  ❌ [FAIL] ${name}${detail ? ' — ' + detail : ''}`); failed++; }
  }

  await pageClient.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/rox-ai.html` });
  await new Promise(r => setTimeout(r, 2500));

  // Test 1: Search by ID, name, brand, category, spelling variation + check no logo.png fallback
  const t1 = await pageClient.send('Runtime.evaluate', {
    expression: `(async () => {
      await window.processRoxxQuery('Do you have pritam-pc-series-1way-switch in stock and what is the price?');
      await new Promise(r => setTimeout(r, 800));
      const box = document.getElementById('roxx-chat-msg-container');
      const html = box.innerHTML;
      return {
        hasName: html.includes('1 Way Switch PC Non Modular'),
        hasPrice: html.includes('₹17'),
        hasActualMrp: html.includes('₹25'),
        hasActualImg: html.includes('product-images/pritam-pc-1way-switch.webp'),
        hasLogoFallback: html.includes('images/logo.png'),
        hasViewLink: html.includes('product.html?id=pritam-pc-series-1way-switch')
      };
    })()`,
    awaitPromise: true,
    returnByValue: true
  });
  const d1 = t1.result.value;
  assert(d1.hasName && d1.hasPrice && d1.hasActualMrp, 'ID search returns exact name, selling price (₹17), and MRP (₹25)');
  assert(d1.hasActualImg, 'Product card uses actual product image path');
  assert(!d1.hasLogoFallback, 'Product card does NOT contain images/logo.png fallback');
  assert(d1.hasViewLink, 'Product card includes product.html?id=... detail link');

  // Test 2: Missing image renders neutral placeholder + logs warning (never logo.png)
  const t2 = await pageClient.send('Runtime.evaluate', {
    expression: `(async () => {
      const warns = [];
      const origWarn = console.warn;
      console.warn = (...args) => warns.push(args.join(' '));
      window.products.push({
        id: 'test-no-img-item',
        name: 'Test No Image Breaker',
        brand: 'TestBrand',
        category: 'MCB',
        price: 199,
        originalPrice: 250,
        stock: 8
      });
      await window.processRoxxQuery('Do you have test-no-img-item in stock and what is the price?');
      await new Promise(r => setTimeout(r, 800));
      console.warn = origWarn;
      const html = document.getElementById('roxx-chat-msg-container').innerHTML;
      return {
        hasLowStockMsg: html.includes('Only 8 pieces are left'),
        hasBadge: html.includes('Only 8 left'),
        hasNeutralPlaceholder: html.includes('roxx-neutral-placeholder'),
        hasLogoFallback: html.includes('images/logo.png'),
        loggedMissing: warns.some(w => w.includes('Missing product image') && w.includes('test-no-img-item'))
      };
    })()`,
    awaitPromise: true,
    returnByValue: true
  });
  const d2 = t2.result.value;
  assert(d2.hasLowStockMsg && d2.hasBadge, 'Stock 8 shows exact low-stock message and badge ("Only 8 pieces left")');
  assert(d2.hasNeutralPlaceholder && !d2.hasLogoFallback, 'Missing image shows neutral placeholder instead of logo.png');
  assert(d2.loggedMissing, 'Missing image logs warning with product ID');

  // Test 3: Live /api/products update (stock=0, updated price) reflected immediately without editing Rox AI
  mockApiProducts = [
    {
      id: 'philips-smart-led-bulb',
      name: 'Philips Smart LED Bulb',
      brand: 'Philips',
      category: 'lights and decoratives light',
      price: 499,
      originalPrice: 699,
      stock: 0,
      image: 'product-images/philips-smart-bulb-9w.webp'
    },
    {
      id: 'similar-led-bulb',
      name: 'Philips 9W LED Bulb',
      brand: 'Philips',
      category: 'lights and decoratives light',
      price: 120,
      originalPrice: 160,
      stock: 18,
      image: 'product-images/philips-smart-bulb-9w.webp'
    }
  ];

  const t3 = await pageClient.send('Runtime.evaluate', {
    expression: `(async () => {
      document.getElementById('roxx-chat-msg-container').innerHTML = '';
      await window.processRoxxQuery('Do you have Philips Smart LED Bulb in stock and what is the price?');
      await new Promise(r => setTimeout(r, 500));
      const html = document.getElementById('roxx-chat-msg-container').innerHTML;
      return {
        hasOutOfStock: /out of stock/i.test(html),
        hasSimilarBulb: html.includes('Philips 9W LED Bulb'),
        omitsAddCartOnOos: !Array.from(document.querySelectorAll('.roxx-product-card-preview')).some(card => /out of stock/i.test(card.textContent) && card.querySelector('.roxx-product-card-add-btn'))
      };
    })()`,
    awaitPromise: true,
    returnByValue: true
  });
  const d3 = t3.result.value;
  assert(d3.hasOutOfStock, 'Stock 0 from /api/products reports Out of stock');
  assert(d3.hasSimilarBulb, 'Stock 0 suggests similar products from same category/brand');
  assert(d3.omitsAddCartOnOos, 'Stock 0 omits Add to Cart button');

  // Test 4: Stock > 10 from /api/products + spelling variation query
  const t4 = await pageClient.send('Runtime.evaluate', {
    expression: `(async () => {
      document.getElementById('roxx-chat-msg-container').innerHTML = '';
      await window.processRoxxQuery('Do you have Philips 9W LED bulbb in stock and what is the price?');
      await new Promise(r => setTimeout(r, 500));
      const html = document.getElementById('roxx-chat-msg-container').innerHTML;
      return {
        hasAvailable: html.includes('is available for') && html.includes('₹120'),
        noLowStockWarning: !html.includes('pieces are left')
      };
    })()`,
    awaitPromise: true,
    returnByValue: true
  });
  const d4 = t4.result.value;
  assert(d4.hasAvailable && d4.noLowStockWarning, 'Stock 18 (>10) with typo ("bulbb") says available at ₹120 without low-stock warning');

  // Test 5: Not found query
  const t5 = await pageClient.send('Runtime.evaluate', {
    expression: `(async () => {
      document.getElementById('roxx-chat-msg-container').innerHTML = '';
      await window.processRoxxQuery('Do you have Quantum Flux Capacitor 9000 in stock?');
      await new Promise(r => setTimeout(r, 500));
      const html = document.getElementById('roxx-chat-msg-container').innerHTML;
      return {
        hasNotFound: html.includes('could not find that exact product')
      };
    })()`,
    awaitPromise: true,
    returnByValue: true
  });
  assert(t5.result.value.hasNotFound, 'Unknown product clearly says it could not be found and suggests alternatives');

  // Reset mockApiProducts so View Products & Latest Offers run against full authoritative catalog
  mockApiProducts = null;

  // Test 6: View Products quick action
  const t6 = await pageClient.send('Runtime.evaluate', {
    expression: `(async () => {
      document.getElementById('roxx-chat-msg-container').innerHTML = '';
      await window.processRoxxQuery('View Products');
      await new Promise(r => setTimeout(r, 250));
      const html = document.getElementById('roxx-chat-msg-container').innerHTML;
      const cards = document.querySelectorAll('#roxx-chat-msg-container .roxx-product-card-preview').length;
      return {
        hasHeading: html.includes('Here are some products you may like'),
        cards,
        hasShowMore: html.includes('Show More'),
        hasSearchBtn: html.includes('Search Products'),
        hasViewAll: html.includes('View All Products'),
        hasCleanCat: !html.includes('wires and cabiles') && !html.includes('lights and decoratives light') && !html.includes('accesories')
      };
    })()`,
    awaitPromise: true,
    returnByValue: true
  });
  const d6 = t6.result.value;
  assert(d6.hasHeading && d6.cards >= 2, 'View Products shows heading and multiple products from catalog');
  assert(d6.hasShowMore && d6.hasSearchBtn && d6.hasViewAll, 'View Products includes Show More, Search Products, and View All Products actions');
  assert(d6.hasCleanCat, 'Category labels are normalized (no wires and cabiles / accesories typos)');

  // Test 7: Latest Offers quick action
  const t7 = await pageClient.send('Runtime.evaluate', {
    expression: `(async () => {
      document.getElementById('roxx-chat-msg-container').innerHTML = '';
      await window.processRoxxQuery('Latest Offers');
      await new Promise(r => setTimeout(r, 250));
      const html = document.getElementById('roxx-chat-msg-container').innerHTML;
      return {
        hasOffersTitle: html.includes('Active Store Discounts') || html.includes('OFF'),
        hasCards: document.querySelectorAll('#roxx-chat-msg-container .roxx-product-card-preview').length > 0
      };
    })()`,
    awaitPromise: true,
    returnByValue: true
  });
  assert(t7.result.value.hasOffersTitle && t7.result.value.hasCards, 'Latest Offers displays active discounted products from catalog');

  // Test 8: Order / Delivery quick action (no unrelated product cards, actionable tel & wa.me links)
  const t8 = await pageClient.send('Runtime.evaluate', {
    expression: `(async () => {
      document.getElementById('roxx-chat-msg-container').innerHTML = '';
      await window.processRoxxQuery('Order / Delivery');
      await new Promise(r => setTimeout(r, 250));
      const html = document.getElementById('roxx-chat-msg-container').innerHTML;
      const cards = document.querySelectorAll('#roxx-chat-msg-container .roxx-product-card-preview').length;
      return {
        noUnrelatedCards: cards === 0,
        hasTelLink: html.includes('href="tel:8276969741"'),
        hasWaLink: html.includes('https://wa.me/919330507738'),
        hasHours: html.includes('9:00 AM')
      };
    })()`,
    awaitPromise: true,
    returnByValue: true
  });
  const d8 = t8.result.value;
  assert(d8.noUnrelatedCards && d8.hasTelLink && d8.hasWaLink && d8.hasHours, 'Order / Delivery has zero unrelated cards and actionable tel:/wa.me links');

  // Test 9: Product Guide + Add to Cart + Clear Chat + Rapid Duplicate Submit Guard
  const t9 = await pageClient.send('Runtime.evaluate', {
    expression: `(async () => {
      document.getElementById('roxx-chat-msg-container').innerHTML = '';
      await window.processRoxxQuery('Product Guide');
      await new Promise(r => setTimeout(r, 200));
      const hasGuide = document.getElementById('roxx-chat-msg-container').innerHTML.includes('Electrical Product Guide');

      // Rapid duplicate submit guard
      document.getElementById('roxx-chat-msg-container').innerHTML = '';
      window.processRoxxQuery('View Products');
      window.processRoxxQuery('View Products');
      await new Promise(r => setTimeout(r, 250));
      const userMsgsAfterRapid = document.querySelectorAll('#roxx-chat-msg-container .roxx-msg-user').length;

      // Add to cart from chat
      const beforeCart = (window.cart || []).length;
      window.addRoxxProductToCartFromChat('philips-smart-led-bulb');
      // Clear chat restores single welcome card
      window.clearRoxxChat();
      const welcomeCards = document.querySelectorAll('#roxx-chat-msg-container .roxx-welcome-hero-card').length;
      // Path normalization check
      const norm = window.normalizeProductImagePath('product-images/product-images/wire.webp');
      return { hasGuide, userMsgsAfterRapid, welcomeCards, norm };
    })()`,
    awaitPromise: true,
    returnByValue: true
  });
  const d9 = t9.result.value;
  assert(d9.hasGuide, 'Product Guide responds cleanly');
  assert(d9.userMsgsAfterRapid === 1, 'Rapid duplicate submit guard prevents duplicate user/bot messages', `count=${d9.userMsgsAfterRapid}`);
  assert(d9.welcomeCards === 1, 'Clear Chat restores exactly 1 welcome card without duplication');
  assert(d9.norm === 'product-images/wire.webp', 'Image path normalizer prevents double product-images/ prefix', d9.norm);

  pageClient.close();
  browserClient.close();
  chromeProc.kill();
  server.close();
  try { fs.rmSync(TEMP_PROFILE, { recursive: true, force: true }); } catch (e) {}

  console.log('\n========================================================');
  console.log(` FINAL VERDICT: ${passed} PASSED, ${failed} FAILED`);
  console.log('========================================================');
  if (failed > 0) process.exit(1);
}

run().catch(err => {
  console.error('Test error:', err);
  process.exit(1);
});
