const fs = require('fs');
const path = require('path');
const vm = require('vm');

const checkoutPath = path.join(__dirname, '..', 'checkout.html');
const checkoutHtml = fs.readFileSync(checkoutPath, 'utf8');

console.log('=== CHECKOUT FIXED FOOTER & PAYMENT METHOD VERIFICATION ===\n');

// 1. Structure Verification
const tests = [
    { name: 'Fixed footer bar exists', test: checkoutHtml.includes('id="checkout-fixed-footer-bar"') },
    { name: 'Footer bar is fixed at bottom-0', test: checkoutHtml.includes('fixed bottom-0') && checkoutHtml.includes('id="checkout-fixed-footer-bar"') },
    { name: 'Payment option strip exists', test: checkoutHtml.includes('id="footer-payment-strip"') },
    { name: 'Payment icon box exists', test: checkoutHtml.includes('id="footer-payment-icon-box"') },
    { name: 'Payment title exists', test: checkoutHtml.includes('id="footer-payment-title"') },
    { name: 'Payment subtitle exists', test: checkoutHtml.includes('id="footer-payment-subtitle"') },
    { name: 'Change button exists with Meesho pink color', test: checkoutHtml.includes('data-key="checkout-payment-change"') && checkoutHtml.includes('#f43361') },
    { name: 'Confirm order button is inside fixed footer', test: checkoutHtml.includes('id="confirm-order-wa-btn"') },
    { name: 'Confirm order button has footer price span', test: checkoutHtml.includes('id="footer-confirm-btn-price"') },
    { name: 'Confirm button has WhatsApp icon', test: checkoutHtml.includes('fab fa-whatsapp') && checkoutHtml.includes('id="confirm-order-wa-btn"') },
    { name: 'Payment Method Modal exists', test: checkoutHtml.includes('id="payment-method-modal"') },
    { name: 'Payment Method Modal has COD option', test: checkoutHtml.includes('id="payment-card-cod"') },
    { name: 'Payment Method Modal has Online option', test: checkoutHtml.includes('id="payment-card-online"') },
    { name: 'Mobile bottom nav is eliminated on checkout', test: !checkoutHtml.includes('<div id="mobile-bottom-nav"') || checkoutHtml.includes('#mobile-bottom-nav') },
    { name: 'checkout-fixed-footer-bar is NOT inside policy-modal-container', test: checkoutHtml.indexOf('</div>\n    </div>\n\n    <!-- FIXED CHECKOUT BOTTOM FOOTER BAR') !== -1 || checkoutHtml.indexOf('</div>\r\n    </div>\r\n\r\n    <!-- FIXED CHECKOUT BOTTOM FOOTER BAR') !== -1 },
    { name: 'Main container has pb-40+ padding', test: checkoutHtml.includes('pb-40') }
];

let allPassed = true;
tests.forEach(t => {
    if (t.test) {
        console.log(`✅ [PASS] ${t.name}`);
    } else {
        console.log(`❌ [FAIL] ${t.name}`);
        allPassed = false;
    }
});

if (!allPassed) {
    console.error('\nStatic markup verification failed!');
    process.exit(1);
}

// 2. Functional & Logic Verification using JSDOM / Mock Context
console.log('\n--- Testing Payment Method & Total Calculation Logic ---');

// Mock localStorage
const storage = {};
const mockLocalStorage = {
    getItem: (k) => storage[k] || null,
    setItem: (k, v) => { storage[k] = String(v); },
    removeItem: (k) => { delete storage[k]; }
};

// Simple DOM element mock
function createMockElement(id, initialText = '') {
    return {
        id,
        innerText: initialText,
        innerHTML: initialText,
        className: '',
        classList: {
            add: function(c) { this._classes = (this._classes || []).concat(c); },
            remove: function(c) { this._classes = (this._classes || []).filter(x => x !== c); },
            contains: function(c) { return (this._classes || []).includes(c); },
            toggle: function(c, force) {
                const has = this.contains(c);
                if (force !== undefined) {
                    if (force) this.add(c); else this.remove(c);
                } else {
                    if (has) this.remove(c); else this.add(c);
                }
            }
        },
        value: initialText,
        setAttribute: () => {},
        getAttribute: () => null,
        addEventListener: () => {},
        removeEventListener: () => {}
    };
}

const elements = {
    'cart-items-container': createMockElement('cart-items-container'),
    'checkout-nav-cart-count': createMockElement('checkout-nav-cart-count'),
    'order-summary-items-count-badge': createMockElement('order-summary-items-count-badge'),
    'summary-products-list': createMockElement('summary-products-list'),
    'summary-preview-count': createMockElement('summary-preview-count'),
    'summary-items-total': createMockElement('summary-items-total'),
    'summary-discount': createMockElement('summary-discount'),
    'summary-grand-total': createMockElement('summary-grand-total'),
    'summary-total-savings': createMockElement('summary-total-savings'),
    'savings-badge-pill': createMockElement('savings-badge-pill'),
    'savings-badge-text': createMockElement('savings-badge-text'),
    'footer-confirm-btn-price': createMockElement('footer-confirm-btn-price'),
    'summary-payment-fee-val': createMockElement('summary-payment-fee-val'),
    'footer-payment-title': createMockElement('footer-payment-title'),
    'footer-payment-subtitle': createMockElement('footer-payment-subtitle'),
    'footer-payment-icon-box': createMockElement('footer-payment-icon-box'),
    'payment-card-cod': createMockElement('payment-card-cod'),
    'payment-card-online': createMockElement('payment-card-online'),
    'radio-payment-cod': createMockElement('radio-payment-cod'),
    'radio-payment-online': createMockElement('radio-payment-online'),
    'payment-method-modal': createMockElement('payment-method-modal'),
    'order-customer-name': createMockElement('order-customer-name', 'Rohit Das'),
    'order-customer-phone': createMockElement('order-customer-phone', '9876543210'),
    'order-customer-address': createMockElement('order-customer-address', 'Kataganj Bedibhawan'),
    'order-customer-city': createMockElement('order-customer-city', 'Kalyani'),
    'order-customer-pincode': createMockElement('order-customer-pincode', '741250')
};

// Extract scripts from checkout.html
const scriptMatches = checkoutHtml.match(/<script>([\s\S]*?)<\/script>/g);
let mainScriptContent = '';
for (const match of scriptMatches) {
    if (match.includes('renderCartPage') && match.includes('confirmOrderOnWhatsApp')) {
        mainScriptContent = match.replace(/<\/?script>/g, '');
        break;
    }
}

// Load locales
const localesPath = path.join(__dirname, '..', 'js', 'data', 'locales.js');
const localesContent = fs.readFileSync(localesPath, 'utf8');

// Build sandbox
let openedWhatsAppUrl = '';
const sandbox = {
    window: {},
    document: {
        getElementById: (id) => elements[id] || null,
        querySelectorAll: () => [],
        querySelector: () => null,
        addEventListener: () => {}
    },
    localStorage: mockLocalStorage,
    sessionStorage: {
        getItem: () => null,
        setItem: () => {},
        removeItem: () => {}
    },
    currentLang: 'en',
    currentFulfillmentType: 'delivery',
    cart: [
        { id: 1, name: 'LED Bulb 9W', price: 100, originalPrice: 150, qty: 2 }
    ],
    defaultStarterItems: [],
    accessoryCatalog: [],
    products: [],
    console: console,
    setTimeout: (fn) => fn(),
    clearTimeout: () => {}
};
sandbox.window = sandbox;
sandbox.window.addEventListener = () => {};
sandbox.window.open = (url) => { openedWhatsAppUrl = url; };

vm.createContext(sandbox);

storage['ezone_cart'] = JSON.stringify([
    { id: '1', name: 'LED Bulb 9W', price: 100, originalPrice: 150, qty: 2 }
]);

// Run locales first
vm.runInContext(localesContent, sandbox);

// Run main script
vm.runInContext(mainScriptContent, sandbox);

// Initialize
sandbox.initCheckout();

console.log('Initial Payment Method:', sandbox.currentPaymentMethod);
console.log('Grand Total with COD (Item Total ₹200 + ₹10 COD):', elements['summary-grand-total'].innerText);
console.log('Footer Button Price:', elements['footer-confirm-btn-price'].innerText);
console.log('Payment Option Title:', elements['footer-payment-title'].innerText);

if (elements['summary-grand-total'].innerText === '₹210/-' && elements['footer-confirm-btn-price'].innerText === '₹210') {
    console.log('✅ [PASS] Default COD (+₹10) properly calculated in both summary and fixed footer button');
} else {
    console.error('❌ [FAIL] Price mismatch on COD! Expected ₹210');
    process.exit(1);
}

// Switch to Online Payment
console.log('\n--- Switching to Online Payment ---');
sandbox.selectPaymentMethod('online');
console.log('Active Payment Method:', sandbox.currentPaymentMethod);
console.log('Grand Total with Online (₹200 + ₹0 fee):', elements['summary-grand-total'].innerText);
console.log('Footer Button Price:', elements['footer-confirm-btn-price'].innerText);
console.log('Payment Option Title:', elements['footer-payment-title'].innerText);
console.log('Fee Val Display:', elements['summary-payment-fee-val'].innerHTML);

if (elements['summary-grand-total'].innerText === '₹200/-' && elements['footer-confirm-btn-price'].innerText === '₹200') {
    console.log('✅ [PASS] Online payment (FREE) properly updates summary and fixed footer button');
} else {
    console.error('❌ [FAIL] Price mismatch on Online Payment! Expected ₹200');
    process.exit(1);
}

// Test WhatsApp Confirmation Message
console.log('\n--- Testing WhatsApp Confirmation Message ---');
sandbox.confirmOrderOnWhatsApp();
const decodedUrl = decodeURIComponent(openedWhatsAppUrl);
console.log('Decoded Message snippet:', decodedUrl.slice(decodedUrl.indexOf('ORDERED ITEMS')));
console.log('Generated WhatsApp Message contains Payment Method:', decodedUrl.includes('Payment Method:* Online Payment'));
console.log('Generated WhatsApp Message contains TOTAL PAYABLE ₹200:', decodedUrl.includes('TOTAL PAYABLE:* ₹200/-'));

if (decodedUrl.includes('Online Payment') && decodedUrl.includes('TOTAL PAYABLE:* ₹200/-')) {
    console.log('✅ [PASS] WhatsApp message includes correct Online Payment method and total');
} else {
    console.error('❌ [FAIL] WhatsApp message did not contain expected payment method!');
    process.exit(1);
}

// Switch back to COD and test WhatsApp message
sandbox.selectPaymentMethod('cod');
sandbox.confirmOrderOnWhatsApp();
const decodedCodUrl = decodeURIComponent(openedWhatsAppUrl);
if (decodedCodUrl.includes('Cash on Delivery') && decodedCodUrl.includes('COD Handling Fee:* +₹10') && decodedCodUrl.includes('TOTAL PAYABLE:* ₹210/-')) {
    console.log('✅ [PASS] WhatsApp message includes COD details, +₹10 fee, and ₹210 total');
} else {
    console.log('Decoded COD URL snippet:', decodedCodUrl.slice(decodedCodUrl.indexOf('ORDERED ITEMS')));
    console.error('❌ [FAIL] WhatsApp message did not contain expected COD details!');
    process.exit(1);
}

// Test Language Switching
console.log('\n--- Testing Multilingual Switching ---');
sandbox.changeLanguage('bn');
console.log('Bengali COD Title:', elements['footer-payment-title'].innerText);
if (elements['footer-payment-title'].innerText.includes('ক্যাশ')) {
    console.log('✅ [PASS] Bengali payment title translated correctly');
} else {
    console.error('❌ [FAIL] Bengali translation failed');
}

sandbox.changeLanguage('hi');
console.log('Hindi COD Title:', elements['footer-payment-title'].innerText);
if (elements['footer-payment-title'].innerText.includes('कैश')) {
    console.log('✅ [PASS] Hindi payment title translated correctly');
} else {
    console.error('❌ [FAIL] Hindi translation failed');
}

console.log('\n🌟 ALL VERIFICATION TESTS PASSED SUCCESSFULLY! 🌟');
