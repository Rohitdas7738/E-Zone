const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.woff2': 'font/woff2'
};

function startAppServer() {
  const ezoneApi = require('../api/ezone-api');
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      if (urlPath.startsWith('/api/ezone-api') || urlPath.startsWith('/api/products') || urlPath.startsWith('/api/admin') || urlPath.startsWith('/api/orders')) {
        return ezoneApi(req, res);
      }
      const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
      let filePath = path.join(ROOT, rel);
      if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) filePath += '.html';
      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
        fs.createReadStream(filePath).pipe(res);
      } else {
        res.writeHead(404);
        res.end('Not found');
      }
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

async function run() {
  const server = await startAppServer();
  const port = server.address().port;
  const cdpPort = 9235;
  const userDataDir = path.join(require('os').tmpdir(), 'ezone-e2e-' + Date.now());
  fs.mkdirSync(userDataDir, { recursive: true });

  const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    `--remote-debugging-port=${cdpPort}`,
    `--user-data-dir=${userDataDir}`,
    'about:blank'
  ], { stdio: 'ignore' });

  let wsUrl = null;
  for (let i = 0; i < 40; i++) {
    try {
      const targets = await fetch(`http://127.0.0.1:${cdpPort}/json/list`).then(r => r.json());
      const page = targets.find(t => t.type === 'page');
      if (page?.webSocketDebuggerUrl) { wsUrl = page.webSocketDebuggerUrl; break; }
    } catch {}
    await new Promise(r => setTimeout(r, 200));
  }

  const ws = new WebSocket(wsUrl);
  await new Promise(res => ws.addEventListener('open', res, { once: true }));
  let msgId = 0;
  const pending = new Map();
  const pageErrors = [];
  const badLocalRequests = [];

  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    } else if (msg.method === 'Runtime.exceptionThrown') {
      pageErrors.push(msg.params?.exceptionDetails?.text || 'Uncaught exception');
    } else if (msg.method === 'Network.responseReceived') {
      const u = msg.params?.response?.url || '';
      const st = msg.params?.response?.status || 0;
      if (u.startsWith(`http://127.0.0.1:${port}`) && st >= 400 && !u.includes('/api/admin/session')) {
        badLocalRequests.push(`${st} ${u}`);
      }
      if (u.includes('cdn.tailwindcss.com') || u.includes('translate.google.com/translate_tts')) {
        badLocalRequests.push(`FORBIDDEN_URL ${u}`);
      }
    }
  });

  function send(method, params = {}) {
    const id = ++msgId;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Network.enable');

  const viewports = [
    { name: 'desktop-1280', width: 1280, height: 800 },
    { name: 'tablet-768', width: 768, height: 1024 },
    { name: 'mobile-375', width: 375, height: 667 }
  ];

  const pagesToTest = [
    'index.html',
    'product.html?id=philips-smart-led-bulb',
    'product.html?id=rgb-tube-light',
    'cart.html',
    'wishlist.html',
    'checkout.html',
    'rox-ai.html',
    'admin.html'
  ];

  const report = [];
  for (const p of pagesToTest) {
    const errStart = pageErrors.length;
    await send('Page.navigate', { url: `http://127.0.0.1:${port}/${p}` });
    await new Promise(r => setTimeout(r, 1500));

    const vpResults = {};
    for (const vp of viewports) {
      await send('Emulation.setDeviceMetricsOverride', {
        width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.width < 768
      });
      await new Promise(r => setTimeout(r, 200));
      const res = await send('Runtime.evaluate', {
        returnByValue: true,
        expression: `(() => ({
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          title: document.title
        }))()`
      });
      vpResults[vp.name] = res.result.value;
    }

    let extra = {};
    if (p === 'index.html') {
      const r = await send('Runtime.evaluate', {
        returnByValue: true,
        expression: `(() => {
          const cats = document.querySelectorAll('#category-cards-grid .category-card-item').length;
          const brands = document.querySelectorAll('#brand-filter-container button').length;
          const prods = document.querySelectorAll('#products-grid-container > div').length;
          if (Array.isArray(window.products) && window.products[0]) {
            window.products[0].available_quantity = 0;
            window.products[0].stock = 0;
            if (typeof window.renderProducts === 'function') window.renderProducts();
          }
          const badge = document.querySelector('.product-card-stock-badge');
          const light = badge ? { text: badge.textContent, color: getComputedStyle(badge).color, bg: getComputedStyle(badge).backgroundColor } : null;
          document.documentElement.classList.add('dark');
          const dark = badge ? { text: badge.textContent, color: getComputedStyle(badge).color, bg: getComputedStyle(badge).backgroundColor } : null;
          document.documentElement.classList.remove('dark');
          return { cats, brands, prods, stockBadgeLight: light, stockBadgeDark: dark };
        })()`
      });
      extra = r.result.value;
    } else if (p === 'product.html?id=rgb-tube-light') {
      const r = await send('Runtime.evaluate', {
        returnByValue: true,
        expression: `(() => {
          const title = document.querySelector('#prod-name, #product-title, h1')?.textContent?.trim() || document.title;
          const btns = Array.from(document.querySelectorAll('#variants-buttons-grid button'));
          const wBtn = document.querySelector('button[data-variant-name="White"]');
          const lightBg = wBtn ? getComputedStyle(wBtn).backgroundColor : null;
          const hasBorder2 = wBtn ? wBtn.className.includes('border-2') : false;
          document.documentElement.classList.add('dark');
          const darkBg = wBtn ? getComputedStyle(wBtn).backgroundColor : null;
          const darkBorder = wBtn ? getComputedStyle(wBtn).borderColor : null;
          document.documentElement.classList.remove('dark');
          return { title, variantCount: btns.length, lightBg, darkBg, darkBorder, hasBorder2 };
        })()`
      });
      extra = r.result.value;
    } else if (p.startsWith('product.html')) {
      const r = await send('Runtime.evaluate', {
        returnByValue: true,
        expression: `(() => {
          const h1 = document.querySelector('#prod-name, h1, h2')?.textContent?.trim() || '';
          const addBtn = Array.from(document.querySelectorAll('button')).find(b => /add to cart/i.test(b.textContent || ''));
          let cartAfterClick = 0;
          if (addBtn) {
            addBtn.click();
            try { cartAfterClick = JSON.parse(localStorage.getItem('ezone_cart') || '[]').length; } catch {}
          }
          return { hasTitle: h1.length > 0, hasAddToCart: !!addBtn, cartAfterClick };
        })()`
      });
      extra = r.result.value;
    } else if (p === 'rox-ai.html') {
      const r = await send('Runtime.evaluate', {
        returnByValue: true,
        expression: `(() => {
          const viewBtn = Array.from(document.querySelectorAll('button')).find(b => /view products/i.test(b.textContent || ''));
          if (viewBtn) viewBtn.click();
          const msgCountAfterClick = document.querySelectorAll('.roxx-chat-messages > div, #roxx-chat-messages > div').length;
          return { hasViewProductsBtn: !!viewBtn, msgCountAfterClick };
        })()`
      });
      extra = r.result.value;
    } else if (p === 'product.html?id=rgb-tube-light') {
      const r = await send('Runtime.evaluate', {
        returnByValue: true,
        expression: `(() => {
          const title = document.querySelector('#prod-name, #product-title, h1')?.textContent?.trim() || document.title;
          const btns = Array.from(document.querySelectorAll('#variants-buttons-grid button'));
          const switched = btns.map(b => {
            b.click();
            return {
              variant: b.dataset.variantName,
              isCircle: b.className.includes('rounded-full'),
              img: document.getElementById('product-main-image')?.getAttribute('src') || ''
            };
          });
          return { title, variantCount: btns.length, switched };
        })()`
      });
      extra = r.result.value;
    }

    report.push({
      page: p,
      newErrors: pageErrors.slice(errStart),
      viewports: vpResults,
      extra
    });
  }

  console.log(JSON.stringify({ badLocalRequests, totalErrors: pageErrors.length, report }, null, 2));
  ws.close();
  chrome.kill();
  server.close();
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  process.exit(0);
}

run().catch(e => { console.error(e); process.exit(1); });
