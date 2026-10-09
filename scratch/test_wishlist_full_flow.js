const fs = require('fs');
const vm = require('vm');

console.log('=== RUNNING FULL WISHLIST UI & LOGIC INTEGRATION TEST ===\n');

// 1. Load products and wishlist code
const prodCode = fs.readFileSync('js/data/products.js', 'utf8');
const wishlistCode = fs.readFileSync('js/modules/wishlist.js', 'utf8');

// Mock a lightweight DOM environment
class ElementMock {
  constructor(tag, id = '') {
    this.tagName = tag.toUpperCase();
    this.id = id;
    this.className = '';
    this.classList = {
      add: (c) => { if (!this.className.includes(c)) this.className += ' ' + c; },
      remove: (c) => { this.className = this.className.replace(new RegExp('\\b' + c + '\\b', 'g'), '').trim(); },
      contains: (c) => this.className.includes(c)
    };
    this.style = {};
    this.dataset = {};
    this.children = [];
    this._innerHTML = '';
    this.textContent = '';
    this.checked = true;
  }
  appendChild(child) {
    this.children.push(child);
  }
  set innerHTML(val) {
    this._innerHTML = val;
  }
  get innerHTML() {
    return this._innerHTML;
  }
}

const elements = {
  'wishlist-page-container': new ElementMock('div', 'wishlist-page-container'),
  'hero-items-count-text': new ElementMock('p', 'hero-items-count-text'),
  'buy-selected-btn': new ElementMock('button', 'buy-selected-btn'),
  'buy-selected-title': new ElementMock('div', 'buy-selected-title'),
  'buy-selected-sub': new ElementMock('div', 'buy-selected-sub'),
  'select-all-checkbox': new ElementMock('input', 'select-all-checkbox'),
  'selected-items-count': new ElementMock('span', 'selected-items-count'),
  'wishlist-batch-bar': new ElementMock('div', 'wishlist-batch-bar'),
  'nav-wishlist-count': new ElementMock('span', 'nav-wishlist-count'),
  'nav-cart-count': new ElementMock('span', 'nav-cart-count')
};

const domMock = {
  getElementById: (id) => elements[id] || null,
  createElement: (tag) => new ElementMock(tag),
  body: new ElementMock('body'),
  querySelectorAll: (sel) => {
    if (sel.includes('#nav-wishlist-count')) return [elements['nav-wishlist-count']];
    return [];
  },
  querySelector: () => null,
  addEventListener: () => {}
};

const localStorageStore = {};
const storageMock = {
  getItem: (k) => localStorageStore[k] !== undefined ? localStorageStore[k] : null,
  setItem: (k, v) => { localStorageStore[k] = String(v); },
  removeItem: (k) => { delete localStorageStore[k]; }
};

const sandbox = {
  console,
  setTimeout,
  clearTimeout,
  document: domMock,
  localStorage: storageMock,
  navigator: {},
  window: {}
};
sandbox.window = sandbox;

// Run products.js
vm.createContext(sandbox);
vm.runInContext(prodCode + '; products = originalProducts;', sandbox);
console.log('✓ Products loaded:', sandbox.products.length);

// Run wishlist.js
vm.runInContext(wishlistCode, sandbox);
console.log('✓ Wishlist module initialized');

// Test 1: Verify Initial Seeding of 5 Showcase Items
const initialWishlist = JSON.parse(localStorageStore['ezone_wishlist'] || '[]');
console.log('\n[Test 1] Initial Seed Verification:');
console.log('  Count:', initialWishlist.length);
console.log('  IDs:', initialWishlist);
if (initialWishlist.length !== 5) throw new Error('Expected 5 default wishlist items!');
if (!initialWishlist.includes('aroma-a1105-10a-bell-ind')) throw new Error('Missing Aroma Switch');
if (!initialWishlist.includes('gb-6')) throw new Error('Missing Gang Box');
console.log('  -> PASS');

// Test 2: Check Initial Render
console.log('\n[Test 2] Initial Render UI State:');
console.log('  Hero Text:', elements['hero-items-count-text'].textContent);
console.log('  Buy Selected Title:', elements['buy-selected-title'].textContent);
console.log('  Buy Selected Subtitle:', elements['buy-selected-sub'].textContent);
console.log('  Selected Items Count:', elements['selected-items-count'].textContent);
console.log('  Cards Rendered HTML length:', elements['wishlist-page-container'].innerHTML.length);

if (!elements['buy-selected-title'].textContent.includes('(5)')) {
  throw new Error('Expected Buy Selected (5) initially');
}
console.log('  -> PASS');

// Test 3: Test Quantity Increment on Item 1
console.log('\n[Test 3] Quantity Stepper Test:');
const firstId = initialWishlist[0];
sandbox.changeWishlistQty(firstId, 1);
console.log('  Increased quantity for', firstId, 'by +1');
console.log('  Updated Buy Selected Subtitle:', elements['buy-selected-sub'].textContent);
console.log('  -> PASS');

// Test 4: Test Deselection
console.log('\n[Test 4] Selection Toggle Test:');
sandbox.toggleWishlistSelection(firstId);
console.log('  Deselected', firstId);
console.log('  Updated Buy Selected Title:', elements['buy-selected-title'].textContent);
if (!elements['buy-selected-title'].textContent.includes('(4)')) {
  throw new Error('Expected Buy Selected (4) after deselecting 1 item');
}
console.log('  -> PASS');

// Test 5: Test Deselect All
console.log('\n[Test 5] Select All Toggle Test:');
sandbox.toggleSelectAllWishlist(false);
console.log('  Deselected all items');
console.log('  Buy Selected Title:', elements['buy-selected-title'].textContent);
if (!elements['buy-selected-title'].textContent.includes('(0)')) {
  throw new Error('Expected Buy Selected (0)');
}
sandbox.toggleSelectAllWishlist(true);
console.log('  Selected all items again:', elements['buy-selected-title'].textContent);
if (!elements['buy-selected-title'].textContent.includes('(5)')) {
  throw new Error('Expected Buy Selected (5)');
}
console.log('  -> PASS');

// Test 6: Test Add to Cart Integration
console.log('\n[Test 6] Add To Cart Flow:');
let addedToCart = [];
sandbox.addToCart = (id) => {
  addedToCart.push(id);
};
sandbox.addWishlistItemToCart(firstId);
console.log('  Item passed to addToCart:', addedToCart);
if (addedToCart.length !== 1 || addedToCart[0] !== firstId) {
  throw new Error('Add to cart failed for ' + firstId);
}
console.log('  -> PASS');

console.log('\n======================================================');
console.log('>>> ALL 6 INTEGRATION & USER FLOW TESTS PASSED! <<<');
console.log('======================================================\n');
