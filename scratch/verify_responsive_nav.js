const fs = require('fs');
const path = require('path');
const http = require('http');

function fetch(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    }).on('error', reject);
  });
}

async function runVerification() {
  console.log('========================================================');
  console.log(' RESPONSIVE NAVIGATION & NAVBAR REFACTOR VERIFICATION');
  console.log('========================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition, desc) {
    if (condition) {
      console.log(`✅ [PASS] ${desc}`);
      passed++;
    } else {
      console.log(`❌ [FAIL] ${desc}`);
      failed++;
    }
  }

  // 1. Check HTTP response from local server
  const home = await fetch('http://localhost:3000/index.html');
  const cart = await fetch('http://localhost:3000/cart.html');
  const modernCss = await fetch('http://localhost:3000/css/modern-ui.css');

  assert(home.status === 200, 'Home page returns HTTP 200');
  assert(cart.status === 200, 'Cart page returns HTTP 200');
  assert(modernCss.status === 200, 'modern-ui.css returns HTTP 200');

  // 2. Check index.html markup
  assert(home.body.includes('id="mobile-bottom-nav"') && home.body.includes('md:hidden'), 
    'index.html: mobile-bottom-nav has md:hidden class (strictly smartphone only)');
  assert(!home.body.includes('<div id="mobile-bottom-nav" class="xl:hidden'), 
    'index.html: old xl:hidden on mobile-bottom-nav is eliminated');
  assert(home.body.includes('desktop-nav-link-item hidden md:flex'), 
    'index.html: desktop-nav-link-item uses hidden md:flex (visible on desktop/PC/tablets)');

  // 3. Check cart.html markup
  assert(cart.body.includes('id="mobile-bottom-nav"') && cart.body.includes('md:hidden'), 
    'cart.html: mobile-bottom-nav has md:hidden class');
  assert(!cart.body.includes('<div id="mobile-bottom-nav" class="xl:hidden'), 
    'cart.html: old xl:hidden on mobile-bottom-nav is eliminated');

  // 4. Check cart.js logic
  const cartJsPath = path.join(__dirname, '..', 'js', 'modules', 'cart.js');
  const cartJs = fs.readFileSync(cartJsPath, 'utf8');
  assert(cartJs.includes('if (window.innerWidth < 768)'), 
    'cart.js: cart animation checks window.innerWidth < 768 for mobile bottom target');

  // 5. Check CSS rules in modern-ui.css
  const css = modernCss.body;

  // Verify mobile dock is hidden by default and on min-width: 768px
  const defaultHidden = /#mobile-bottom-nav,\s*#mobile-bottom-nav:not\(\.hidden\)\s*\{\s*display:\s*none\s*!important/i.test(css);
  assert(defaultHidden, 'modern-ui.css: #mobile-bottom-nav is display: none !important by default');

  const min768Hidden = /@media\s*\(min-width:\s*768px\)\s*\{[^}]*#mobile-bottom-nav[^}]*display:\s*none\s*!important/i.test(css);
  assert(min768Hidden, 'modern-ui.css: #mobile-bottom-nav is strictly hidden on min-width: 768px (Desktops, PCs, Tablets)');

  const min768ZeroPad = /body:not\(\.checkout-page\)\s*\{\s*padding-bottom:\s*0\s*!important/i.test(css);
  assert(min768ZeroPad, 'modern-ui.css: body has padding-bottom: 0 !important on screens >= 768px');

  const max768MobileDock = /@media\s*\(max-width:\s*767px\)\s*\{[\s\S]*?#mobile-bottom-nav:not\(\.hidden\)\s*\{[\s\S]*?display:\s*flex\s*!important/i.test(css);
  assert(max768MobileDock, 'modern-ui.css: #mobile-bottom-nav is display: flex !important ONLY on max-width: 767px (Smartphones)');

  const min768HeaderLinks = /@media\s*\(min-width:\s*768px\)\s*\{[\s\S]*?#main-navbar\s+\.desktop-nav-link-item\s*\{[\s\S]*?display:\s*flex\s*!important/i.test(css);
  assert(min768HeaderLinks, 'modern-ui.css: desktop navigation links are display: flex !important on screens >= 768px');

  const desktopRoxxPos = /@media\s*\(min-width:\s*768px\)\s*\{[\s\S]*?#roxx-ai-widget[\s\S]*?bottom:\s*24px\s*!important/i.test(css);
  assert(desktopRoxxPos, 'modern-ui.css: Rox AI widget is docked at bottom: 24px on desktop/PC');

  const mobileRoxxPos = /@media\s*\(max-width:\s*767px\)\s*\{[^}]*#roxx-ai-widget\.roxx-pill-mode[^}]*bottom:\s*calc\(75px\s*\+\s*env\(safe-area-inset-bottom/i.test(css);
  assert(mobileRoxxPos, 'modern-ui.css: Rox AI widget floats with safe-area clearance above mobile bottom dock');

  console.log(`\n========================================================`);
  console.log(` RESULTS: ${passed} passed, ${failed} failed`);
  console.log(`========================================================`);

  if (failed > 0) {
    process.exit(1);
  }
}

runVerification().catch(err => {
  console.error('Verification failed with error:', err);
  process.exit(1);
});
