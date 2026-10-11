const fs = require('fs');
const vm = require('vm');

console.log('=== TESTING CART.HTML RENDERING WITH SAVED CART ITEM ===');

// Setup mock DOM for cart.html
const elements = {
    'cart-page-items-list': { innerHTML: '' },
    'cart-page-empty': { classList: { add: () => {}, remove: () => {}, contains: () => false } },
    'cart-header-actions': { classList: { add: () => {}, remove: () => {} } },
    'cart-header-count-badge': { innerText: '' },
    'cart-summary-sidebar': { classList: { add: () => {}, remove: () => {} } },
    'cart-total-mrp': { innerText: '' },
    'cart-total-discount': { innerText: '' },
    'cart-grand-total': { innerText: '' },
    'cart-proceed-checkout-btn': { classList: { add: () => {}, remove: () => {} } },
    'recently-viewed-grid': { innerHTML: '' }
};

const mockLocalStorage = {
    'ezone_cart': JSON.stringify([
        {
            id: 'new-cob-light',
            name: 'Philips 7W COB Focus Light',
            brand: 'Philips',
            price: 249,
            qty: 1
        }
    ])
};

global.localStorage = {
    getItem: (k) => mockLocalStorage[k] || null,
    setItem: (k, v) => { mockLocalStorage[k] = String(v); },
    removeItem: (k) => { delete mockLocalStorage[k]; }
};
global.sessionStorage = {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {}
};

global.window = {
    localStorage: global.localStorage,
    sessionStorage: global.sessionStorage,
    addEventListener: () => {},
    location: { href: 'cart.html' }
};

global.document = {
    addEventListener: (event, cb) => {
        if (event === 'DOMContentLoaded') global.domReadyCb = cb;
    },
    getElementById: (id) => elements[id] || null,
    querySelector: () => null,
    querySelectorAll: () => []
};

// Load data and modules in order as in cart.html
const localesCode = fs.readFileSync('js/data/locales.js', 'utf8');
vm.runInThisContext(localesCode);

const productsCode = fs.readFileSync('js/data/products.js', 'utf8');
const loadedProds = eval(productsCode + '; originalProducts;');
global.products = loadedProds;
global.originalProducts = loadedProds;
window.products = loadedProds;
window.originalProducts = loadedProds;

const stateCode = fs.readFileSync('js/modules/state.js', 'utf8');
vm.runInThisContext(stateCode);

const cartCode = fs.readFileSync('js/modules/cart.js', 'utf8');
vm.runInThisContext(cartCode);

// Extract inline script from cart.html
const cartHtml = fs.readFileSync('cart.html', 'utf8');
const scriptMatch = cartHtml.match(/<!-- Cart Page Specific Controller -->\s*<script>([\s\S]*?)<\/script>/i);
if (!scriptMatch) {
    console.error('Could not find script in cart.html');
    process.exit(1);
}

// Run the exact script from cart.html directly
vm.runInThisContext(scriptMatch[1]);

// Trigger DOMContentLoaded
if (global.domReadyCb) {
    global.domReadyCb();
}

console.log('Cart Items List HTML length:', elements['cart-page-items-list'].innerHTML.length);
console.log('Cart Header Badge:', elements['cart-header-count-badge'].innerText);
console.log('Grand Total Text:', elements['cart-grand-total'].innerText);
console.log('Total Discount Text:', elements['cart-total-discount'].innerText);

if (elements['cart-page-items-list'].innerHTML.includes('Philips 7W COB Focus Light')) {
    console.log('SUCCESS: Product rendered inside cart.html successfully!');
} else {
    console.error('FAILURE: Product was NOT rendered in cart.html!');
}
