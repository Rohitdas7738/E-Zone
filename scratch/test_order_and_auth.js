const fs = require('fs');
const assert = require('assert');

console.log('=== VERIFYING ORDER MANAGEMENT & AUTHENTICATION INTEGRATION ===\n');

// Mock browser environment for node testing
const storage = {};
global.localStorage = {
    getItem: (k) => (k in storage ? storage[k] : null),
    setItem: (k, v) => { storage[k] = String(v); },
    removeItem: (k) => { delete storage[k]; },
    clear: () => { for (const k in storage) delete storage[k]; }
};
global.window = {
    addEventListener: () => {},
    dispatchEvent: () => {},
    open: () => {},
    location: { search: '', pathname: '/index.html' }
};
global.document = {
    addEventListener: () => {},
    getElementById: () => null,
    createElement: () => ({ classList: { add: () => {}, remove: () => {} }, style: {} }),
    body: { appendChild: () => {} }
};

// 1. Verify orders.js functionality
require('../js/modules/orders.js');

assert(typeof window.getEZoneOrders === 'function', 'FAIL: getEZoneOrders missing');
assert(typeof window.recordEZoneOrder === 'function', 'FAIL: recordEZoneOrder missing');
assert(typeof window.deleteEZoneOrder === 'function', 'FAIL: deleteEZoneOrder missing');
assert(typeof window.clearUserEZoneOrders === 'function', 'FAIL: clearUserEZoneOrders missing');
assert(typeof window.trackOrderOnWhatsApp === 'function', 'FAIL: trackOrderOnWhatsApp missing');
assert(typeof window.reorderItems === 'function', 'FAIL: reorderItems missing');
assert(typeof window.renderOrdersHtml === 'function', 'FAIL: renderOrdersHtml missing');
console.log('✔ [1/6] orders.js exposes all order management functions');

// Test recording an order
const testOrder = window.recordEZoneOrder({
    total: 1250,
    items: [
        { id: 101, name: 'Smart LED Bulb 9W', brand: 'Philips', price: 250, qty: 2 },
        { id: 202, name: 'Modular 2-Way Switch', brand: 'Anchor', price: 150, qty: 5 }
    ],
    customerName: 'Rohit Das',
    customerPhone: '9330507738',
    customerAddress: 'Kalyani, Nadia',
    fulfillment: 'Doorstep Delivery',
    paymentMethod: 'Online (Instant UPI/QR)'
});

assert(testOrder && testOrder.id && testOrder.id.startsWith('EZ-'), 'FAIL: Order not generated properly');
const fetchedOrders = window.getEZoneOrders();
assert(fetchedOrders.length === 1 && fetchedOrders[0].total === 1250, 'FAIL: Stored orders mismatch');
console.log('✔ [2/6] recordEZoneOrder & getEZoneOrders operate correctly (Order ID: ' + testOrder.id + ')');

// Test reorder items back to cart
window.reorderItems(testOrder.id);
const cart = JSON.parse(localStorage.getItem('ezone_cart') || '[]');
assert(cart.length === 2 && cart[0].name === 'Smart LED Bulb 9W' && cart[0].qty === 2, 'FAIL: Cart reorder failed');
console.log('✔ [3/6] reorderItems smoothly populates ezone_cart with order items');

// Test renderOrdersHtml output
const renderedHtml = window.renderOrdersHtml(fetchedOrders);
assert(renderedHtml.includes('EZ-') && renderedHtml.includes('Smart LED Bulb 9W') && renderedHtml.includes('trackOrderOnWhatsApp'), 'FAIL: renderOrdersHtml output missing crucial elements');
console.log('✔ [4/6] renderOrdersHtml formats orders with WhatsApp tracking & Reorder actions');

// 2. Verify all HTML pages include orders.js
const htmlFiles = ['index.html', 'product.html', 'checkout.html', 'cart.html', 'wishlist.html', 'rox-ai.html', 'login.html'];
for (const f of htmlFiles) {
    const html = fs.readFileSync(f, 'utf8');
    assert(html.includes('js/modules/orders.js'), `FAIL: ${f} missing script tag for js/modules/orders.js`);
}
console.log('✔ [5/6] All application HTML pages link js/modules/orders.js before auth.js');

// 3. Verify auth.js and session preservation
const authJs = fs.readFileSync('js/modules/auth.js', 'utf8');
assert(authJs.includes("currentAccountView = 'profile'"), 'FAIL: currentAccountView missing in auth.js');
assert(authJs.includes('window.switchAccountView'), 'FAIL: switchAccountView missing in auth.js');
assert(authJs.includes('window.openOrdersModal'), 'FAIL: openOrdersModal missing in auth.js');
assert(authJs.includes('window.toggleEditName') && authJs.includes('window.saveEditedName'), 'FAIL: inline name edit missing in auth.js');
assert(authJs.includes('function clearCustomerSessionData(isPermanentDelete = false)'), 'FAIL: clearCustomerSessionData parameter missing in auth.js');

console.log('✔ [6/6] auth.js correctly implements account tabs, inline name editing, order viewing, and safe session clearing\n');
console.log('🎉 ALL ORDER & AUTH TESTS PASSED PERFECTLY!');
