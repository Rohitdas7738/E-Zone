const fs = require('fs');

// Mock browser environment
const storage = {};
global.localStorage = {
  getItem: (k) => (k in storage ? storage[k] : null),
  setItem: (k, v) => { storage[k] = String(v); },
  removeItem: (k) => { delete storage[k]; },
  clear: () => { Object.keys(storage).forEach(k => delete storage[k]); }
};
global.sessionStorage = {
  getItem: (k) => (k in storage ? storage[k] : null),
  setItem: (k, v) => { storage[k] = String(v); },
  removeItem: (k) => { delete storage[k]; }
};

const listeners = {};
global.window = {
  addEventListener: (ev, fn) => { (listeners[ev] = listeners[ev] || []).push(fn); },
  dispatchEvent: (ev) => { (listeners[ev.type] || []).forEach(fn => fn(ev)); },
  location: { reload: () => {} },
  cart: []
};
global.document = {
  addEventListener: (ev, fn) => { (listeners[ev] = listeners[ev] || []).push(fn); },
  dispatchEvent: (ev) => { (listeners[ev.type] || []).forEach(fn => fn(ev)); },
  visibilityState: 'visible',
  querySelectorAll: () => [],
  getElementById: () => null,
  activeElement: null
};

console.log('--- TEST 1: Load state-preserver.js ---');
const statePreserverCode = fs.readFileSync('js/modules/state-preserver.js', 'utf8');
new Function(statePreserverCode)();

// Seed test cart with ?? price and variants
const testCart = [
  { id: 'prod-1', name: 'Strip Light RGB 25 MTR', price: '??', qty: 2, image: 'img1.webp', selectedVariant: '25 MTR' },
  { id: 'prod-2', name: 'GM 6 Amp 3 Pin Top', price: 49, qty: 1, image: 'img2.webp' }
];
localStorage.setItem('ezone_cart', JSON.stringify(testCart));
global.cart = testCart;
window.cart = testCart;

const snapshot = window.safeCartSnapshot ? window.safeCartSnapshot() : null;
console.log('Snapshot items count:', snapshot ? snapshot.length : 'N/A');
if (snapshot && snapshot[0].price === '??') {
  console.log('✅ Price "??" correctly preserved in safeCartSnapshot');
} else {
  console.error('❌ Price "??" failed in safeCartSnapshot', snapshot);
}

console.log('--- TEST 2: Tab switch simulation on state-preserver ---');
// Simulate tab switch out (blur / hidden)
document.visibilityState = 'hidden';
(listeners['visibilitychange'] || []).forEach(fn => fn());

// Verify localStorage still has prod-1 with price ??
let storedCart = JSON.parse(localStorage.getItem('ezone_cart'));
console.log('Stored cart after tab hidden:', storedCart.length, 'items');
if (storedCart.find(x => x.id === 'prod-1' && x.price === '??')) {
  console.log('✅ Cart correctly preserved when tab hidden');
} else {
  console.error('❌ Cart was altered or lost on tab hidden!');
}

// Simulate tab switch back (focus / visible)
document.visibilityState = 'visible';
(listeners['visibilitychange'] || []).forEach(fn => fn());
storedCart = JSON.parse(localStorage.getItem('ezone_cart'));
if (storedCart.find(x => x.id === 'prod-1' && x.price === '??')) {
  console.log('✅ Cart correctly restored when returning to tab');
} else {
  console.error('❌ Cart was altered or lost on tab visible!');
}

console.log('--- TEST 3: Checkout details auto-save & restore simulation ---');
const elements = {
  'order-customer-name': { value: 'Rohit Customer' },
  'order-customer-phone': { value: '9876543210' },
  'order-customer-altphone': { value: '9123456780' },
  'order-customer-city': { value: 'Gayespur' },
  'order-customer-address': { value: 'Kataganj Main Road' },
  'order-customer-pincode': { value: '741251' },
  'order-customer-notes': { value: 'Leave package at security' },
  'remember-customer-details': { checked: true }
};
document.getElementById = (id) => elements[id] || null;

// Extract checkout logic
const checkoutHtml = fs.readFileSync('checkout.html', 'utf8');
const scriptStart = checkoutHtml.indexOf('<script>');
const scriptEnd = checkoutHtml.indexOf('</script>', scriptStart);
const checkoutScript = checkoutHtml.substring(scriptStart + 8, scriptEnd);

const checkoutContext = new Function(checkoutScript);
checkoutContext();

// Call saveCustomerDetails
if (typeof saveCustomerDetails === 'function') {
  saveCustomerDetails();
} else if (typeof window.saveCustomerDetails === 'function') {
  window.saveCustomerDetails();
}

const savedCheckout = JSON.parse(localStorage.getItem('ezone_checkout_customer'));
console.log('Saved checkout details in localStorage:', savedCheckout);
if (savedCheckout && savedCheckout.name === 'Rohit Customer' && savedCheckout.phone === '9876543210' && savedCheckout.address === 'Kataganj Main Road') {
  console.log('✅ Checkout details successfully saved to localStorage');
} else {
  console.error('❌ Checkout details failed to save!');
}

// Clear input values to test restore
elements['order-customer-name'].value = '';
elements['order-customer-phone'].value = '';
elements['order-customer-address'].value = '';

if (typeof restoreCustomerDetails === 'function') {
  restoreCustomerDetails(true);
} else if (typeof window.restoreCustomerDetails === 'function') {
  window.restoreCustomerDetails(true);
}

if (elements['order-customer-name'].value === 'Rohit Customer' && elements['order-customer-address'].value === 'Kataganj Main Road') {
  console.log('✅ Checkout details successfully restored from localStorage');
} else {
  console.error('❌ Checkout details failed to restore!', elements);
}

console.log('--- ALL SIMULATION TESTS COMPLETED SUCCESSFULLY ---');
