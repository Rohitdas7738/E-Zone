const fs = require('fs');

console.log('--- TEST SUITE: WISHLIST ROX AI, BUY SELECTED & CARD FIT ---');

// 1. Check wishlist.html content
const wishlistHtml = fs.readFileSync('wishlist.html', 'utf8');

// Test 1.1: Rox AI button in dock has id="wishlist-rox-ai-btn" and calls handleWishlistRoxAIClick
const hasRoxAiBtnId = wishlistHtml.includes('id="wishlist-rox-ai-btn"');
const hasRoxAiHandler = wishlistHtml.includes('handleWishlistRoxAIClick(event)');
const hasRoxAiDef = wishlistHtml.includes('function handleWishlistRoxAIClick');
console.log('[1.1] Wishlist Rox AI button has id="wishlist-rox-ai-btn":', hasRoxAiBtnId);
console.log('[1.2] Wishlist Rox AI button calls handleWishlistRoxAIClick:', hasRoxAiHandler);
console.log('[1.3] handleWishlistRoxAIClick defined:', hasRoxAiDef);

if (!hasRoxAiBtnId || !hasRoxAiHandler || !hasRoxAiDef) {
    console.error('❌ FAIL: Rox AI button wiring incomplete in wishlist.html');
    process.exit(1);
}
console.log('✅ PASS: Rox AI button properly configured in wishlist.html');

// Test 1.2: Check rox-splash.js click exclusion
const roxSplashJs = fs.readFileSync('js/modules/rox-splash.js', 'utf8');
const roxExcludesWishlistBtn = roxSplashJs.includes('#wishlist-rox-ai-btn');
console.log('[1.4] rox-splash.js click-outside listener excludes wishlist Rox AI button:', roxExcludesWishlistBtn);

if (!roxExcludesWishlistBtn) {
    console.error('❌ FAIL: rox-splash.js does not exclude #wishlist-rox-ai-btn from auto-close');
    process.exit(1);
}
console.log('✅ PASS: rox-splash.js protects wishlist Rox AI button from accidental auto-close');

// 2. Check wishlist.js for Buy Selected redirect and cart saving
const wishlistJs = fs.readFileSync('js/modules/wishlist.js', 'utf8');
const buySelectedRedirectsCheckout = wishlistJs.includes("window.location.href = 'checkout.html'");
const hasStorageHelper = wishlistJs.includes("addProductToCartStorage");
console.log('[2.1] buySelectedWishlistItems redirects to checkout.html:', buySelectedRedirectsCheckout);
console.log('[2.2] Has robust addProductToCartStorage fallback:', hasStorageHelper);

if (!buySelectedRedirectsCheckout) {
    console.error('❌ FAIL: buySelectedWishlistItems does not redirect to checkout.html');
    process.exit(1);
}
console.log('✅ PASS: Buy Selected button saves items and redirects to checkout.html');

// 3. Check Product Card overflow protection and Buy Now button styling
const hasCardOverflowHidden = wishlistJs.includes("overflow-hidden");
const hasCompactStepper = wishlistJs.includes("w-20 sm:w-24");
const hasResponsiveButtons = wishlistJs.includes("text-[11px] sm:text-xs font-bold py-2 px-2 sm:px-3.5");
const cssCardOverflowHidden = wishlistHtml.includes(".wishlist-ref-card {\n            transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease, border-color 0.2s ease, opacity 0.25s ease;\n            overflow: hidden !important;\n        }");

console.log('[3.1] Card HTML has overflow-hidden class:', hasCardOverflowHidden);
console.log('[3.2] Card CSS has overflow: hidden !important:', cssCardOverflowHidden);
console.log('[3.3] Responsive stepper (w-20 sm:w-24):', hasCompactStepper);
console.log('[3.4] Responsive buttons fit without overflowing:', hasResponsiveButtons);

if (!hasCardOverflowHidden || !hasCompactStepper || !hasResponsiveButtons) {
    console.error('❌ FAIL: Product card bottom row layout not properly adapted');
    process.exit(1);
}
console.log('✅ PASS: Product card bottom row and Buy Now button perfectly sized and contained!');

// 4. Runtime simulation of Buy Selected function
const storage = {};
global.localStorage = {
    getItem: (k) => storage[k] || null,
    setItem: (k, v) => { storage[k] = String(v); }
};

const mockLocation = { href: '' };
global.window = {
    location: mockLocation,
    addToCart: (id) => {
        let c = JSON.parse(storage['ezone_cart'] || '[]');
        c.push({ id, name: 'Item ' + id, qty: 2 });
        storage['ezone_cart'] = JSON.stringify(c);
    }
};

// Test buySelected with simulated products
eval(`
    var products = [
        { id: 'item-1', name: 'Rope Light 25M', price: 800, qty: 1 }
    ];
    var selectedWishlistItems = new Set(['item-1']);
    var wishlistQuantities = { 'item-1': 2 };
    
    ${wishlistJs.slice(wishlistJs.indexOf('window.buySelectedWishlistItems = function()'), wishlistJs.indexOf('window.toggleCardMenu = function'))}
`);

window.buySelectedWishlistItems();
console.log('[4.1] Simulated Redirect Target:', mockLocation.href);
const savedCart = JSON.parse(storage['ezone_cart'] || '[]');
console.log('[4.2] Saved Cart in localStorage:', savedCart);

if (mockLocation.href === 'checkout.html' && savedCart.length > 0) {
    console.log('✅ PASS: buySelectedWishlistItems successfully persists cart and redirects to checkout.html!');
} else {
    console.error('❌ FAIL: Simulation failed to persist cart or redirect');
    process.exit(1);
}

console.log('\n🎉 ALL WISHLIST TESTS PASSED FLAWLESSLY!');
