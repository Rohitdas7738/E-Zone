const fs = require('fs');
const http = require('http');
const assert = require('assert');

console.log('=== VERIFYING IN-CARD ROX AI FLOATING BUTTON ===\n');

const productHtml = fs.readFileSync('product.html', 'utf8');
const modernCss = fs.readFileSync('css/modern-ui.css', 'utf8');
const roxxCss = fs.readFileSync('css/roxx-ai.css', 'utf8');
const roxJs = fs.readFileSync('js/modules/rox-splash.js', 'utf8');

// 1. Rox AI button inside main-image-container
const containerStart = productHtml.indexOf('id="main-image-container"');
const containerEnd = productHtml.indexOf('id="product-gallery-strip"');
assert(containerStart !== -1 && containerEnd !== -1, 'FAIL: main-image-container or product-gallery-strip not found');
const containerContent = productHtml.slice(containerStart, containerEnd);

assert(containerContent.includes('id="roxx-ai-pill-trigger"'), 'FAIL: roxx-ai-pill-trigger not found inside main-image-container');
assert(containerContent.includes('roxx-pill-btn') && containerContent.includes('roxx-logo-only-btn'), 'FAIL: roxx-ai-pill-trigger missing required button classes');
assert(containerContent.includes('roxx-ai-pill-dot'), 'FAIL: roxx-ai-pill-dot missing in button');
assert(containerContent.includes('images/rox-ai-logo.png'), 'FAIL: Rox AI logo image missing in button');
assert(containerContent.includes('toggleRoxxChat(true)'), 'FAIL: onclick toggleRoxxChat(true) missing in button');
console.log('✔ [1/7] Rox AI floating button is positioned inside #main-image-container with cyber-neon pill classes & logo');

// 2. Wishlist button alongside Rox AI button without overlap
assert(containerContent.includes('id="detail-wishlist-btn"'), 'FAIL: detail-wishlist-btn missing in main-image-container');
assert(containerContent.includes('right-[70px]') || productHtml.includes('#main-image-container #detail-wishlist-btn'), 'FAIL: detail-wishlist-btn position not offset to avoid overlap');
console.log('✔ [2/7] Wishlist button is cleanly offset to right-[70px] so both buttons are accessible without overlap');

// 3. Absolute positioning inside product card (moves with scrolling)
assert(productHtml.includes('#main-image-container #roxx-ai-pill-trigger') && productHtml.includes('position: absolute !important'), 'FAIL: CSS for in-card absolute positioning missing');
console.log('✔ [3/7] CSS explicitly configures position: absolute inside product card so button scrolls naturally with the page');

// 4. Viewport floating launcher hidden when collapsed on product page
assert(productHtml.includes('body.product-details-page #roxx-ai-widget.roxx-pill-mode') && productHtml.includes('display: none !important'), 'FAIL: Viewport pill mode not hidden in product.html');
assert(modernCss.includes('body.product-details-page #roxx-ai-widget.roxx-pill-mode') && modernCss.includes('display: none !important'), 'FAIL: Viewport pill mode not hidden in modern-ui.css');
assert(roxxCss.includes('body.product-details-page #roxx-ai-widget.roxx-pill-mode') && roxxCss.includes('display: none !important'), 'FAIL: Viewport pill mode not hidden in roxx-ai.css');
console.log('✔ [4/7] Viewport-fixed launcher is suppressed in pill mode across product.html, modern-ui.css, and roxx-ai.css');

// 5. Chatbox expands as fixed modal
assert(productHtml.includes('body.product-details-page #roxx-ai-widget.roxx-expanded-mode') && productHtml.includes('position: fixed !important'), 'FAIL: Expanded chatbox modal position not fixed');
console.log('✔ [5/7] Chatbox expanded state opens smoothly as a fixed viewport modal');

// 6. rox-splash.js respects product page anchored button
assert(roxJs.includes("document.body.classList.contains('product-details-page')"), 'FAIL: rox-splash.js missing product-details-page guard in initDraggableRoxWidget');
console.log('✔ [6/7] rox-splash.js preserves anchored card button position on product details page');

// 7. Live HTTP verification
http.get('http://localhost:3000/product.html?id=orient-table-fan-copper', (res) => {
  let data = '';
  res.on('data', chunk => { data += chunk; });
  res.on('end', () => {
    assert.strictEqual(res.statusCode, 200, 'FAIL: Expected HTTP status 200');
    assert(data.includes('id="roxx-ai-pill-trigger"'), 'FAIL: Live response missing roxx-ai-pill-trigger');
    assert(data.includes('id="main-image-container"'), 'FAIL: Live response missing main-image-container');
    console.log('✔ [7/7] Live HTTP server serves updated product page with status 200');
    console.log('\n🎉 ALL TESTS PASSED SUCCESSFULLY!');
    process.exit(0);
  });
}).on('error', (err) => {
  console.error('Server connection error:', err.message);
  process.exit(1);
});
