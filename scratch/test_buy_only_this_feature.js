const fs = require('fs');
const path = require('path');
const vm = require('vm');

const cartPath = path.join(__dirname, '..', 'cart.html');
const cartHtml = fs.readFileSync(cartPath, 'utf8');

const checkoutPath = path.join(__dirname, '..', 'checkout.html');
const checkoutHtml = fs.readFileSync(checkoutPath, 'utf8');

const localesPath = path.join(__dirname, '..', 'js', 'data', 'locales.js');
const localesContent = fs.readFileSync(localesPath, 'utf8');

console.log('=== TEST SUITE: CART "BUY ONLY THIS" FEATURE VERIFICATION ===\n');

// 1. Static Verification
const staticChecks = [
    { name: 'cart.html has buy-only-this-btn class', ok: cartHtml.includes('buy-only-this-btn') },
    { name: 'cart.html calls buyOnlyThisItem(${index})', ok: cartHtml.includes('onclick="buyOnlyThisItem(${index})"') },
    { name: 'cart.html defines function buyOnlyThisItem', ok: cartHtml.includes('function buyOnlyThisItem(') },
    { name: 'cart.html exports window.buyOnlyThisItem', ok: cartHtml.includes('window.buyOnlyThisItem = buyOnlyThisItem') },
    { name: 'locales.js has English cart-buy-only-this', ok: localesContent.includes('"cart-buy-only-this": "Buy Only This"') },
    { name: 'locales.js has Bengali cart-buy-only-this', ok: localesContent.includes('"cart-buy-only-this": "শুধুমাত্র এটি কিনুন"') },
    { name: 'locales.js has Hindi cart-buy-only-this', ok: localesContent.includes('"cart-buy-only-this": "सिर्फ यह खरीदें"') }
];

let allStaticPassed = true;
staticChecks.forEach(c => {
    if (c.ok) {
        console.log(`✅ [PASS] ${c.name}`);
    } else {
        console.log(`❌ [FAIL] ${c.name}`);
        allStaticPassed = false;
    }
});

if (!allStaticPassed) {
    console.error('\nStatic checks failed!');
    process.exit(1);
}

// 2. Functional Cart Page Verification
console.log('\n--- Testing Cart Page "Buy Only This" Interaction ---');

const mockLocalStorage = {
    _data: {},
    getItem(k) { return this._data[k] || null; },
    setItem(k, v) { this._data[k] = String(v); },
    removeItem(k) { delete this._data[k]; }
};

const mockSessionStorage = {
    _data: {},
    getItem(k) { return this._data[k] || null; },
    setItem(k, v) { this._data[k] = String(v); },
    removeItem(k) { delete this._data[k]; }
};

// Seed 3 items in cart
const initialCart = [
    { id: 'item-1', name: 'Philips 7W Focus Light', price: 250, originalPrice: 400, qty: 1 },
    { id: 'item-2', name: 'Artica 1-Way Switch 6A', price: 45, originalPrice: 65, qty: 3, selectedVariant: 'White Gold' },
    { id: 'item-3', name: 'Anchor 4-Step Fan Regulator', price: 180, originalPrice: 260, qty: 2 }
];
mockLocalStorage.setItem('ezone_cart', JSON.stringify(initialCart));

let redirectedUrl = '';

function createMockEl(id) {
    return {
        id,
        innerHTML: '',
        innerText: '',
        className: '',
        classList: {
            add() {}, remove() {}, contains() { return false; }, toggle() {}
        },
        addEventListener() {},
        removeEventListener() {}
    };
}

const cartElements = {
    'cart-page-items-list': createMockEl('cart-page-items-list'),
    'cart-page-empty': createMockEl('cart-page-empty'),
    'cart-header-actions': createMockEl('cart-header-actions'),
    'cart-header-count-badge': createMockEl('cart-header-count-badge'),
    'cart-summary-sidebar': createMockEl('cart-summary-sidebar'),
    'cart-total-mrp': createMockEl('cart-total-mrp'),
    'cart-total-discount': createMockEl('cart-total-discount'),
    'cart-grand-total': createMockEl('cart-grand-total'),
    'cart-proceed-checkout-btn': createMockEl('cart-proceed-checkout-btn'),
    'recently-viewed-grid': createMockEl('recently-viewed-grid')
};

// Extract scripts from cart.html
const cartScriptMatches = cartHtml.match(/<script>([\s\S]*?)<\/script>/g);
let cartScript = '';
for (const match of cartScriptMatches) {
    if (match.includes('renderCartPage') && match.includes('buyOnlyThisItem')) {
        cartScript = match.replace(/<\/?script>/g, '');
        break;
    }
}

const cartLocation = { href: '', search: '' };

const cartSandbox = {
    window: {
        location: cartLocation
    },
    location: cartLocation,
    document: {
        getElementById: (id) => cartElements[id] || null,
        querySelectorAll: () => [],
        querySelector: () => null,
        addEventListener: () => {}
    },
    localStorage: mockLocalStorage,
    sessionStorage: mockSessionStorage,
    cart: initialCart,
    currentLang: 'en',
    console: console,
    setTimeout: (fn) => fn(),
    clearTimeout: () => {}
};
cartSandbox.window = cartSandbox;
cartSandbox.window.location = cartLocation;
cartSandbox.window.addEventListener = () => {};

vm.createContext(cartSandbox);
vm.runInContext(localesContent, cartSandbox);
vm.runInContext(cartScript, cartSandbox);

// Render cart page
cartSandbox.renderCartPage();

const renderedHtml = cartElements['cart-page-items-list'].innerHTML;
const buttonMatches = (renderedHtml.match(/buy-only-this-btn/g) || []).length;
console.log(`Rendered cart items count: 3`);
console.log(`Rendered "Buy Only This" buttons count: ${buttonMatches}`);

if (buttonMatches === 3) {
    console.log('✅ [PASS] Each of the 3 cart items has its own "Buy Only This" button!');
} else {
    console.error('❌ [FAIL] Expected 3 "Buy Only This" buttons, got', buttonMatches);
    process.exit(1);
}

// 3. Click "Buy Only This" on Item 2 (Artica 1-Way Switch 6A)
console.log('\n--- Simulating Clicking "Buy Only This" on Item 2 (Artica Switch) ---');
cartSandbox.buyOnlyThisItem(1);

const currentHref = cartLocation.href || (cartSandbox.window.location && cartSandbox.window.location.href) || '';
console.log('Redirected URL:', currentHref);
if (currentHref.includes('checkout.html?buynow=1')) {
    console.log('✅ [PASS] Successfully redirected to checkout.html?buynow=1');
} else {
    console.error('❌ [FAIL] Redirection URL incorrect:', currentHref);
    process.exit(1);
}

const buyNowSessionRaw = mockSessionStorage.getItem('ezone_buynow_items');
if (!buyNowSessionRaw) {
    console.error('❌ [FAIL] ezone_buynow_items was not saved to sessionStorage!');
    process.exit(1);
}

const buyNowItems = JSON.parse(buyNowSessionRaw);
console.log('Buy Now Items in session:', buyNowItems);

if (buyNowItems.length === 1 && buyNowItems[0].id === 'item-2' && buyNowItems[0].qty === 3 && buyNowItems[0].selectedVariant === 'White Gold') {
    console.log('✅ [PASS] Session contains ONLY the single selected product with its exact qty (3) and variant!');
} else {
    console.error('❌ [FAIL] Session items mismatch!');
    process.exit(1);
}

// Check that the other 2 items are STILL present in localStorage ezone_cart
const fullCartAfterBuyOnlyThis = JSON.parse(mockLocalStorage.getItem('ezone_cart'));
console.log('Full Cart in localStorage still has items count:', fullCartAfterBuyOnlyThis.length);
if (fullCartAfterBuyOnlyThis.length === 3) {
    console.log('✅ [PASS] Full shopping cart in localStorage was NOT wiped and still has all 3 items safely preserved!');
} else {
    console.error('❌ [FAIL] localStorage ezone_cart was corrupted!');
    process.exit(1);
}

// 4. Test Checkout Page with this single Buy Now item
console.log('\n--- Testing checkout.html with the Single Buy Now Item ---');

const checkoutScriptMatches = checkoutHtml.match(/<script>([\s\S]*?)<\/script>/g);
let checkoutMainScript = '';
for (const match of checkoutScriptMatches) {
    if (match.includes('renderCartPage') && match.includes('confirmOrderOnWhatsApp')) {
        checkoutMainScript = match.replace(/<\/?script>/g, '');
        break;
    }
}

let openedWaUrl = '';
const checkoutElements = {
    'cart-items-container': createMockEl('cart-items-container'),
    'checkout-nav-cart-count': createMockEl('checkout-nav-cart-count'),
    'order-summary-items-count-badge': createMockEl('order-summary-items-count-badge'),
    'summary-products-list': createMockEl('summary-products-list'),
    'summary-preview-count': createMockEl('summary-preview-count'),
    'summary-items-total': createMockEl('summary-items-total'),
    'summary-discount': createMockEl('summary-discount'),
    'summary-grand-total': createMockEl('summary-grand-total'),
    'summary-total-savings': createMockEl('summary-total-savings'),
    'savings-badge-pill': createMockEl('savings-badge-pill'),
    'savings-badge-text': createMockEl('savings-badge-text'),
    'footer-confirm-btn-price': createMockEl('footer-confirm-btn-price'),
    'summary-payment-fee-val': createMockEl('summary-payment-fee-val'),
    'footer-payment-title': createMockEl('footer-payment-title'),
    'footer-payment-subtitle': createMockEl('footer-payment-subtitle'),
    'footer-payment-icon-box': createMockEl('footer-payment-icon-box'),
    'payment-card-cod': createMockEl('payment-card-cod'),
    'payment-card-online': createMockEl('payment-card-online'),
    'radio-payment-cod': createMockEl('radio-payment-cod'),
    'radio-payment-online': createMockEl('radio-payment-online'),
    'payment-method-modal': createMockEl('payment-method-modal'),
    'order-customer-name': { value: 'Rohit Customer', classList: { add() {}, remove() {} } },
    'order-customer-phone': { value: '8276969741', classList: { add() {}, remove() {} } },
    'order-customer-address': { value: 'Kataganj, Nadia', classList: { add() {}, remove() {} } },
    'order-customer-city': { value: 'Kalyani', classList: { add() {}, remove() {} } },
    'order-customer-pincode': { value: '741250', classList: { add() {}, remove() {} } }
};

const checkoutSandbox = {
    window: {
        location: {
            href: 'checkout.html?buynow=1',
            search: '?buynow=1'
        },
        open(url) { openedWaUrl = url; },
        addEventListener() {}
    },
    document: {
        getElementById: (id) => checkoutElements[id] || null,
        querySelectorAll: () => [],
        querySelector: () => null,
        addEventListener: () => {}
    },
    localStorage: mockLocalStorage,
    sessionStorage: mockSessionStorage,
    currentLang: 'en',
    currentFulfillmentType: 'delivery',
    defaultStarterItems: [],
    accessoryCatalog: [],
    products: [],
    console: console,
    setTimeout: (fn) => fn(),
    clearTimeout: () => {}
};
checkoutSandbox.window = checkoutSandbox;
checkoutSandbox.window.open = (url) => { openedWaUrl = url; };
checkoutSandbox.window.location = { href: 'checkout.html?buynow=1', search: '?buynow=1' };
checkoutSandbox.window.addEventListener = () => {};

vm.createContext(checkoutSandbox);
vm.runInContext(localesContent, checkoutSandbox);
vm.runInContext(checkoutMainScript, checkoutSandbox);

// Initialize checkout
checkoutSandbox.initCheckout();

console.log('Checkout Active Cart items count:', checkoutSandbox.cart.length);
console.log('Checkout Item Name:', checkoutSandbox.cart[0].name);
console.log('Checkout Grand Total (Artica Switch: 45 * 3 = 135 + 10 COD fee = 145):', checkoutElements['summary-grand-total'].innerText);
console.log('Fixed Footer Button Price:', checkoutElements['footer-confirm-btn-price'].innerText);

if (checkoutSandbox.cart.length === 1 && checkoutSandbox.cart[0].id === 'item-2') {
    console.log('✅ [PASS] Checkout page loaded ONLY the single product clicked with "Buy Only This"!');
} else {
    console.error('❌ [FAIL] Checkout cart contained more than 1 item!');
    process.exit(1);
}

if (checkoutElements['summary-grand-total'].innerText === '₹145/-' && checkoutElements['footer-confirm-btn-price'].innerText === '₹145') {
    console.log('✅ [PASS] Grand total accurately reflects ONLY the single product (+₹10 COD)!');
} else {
    console.error('❌ [FAIL] Grand total mismatch! Expected ₹145/-');
    process.exit(1);
}

// 5. Confirm Order on WhatsApp and verify cleanup
console.log('\n--- Confirming Order on WhatsApp and Checking Cart State ---');
checkoutSandbox.confirmOrderOnWhatsApp();

const decodedMsg = decodeURIComponent(openedWaUrl);
console.log('WhatsApp message contains Artica Switch only:', decodedMsg.includes('Artica 1-Way Switch 6A') && !decodedMsg.includes('Philips 7W Focus Light'));
console.log('WhatsApp message contains TOTAL PAYABLE ₹145:', decodedMsg.includes('TOTAL PAYABLE:* ₹145/-'));

if (decodedMsg.includes('Artica 1-Way Switch 6A') && !decodedMsg.includes('Philips 7W Focus Light')) {
    console.log('✅ [PASS] WhatsApp confirmation message contains ONLY the single product!');
} else {
    console.error('❌ [FAIL] WhatsApp message included unwanted items!');
    process.exit(1);
}

// Check remaining items in localStorage
const remainingCart = JSON.parse(mockLocalStorage.getItem('ezone_cart'));
console.log('Remaining items in shopping cart:', remainingCart.map(x => x.name));

if (remainingCart.length === 2 && !remainingCart.find(x => x.id === 'item-2')) {
    console.log('✅ [PASS] The purchased item was removed, and the other 2 items (Philips Light & Fan Regulator) remain intact in the shopping cart!');
} else {
    console.error('❌ [FAIL] Remaining cart items state incorrect!');
    process.exit(1);
}

console.log('\n🌟 ALL "BUY ONLY THIS" VERIFICATION TESTS PASSED FLAWLESSLY! 🌟');
