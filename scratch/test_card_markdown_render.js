const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

console.log('--- TESTING PRODUCT CARD MARKDOWN RENDERING ---');

const sandbox = {
  window: { localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} }, location: { pathname: '/' }, addEventListener: () => {} },
  document: { getElementById: () => null, createElement: () => ({ classList: { add: () => {} }, appendChild: () => {} }), addEventListener: () => {} },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  setTimeout: setTimeout,
  clearTimeout: clearTimeout,
  console: console,
  products: [
    {
      id: 'rgb-controller-series',
      name: 'RGB Controller with IR Remote (12V-24V)',
      brand: 'JJ ULTRA',
      category: 'LIGHTS AND DECORATIVES LIGHT',
      price: 149,
      discountPercent: 40
    }
  ]
};

vm.createContext(sandbox);

const scriptPath = path.join(__dirname, '..', 'js', 'modules', 'rox-splash.js');
const scriptCode = fs.readFileSync(scriptPath, 'utf8');

// Expose formatMarkdownToHtml for test
const augmentedCode = scriptCode.replace(
  'function formatMarkdownToHtml',
  'window.formatMarkdownToHtml = formatMarkdownToHtml; function formatMarkdownToHtml'
);

vm.runInContext(augmentedCode, sandbox);

// TEST 1: Tag preceded by bullet on separate line
const md1 = `• **RGB Controller** – Controls the RGB strip lights (compatible with the 25m RGB strip).
Price: **₹149**

[[PRODUCT:rgb-controller-series]]`;

const html1 = sandbox.window.formatMarkdownToHtml(md1);
assert.ok(html1.includes('roxx-product-card-preview'), 'Should contain roxx-product-card-preview');
assert.ok(html1.includes('JJ ULTRA'), 'Should contain brand JJ ULTRA');
assert.ok(html1.includes('LIGHTS AND DECORATIVES LIGHT'), 'Should contain category');
assert.ok(html1.includes('₹149'), 'Should contain price');
assert.ok(html1.includes('40% OFF'), 'Should contain discount');
assert.ok(!html1.includes('<li><div class="roxx-product-card-preview'), 'Product card should not be trapped inside an <li> tag');
console.log('✅ TEST 1 PASSED: Standalone product tag rendered cleanly outside list.');

// TEST 2: Tag on a bullet line
const md2 = `Recommended items:
• High quality strip lights
• [[PRODUCT:rgb-controller-series]]
• 25m RGB roll`;

const html2 = sandbox.window.formatMarkdownToHtml(md2);
assert.ok(html2.includes('roxx-product-card-preview'), 'Should contain product card');
assert.ok(!html2.includes('<li><div class="roxx-product-card-preview'), 'Product card on bullet line must be hoisted out of <li>');
console.log('✅ TEST 2 PASSED: Bullet product tag extracted and rendered outside <li> tag.');

// TEST 3: Inline product tag at end of text
const md3 = `Get this controller now: [[PRODUCT:rgb-controller-series]]`;
const html3 = sandbox.window.formatMarkdownToHtml(md3);
assert.ok(html3.includes('roxx-product-card-preview'), 'Should contain product card');
console.log('✅ TEST 3 PASSED: Inline product tag rendered successfully.');

console.log('\n🎉 ALL MARKDOWN PRODUCT CARD TESTS PASSED! 🎉\n');
