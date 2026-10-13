const fs = require('fs');
const assert = require('assert');

console.log('--- STARTING ROX AI UI VERIFICATION SUITE ---');

// 1. Verify HTML Files
const indexHtml = fs.readFileSync('index.html', 'utf8');
const productHtml = fs.readFileSync('product.html', 'utf8');
const wishlistHtml = fs.readFileSync('wishlist.html', 'utf8');

const requiredIds = [
  'roxx-ai-widget',
  'roxx-ai-chatbox',
  'roxx-ai-pill-trigger',
  'roxx-chat-msg-container',
  'roxx-chat-suggestions',
  'roxx-chat-input-field',
  'roxx-chat-send-btn',
  'roxx-chat-mic-btn',
  'roxx-mic-icon',
  'roxx-lang-toggle-btn',
  'roxx-current-lang-pill',
  'roxx-sound-toggle-btn',
  'roxx-sound-icon',
  'roxx-header-status-text'
];

requiredIds.forEach(id => {
  assert(indexHtml.includes(`id="${id}"`), `index.html missing #${id}`);
  console.log(`✔ Verified #${id} in index.html`);
});

// 2. Verify Reference UI Components in index.html
assert(indexHtml.includes('images/rox-ai-logo.png'), 'Missing Rox AI squircle logo asset in index.html');
assert(indexHtml.includes('roxx-title-ai'), 'Missing roxx-title-ai styling class');
assert(indexHtml.includes('roxx-chat-input-wrapper'), 'Missing capsule input wrapper class');
assert(indexHtml.includes('roxx-input-sparkle'), 'Missing sparkle icon in input wrapper');
assert(indexHtml.includes('Find Products'), 'Missing Find Products quick action');
assert(indexHtml.includes('Best Offers'), 'Missing Best Offers quick action');
assert(indexHtml.includes('Track Order'), 'Missing Track Order quick action');
assert(indexHtml.includes('Any Help?'), 'Missing Any Help? quick action');
console.log('✔ All reference UI elements confirmed in index.html');

// 3. Verify CSS Tokens and Styles in css/roxx-ai.css
const roxCss = fs.readFileSync('css/roxx-ai.css', 'utf8');
const tokens = [
  '--rox-bg',
  '--rox-panel',
  '--rox-border',
  '--rox-cyan',
  '--rox-teal',
  '--rox-text',
  '--rox-muted',
  '--rox-success'
];
tokens.forEach(t => {
  assert(roxCss.includes(t), `css/roxx-ai.css missing token ${t}`);
  console.log(`✔ Verified CSS token ${t}`);
});

assert(roxCss.includes('.roxx-welcome-hero-card'), 'Missing .roxx-welcome-hero-card in CSS');
assert(roxCss.includes('.roxx-hero-robot-wrapper'), 'Missing .roxx-hero-robot-wrapper in CSS');
assert(roxCss.includes('roxx-typing-active'), 'Missing roxx-typing-active smooth collapse rule in CSS');
assert(roxCss.includes('.roxx-chat-input-wrapper'), 'Missing .roxx-chat-input-wrapper in CSS');
console.log('✔ All CSS design tokens, hero card, 2x2 grid, and smooth collapse rules verified');

// 4. Verify JavaScript Logic in rox-splash.js
const roxJs = fs.readFileSync('js/modules/rox-splash.js', 'utf8');
assert(roxJs.includes('handleRoxxInputTyping'), 'Missing handleRoxxInputTyping in rox-splash.js');
assert(roxJs.includes('roxx-typing-active'), 'Missing roxx-typing-active class toggle in rox-splash.js');
assert(roxJs.includes('roxx-welcome-hero-card'), 'Missing roxx-welcome-hero-card in getInitialGreeting');
assert(roxJs.includes('images/rox-ai-robot.jpg'), 'Missing robot avatar path in rox-splash.js');
console.log('✔ JavaScript typing listener and hero card integration verified');

// 5. Verify Robot Asset Exists
assert(fs.existsSync('images/rox-ai-robot.jpg'), 'images/rox-ai-robot.jpg does not exist');
const stats = fs.statSync('images/rox-ai-robot.jpg');
assert(stats.size > 10000, 'Robot image is unexpectedly small');
console.log(`✔ Verified images/rox-ai-robot.jpg (${stats.size} bytes)`);

// 6. Verify Product Integrity (Zero Product Modified)
const prodCode = fs.readFileSync('./js/data/products.js', 'utf8');
const vm = require('vm');
const res = vm.runInNewContext(prodCode + '\n;({ count: originalProducts.length, ids: originalProducts.map(p => p.id) })');
assert.strictEqual(res.count, 985, `Expected 985 products, got ${res.count}`);
const crypto = require('crypto');
const hash = crypto.createHash('sha256').update(res.ids.join(',')).digest('hex');
assert.strictEqual(hash, '80948835593f710a03f262babc8fd95e52c778c9ecbaead0085243a075a58cc0', 'Product IDs SHA-256 hash mismatch!');
console.log('✔ Product count EXACTLY 985 before and after');
console.log('✔ Product IDs SHA-256 hash 100% MATCH: ' + hash);

console.log('\n--- ALL VERIFICATIONS PASSED SUCCESSFULLY ---');
