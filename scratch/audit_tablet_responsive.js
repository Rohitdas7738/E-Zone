const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const BASE_DIR = path.resolve(__dirname, '..');
const PORT = 3337;
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const TEMP_PROFILE = path.resolve(__dirname, 'chrome-temp-profile-img1-style');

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

function startServer() {
  const server = http.createServer((req, res) => {
    let reqPath = decodeURI(req.url.split('?')[0]);
    if (reqPath === '/' || reqPath === '') reqPath = '/index.html';
    const filePath = path.join(BASE_DIR, reqPath);
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not Found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise((resolve) => {
    server.listen(PORT, '127.0.0.1', () => resolve(server));
  });
}

function launchChrome(debugPort) {
  if (fs.existsSync(TEMP_PROFILE)) {
    try { fs.rmSync(TEMP_PROFILE, { recursive: true, force: true }); } catch (e) {}
  }
  fs.mkdirSync(TEMP_PROFILE, { recursive: true });

  const args = [
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${TEMP_PROFILE}`,
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-background-networking',
    '--disable-sync',
    '--disable-extensions',
    '--mute-audio',
    'about:blank'
  ];

  return spawn(CHROME_PATH, args, { stdio: 'ignore' });
}

async function waitForCdp(debugPort) {
  for (let i = 0; i < 30; i++) {
    try {
      const res = await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${debugPort}/json/version`, (r) => {
          let data = '';
          r.on('data', chunk => data += chunk);
          r.on('end', () => resolve(JSON.parse(data)));
        }).on('error', reject);
      });
      if (res && res.webSocketDebuggerUrl) return res.webSocketDebuggerUrl;
    } catch (e) {
      await new Promise(r => setTimeout(r, 200));
    }
  }
  throw new Error('Chrome CDP failed to start within timeout.');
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
    await new Promise((resolve, reject) => {
      this.ws.onopen = resolve;
      this.ws.onerror = reject;
    });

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

  close() {
    if (this.ws) this.ws.close();
  }
}

const TEST_VIEWPORTS = [
  { name: 'Mobile minimum (<768px)', width: 320, height: 600, type: 'mobile' },
  { name: 'Mobile standard (<768px)', width: 375, height: 667, type: 'mobile' },
  { name: 'iPad Mini portrait', width: 768, height: 1024, type: 'tablet' },
  { name: 'Small tablet portrait', width: 810, height: 1080, type: 'tablet' },
  { name: '10-inch tablet portrait', width: 820, height: 1180, type: 'tablet' },
  { name: 'Medium tablet portrait', width: 900, height: 1200, type: 'tablet' },
  { name: 'iPad Mini landscape', width: 1024, height: 768, type: 'tablet' },
  { name: '11-inch tablet landscape', width: 1112, height: 834, type: 'tablet' },
  { name: 'iPad Pro 11 landscape', width: 1194, height: 834, type: 'tablet' },
  { name: 'Desktop transition (1200px+)', width: 1200, height: 900, type: 'desktop' },
  { name: 'Larger tablet / laptop (1366px+)', width: 1366, height: 1024, type: 'desktop' }
];

async function runAudit() {
  console.log('========================================================');
  console.log(' TABLET HEADER IMAGE 1 STYLE AUDIT SUITE');
  console.log(' Row 1: [ Logo ] (left) ... [ 7 Action Items ] (right)');
  console.log(' Row 2: [ 100% Full-Width Search Bar ]');
  console.log('========================================================\n');

  const server = await startServer();
  const debugPort = 9228;
  const chromeProc = launchChrome(debugPort);
  const browserWsUrl = await waitForCdp(debugPort);
  const browserClient = new CdpClient(browserWsUrl);
  await browserClient.connect();

  const { targetId } = await browserClient.send('Target.createTarget', { url: `http://127.0.0.1:${PORT}/index.html` });
  const pageWsUrl = `ws://127.0.0.1:${debugPort}/devtools/page/${targetId}`;
  const pageClient = new CdpClient(pageWsUrl);
  await pageClient.connect();

  await pageClient.send('Page.enable');
  await pageClient.send('DOM.enable');
  await pageClient.send('Runtime.enable');

  await pageClient.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/index.html` });
  await new Promise(r => setTimeout(r, 2000));

  let passedTests = 0;
  let failedTests = 0;

  function assert(condition, testName, details = '') {
    if (condition) {
      console.log(`  ✅ [PASS] ${testName}`);
      passedTests++;
    } else {
      console.log(`  ❌ [FAIL] ${testName} - ${details}`);
      failedTests++;
    }
  }

  for (const vp of TEST_VIEWPORTS) {
    console.log(`\n--------------------------------------------------------`);
    console.log(` Testing: ${vp.name} (${vp.width} × ${vp.height}) [${vp.type}]`);
    console.log(`--------------------------------------------------------`);

    await pageClient.send('Emulation.setDeviceMetricsOverride', {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: 1,
      mobile: vp.width < 1024
    });

    await new Promise(r => setTimeout(r, 400));

    const evalRes = await pageClient.send('Runtime.evaluate', {
      expression: `
        (() => {
          const w = window.innerWidth;
          const docScrollW = document.documentElement.scrollWidth;
          const bodyScrollW = document.body ? document.body.scrollWidth : 0;
          const maxScrollW = Math.max(docScrollW, bodyScrollW);
          const hasOverflow = maxScrollW > (w + 1);

          const nav = document.getElementById('main-navbar');
          const navRect = nav ? nav.getBoundingClientRect() : null;
          const logoContainer = nav ? nav.querySelector(':scope > div:first-child') : null;
          const logoRect = logoContainer ? logoContainer.getBoundingClientRect() : null;
          const searchContainer = nav ? nav.querySelector('.header-search-container') : null;
          const searchRect = searchContainer ? searchContainer.getBoundingClientRect() : null;
          const actionsContainer = nav ? nav.querySelector('.header-right-nav') : null;
          const actionsRect = actionsContainer ? actionsContainer.getBoundingClientRect() : null;

          // Action items inside .header-right-nav:
          // Order: [ Home, Products, Services, Wishlist, Cart, Theme, Login ]
          const actionItems = actionsContainer ? Array.from(actionsContainer.children).filter(el => {
            const style = window.getComputedStyle(el);
            return style.display !== 'none' && style.visibility !== 'hidden';
          }) : [];

          const itemsData = actionItems.map(el => {
            const r = el.getBoundingClientRect();
            let label = el.textContent.trim().replace(/\\s+/g, ' ');
            if (el.id === 'nav-login-btn') label = 'Login/SignIn';
            else if (el.classList.contains('ezone-theme-toggle-btn')) label = 'Theme';
            return {
              id: el.id || '',
              label: label.slice(0, 20),
              left: Math.round(r.left),
              right: Math.round(r.right),
              top: Math.round(r.top),
              bottom: Math.round(r.bottom),
              width: Math.round(r.width),
              height: Math.round(r.height),
              inBounds: r.left >= 0 && r.right <= (w + 1)
            };
          });

          // Check if Row 1: Logo (left) and Actions (right) are horizontally aligned
          const row1LogoAndActionsAligned = logoRect && actionsRect ? Math.abs(logoRect.top - actionsRect.top) < 25 : false;
          // Check if Actions are to the right of Logo
          const actionsToRightOfLogo = logoRect && actionsRect ? actionsRect.left >= (logoRect.right - 10) : false;

          // Check if Row 2: Search bar is strictly BELOW Row 1 (below Logo and Actions)
          const searchBelowRow1 = searchRect && logoRect && actionsRect ? 
            (searchRect.top >= logoRect.bottom - 10 && searchRect.top >= actionsRect.bottom - 10) : false;

          // Check if Search bar is full-width (spans nearly entire navbar width)
          const navContentWidth = navRect ? (navRect.width - 40) : (w - 60);
          const searchIsFullWidth = searchRect ? (searchRect.width >= navContentWidth - 20) : false;

          // Check if all action items are in a single horizontal row on Row 1
          let actionsSingleRow = true;
          if (itemsData.length > 1) {
            const firstTop = itemsData[0].top;
            for (let i = 1; i < itemsData.length; i++) {
              if (Math.abs(itemsData[i].top - firstTop) > 15) {
                actionsSingleRow = false;
                break;
              }
            }
          }

          // Check monotonic order: each item.left < nextItem.left
          let monotonicOrder = true;
          for (let i = 0; i < itemsData.length - 1; i++) {
            if (itemsData[i].left >= itemsData[i + 1].left) {
              monotonicOrder = false;
              break;
            }
          }

          // Check theme button text is hidden (compact icon button like Image 1)
          const themeBtn = nav ? nav.querySelector('.ezone-theme-toggle-btn') : null;
          const themeTextSpan = themeBtn ? themeBtn.querySelector('.theme-toggle-text') : null;
          const themeTextVisible = themeTextSpan ? window.getComputedStyle(themeTextSpan).display !== 'none' : false;

          // Check all items in bounds
          const allItemsInBounds = itemsData.every(it => it.inBounds);

          return {
            w,
            maxScrollW,
            hasOverflow,
            row1LogoAndActionsAligned,
            actionsToRightOfLogo,
            searchBelowRow1,
            searchIsFullWidth,
            searchWidth: searchRect ? Math.round(searchRect.width) : 0,
            actionsSingleRow,
            monotonicOrder,
            themeTextVisible,
            allItemsInBounds,
            itemsCount: itemsData.length,
            itemsData,
            logoRect: logoRect ? { left: Math.round(logoRect.left), right: Math.round(logoRect.right), top: Math.round(logoRect.top), bottom: Math.round(logoRect.bottom) } : null,
            searchRect: searchRect ? { left: Math.round(searchRect.left), right: Math.round(searchRect.right), top: Math.round(searchRect.top), width: Math.round(searchRect.width) } : null,
            actionsRect: actionsRect ? { left: Math.round(actionsRect.left), right: Math.round(actionsRect.right), top: Math.round(actionsRect.top), bottom: Math.round(actionsRect.bottom) } : null
          };
        })()
      `,
      returnByValue: true,
      awaitPromise: true
    });

    const data = evalRes.result.value;

    assert(!data.hasOverflow, 'Zero horizontal overflow', `scrollWidth=${data.maxScrollW} > innerWidth=${data.w}`);

    if (vp.type === 'tablet') {
      assert(data.row1LogoAndActionsAligned, 'Row 1: Logo & Actions aligned on same row', 
        `Logo top: ${data.logoRect?.top}, Actions top: ${data.actionsRect?.top}`);
      assert(data.actionsToRightOfLogo, 'Row 1: Actions positioned to the right of Logo', 
        `Logo right: ${data.logoRect?.right}, Actions left: ${data.actionsRect?.left}`);
      assert(data.searchBelowRow1, 'Row 2: Search bar positioned below Row 1', 
        `Logo bottom: ${data.logoRect?.bottom}, Actions bottom: ${data.actionsRect?.bottom}, Search top: ${data.searchRect?.top}`);
      assert(data.searchIsFullWidth, 'Row 2: Search bar is 100% full-width across navbar', 
        `Search width: ${data.searchWidth}px, Viewport width: ${data.w}px`);
      assert(data.itemsCount === 7, 'Row 1: All 7 header options present', `Found: ${data.itemsCount}`);
      assert(data.actionsSingleRow, 'Row 1: All options in single row without wrapping', 
        JSON.stringify(data.itemsData.map(i => ({ label: i.label, top: i.top }))));
      assert(data.monotonicOrder, 'Row 1: Strict order (Home->Products->Services->Wishlist->Cart->Theme->Login)', 
        JSON.stringify(data.itemsData.map(i => ({ label: i.label, left: i.left }))));
      assert(!data.themeTextVisible, 'Theme toggle is compact icon-only (like Image 1)');
      assert(data.allItemsInBounds, 'Row 1: All options 100% within viewport bounds (no clipping)', 
        JSON.stringify(data.itemsData.filter(i => !i.inBounds)));
    } else if (vp.type === 'desktop') {
      assert(data.itemsCount === 7, 'Desktop: All 7 nav items visible');
      assert(data.allItemsInBounds, 'Desktop: All items within viewport');
    }
  }

  pageClient.close();
  browserClient.close();
  chromeProc.kill();
  server.close();
  try { fs.rmSync(TEMP_PROFILE, { recursive: true, force: true }); } catch (e) {}

  console.log(`\n========================================================`);
  console.log(` FINAL AUDIT RESULT: ${passedTests} PASSED, ${failedTests} FAILED`);
  console.log(`========================================================`);

  if (failedTests > 0) process.exit(1);
}

runAudit().catch(err => {
  console.error('Audit failed with error:', err);
  process.exit(1);
});
