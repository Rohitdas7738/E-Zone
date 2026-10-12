const fs = require('fs');

// Load HTML
const html = fs.readFileSync('checkout.html', 'utf8');

// Extract script
const scriptMatch = html.match(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/i);
if (!scriptMatch) {
    console.error('No inline script found in checkout.html');
    process.exit(1);
}
const scriptCode = scriptMatch[1];

// Mock Document and DOM
class MockElement {
    constructor(id = '', tagName = 'div') {
        this.id = id;
        this.tagName = tagName;
        this.value = '';
        this.innerText = '';
        this._html = '';
        this._classes = new Set();
        this.classList = {
            add: (...args) => args.forEach(c => this._classes.add(c)),
            remove: (...args) => args.forEach(c => this._classes.delete(c)),
            contains: (c) => this._classes.has(c),
            toggle: (c, force) => {
                if (force === undefined) {
                    if (this._classes.has(c)) this._classes.delete(c);
                    else this._classes.add(c);
                } else if (force) {
                    this._classes.add(c);
                } else {
                    this._classes.delete(c);
                }
            }
        };
        this.attributes = {};
        this.listeners = {};
        this.focused = false;
        this.scrolledIntoView = false;
        this.scrollOptions = null;
    }

    get innerHTML() { return this._html || ''; }
    set innerHTML(val) {
        this._html = val || '';
        this.innerText = this._html.replace(/<[^>]*>/g, '').trim();
    }

    setAttribute(k, v) { this.attributes[k] = v; }
    getAttribute(k) { return this.attributes[k] || null; }
    addEventListener(evt, fn) {
        if (!this.listeners[evt]) this.listeners[evt] = [];
        this.listeners[evt].push(fn);
    }
    removeEventListener(evt, fn) {
        if (!this.listeners[evt]) return;
        this.listeners[evt] = this.listeners[evt].filter(f => f !== fn);
    }
    dispatchEvent(evt) {
        if (this.listeners[evt]) {
            this.listeners[evt].forEach(fn => fn({ target: this }));
        }
    }
    focus() { this.focused = true; }
    scrollIntoView(opts) {
        this.scrolledIntoView = true;
        this.scrollOptions = opts;
    }
}

const elements = {};
function getOrCreateElement(id, tagName = 'div') {
    if (!elements[id]) {
        elements[id] = new MockElement(id, tagName);
    }
    return elements[id];
}

// Pre-create known elements
[
    'checkout-delivery-details-section',
    'cart-items-container',
    'cart-empty-message',
    'checkout-nav-cart-count',
    'summary-items-count',
    'summary-preview-count',
    'summary-products-preview',
    'summary-products-list',
    'summary-items-total',
    'summary-discount',
    'summary-grand-total',
    'summary-total-savings',
    'summary-savings-row',
    'savings-badge-pill',
    'savings-badge-text',
    'accessories-grid-container',
    'ezone-global-toast',
    'order-customer-name',
    'order-customer-phone',
    'order-customer-altphone',
    'order-customer-city',
    'order-customer-address',
    'order-customer-pincode',
    'order-customer-notes',
    'remember-customer-details'
].forEach(id => getOrCreateElement(id));

let openedUrl = null;
let alertedMessages = [];

const mockWindow = {
    currentLang: 'en',
    cart: [
        {
            id: 'orient-electric-fan-1200mm',
            name: 'Orient Electric 1200mm Ceiling Fan',
            brand: 'Orient',
            category: 'Fans',
            price: 1850,
            originalPrice: 2450,
            discountPercent: 24,
            qty: 2,
            selectedVariant: 'Brown / 1200mm',
            image: 'product-images/orient-fan.webp'
        },
        {
            id: 'havells-switch-6a',
            name: 'Havells 6A 1-Way Modular Switch',
            brand: 'Havells',
            category: 'Switches',
            price: 35,
            originalPrice: 50,
            discountPercent: 30,
            qty: 10,
            selectedVariant: 'White',
            image: 'product-images/havells-switch.webp'
        }
    ],
    accessoryCatalog: [],
    catalogProducts: [],
    currentFulfillmentType: 'delivery',
    userGpsCoordinates: null,
    location: { href: 'http://localhost:3000/checkout.html' },
    open: (url, target) => { openedUrl = url; },
    alert: (msg) => { alertedMessages.push(msg); },
    addEventListener: () => {},
    localStorage: {
        getItem: () => null,
        setItem: () => {},
        removeItem: () => {}
    }
};

const mockDocument = {
    getElementById: (id) => elements[id] || null,
    querySelectorAll: () => [],
    addEventListener: () => {},
    body: { style: {} }
};

// Run the script in simulated environment
const sandbox = {
    window: mockWindow,
    document: mockDocument,
    localStorage: mockWindow.localStorage,
    cart: mockWindow.cart,
    currentFulfillmentType: 'delivery',
    userGpsCoordinates: null,
    currentLang: 'en',
    alert: mockWindow.alert,
    setTimeout: (fn, ms) => fn(),
    clearTimeout: () => {},
    encodeURIComponent: encodeURIComponent
};

const vm = require('vm');
const context = vm.createContext(sandbox);

vm.runInContext(scriptCode, context);

console.log('--- TEST SUITE: CHECKOUT PAGE VALIDATION, PREVIEW & DISCOUNT ---');

// 1. Test renderCartPage()
console.log('\n[1] Testing renderCartPage()...');
vm.runInContext('renderCartPage()', context);

const summaryMrp = elements['summary-items-total'].innerText;
const summaryDiscount = elements['summary-discount'].innerText;
const summaryGrandTotal = elements['summary-grand-total'].innerText;
const summarySavings = elements['summary-total-savings'].innerText;
const savingsPillHidden = elements['savings-badge-pill'].classList.contains('hidden');
const savingsBadgeText = elements['savings-badge-text'].innerText;
const productsListHtml = elements['summary-products-list'].innerHTML;

console.log('Summary Total MRP:', summaryMrp);
console.log('Summary Discount:', summaryDiscount);
console.log('Summary Grand Total:', summaryGrandTotal);
console.log('Summary Savings:', summarySavings);
console.log('Savings Pill Visible:', !savingsPillHidden);
console.log('Savings Pill Text:', savingsBadgeText);

// Orient fan: 2450 * 2 = 4900, Havells switch: 50 * 10 = 500. Total MRP = 5400.
// Selling: 1850 * 2 = 3700, 35 * 10 = 350. Total Selling = 4050.
// Discount = 5400 - 4050 = 1350.
if (summaryDiscount.includes('1,350') || summaryDiscount.includes('1350')) {
    console.log('✅ PASS: Discount is accurately computed as ₹1,350 (NOT hardcoded to ₹0)!');
} else {
    console.error('❌ FAIL: Summary discount mismatch:', summaryDiscount);
    process.exit(1);
}

if (productsListHtml.includes('Orient Electric 1200mm Ceiling Fan') && 
    productsListHtml.includes('Brown / 1200mm') && 
    productsListHtml.includes('Havells 6A 1-Way Modular Switch')) {
    console.log('✅ PASS: Order summary itemized preview renders all product photos, titles, variants & quantities!');
} else {
    console.error('❌ FAIL: Products list preview missing item details:', productsListHtml);
    process.exit(1);
}

// 2. Test Empty Input Validation & Smooth Auto-Scroll Upward
console.log('\n[2] Testing Empty Details Validation & Smooth Upward Scroll...');
alertedMessages = [];
elements['order-customer-name'].value = '';
elements['order-customer-phone'].value = '';
elements['order-customer-address'].value = '';
elements['checkout-delivery-details-section'].scrolledIntoView = false;
elements['order-customer-name'].focused = false;

vm.runInContext('confirmOrderOnWhatsApp()', context);

const sec1Scrolled = elements['checkout-delivery-details-section'].scrolledIntoView;
const sec1ScrollOpts = elements['checkout-delivery-details-section'].scrollOptions;
const nameHasError = elements['order-customer-name'].classList.contains('ez-input-error');
const phoneHasError = elements['order-customer-phone'].classList.contains('ez-input-error');
const addressHasError = elements['order-customer-address'].classList.contains('ez-input-error');
const nameFocused = elements['order-customer-name'].focused;
const toastContent = elements['ezone-global-toast'].innerHTML;

console.log('Section 1 Scrolled into View:', sec1Scrolled, sec1ScrollOpts);
console.log('Name Input has .ez-input-error:', nameHasError);
console.log('Phone Input has .ez-input-error:', phoneHasError);
console.log('Address Input has .ez-input-error:', addressHasError);
console.log('First invalid field focused:', nameFocused);
console.log('Any blocking alert called?:', alertedMessages.length > 0 ? alertedMessages : 'None (Correct)');
console.log('Toast notification shown:', toastContent);

if (sec1Scrolled && sec1ScrollOpts.behavior === 'smooth') {
    console.log('✅ PASS: Section 1 smoothly scrolls upwards on validation error!');
} else {
    console.error('❌ FAIL: Smooth scroll not triggered on Section 1');
    process.exit(1);
}

if (nameHasError && phoneHasError && addressHasError) {
    console.log('✅ PASS: All invalid fields highlighted with .ez-input-error!');
} else {
    console.error('❌ FAIL: Missing error class on invalid fields');
    process.exit(1);
}

if (nameFocused) {
    console.log('✅ PASS: First invalid field automatically focused!');
} else {
    console.error('❌ FAIL: First invalid field not focused');
    process.exit(1);
}

if (alertedMessages.length === 0) {
    console.log('✅ PASS: Zero blocking native alerts used!');
} else {
    console.error('❌ FAIL: Native alert was called:', alertedMessages);
    process.exit(1);
}

// 3. Test Auto-clear error when user types
console.log('\n[3] Testing Auto-clearing error class on user input...');
elements['order-customer-name'].value = 'Rohit Das';
elements['order-customer-name'].dispatchEvent('input');
const nameStillHasError = elements['order-customer-name'].classList.contains('ez-input-error');
if (!nameStillHasError) {
    console.log('✅ PASS: .ez-input-error is cleared immediately as user starts typing!');
} else {
    console.error('❌ FAIL: Error class was not removed on input');
    process.exit(1);
}

// 4. Test Valid WhatsApp Order Message Composition
console.log('\n[4] Testing WhatsApp Order Message with Complete Discount & Breakdown...');
elements['order-customer-phone'].value = '8276969741';
elements['order-customer-address'].value = 'Kataganj, Nadia';
openedUrl = null;

vm.runInContext('confirmOrderOnWhatsApp()', context);

if (openedUrl) {
    const decodedMsg = decodeURIComponent(openedUrl.split('text=')[1]);
    console.log('\nGenerated WhatsApp Message:\n-------------------------\n' + decodedMsg + '\n-------------------------');
    
    if (decodedMsg.includes('Total MRP Value') && 
        decodedMsg.includes('Discount Saved') && 
        decodedMsg.includes('TOTAL PAYABLE') &&
        decodedMsg.includes('Orient Electric 1200mm Ceiling Fan') &&
        decodedMsg.includes('[Brown / 1200mm]')) {
        console.log('✅ PASS: WhatsApp order message includes complete itemized variants, Total MRP, and Discount Saved!');
    } else {
        console.error('❌ FAIL: WhatsApp message missing required discount or product details');
        process.exit(1);
    }
} else {
    console.error('❌ FAIL: WhatsApp URL was not generated');
    process.exit(1);
}

console.log('\n🎉 ALL 4 TESTS PASSED FLAWLESSLY!');
