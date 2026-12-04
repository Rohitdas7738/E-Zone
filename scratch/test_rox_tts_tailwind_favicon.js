const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const BASE_DIR = path.resolve(__dirname, '..');
const PORT = 3343;
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const TEMP_PROFILE = path.resolve(__dirname, 'chrome-temp-profile-rox-tts');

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

const apiHandler = require('../api/ezone-api');

function startServer() {
  const server = http.createServer((req, res) => {
    const reqPath = decodeURI(req.url.split('?')[0]);
    if (reqPath.startsWith('/api/') && reqPath !== '/api/rox-chat') {
      return apiHandler(req, res);
    }
    if (reqPath === '/api/rox-chat') {
      res.writeHead(503, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Offline fallback mode for deterministic test' }));
      return;
    }
    let target = reqPath === '/' ? '/index.html' : (reqPath === '/rox-ai' ? '/rox-ai.html' : reqPath);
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
    this.events = [];
  }
  connect() {
    return new Promise((resolve, reject) => {
      this.ws = new globalThis.WebSocket(this.wsUrl);
      this.ws.onopen = resolve;
      this.ws.onerror = reject;
      this.ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve: res, reject: rej } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) rej(new Error(msg.error.message));
          else res(msg.result);
        } else if (msg.method) {
          this.events.push(msg);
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
  const debugPort = 9229;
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

    const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
    await cdp.send('Page.enable', {}, sessionId);
    await cdp.send('Runtime.enable', {}, sessionId);
    await cdp.send('Network.enable', {}, sessionId);

    // Instrument speechSynthesis & Audio before navigation
    await cdp.send('Page.addScriptToEvaluateOnNewDocument', {
      source: `
        window.__testAudioUrls = [];
        const OrigAudio = window.Audio;
        window.Audio = function(src) {
          window.__testAudioUrls.push(String(src || ''));
          return new OrigAudio(src);
        };
        window.__testSpoken = [];
        window.__testCancelCount = 0;
        if (window.speechSynthesis) {
          window.speechSynthesis.getVoices = () => [];
          const origSpeak = window.speechSynthesis.speak.bind(window.speechSynthesis);
          window.speechSynthesis.speak = (u) => {
            window.__testSpoken.push({ lang: u.lang, text: u.text, rate: u.rate, pitch: u.pitch });
            try { origSpeak(u); } catch (e) {}
          };
          const origCancel = window.speechSynthesis.cancel.bind(window.speechSynthesis);
          window.speechSynthesis.cancel = () => {
            window.__testCancelCount++;
            try { origCancel(); } catch (e) {}
          };
        }
      `
    }, sessionId);

    await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/rox-ai` }, sessionId);
    await new Promise(r => setTimeout(r, 2500));

    // Check network events
    const netRequests = cdp.events.filter(e => e.method === 'Network.requestWillBeSent').map(e => e.params.request.url);
    const netResponses = cdp.events.filter(e => e.method === 'Network.responseReceived').map(e => ({ url: e.params.response.url, status: e.params.response.status }));
    const exceptions = cdp.events.filter(e => e.method === 'Runtime.exceptionThrown');

    assert(exceptions.length === 0, `Zero JS exceptions on /rox-ai (got ${exceptions.length})`);

    const twResp = netResponses.find(r => r.url.includes('/css/rox-tailwind.css'));
    assert(twResp && twResp.status === 200, `css/rox-tailwind.css loaded with HTTP 200 (got ${twResp ? twResp.status : 'missing'})`);

    const favCheck = await cdp.send('Runtime.evaluate', {
      expression: `(async () => {
        const el = document.querySelector('link[rel="icon"]');
        const href = el ? el.getAttribute('href') : '';
        const r = href ? await fetch(href) : null;
        return { href, status: r ? r.status : 0 };
      })()`,
      awaitPromise: true,
      returnByValue: true
    }, sessionId);
    assert(favCheck.result.value.href === 'images/favicon.webp' && favCheck.result.value.status === 200,
      `Favicon link is images/favicon.webp and returns HTTP 200 (got ${JSON.stringify(favCheck.result.value)})`);

    assert(!netRequests.some(u => u.includes('cdn.tailwindcss.com')), 'No request to cdn.tailwindcss.com');
    assert(!netRequests.some(u => u.includes('translate.google.com/translate_tts')), 'No request to translate.google.com/translate_tts on load');
    assert(!netRequests.some(u => u.endsWith('/favicon.ico')), 'No request to missing favicon.ico');

    const local404s = netResponses.filter(r => r.url.startsWith(`http://127.0.0.1:${PORT}`) && r.status === 404);
    assert(local404s.length === 0, `Zero local 404 responses (got ${local404s.map(x => x.url).join(', ')})`);

    // Switch to Bengali, query Philips product, test Listen & Stop
    const voiceTest = await cdp.send('Runtime.evaluate', {
      expression: `(async () => {
        const bnBtn = document.getElementById('roxx-chip-bn');
        if (bnBtn) bnBtn.click();
        await new Promise(r => setTimeout(r, 150));
        await window.processRoxxQuery('philips-smart-led-bulb');
        await new Promise(r => setTimeout(r, 600));
        const listenBtns = Array.from(document.querySelectorAll('.roxx-listen-btn'));
        const lastListen = listenBtns[listenBtns.length - 1];
        if (!lastListen) return { error: 'No listen button found' };

        lastListen.click();
        await new Promise(r => setTimeout(r, 150));
        const activeAfterListen = lastListen.classList.contains('roxx-listen-active');
        const labelAfterListen = (lastListen.querySelector('span') || {}).textContent;
        const cancelBeforeStop = window.__testCancelCount;

        lastListen.click();
        await new Promise(r => setTimeout(r, 100));
        const activeAfterStop = lastListen.classList.contains('roxx-listen-active');
        const labelAfterStop = (lastListen.querySelector('span') || {}).textContent;

        return {
          spoken: window.__testSpoken,
          audioUrls: window.__testAudioUrls,
          activeAfterListen,
          labelAfterListen,
          activeAfterStop,
          labelAfterStop,
          cancelAfterStop: window.__testCancelCount > cancelBeforeStop
        };
      })()`,
      awaitPromise: true,
      returnByValue: true
    }, sessionId);

    const vt = voiceTest.result.value;
    assert(!vt.error, `Listen button found (${vt.error || 'ok'})`);
    assert(Array.isArray(vt.audioUrls) && vt.audioUrls.length === 0, `Zero Audio() calls to Google TTS (got ${JSON.stringify(vt.audioUrls)})`);
    assert(vt.spoken.some(s => s.lang === 'bn-IN' && Math.abs(s.rate - 0.88) < 0.01), `Native SpeechSynthesisUtterance called with lang="bn-IN" and rate≈0.88 (got ${JSON.stringify(vt.spoken)})`);
    assert(vt.activeAfterListen && vt.labelAfterListen === 'Stop', `Listen button switches to Stop state`);
    assert(!vt.activeAfterStop && vt.labelAfterStop === 'Listen' && vt.cancelAfterStop, `Stop button cancels speechSynthesis and resets to Listen`);

    // Quick action & chat input check
    const quickRes = await cdp.send('Runtime.evaluate', {
      expression: `(async () => {
        const chip = document.querySelector('.roxx-chip[data-query="Latest Offers"]');
        if (chip) chip.click();
        await new Promise(r => setTimeout(r, 500));
        const cards = document.querySelectorAll('.roxx-product-card-preview').length;
        return { hasChip: !!chip, cards };
      })()`,
      awaitPromise: true,
      returnByValue: true
    }, sessionId);
    assert(quickRes.result.value.hasChip && quickRes.result.value.cards > 0, 'Quick action Latest Offers works');

    // Light & Dark mode + Responsive overflow check
    const viewports = [
      { name: 'Desktop', width: 1280, height: 800, mobile: false },
      { name: 'TabletLandscape', width: 1024, height: 768, mobile: false },
      { name: 'TabletPortrait', width: 768, height: 1024, mobile: false },
      { name: 'Mobile', width: 375, height: 667, mobile: true }
    ];
    for (const theme of ['light', 'dark']) {
      await cdp.send('Runtime.evaluate', {
        expression: `if ('${theme}' === 'dark') document.documentElement.classList.add('dark'); else document.documentElement.classList.remove('dark');`
      }, sessionId);
      for (const vp of viewports) {
        await cdp.send('Emulation.setDeviceMetricsOverride', {
          width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.mobile
        }, sessionId);
        await new Promise(r => setTimeout(r, 150));
        const ov = await cdp.send('Runtime.evaluate', {
          expression: `({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`,
          returnByValue: true
        }, sessionId);
        const { sw, iw } = ov.result.value;
        assert(sw <= iw, `[${theme}/${vp.name}] No horizontal overflow (${sw} <= ${iw})`);
      }
    }

    console.log(`Passes: ${passes.length}`);
    passes.forEach(p => console.log('  ✅', p));
    if (failures.length > 0) {
      console.error(`Failures (${failures.length}):`);
      failures.forEach(f => console.error('  ❌', f));
      process.exitCode = 1;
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
