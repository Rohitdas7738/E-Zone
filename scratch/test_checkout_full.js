const fs = require('fs');
const vm = require('vm');

const domElements = {};
function mockElement(id) {
    if (!domElements[id]) {
        domElements[id] = {
            id,
            innerText: '',
            innerHTML: '',
            value: '',
            style: {},
            classList: {
                _classes: new Set(),
                add: function(c) { this._classes.add(c); },
                remove: function(c) { this._classes.delete(c); },
                toggle: function(c, force) {
                    if (force !== undefined) {
                        if (force) this._classes.add(c); else this._classes.delete(c);
                        return force;
                    }
                    if (this._classes.has(c)) { this._classes.delete(c); return false; }
                    this._classes.add(c); return true;
                },
                contains: function(c) { return this._classes.has(c); }
            },
            addEventListener: () => {},
            removeEventListener: () => {},
            setAttribute: () => {},
            getAttribute: () => '',
            removeAttribute: () => {},
            scrollIntoView: () => {},
            focus: () => {}
        };
    }
    return domElements[id];
}

const mockLocalStorage = {
    _data: {},
    getItem: (k) => mockLocalStorage._data[k] !== undefined ? mockLocalStorage._data[k] : null,
    setItem: (k, v) => { mockLocalStorage._data[k] = String(v); },
    removeItem: (k) => { delete mockLocalStorage._data[k]; },
    clear: () => { mockLocalStorage._data = {}; }
};
const mockSessionStorage = {
    _data: {},
    getItem: (k) => mockSessionStorage._data[k] !== undefined ? mockSessionStorage._data[k] : null,
    setItem: (k, v) => { mockSessionStorage._data[k] = String(v); },
    removeItem: (k) => { delete mockSessionStorage._data[k]; },
    clear: () => { mockSessionStorage._data = {}; }
};

const sandbox = {
    console,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    window: {},
    document: {
        getElementById: mockElement,
        querySelectorAll: () => [],
        querySelector: () => null,
        createElement: mockElement,
        body: mockElement('body'),
        addEventListener: () => {},
        removeEventListener: () => {},
        readyState: 'complete'
    },
    localStorage: mockLocalStorage,
    sessionStorage: mockSessionStorage,
    navigator: {
        geolocation: {
            getCurrentPosition: () => {}
        }
    },
    location: { href: 'checkout.html', reload: () => {} }
};
sandbox.window = sandbox;
sandbox.addEventListener = () => {};

vm.createContext(sandbox);

const files = [
    'js/data/locales.js',
    'js/data/products.js',
    'js/data/config.js',
    'js/modules/state.js',
    'js/modules/share.js',
    'js/modules/wishlist.js',
    'js/modules/cart.js'
];
files.forEach(f => vm.runInContext(fs.readFileSync(f, 'utf8'), sandbox));

const checkoutHtml = fs.readFileSync('checkout.html', 'utf8');
const inlineMatch = checkoutHtml.match(/<!-- Page Controller & Interactive Logic -->\s*<script>([\s\S]*?)<\/script>/);

if (!inlineMatch) {
    console.error('ERROR: Could not find inline script in checkout.html');
    process.exit(1);
}

try {
    vm.runInContext(inlineMatch[1], sandbox);
    console.log('SUCCESS: checkout.html inline script parsed and executed without errors!');
} catch (e) {
    console.error('FAIL: checkout.html script execution error:', e);
    process.exit(1);
}

// Initial state verification
console.log('Cart count:', sandbox.cart ? sandbox.cart.length : 0);
console.log('cart-items-container rendered:', domElements['cart-items-container'] ? domElements['cart-items-container'].innerHTML.includes('Strip Lights') : false);
console.log('summary-products-list rendered:', domElements['summary-products-list'] ? domElements['summary-products-list'].innerHTML.includes('Aroma Plus') : false);
console.log('summary-items-total (MRP):', domElements['summary-items-total'] ? domElements['summary-items-total'].innerText : '');
console.log('summary-discount HTML:', domElements['summary-discount'] ? (domElements['summary-discount'].innerHTML || domElements['summary-discount'].innerText) : '');
console.log('summary-grand-total:', domElements['summary-grand-total'] ? domElements['summary-grand-total'].innerText : '');
console.log('summary-total-savings:', domElements['summary-total-savings'] ? domElements['summary-total-savings'].innerText : '');
console.log('savings-badge-text:', domElements['savings-badge-text'] ? domElements['savings-badge-text'].innerText : '');

// Test Stepper (+1 on first item)
console.log('\n--- Testing Stepper changeCartItemQty(0, 1) ---');
sandbox.changeCartItemQty(0, 1);
console.log('Item 0 Qty after +1:', sandbox.cart[0].qty);
console.log('Updated Total MRP:', domElements['summary-items-total'].innerText);
console.log('Updated Grand Total:', domElements['summary-grand-total'].innerText);
console.log('Updated Discount:', domElements['summary-discount'].innerHTML);

// Test Add Accessory to cart
console.log('\n--- Testing Add Accessory addAccessoryToCart("smps-pritam") ---');
sandbox.addAccessoryToCart('smps-pritam');
console.log('Cart length after adding accessory:', sandbox.cart.length);
console.log('Grand Total after accessory:', domElements['summary-grand-total'].innerText);
console.log('Discount after accessory:', domElements['summary-discount'].innerHTML);

// Test Remove Item
console.log('\n--- Testing Remove Item removeFromCart(0) ---');
sandbox.removeFromCart(0);
console.log('Cart length after removal:', sandbox.cart.length);

// Test WhatsApp Confirmation Message
console.log('\n--- Testing confirmOrderOnWhatsApp ---');
mockElement('order-customer-name').value = 'Rohit Customer';
mockElement('order-customer-phone').value = '8276969741';
mockElement('order-customer-address').value = 'Kataganj, Nadia';

let generatedUrl = '';
sandbox.window.open = (url) => { generatedUrl = url; };
sandbox.confirmOrderOnWhatsApp();
console.log('URL generated successfully:', generatedUrl.includes('918276969741') && generatedUrl.includes('text='));
const decodedMsg = decodeURIComponent(generatedUrl);
console.log('Message includes customer name?', decodedMsg.includes('Rohit Customer'));
console.log('Message includes ordered items details?', decodedMsg.includes('ORDERED ITEMS'));
console.log('Message includes Discount Saved?', decodedMsg.includes('Discount Saved'));
console.log('Message preview:\n' + decodedMsg.split('\n').slice(0, 16).join('\n'));
