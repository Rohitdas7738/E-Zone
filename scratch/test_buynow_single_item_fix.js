const fs = require('fs');
const vm = require('vm');

console.log('=== TEST SUITE: BUY NOW SINGLE-ITEM CHECKOUT VERIFICATION ===\n');

// Mock localStorage and sessionStorage
const storageLocal = {};
const storageSession = {};

const mockLocalStorage = {
    getItem: (k) => storageLocal[k] !== undefined ? storageLocal[k] : null,
    setItem: (k, v) => { storageLocal[k] = String(v); },
    removeItem: (k) => { delete storageLocal[k]; },
    clear: () => { Object.keys(storageLocal).forEach(k => delete storageLocal[k]); }
};

const mockSessionStorage = {
    getItem: (k) => storageSession[k] !== undefined ? storageSession[k] : null,
    setItem: (k, v) => { storageSession[k] = String(v); },
    removeItem: (k) => { delete storageSession[k]; },
    clear: () => { Object.keys(storageSession).forEach(k => delete storageSession[k]); }
};

// Mock product catalog
const products = [
    {
        id: "artica-switch-1",
        name: "Artica 1-Way Modular Switch 6A",
        brand: "Artica",
        category: "switch and sockets",
        price: 45,
        originalPrice: 65,
        discountPercent: 30,
        image: "product-images/artica-1.webp"
    },
    {
        id: "6a-3pin-top",
        name: "GM 6 Amp 3 Pin Top",
        brand: "GM",
        category: "accesories",
        price: 49,
        originalPrice: 70,
        discountPercent: 30,
        image: "product-images/6a-3pin-top.webp"
    },
    {
        id: "new-cob-light",
        name: "Philips 7W COB Focus Light",
        brand: "Philips",
        category: "lights",
        price: 249,
        originalPrice: 399,
        discountPercent: 38,
        image: "product-images/cob-light.webp"
    },
    {
        id: "jj-strip-light-rgb-25m",
        name: "JJ 25M RGB Strip Light",
        brand: "JJ Ultra",
        category: "lights",
        price: 1399,
        originalPrice: 1999,
        discountPercent: 30,
        subVariantPrices: {
            "25 Mtr (Warm White)": 1399,
            "25 Mtr (RGB Dynamic)": 1599
        },
        image: "product-images/strip-light.webp"
    }
];

// Load cart.js into sandbox
const sandbox = {
    console,
    localStorage: mockLocalStorage,
    sessionStorage: mockSessionStorage,
    window: {
        localStorage: mockLocalStorage,
        sessionStorage: mockSessionStorage,
        addEventListener: () => {},
        location: { href: 'product.html', search: '' }
    },
    document: {
        addEventListener: () => {},
        getElementById: () => null,
        querySelector: () => null,
        querySelectorAll: () => []
    },
    setTimeout: (cb) => cb(),
    originalProducts: products,
    products,
    cart: []
};
sandbox.window.window = sandbox.window;
sandbox.window.originalProducts = products;
sandbox.window.products = products;
vm.createContext(sandbox);

const stateJs = fs.readFileSync('js/modules/state.js', 'utf8');
vm.runInContext(stateJs, sandbox);
sandbox.products = products;
sandbox.window.products = products;
const cartJs = fs.readFileSync('js/modules/cart.js', 'utf8');
vm.runInContext(cartJs, sandbox);

// -------------------------------------------------------------
// TEST SCENARIO 1:
// Customer already has 2 items in cart:
// Item 1: Artica Switch (qty: 2)
// Item 2: GM 3 Pin Top (qty: 1)
// -------------------------------------------------------------
console.log('--- TEST 1: Cart already has existing items, customer clicks Buy Now on specific item ---');

const initialCart = [
    {
        id: "artica-switch-1",
        name: "Artica 1-Way Modular Switch 6A",
        brand: "Artica",
        category: "switch and sockets",
        price: 45,
        originalPrice: 65,
        discountPercent: 30,
        qty: 2,
        selectedVariant: null,
        image: "product-images/artica-1.webp"
    },
    {
        id: "6a-3pin-top",
        name: "GM 6 Amp 3 Pin Top",
        brand: "GM",
        category: "accesories",
        price: 49,
        originalPrice: 70,
        discountPercent: 30,
        qty: 1,
        selectedVariant: null,
        image: "product-images/6a-3pin-top.webp"
    }
];

mockLocalStorage.setItem('ezone_cart', JSON.stringify(initialCart));
sandbox.cart = JSON.parse(JSON.stringify(initialCart));

console.log('Initial items in cart before Buy Now:', sandbox.cart.length);
if (sandbox.cart.length !== 2) throw new Error('Initial cart setup failed');

// Customer presses Buy Now on "new-cob-light"
vm.runInContext(`
    console.log('Inside context products:', typeof products, Array.isArray(products) ? products.length : null);
    console.log('Product found:', products.find(x => x.id === 'new-cob-light'));
    buyNow('new-cob-light');
`, sandbox);

// Check 1: Items saved in localStorage ezone_cart (fulfilling "the items should save in cart")
const cartInStorage = JSON.parse(mockLocalStorage.getItem('ezone_cart') || '[]');
console.log('Items in localStorage ezone_cart after Buy Now:', cartInStorage.length);
console.log('Items in ezone_cart:', cartInStorage.map(x => x.name));

if (cartInStorage.length !== 3) {
    throw new Error('FAIL: New item was not saved to cart or previous items were wiped!');
}
console.log('✅ PASS: Main shopping cart correctly saved all 3 items (previous items preserved)!');

// Check 2: sessionStorage ezone_buynow_items contains ONLY new-cob-light
const buyNowSessionRaw = mockSessionStorage.getItem('ezone_buynow_items');
if (!buyNowSessionRaw) throw new Error('FAIL: ezone_buynow_items not set in sessionStorage!');

const buyNowSession = JSON.parse(buyNowSessionRaw);
console.log('Items in ezone_buynow_items session for checkout:', buyNowSession.length);
console.log('Buy Now Item:', buyNowSession[0]?.name, '| ID:', buyNowSession[0]?.id);

if (buyNowSession.length !== 1 || buyNowSession[0].id !== 'new-cob-light') {
    throw new Error('FAIL: ezone_buynow_items should contain ONLY the clicked item!');
}
console.log('✅ PASS: Buy Now session contains ONLY the specific item customer pressed buy now on!');

// -------------------------------------------------------------
// TEST SCENARIO 2:
// Customer lands on checkout.html in Buy Now mode
// Checkout must take ONLY the Buy Now item!
// -------------------------------------------------------------
console.log('\n--- TEST 2: Validating checkout.html loading in Buy Now mode ---');

const checkoutHtml = fs.readFileSync('checkout.html', 'utf8');
const scriptMatches = checkoutHtml.match(/<script[\s\S]*?>([\s\S]*?)<\/script>/gi);
// Find the main inline script in checkout.html
let checkoutInlineScript = '';
for (const sm of scriptMatches) {
    if (sm.includes('renderCartPage') && sm.includes('confirmOrderOnWhatsApp')) {
        checkoutInlineScript = sm.replace(/<script[\s\S]*?>/i, '').replace(/<\/script>/i, '');
        break;
    }
}

if (!checkoutInlineScript) throw new Error('FAIL: checkout.html inline script not found');

// Setup DOM elements mock for checkout.html
const domElements = {
    'cart-items-container': { innerHTML: '' },
    'checkout-nav-cart-count': { innerText: '' },
    'order-summary-items-count-badge': { innerText: '' },
    'summary-products-list': { innerHTML: '' },
    'summary-preview-count': { innerText: '' },
    'summary-items-total': { innerText: '' },
    'summary-discount': { innerText: '' },
    'summary-grand-total': { innerText: '' },
    'summary-total-savings': { innerText: '' },
    'savings-badge-pill': { classList: { add: () => {}, remove: () => {} } },
    'order-customer-name': { value: 'Customer A', classList: { add: () => {}, remove: () => {} } },
    'order-customer-phone': { value: '9876543210', classList: { add: () => {}, remove: () => {} } },
    'order-customer-address': { value: 'Kataganj, Nadia', classList: { add: () => {}, remove: () => {} } },
    'order-customer-city': { value: 'Gayespur' },
    'order-customer-pincode': { value: '741251' },
    'order-customer-altphone': { value: '' },
    'order-customer-notes': { value: '' },
    'remember-customer-details': { checked: true },
    'ezone-global-toast': { classList: { add: () => {}, remove: () => {} }, innerHTML: '' },
    'checkout-delivery-details-section': { scrollIntoView: () => {} }
};

let checkoutOpenedUrl = null;

const checkoutSandbox = {
    console,
    localStorage: mockLocalStorage,
    sessionStorage: mockSessionStorage,
    window: {
        localStorage: mockLocalStorage,
        sessionStorage: mockSessionStorage,
        addEventListener: () => {},
        location: { href: 'checkout.html?buynow=1', search: '?buynow=1' },
        open: (url) => { checkoutOpenedUrl = url; }
    },
    document: {
        readyState: 'complete',
        addEventListener: () => {},
        getElementById: (id) => domElements[id] || null,
        querySelector: () => null,
        querySelectorAll: () => []
    },
    setTimeout: (cb) => cb(),
    clearTimeout: () => {},
    URLSearchParams,
    originalProducts: products,
    products,
    cart: []
};
checkoutSandbox.window.URLSearchParams = URLSearchParams;
checkoutSandbox.window.window = checkoutSandbox.window;
checkoutSandbox.window.originalProducts = products;
checkoutSandbox.window.products = products;
vm.createContext(checkoutSandbox);

// Run state, cart.js and checkout.html script
vm.runInContext(stateJs, checkoutSandbox);
checkoutSandbox.products = products;
checkoutSandbox.window.products = products;
vm.runInContext(cartJs, checkoutSandbox);
vm.runInContext(checkoutInlineScript, checkoutSandbox);

// Execute checkout initialization and render
vm.runInContext(`
    if (typeof loadCartFromStorage === 'function') loadCartFromStorage();
    renderCartPage();
`, checkoutSandbox);

console.log('Active cart items in checkout.html:', checkoutSandbox.cart.length);
console.log('Nav Badge Items Count:', domElements['checkout-nav-cart-count'].innerText);
console.log('Order Summary Badge:', domElements['order-summary-items-count-badge'].innerText);
console.log('Grand Total:', domElements['summary-grand-total'].innerText);

if (checkoutSandbox.cart.length !== 1) {
    throw new Error(`FAIL: Checkout has ${checkoutSandbox.cart.length} items, but expected ONLY 1 item (the Buy Now item)!`);
}

if (checkoutSandbox.cart[0].id !== 'new-cob-light') {
    throw new Error(`FAIL: Checkout item is ${checkoutSandbox.cart[0].id}, expected new-cob-light!`);
}

if (domElements['cart-items-container'].innerHTML.includes('Artica') || domElements['cart-items-container'].innerHTML.includes('GM 6 Amp')) {
    throw new Error('FAIL: Other cart items appeared in the checkout items container!');
}

console.log('✅ PASS: Checkout displayed ONLY the single Buy Now item (Philips COB Light)!');
console.log('✅ PASS: Artica Switch & GM 3 Pin Top were NOT taken to checkout!');

// -------------------------------------------------------------
// TEST SCENARIO 3:
// Customer places WhatsApp order in Buy Now mode
// Verify WhatsApp message contains ONLY the Buy Now item,
// and after placing order, previous cart items remain in localStorage!
// -------------------------------------------------------------
console.log('\n--- TEST 3: Confirming order on WhatsApp & verifying cart cleanup ---');

vm.runInContext(`confirmOrderOnWhatsApp()`, checkoutSandbox);

if (!checkoutOpenedUrl) throw new Error('FAIL: WhatsApp URL was not opened!');

const decodedWaMsg = decodeURIComponent(checkoutOpenedUrl.split('text=')[1]);
console.log('WhatsApp Order Message Items Section:');
const itemsSection = decodedWaMsg.substring(decodedWaMsg.indexOf('ORDERED ITEMS'), decodedWaMsg.indexOf('TOTAL PAYABLE'));
console.log(itemsSection);

if (!decodedWaMsg.includes('Philips 7W COB Focus Light')) {
    throw new Error('FAIL: WhatsApp message does not include the Buy Now product!');
}

if (decodedWaMsg.includes('Artica 1-Way Modular Switch') || decodedWaMsg.includes('GM 6 Amp 3 Pin Top')) {
    throw new Error('FAIL: WhatsApp order message incorrectly includes other cart items!');
}

console.log('✅ PASS: WhatsApp order message contained ONLY the single Buy Now product!');

// Check remaining items in localStorage ezone_cart
const remainingInStorage = JSON.parse(mockLocalStorage.getItem('ezone_cart') || '[]');
console.log('Remaining items in shopping cart after Buy Now checkout:', remainingInStorage.length);
console.log('Remaining items:', remainingInStorage.map(x => x.name));

if (remainingInStorage.length !== 2) {
    throw new Error(`FAIL: Expected 2 items remaining in cart, found ${remainingInStorage.length}!`);
}

if (!remainingInStorage.some(x => x.id === 'artica-switch-1') || !remainingInStorage.some(x => x.id === '6a-3pin-top')) {
    throw new Error('FAIL: The original other items in the cart were lost!');
}

console.log('✅ PASS: The other items in cart remained safely preserved for later shopping!');

// -------------------------------------------------------------
// TEST SCENARIO 4:
// Normal checkout from cart.html proceeds with FULL cart
// -------------------------------------------------------------
console.log('\n--- TEST 4: Normal checkout from cart.html proceeds with FULL cart ---');

// Simulate cart.html proceed to checkout (without buynow)
mockSessionStorage.removeItem('ezone_buynow_items');
mockSessionStorage.removeItem('ezone_buynow_mode');
checkoutSandbox.window.location = { href: 'checkout.html', search: '' };

vm.runInContext(`
    if (typeof loadCartFromStorage === 'function') loadCartFromStorage();
    renderCartPage();
`, checkoutSandbox);

console.log('Active cart items in normal checkout:', checkoutSandbox.cart.length);
if (checkoutSandbox.cart.length !== 2) {
    throw new Error(`FAIL: Normal cart checkout should take all 2 cart items, got ${checkoutSandbox.cart.length}!`);
}
console.log('✅ PASS: Normal checkout from cart.html takes ALL cart items as expected!');

console.log('\n======================================================');
console.log('🎉 ALL TESTS PASSED FLAWLESSLY WITH ZERO REGRESSIONS!');
console.log('======================================================');
