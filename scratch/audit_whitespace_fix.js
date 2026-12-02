const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const BASE_DIR = path.resolve(__dirname, '..');
const PORT = 3338;
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const TEMP_PROFILE = path.resolve(__dirname, 'chrome-temp-profile-whitespace');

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
  return new Promise((resolve) => server.listen(PORT, '127.0.0.1', () => resolve(server)));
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

const VIEWPORTS = [
  { name: 'Mobile (<768px)', width: 375, height: 667, mode: 'mobile' },
  { name: 'Tablet 768x1024', width: 768, height: 1024, mode: 'tablet' },
  { name: 'Tablet 1024x768', width: 1024, height: 768, mode: 'tablet' },
  { name: 'Tablet 1112x834', width: 1112, height: 834, mode: 'tablet' },
  { name: 'Tablet 1194x834', width: 1194, height: 834, mode: 'tablet' },
  { name: 'PC 1280x800', width: 1280, height: 800, mode: 'pc' },
  { name: 'PC 1366x768', width: 1366, height: 768, mode: 'pc' },
  { name: 'PC 1600x900', width: 1600, height: 900, mode: 'wide-pc' },
  { name: 'PC 1920x1080', width: 1920, height: 1080, mode: 'wide-pc' }
];

async function run() {
  console.log('========================================================');
  console.log(' ROX AI & WISHLIST TABLET/PC WHITESPACE AUDIT');
  console.log('========================================================\n');

  const server = await startServer();
  const debugPort = 9229;
  const chromeProc = launchChrome(debugPort);
  const browserWsUrl = await waitForCdp(debugPort);
  const browserClient = new CdpClient(browserWsUrl);
  await browserClient.connect();

  const { targetId } = await browserClient.send('Target.createTarget', { url: 'about:blank' });
  const pageClient = new CdpClient(`ws://127.0.0.1:${debugPort}/devtools/page/${targetId}`);
  await pageClient.connect();
  await pageClient.send('Page.enable');
  await pageClient.send('DOM.enable');
  await pageClient.send('Runtime.enable');

  let passed = 0;
  let failed = 0;
  function assert(cond, label, details = '') {
    if (cond) {
      console.log(`  ✅ [PASS] ${label}`);
      passed++;
    } else {
      console.log(`  ❌ [FAIL] ${label}${details ? ' — ' + details : ''}`);
      failed++;
    }
  }

  // -------------------------------------------------------
  // PART 1: STANDALONE ROX AI PAGE
  // -------------------------------------------------------
  console.log('--- Auditing /rox-ai.html ---');
  await pageClient.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/rox-ai.html` });
  await new Promise(r => setTimeout(r, 1500));

  for (const vp of VIEWPORTS) {
    console.log(`\n[rox-ai.html] ${vp.name}`);
    await pageClient.send('Emulation.setDeviceMetricsOverride', {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: 1,
      mobile: vp.mode === 'mobile'
    });
    await new Promise(r => setTimeout(r, 300));

    const res = await pageClient.send('Runtime.evaluate', {
      expression: `(() => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const scrollW = document.documentElement.scrollWidth;
        const hdr = document.querySelector('.rox-hdr-inner')?.getBoundingClientRect();
        const main = document.querySelector('.rox-main-chat-container')?.getBoundingClientRect();
        const stream = document.querySelector('.rox-full-stream');
        const streamStyle = stream ? window.getComputedStyle(stream) : null;
        const sugg = document.querySelector('.roxx-chat-suggestions')?.getBoundingClientRect();
        const inputWrap = document.querySelector('.roxx-chat-input-wrapper')?.getBoundingClientRect();
        const inputBar = document.querySelector('.rox-full-input-bar')?.getBoundingClientRect();
        return {
          w, h, scrollW,
          overflowOk: scrollW <= w,
          hdrWidth: hdr ? Math.round(hdr.width) : 0,
          hdrLeft: hdr ? Math.round(hdr.left) : 0,
          hdrRight: hdr ? Math.round(hdr.right) : 0,
          mainWidth: main ? Math.round(main.width) : 0,
          mainLeft: main ? Math.round(main.left) : 0,
          mainRight: main ? Math.round(main.right) : 0,
          suggWidth: sugg ? Math.round(sugg.width) : 0,
          inputWrapWidth: inputWrap ? Math.round(inputWrap.width) : 0,
          inputBarBottomInView: inputBar ? inputBar.bottom <= h + 2 : false,
          streamOverflowY: streamStyle ? streamStyle.overflowY : ''
        };
      })()`,
      returnByValue: true
    });
    const d = res.result.value;

    assert(d.overflowOk, 'No horizontal overflow', `scrollWidth=${d.scrollW}, innerWidth=${d.w}`);
    assert(d.inputBarBottomInView, 'Input bar & suggestions visible within viewport', `w=${d.w}, h=${d.h}`);

    if (vp.mode === 'mobile') {
      assert(d.mainWidth === d.w, 'Mobile (<768px) remains full-bleed', `mainWidth=${d.mainWidth}, w=${d.w}`);
    } else if (vp.mode === 'tablet') {
      assert(d.mainWidth === d.w - 32, 'Tablet has 16px side gutters (width = w - 32)', `mainWidth=${d.mainWidth}, expected=${d.w - 32}`);
      assert(Math.abs(d.hdrLeft - d.mainLeft) <= 2 && Math.abs(d.hdrRight - d.mainRight) <= 2, 'Header & main panel edges align', `hdr=[${d.hdrLeft},${d.hdrRight}], main=[${d.mainLeft},${d.mainRight}]`);
      assert(d.suggWidth >= d.mainWidth * 0.85, 'Suggestions span panel width', `sugg=${d.suggWidth}, main=${d.mainWidth}`);
      assert(d.inputWrapWidth >= d.mainWidth * 0.85, 'Input bar spans panel width', `input=${d.inputWrapWidth}, main=${d.mainWidth}`);
    } else if (vp.mode === 'pc') {
      assert(d.mainWidth === Math.min(d.w - 48, 1440), 'PC expands to calc(100% - 48px) up to 1440px', `mainWidth=${d.mainWidth}`);
      assert(Math.abs(d.hdrLeft - d.mainLeft) <= 2 && Math.abs(d.hdrRight - d.mainRight) <= 2, 'Header & main panel edges align', `hdr=[${d.hdrLeft},${d.hdrRight}], main=[${d.mainLeft},${d.mainRight}]`);
      assert(d.suggWidth >= d.mainWidth * 0.85, 'Suggestions span panel width', `sugg=${d.suggWidth}, main=${d.mainWidth}`);
      assert(d.inputWrapWidth >= d.mainWidth * 0.85, 'Input bar spans panel width', `input=${d.inputWrapWidth}, main=${d.mainWidth}`);
    } else if (vp.mode === 'wide-pc') {
      assert(d.mainWidth === Math.min(d.w - 64, 1600), 'Wide PC (>=1600px) expands up to 1600px', `mainWidth=${d.mainWidth}, expected=${Math.min(d.w - 64, 1600)}`);
      assert(Math.abs(d.hdrLeft - d.mainLeft) <= 2 && Math.abs(d.hdrRight - d.mainRight) <= 2, 'Header & main panel edges align', `hdr=[${d.hdrLeft},${d.hdrRight}], main=[${d.mainLeft},${d.mainRight}]`);
    }
  }

  // Scrollability test with many messages on rox-ai.html at 1280x800
  console.log('\n[rox-ai.html] Scrollability check with long message stream (1280x800)');
  await pageClient.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  const scrollCheck = await pageClient.send('Runtime.evaluate', {
    expression: `(() => {
      const msgBox = document.getElementById('roxx-chat-msg-container');
      for (let i = 0; i < 20; i++) {
        const div = document.createElement('div');
        div.className = 'roxx-msg roxx-bot-msg';
        div.textContent = 'Test message ' + i + ' — checking scroll behavior on Rox AI stream.';
        msgBox.appendChild(div);
      }
      const stream = document.getElementById('rox-full-stream-scroll');
      const inputBar = document.querySelector('.rox-full-input-bar')?.getBoundingClientRect();
      return {
        scrollHeight: stream.scrollHeight,
        clientHeight: stream.clientHeight,
        isScrollable: stream.scrollHeight > stream.clientHeight,
        inputBarVisible: inputBar && inputBar.bottom <= window.innerHeight + 2
      };
    })()`,
    returnByValue: true
  });
  const sc = scrollCheck.result.value;
  assert(sc.isScrollable, 'Stream scrolls when messages overflow', `scrollH=${sc.scrollHeight}, clientH=${sc.clientHeight}`);
  assert(sc.inputBarVisible, 'Input bar remains pinned at bottom when stream overflows');

  // -------------------------------------------------------
  // PART 2: WISHLIST PAGE
  // -------------------------------------------------------
  console.log('\n--- Auditing /wishlist.html ---');
  await pageClient.send('Emulation.setDeviceMetricsOverride', {
    width: 1280,
    height: 800,
    deviceScaleFactor: 1,
    mobile: false
  });
  // Pre-seed auth user & wishlist item so wishlist.html renders its full UI without redirecting
  await pageClient.send('Page.addScriptToEvaluateOnNewDocument', {
    source: `
      localStorage.setItem('ezone_auth_user', JSON.stringify({ uid: 'test-uid', name: 'Test User', email: 'test@example.com' }));
      localStorage.setItem('ezone_wishlist', JSON.stringify(['pritam-pc-series-1way-switch']));
    `
  });
  await pageClient.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/wishlist.html` });
  await new Promise(r => setTimeout(r, 2500));

  for (const vp of VIEWPORTS) {
    console.log(`\n[wishlist.html] ${vp.name}`);
    await pageClient.send('Emulation.setDeviceMetricsOverride', {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: 1,
      mobile: vp.mode === 'mobile'
    });
    await new Promise(r => setTimeout(r, 450));

    const res = await pageClient.send('Runtime.evaluate', {
      expression: `(() => {
        const w = window.innerWidth;
        const scrollW = document.documentElement.scrollWidth;
        const main = document.querySelector('main')?.getBoundingClientRect();
        const hero = document.getElementById('wishlist-hero-card')?.getBoundingClientRect();
        const dockInner = document.querySelector('#wishlist-bottom-dock > div')?.getBoundingClientRect();
        const btns = Array.from(document.querySelectorAll('#wishlist-bottom-dock > div > button')).map(b => Math.round(b.getBoundingClientRect().width));
        return {
          w, scrollW,
          overflowOk: scrollW <= w,
          mainWidth: main ? Math.round(main.width) : 0,
          heroWidth: hero ? Math.round(hero.width) : 0,
          dockInnerWidth: dockInner ? Math.round(dockInner.width) : 0,
          btnWidths: btns
        };
      })()`,
      returnByValue: true
    });
    const d = res.result.value;

    assert(d.overflowOk, 'No horizontal overflow', `scrollWidth=${d.scrollW}, innerWidth=${d.w}`);
    if (vp.mode === 'mobile') {
      assert(d.mainWidth <= 375, 'Mobile (<768px) wishlist unchanged', `mainWidth=${d.mainWidth}`);
    } else if (vp.mode === 'tablet') {
      assert(d.mainWidth === d.w - 32, 'Tablet wishlist main uses calc(100% - 32px)', `mainWidth=${d.mainWidth}, expected=${d.w - 32}`);
      assert(d.dockInnerWidth >= d.w - 40, 'Tablet bottom dock fills available width', `dockInner=${d.dockInnerWidth}`);
      assert(d.btnWidths.length === 2 && Math.abs(d.btnWidths[0] - d.btnWidths[1]) <= 4, 'Bottom dock buttons share width evenly', JSON.stringify(d.btnWidths));
    } else if (vp.mode === 'pc') {
      assert(d.mainWidth === Math.min(d.w - 48, 1440), 'PC wishlist main expands up to 1440px', `mainWidth=${d.mainWidth}`);
      assert(d.dockInnerWidth === Math.min(d.w - 48, 1440), 'PC bottom dock matches main width', `dockInner=${d.dockInnerWidth}`);
      assert(d.btnWidths.length === 2 && Math.abs(d.btnWidths[0] - d.btnWidths[1]) <= 4, 'Bottom dock buttons share width evenly', JSON.stringify(d.btnWidths));
    } else if (vp.mode === 'wide-pc') {
      assert(d.mainWidth === Math.min(d.w - 64, 1600), 'Wide PC wishlist main expands up to 1600px', `mainWidth=${d.mainWidth}`);
      assert(d.dockInnerWidth === Math.min(d.w - 64, 1600), 'Wide PC bottom dock matches main width', `dockInner=${d.dockInnerWidth}`);
    }
  }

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
  console.error('Audit error:', err);
  process.exit(1);
});
