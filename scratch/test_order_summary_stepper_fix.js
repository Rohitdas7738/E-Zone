const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('=== TEST SUITE: ORDER SUMMARY SINGLE SECTION & STEPPER MIGRATION ===\n');

const checkoutHtml = fs.readFileSync(path.join(__dirname, '..', 'checkout.html'), 'utf8');

// TEST 1: Static HTML verification
console.log('--- TEST 1: Static HTML Verification ---');
if (checkoutHtml.includes('<!-- Left: List of Cart Items -->')) {
    throw new Error('FAIL: Old duplicate left column comment still exists in checkout.html!');
}

const summarySectionIdx = checkoutHtml.indexOf('<!-- SECTION 2: ORDER SUMMARY & PRODUCT DETAILS -->');
const nextSectionIdx = checkoutHtml.indexOf('<!-- MAIN CTA BUTTON: CONFIRM ORDER ON WHATSAPP');
const section2Html = checkoutHtml.substring(summarySectionIdx, nextSectionIdx);

// Check that cart-items-container is hidden
if (!section2Html.includes('<div id="cart-items-container" class="hidden"></div>')) {
    throw new Error('FAIL: Expected hidden cart-items-container in section 2!');
}

// Check that summary-products-list has the steppers and remove buttons
if (!section2Html.includes('changeCartItemQty(0, -1)') || !section2Html.includes('changeCartItemQty(0, 1)')) {
    throw new Error('FAIL: summary-products-list missing changeCartItemQty buttons in initial HTML!');
}
if (!section2Html.includes('removeFromCart(0)')) {
    throw new Error('FAIL: summary-products-list missing removeFromCart button in initial HTML!');
}

console.log('✅ PASS: Section 2 now has ONLY ONE unified container, duplicate cards removed!');
console.log('✅ PASS: Pre-rendered Order Items contain stepper and delete buttons!');

// TEST 2: Runtime verification in Node sandbox
console.log('\n--- TEST 2: Runtime Dynamic Rendering with Realistic Cart ---');

const domElements = {
    'cart-items-container': { innerHTML: '', classList: { contains: () => true, add: () => {}, remove: () => {} } },
    'summary-products-list': { innerHTML: '' },
    'checkout-nav-cart-count': { innerText: '' },
    'order-summary-items-count-badge': { innerText: '' },
    'summary-preview-count': { innerText: '' },
    'summary-items-total': { innerText: '' },
    'summary-discount': { innerHTML: '', innerText: '' },
    'summary-grand-total': { innerText: '' },
    'summary-total-savings': { innerText: '' },
    'savings-badge-pill': { classList: { contains: () => false, add: () => {}, remove: () => {} } },
    'savings-badge-text': { innerText: '' },
    'accessories-grid-container': { innerHTML: '' }
};

let storeData = {
    'ezone_cart': JSON.stringify([
        {
            id: 'new-rgb-strip-25m',
            name: 'Strip Lights RGB 25 MTR',
            brand: 'JJ ULTRA',
            category: 'LIGHTS AND DECORATIVES LIGHT',
            price: 529,
            originalPrice: 661,
            discountPercent: 20,
            qty: 1,
            selectedVariant: null,
            image: 'product-images/rgb-strip-25m.webp'
        }
    ])
};

const mockLocalStorage = {
    getItem: (k) => storeData[k] || null,
    setItem: (k, v) => { storeData[k] = String(v); },
    removeItem: (k) => { delete storeData[k]; }
};

let sessionData = {};
const mockSessionStorage = {
    getItem: (k) => sessionData[k] || null,
    setItem: (k, v) => { sessionData[k] = String(v); },
    removeItem: (k) => { delete sessionData[k]; }
};

const sandbox = {
    document: {
        getElementById: (id) => domElements[id] || null,
        querySelectorAll: () => [],
        addEventListener: () => {}
    },
    window: {
        currentLang: 'en',
        addEventListener: () => {}
    },
    localStorage: mockLocalStorage,
    sessionStorage: mockSessionStorage,
    setTimeout: (fn) => fn(),
    console: console,
    Math: Math,
    Number: Number,
    Array: Array,
    String: String,
    JSON: JSON,
    cart: []
};

// Extract scripts from checkout.html
const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
let match;
while ((match = scriptRegex.exec(checkoutHtml)) !== null) {
    const code = match[1];
    if (code.includes('function renderCartPage') && code.includes('function changeCartItemQty')) {
        vm.runInNewContext(code, sandbox);
    }
}

// Call loadCartFromStorage & renderCartPage
sandbox.loadCartFromStorage();
sandbox.renderCartPage();

const renderedItemsHtml = domElements['summary-products-list'].innerHTML;
console.log('Rendered summary list length:', renderedItemsHtml.length);
console.log('cart-items-container innerHTML length:', domElements['cart-items-container'].innerHTML.length);

if (domElements['cart-items-container'].innerHTML.length !== 0) {
    throw new Error('FAIL: Old cart-items-container should be empty!');
}

if (!renderedItemsHtml.includes('Strip Lights RGB 25 MTR')) {
    throw new Error('FAIL: summary-products-list does not contain product title!');
}
if (!renderedItemsHtml.includes('changeCartItemQty(0, -1)') || !renderedItemsHtml.includes('changeCartItemQty(0, 1)')) {
    throw new Error('FAIL: summary-products-list missing stepper buttons!');
}
if (!renderedItemsHtml.includes('removeFromCart(0)')) {
    throw new Error('FAIL: summary-products-list missing delete trash button!');
}
if (!renderedItemsHtml.includes('₹529')) {
    throw new Error('FAIL: summary-products-list missing subtotal ₹529!');
}

console.log('Grand Total:', domElements['summary-grand-total'].innerText);
console.log('✅ PASS: Product rendered inside Order Items with stepper [- 1 +], Subtotal ₹529, and trash button!');

// TEST 3: Quantity increment (+ button)
console.log('\n--- TEST 3: Testing Stepper Increment (+1) ---');
sandbox.changeCartItemQty(0, 1);

console.log('Updated qty in cart:', sandbox.cart[0].qty);
if (sandbox.cart[0].qty !== 2) {
    throw new Error(`FAIL: Expected qty 2, got ${sandbox.cart[0].qty}`);
}
console.log('Updated Grand Total:', domElements['summary-grand-total'].innerText);
if (!domElements['summary-grand-total'].innerText.includes('1,058')) {
    throw new Error(`FAIL: Expected Grand Total ₹1,058/-, got ${domElements['summary-grand-total'].innerText}`);
}
console.log('Updated items list has subtotal ₹1,058?');
if (!domElements['summary-products-list'].innerHTML.includes('1,058')) {
    throw new Error('FAIL: summary-products-list does not reflect updated subtotal ₹1,058!');
}
console.log('✅ PASS: Stepper increment updated quantity to 2 and subtotal to ₹1,058!');

// TEST 4: Quantity decrement (- button)
console.log('\n--- TEST 4: Testing Stepper Decrement (-1) ---');
sandbox.changeCartItemQty(0, -1);
if (sandbox.cart[0].qty !== 1) {
    throw new Error(`FAIL: Expected qty 1, got ${sandbox.cart[0].qty}`);
}
if (!domElements['summary-grand-total'].innerText.includes('529')) {
    throw new Error(`FAIL: Expected Grand Total ₹529/-, got ${domElements['summary-grand-total'].innerText}`);
}
console.log('✅ PASS: Stepper decrement restored quantity to 1 and subtotal to ₹529!');

// TEST 5: Item removal (trash button)
console.log('\n--- TEST 5: Testing Remove Product (Trash Button) ---');
sandbox.removeFromCart(0);

if (sandbox.cart.length !== 0) {
    throw new Error(`FAIL: Expected cart length 0, got ${sandbox.cart.length}`);
}

const emptyListHtml = domElements['summary-products-list'].innerHTML;
if (!emptyListHtml.includes('Your Shopping Cart is Empty') || !emptyListHtml.includes('Browse Store')) {
    throw new Error('FAIL: Empty cart state missing in summary-products-list!');
}

console.log('Grand Total when empty:', domElements['summary-grand-total'].innerText);
if (!domElements['summary-grand-total'].innerText.includes('₹0')) {
    throw new Error('FAIL: Grand total should be ₹0/- when empty!');
}
console.log('✅ PASS: Removing item transitions cleanly to empty cart message with Browse Store button!');

console.log('\n======================================================');
console.log('🎉 ALL ORDER SUMMARY TESTS PASSED 100% SUCCESSFULLY!');
console.log('======================================================');
