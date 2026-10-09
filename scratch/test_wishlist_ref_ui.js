const fs = require('fs');
const http = require('http');
const vm = require('vm');

console.log('=== TESTING WISHLIST REFERENCE UI IMPLEMENTATION ===');

// 1. Check wishlist.html
const html = fs.readFileSync('wishlist.html', 'utf8');
console.log('wishlist.html file size:', html.length, 'bytes');

const requiredTokens = [
  'E-ZONE ELECTRIC',
  'Powering Your Life',
  'My Wishlist',
  'Save Today',
  'Buy Tomorrow',
  'Trusted Brands',
  'Fast Delivery',
  'Secure Payment',
  'Easy to Buy',
  'id="buy-selected-btn"',
  'Back to Shop',
  'Continue Shopping',
  'id="wishlist-page-container"',
  'id="wishlist-bottom-dock"'
];

for (const token of requiredTokens) {
  if (!html.includes(token)) {
    throw new Error('Missing token in wishlist.html: ' + token);
  }
}
console.log('All required HTML tokens present in wishlist.html!');

// 2. Check wishlist.js
const js = fs.readFileSync('js/modules/wishlist.js', 'utf8');
const context = {
  window: {},
  document: {
    querySelectorAll: () => [],
    getElementById: () => null,
    addEventListener: () => {}
  },
  localStorage: {
    getItem: () => null,
    setItem: () => {}
  }
};
context.window = context;
vm.createContext(context);
vm.runInContext(js, context);

console.log('wishlist.js loaded without error.');
console.log('Functions exposed on window:');
console.log('  renderWishlistPage:     ', typeof context.renderWishlistPage);
console.log('  toggleWishlistSelection:', typeof context.toggleWishlistSelection);
console.log('  changeWishlistQty:      ', typeof context.changeWishlistQty);
console.log('  addWishlistItemToCart:  ', typeof context.addWishlistItemToCart);
console.log('  buyWishlistItemNow:     ', typeof context.buyWishlistItemNow);
console.log('  buySelectedWishlistItems:', typeof context.buySelectedWishlistItems);

// 3. Test HTTP endpoint
http.get('http://localhost:3000/wishlist.html', res => {
  console.log('HTTP GET /wishlist.html status code:', res.statusCode);
  if (res.statusCode === 200) {
    console.log('\n>>> REFERENCE UI INTEGRATION VALIDATION PASSED! <<<');
  } else {
    process.exit(1);
  }
}).on('error', err => {
  console.error('HTTP GET failed:', err);
  process.exit(1);
});
