const fs = require('fs');
const vm = require('vm');

console.log('=== FULL E2E INTEGRATION TEST: BUY NOW -> CHECKOUT -> CART.HTML ===');

// Setup shared mock browser storage
const storage = {
    ezone_cart: JSON.stringify([
        {
            id: 'artica-switch-1',
            name: 'Artica 1-Way Modular Switch 6A',
            brand: 'Artica',
            price: 45,
            qty: 2,
            selectedVariant: 'White Gold'
        }
    ])
};

const mockLocalStorage = {
    getItem: (k) => storage[k] !== undefined ? storage[k] : null,
    setItem: (k, v) => { storage[k] = String(v); },
    removeItem: (k) => { delete storage[k]; }
};

// 1. Validate cart.html scripts parse cleanly without SyntaxError
console.log('\n--- Step 1: Validating cart.html scripts parse cleanly ---');

const domElements = {
    'cart-page-items-list': { innerHTML: '' },
    'cart-page-empty': { classList: { add: () => {}, remove: () => {} } },
    'cart-header-actions': { classList: { add: () => {}, remove: () => {} } },
    'cart-header-count-badge': { innerText: '' },
    'cart-summary-sidebar': { classList: { add: () => {}, remove: () => {} } },
    'cart-total-mrp': { innerText: '' },
    'cart-total-discount': { innerText: '' },
    'cart-grand-total': { innerText: '' },
    'cart-proceed-checkout-btn': { classList: { add: () => {}, remove: () => {} } },
    'recently-viewed-grid': { innerHTML: '' }
};

const sandbox = {
    console,
    localStorage: mockLocalStorage,
    sessionStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
    window: {
        localStorage: mockLocalStorage,
        sessionStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
        addEventListener: () => {},
        location: { href: 'cart.html' }
    },
    document: {
        addEventListener: (evt, cb) => {
            if (evt === 'DOMContentLoaded') sandbox._domLoaded = cb;
        },
        getElementById: (id) => domElements[id] || null,
        querySelector: () => null,
        querySelectorAll: () => []
    },
    setTimeout,
    clearTimeout
};
sandbox.window.window = sandbox.window;
sandbox.window.document = sandbox.document;
sandbox.global = sandbox;

const context = vm.createContext(sandbox);

// Load files in the exact order cart.html loads them
const localesCode = fs.readFileSync('js/data/locales.js', 'utf8');
vm.runInContext(localesCode, context);

const productsCode = fs.readFileSync('js/data/products.js', 'utf8');
vm.runInContext(productsCode + '; originalProducts;', context);

const stateCode = fs.readFileSync('js/modules/state.js', 'utf8');
vm.runInContext(stateCode, context);

const cartCode = fs.readFileSync('js/modules/cart.js', 'utf8');
vm.runInContext(cartCode, context);

// Extract inline script from cart.html
const cartHtml = fs.readFileSync('cart.html', 'utf8');
const scriptMatch = cartHtml.match(/<!-- Cart Page Specific Controller -->\s*<script>([\s\S]*?)<\/script>/i);
if (!scriptMatch) {
    throw new Error('Could not find cart controller script in cart.html');
}

// Run cart.html controller
try {
    vm.runInContext(scriptMatch[1], context);
    console.log('PASS: cart.html inline controller parsed and executed without errors!');
} catch (e) {
    console.error('FAIL: cart.html controller crashed:', e);
    process.exit(1);
}

// Trigger DOMContentLoaded
if (sandbox._domLoaded) {
    sandbox._domLoaded();
}

console.log('\n--- Step 2: Checking cart.html rendered elements ---');
console.log('Cart Items List length:', domElements['cart-page-items-list'].innerHTML.length);
console.log('Cart Header Badge:', domElements['cart-header-count-badge'].innerText);
console.log('Total MRP:', domElements['cart-total-mrp'].innerText);
console.log('Grand Total:', domElements['cart-grand-total'].innerText);

const renderedHtml = domElements['cart-page-items-list'].innerHTML;
const hasProduct = renderedHtml.includes('Artica 1-Way Modular Switch 6A');
const hasVariant = renderedHtml.includes('White Gold');

console.log('Product rendered in cart.html:', hasProduct);
console.log('Variant rendered in cart.html:', hasVariant);

if (!hasProduct || !hasVariant) {
    throw new Error('FAIL: Item was not properly rendered in cart.html!');
}

// Step 3: Now simulate user pressing "Buy Now" on another product
console.log('\n--- Step 3: Simulating buyProductNow / buyNow for another item ---');
// Call buyNow for new-cob-light
vm.runInContext(`buyNow('new-cob-light')`, context);

const updatedStorage = JSON.parse(mockLocalStorage.getItem('ezone_cart') || '[]');
console.log('Items now in localStorage ezone_cart:', updatedStorage.length);
updatedStorage.forEach((it, idx) => {
    console.log(`  [${idx + 1}] ID: ${it.id} | Name: ${it.name} | Variant: ${it.selectedVariant || 'none'} | Qty: ${it.qty}`);
});

// Step 4: Re-render cart.html with updated storage
console.log('\n--- Step 4: Re-rendering cart.html to ensure live sync ---');
vm.runInContext(`renderCartPage()`, context);

console.log('Cart Header Badge:', domElements['cart-header-count-badge'].innerText);
console.log('Grand Total:', domElements['cart-grand-total'].innerText);

const updatedHtml = domElements['cart-page-items-list'].innerHTML;
const hasCob = updatedHtml.includes('COB Light') || updatedHtml.includes('new-cob-light');
console.log('Both items rendered in cart.html:', hasProduct && hasCob);

if (!hasCob) {
    throw new Error('FAIL: Second item from Buy Now was not rendered in cart.html!');
}

console.log('\n=== ALL FULL E2E INTEGRATION CHECKS PASSED PERFECTLY! ===');
