const fs = require('fs');
const assert = require('assert');

console.log('=== TEST SUITE: VERIFY AI BUTTON PLACEMENT & SPECS BUTTON FIX ===\n');

// 1. Verify product.html
const productHtml = fs.readFileSync('product.html', 'utf8');

// Check that floating widget is restored and positioned matching reference picture
assert(!productHtml.includes('id="detail-card-rox-ai-btn"'), 'FAIL: #detail-card-rox-ai-btn should be removed');
assert(productHtml.includes('id="detail-wishlist-btn"'), 'FAIL: #detail-wishlist-btn missing in product.html');
assert(productHtml.includes('right: 20px !important') && productHtml.includes('bottom: 24px !important'), 'FAIL: Desktop position not updated');
console.log('✔ [1/6] product.html restored floating AI widget positioned matching reference picture on desktop');

assert(productHtml.includes('right: 12px !important') && productHtml.includes('76px'), 'FAIL: Mobile position not updated');
console.log('✔ [2/6] product.html positions floating widget right above Buy Now button on mobile');

// 2. Verify modern-ui.css and roxx-ai.css
const modernCss = fs.readFileSync('css/modern-ui.css', 'utf8');
const roxxCss = fs.readFileSync('css/roxx-ai.css', 'utf8');

assert(modernCss.includes('right: 20px !important') && modernCss.includes('bottom: 24px !important'), 'FAIL: modern-ui.css position missing');
assert(roxxCss.includes('right: 20px !important') && roxxCss.includes('bottom: 24px !important'), 'FAIL: roxx-ai.css position missing');
assert(roxxCss.includes('.roxx-is-dragging'), 'FAIL: roxx-ai.css missing dragging class');
console.log('✔ [3/6] modern-ui.css and roxx-ai.css correctly configure floating position and dragging styles');

// 3. Verify rox-splash.js draggable implementation
const roxJs = fs.readFileSync('js/modules/rox-splash.js', 'utf8');
assert(roxJs.includes('initDraggableRoxWidget'), 'FAIL: initDraggableRoxWidget missing in rox-splash.js');
assert(roxJs.includes('setPointerCapture'), 'FAIL: setPointerCapture missing in rox-splash.js');
assert(roxJs.includes('_justDragged'), 'FAIL: _justDragged missing in rox-splash.js');
console.log('✔ [4/6] rox-splash.js implements full PointerEvents movable draggable widget');

// 4. Verify Specs navigation
assert(roxJs.includes('window.openRoxProductFromChat = function(productId, event)'), 'FAIL: openRoxProductFromChat missing');
assert(roxJs.includes("window.location.href = 'product.html?id=' + encodeURIComponent(productId)"), 'FAIL: openRoxProductFromChat does not navigate to product.html?id=');
console.log('✔ [5/6] rox-splash.js correctly maintains Specs button navigation');

// 5. Test openRoxProductFromChat logic in a simulated browser context
let navigatedUrl = null;
global.window = {
  location: { href: 'http://localhost/rox-ai.html' }
};
global.document = {
  getElementById: (id) => null
};
global.encodeURIComponent = encodeURIComponent;

// Eval the function definition
const fnCode = roxJs.match(/window\.openRoxProductFromChat\s*=\s*function[\s\S]*?^    \};/m);
assert(fnCode, 'Could not extract openRoxProductFromChat code');
eval(fnCode[0]);

// Simulate clicking Specs button with product id
window.openRoxProductFromChat('orient-table-fan-copper');
assert.strictEqual(window.location.href, 'product.html?id=orient-table-fan-copper', 'FAIL: Specs button did not navigate to expected product URL');
console.log('✔ [6/6] Simulated Specs button click successfully navigates to product.html?id=orient-table-fan-copper');

console.log('\n🎉 ALL VERIFICATION TESTS PASSED SUCCESSFULLY!');
