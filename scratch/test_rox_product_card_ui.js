const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const BASE_DIR = path.resolve(__dirname, '..');
const PORT = 3341;
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const TEMP_PROFILE = path.resolve(__dirname, 'chrome-temp-profile-rox-card-ui');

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

const LANDSCAPE_SVG = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="120" viewBox="0 0 300 120"><rect width="300" height="120" fill="#0f766e"/><text x="150" y="65" fill="#fff" font-size="18" text-anchor="middle">300x120</text></svg>');
const PORTRAIT_SVG = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="300" viewBox="0 0 120 300"><rect width="120" height="300" fill="#0369a1"/><text x="60" y="155" fill="#fff" font-size="16" text-anchor="middle">120x300</text></svg>');
const TRANSPARENT_SVG = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><circle cx="100" cy="100" r="70" fill="#14b8a6"/></svg>');
const WHITEBG_SVG = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="200" height="200" fill="#ffffff"/><rect x="40" y="40" width="120" height="120" fill="#334155"/></svg>');

const TEST_PRODUCTS = [
  {
    id: 'card-landscape-discount',
    name: 'TestCard Landscape LED Panel 18W',
    brand: 'PHILIPS',
    category: 'lights',
    price: 499,
    originalPrice: 799,
    stock: 25,
    images: [LANDSCAPE_SVG]
  },
  {
    id: 'card-portrait-lowstock',
    name: 'TestCard Portrait Ceiling Fan 1200mm',
    brand: 'HAVELLS',
    category: 'fans',
    price: 1299,
    originalPrice: null,
    stock: 7,
    images: [PORTRAIT_SVG]
  },
  {
    id: 'card-transparent-nodiscount',
    name: 'TestCard Transparent Modular Switch',
    brand: 'ANCHOR',
    category: 'switches',
    price: 500,
    originalPrice: 500,
    stock: 1,
    images: [TRANSPARENT_SVG]
  },
  {
    id: 'card-whitebg-outofstock',
    name: 'TestCard WhiteBg MCB 32A Double Pole',
    brand: 'SCHNEIDER',
    category: 'mcbs',
    price: 340,
    originalPrice: 400,
    stock: 0,
    images: [WHITEBG_SVG]
  },
  {
    id: 'card-missing-img',
    name: 'TestCard Missing Image Copper Wire 90m',
    brand: 'POLYCAB',
    category: 'wires',
    price: 1450,
    originalPrice: 1800,
    stock: 15,
    images: [],
    image: ''
  },
  {
    id: 'card-long-text',
    name: 'TestCard Ultra Long Electrical Product Name Designed Specifically To Verify Two Line Clamping Without Overflowing Card',
    brand: 'SUPER LONG BRAND NAME ELECTRONICS',
    category: 'accessories',
    price: 899,
    originalPrice: 1200,
    stock: 12,
    images: [LANDSCAPE_SVG]
  }
];

function startServer() {
  const server = http.createServer((req, res) => {
    const reqPath = decodeURI(req.url.split('?')[0]);
    if (reqPath === '/api/products') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ products: TEST_PRODUCTS }));
      return;
    }
    if (reqPath === '/api/rox-chat') {
      res.writeHead(503, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Offline fallback mode for deterministic UI test' }));
      return;
    }
    const target = reqPath === '/' ? '/index.html' : reqPath;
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
  for (let i = 0; i < 40; i++) {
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
    this.id = 0;
    this.pending = new Map();
  }
  connect() {
    return new Promise((resolve, reject) => {
      const WebSocketImpl = globalThis.WebSocket;
      this.ws = new WebSocketImpl(this.wsUrl);
      this.ws.onopen = resolve;
      this.ws.onerror = reject;
      this.ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve: res, reject: rej } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) rej(new Error(msg.error.message));
          else res(msg.result);
        }
      };
    });
  }
  send(method, params = {}, sessionId = undefined) {
    const id = ++this.id;
    const payload = { id, method, params };
    if (sessionId) payload.sessionId = sessionId;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify(payload));
    });
  }
  close() {
    if (this.ws) this.ws.close();
  }
}

async function run() {
  const server = await startServer();
  const debugPort = 9227;
  const chrome = launchChrome(debugPort);
  let cdp = null;
  const failures = [];
  const passes = [];

  function assert(cond, msg) {
    if (cond) passes.push(msg);
    else failures.push(msg);
  }

  try {
    const browserWsUrl = await waitForCdp(debugPort);
    cdp = new CdpClient(browserWsUrl);
    await cdp.connect();

    const { targetId } = await cdp.send('Target.createTarget', { url: `http://127.0.0.1:${PORT}/rox-ai.html` });
    const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
    await cdp.send('Page.enable', {}, sessionId);
    await cdp.send('Runtime.enable', {}, sessionId);
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1280, height: 800, deviceScaleFactor: 1, mobile: false
    }, sessionId);

    // Wait for page & Rox AI catalog sync
    await new Promise(r => setTimeout(r, 2500));

    // Render all 6 cards via Rox AI's real query pipeline
    await cdp.send('Runtime.evaluate', {
      expression: `
        (async () => {
          const queries = [
            'Do you have card-landscape-discount',
            'Do you have card-portrait-lowstock',
            'Do you have card-transparent-nodiscount',
            'Do you have card-whitebg-outofstock',
            'Do you have card-missing-img',
            'Do you have card-long-text'
          ];
          for (const q of queries) {
            await window.processRoxxQuery(q);
            await new Promise(r => setTimeout(r, 600));
          }
          return document.querySelectorAll('.roxx-product-card-preview').length;
        })();
      `,
      awaitPromise: true,
      returnByValue: true
    }, sessionId);

    await new Promise(r => setTimeout(r, 600));

    const viewports = [
      { name: 'Desktop', width: 1280, height: 800, mobile: false, expectedImg: 120, expectedBtnRows: 1 },
      { name: 'LandscapeTablet', width: 1024, height: 768, mobile: false, expectedImg: 120, expectedBtnRows: 1 },
      { name: 'PortraitTablet', width: 768, height: 1024, mobile: false, expectedImg: 104, expectedBtnRows: 1 },
      { name: 'Mobile', width: 375, height: 667, mobile: true, expectedImg: 88, expectedBtnRows: 2 }
    ];
    const themes = ['light', 'dark'];

    for (const theme of themes) {
      await cdp.send('Runtime.evaluate', {
        expression: `
          if ('${theme}' === 'dark') document.documentElement.classList.add('dark');
          else document.documentElement.classList.remove('dark');
        `
      }, sessionId);

      for (const vp of viewports) {
        await cdp.send('Emulation.setDeviceMetricsOverride', {
          width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.mobile
        }, sessionId);
        await new Promise(r => setTimeout(r, 250));

        const evalRes = await cdp.send('Runtime.evaluate', {
          expression: `
            (() => {
              const cards = Array.from(document.querySelectorAll('.roxx-product-card-preview'));
              const overflow = document.documentElement.scrollWidth > window.innerWidth;
              return {
                overflow,
                scrollWidth: document.documentElement.scrollWidth,
                innerWidth: window.innerWidth,
                cardCount: cards.length,
                cards: cards.map(card => {
                  const cr = card.getBoundingClientRect();
                  const imgBox = card.querySelector('.roxx-product-card-img');
                  const ir = imgBox ? imgBox.getBoundingClientRect() : null;
                  const img = imgBox ? imgBox.querySelector('img') : null;
                  const placeholder = imgBox ? imgBox.querySelector('.roxx-neutral-placeholder') : null;
                  const imgStyle = img ? getComputedStyle(img) : null;
                  const nameEl = card.querySelector('.roxx-product-card-name');
                  const nr = nameEl ? nameEl.getBoundingClientRect() : null;
                  const nameStyle = nameEl ? getComputedStyle(nameEl) : null;
                  const saleEl = card.querySelector('.roxx-product-card-sale-price');
                  const mrpEl = card.querySelector('.roxx-product-card-mrp');
                  const discEl = card.querySelector('.roxx-product-card-discount');
                  const stockEl = card.querySelector('.roxx-product-stock-status');
                  const btns = Array.from(card.querySelectorAll('.roxx-product-card-btns > *'));
                  const btnTops = [...new Set(btns.map(b => Math.round(b.getBoundingClientRect().top)))];
                  const btnHeights = btns.map(b => Math.round(b.getBoundingClientRect().height));
                  const addBtn = card.querySelector('.roxx-product-card-add-btn');
                  return {
                    name: nameEl ? nameEl.textContent.trim() : '',
                    cardWidth: Math.round(cr.width),
                    cardHeight: Math.round(cr.height),
                    brCount: card.querySelectorAll('br').length,
                    imgBoxWidth: ir ? Math.round(ir.width) : 0,
                    imgBoxHeight: ir ? Math.round(ir.height) : 0,
                    hasImg: !!img,
                    imgSrc: img ? img.getAttribute('src') : null,
                    hasPlaceholder: !!placeholder,
                    imgObjectFit: imgStyle ? imgStyle.objectFit : null,
                    imgBorderWidth: imgStyle ? imgStyle.borderTopWidth : null,
                    nameHeight: nr ? Math.round(nr.height) : 0,
                    nameLineHeight: nameStyle ? parseFloat(nameStyle.lineHeight) : 0,
                    salePrice: saleEl ? saleEl.textContent.trim() : null,
                    saleFontSize: saleEl ? parseFloat(getComputedStyle(saleEl).fontSize) : 0,
                    mrpText: mrpEl ? mrpEl.textContent.trim() : null,
                    discountText: discEl ? discEl.textContent.trim() : null,
                    stockText: stockEl ? stockEl.textContent.trim() : null,
                    btnCount: btns.length,
                    btnRows: btnTops.length,
                    minBtnHeight: Math.min(...btnHeights),
                    maxBtnHeight: Math.max(...btnHeights),
                    hasAddBtn: !!addBtn,
                    addDisabled: addBtn ? addBtn.disabled : false,
                    otherDisabled: btns.filter(b => b !== addBtn).some(b => !!b.disabled)
                  };
                })
              };
            })();
          `,
          returnByValue: true
        }, sessionId);

        const data = evalRes.result.value;
        const tag = `[${theme}/${vp.name}]`;
        assert(!data.overflow, `${tag} No horizontal overflow (${data.scrollWidth} <= ${data.innerWidth})`);
        assert(data.cardCount >= 6, `${tag} Rendered all 6 product cards (got ${data.cardCount})`);

        for (const c of data.cards) {
          assert(c.brCount === 0, `${tag} "${c.name.slice(0, 22)}" has 0 stray <br> tags`);
          assert(c.cardWidth <= 560, `${tag} "${c.name.slice(0, 22)}" compact max-width (${c.cardWidth}px <= 560px)`);
          assert(c.cardHeight > 0 && c.cardHeight < 340, `${tag} "${c.name.slice(0, 22)}" auto height compact (${c.cardHeight}px)`);
          assert(Math.abs(c.imgBoxWidth - vp.expectedImg) <= 2 && Math.abs(c.imgBoxHeight - vp.expectedImg) <= 2,
            `${tag} "${c.name.slice(0, 22)}" image box ${c.imgBoxWidth}x${c.imgBoxHeight} matches ${vp.expectedImg}x${vp.expectedImg}`);
          if (c.hasImg) {
            assert(c.imgObjectFit === 'contain', `${tag} "${c.name.slice(0, 22)}" img object-fit: contain`);
            assert(c.imgBorderWidth === '0px', `${tag} "${c.name.slice(0, 22)}" img has no border`);
            assert(!String(c.imgSrc).includes('logo.png'), `${tag} "${c.name.slice(0, 22)}" never falls back to logo.png`);
          }
          if (c.name.includes('Missing Image')) {
            assert(c.hasPlaceholder && !c.hasImg, `${tag} Missing image shows neutral placeholder`);
          }
          if (c.name.includes('Ultra Long')) {
            assert(c.nameHeight <= Math.ceil(c.nameLineHeight * 2.2), `${tag} Long name clamped to 2 lines (${c.nameHeight}px <= ${Math.ceil(c.nameLineHeight * 2.2)}px)`);
          }
          if (c.name.includes('Landscape LED')) {
            assert(c.mrpText === '₹799' && c.discountText === '38% OFF', `${tag} Valid discount shows ₹799 and 38% OFF`);
            assert(c.stockText === 'Available', `${tag} Qty 25 shows Available`);
          }
          if (c.name.includes('Portrait Ceiling')) {
            assert(c.mrpText === null && c.discountText === null, `${tag} Null MRP hides MRP & discount`);
            assert(/^Only 7 (pieces )?left$/i.test(c.stockText || ''), `${tag} Qty 7 shows Only 7 left (got "${c.stockText}")`);
          }
          if (c.name.includes('Transparent Modular')) {
            assert(c.mrpText === null && c.discountText === null, `${tag} Equal MRP hides MRP & 0% OFF`);
            assert(/^Only 1 (piece )?left$/i.test(c.stockText || ''), `${tag} Qty 1 shows Only 1 left (got "${c.stockText}")`);
          }
          if (c.name.includes('WhiteBg MCB')) {
            assert(c.stockText === 'Out of stock', `${tag} Qty 0 shows Out of stock`);
            assert(!c.hasAddBtn && c.otherDisabled === false, `${tag} Qty 0 omits Cart button and keeps View/Specs/Share enabled`);
          }
          const expectedBtns = c.name.includes('WhiteBg MCB') ? 3 : 4;
          assert(c.btnCount === expectedBtns, `${tag} "${c.name.slice(0, 22)}" has ${expectedBtns} action buttons`);
          assert(c.btnRows === vp.expectedBtnRows, `${tag} "${c.name.slice(0, 22)}" button rows = ${c.btnRows} (expected ${vp.expectedBtnRows})`);
          assert(c.minBtnHeight >= 38 && (c.maxBtnHeight - c.minBtnHeight) <= 1,
            `${tag} "${c.name.slice(0, 22)}" equal button height >= 38px (${c.minBtnHeight}..${c.maxBtnHeight})`);
        }
      }
    }

    console.log(`Passes: ${passes.length}`);
    if (failures.length > 0) {
      console.error(`Failures (${failures.length}):`);
      failures.forEach(f => console.error('  ❌', f));
      process.exitCode = 1;
    } else {
      console.log('✅ All Rox AI product card UI checks passed across Desktop, Landscape Tablet, Portrait Tablet, Mobile in Light & Dark modes!');
    }
  } finally {
    if (cdp) cdp.close();
    try { chrome.kill(); } catch (e) {}
    server.close();
    try { fs.rmSync(TEMP_PROFILE, { recursive: true, force: true }); } catch (e) {}
  }
}

run().catch(err => {
  console.error('Test error:', err);
  process.exit(1);
});
