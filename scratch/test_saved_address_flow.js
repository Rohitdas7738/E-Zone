const fs = require('fs');
const path = require('path');
const vm = require('vm');

const checkoutPath = path.join(__dirname, '..', 'checkout.html');
const checkoutHtml = fs.readFileSync(checkoutPath, 'utf8');

console.log('=== CHECKOUT SAVED LOCATION / ADDRESS FEATURE VERIFICATION ===\n');

// 1. Static Markup Verification
const staticTests = [
    { name: 'Address mode selector container exists', test: checkoutHtml.includes('id="address-mode-selector"') },
    { name: 'Use Saved Address button exists', test: checkoutHtml.includes('id="btn-mode-saved"') && checkoutHtml.includes('switchAddressMode(\'saved\')') },
    { name: 'Add New Address button exists', test: checkoutHtml.includes('id="btn-mode-new"') && checkoutHtml.includes('switchAddressMode(\'new\')') },
    { name: 'Saved address view card exists', test: checkoutHtml.includes('id="saved-address-view"') },
    { name: 'Saved address name and phone element exists', test: checkoutHtml.includes('id="saved-addr-name-phone"') },
    { name: 'Saved address full text element exists', test: checkoutHtml.includes('id="saved-addr-full-text"') },
    { name: 'Saved address sub text element exists', test: checkoutHtml.includes('id="saved-addr-sub-text"') },
    { name: 'Saved address GPS badge exists', test: checkoutHtml.includes('id="saved-addr-gps-badge"') },
    { name: 'Saved address Edit button exists', test: checkoutHtml.includes('onclick="editSavedAddress()"') },
    { name: 'Form input fields container exists', test: checkoutHtml.includes('id="form-input-fields"') },
    { name: 'New address header banner exists', test: checkoutHtml.includes('id="new-address-header"') },
    { name: 'Cancel edit saved address button exists', test: checkoutHtml.includes('onclick="cancelEditSavedAddress()"') },
    { name: 'Save as default checkbox exists', test: checkoutHtml.includes('id="save-as-default-address"') },
    { name: 'Multilingual data keys present for saved address tabs', test: checkoutHtml.includes('data-key="checkout-tab-saved-address"') && checkoutHtml.includes('data-key="checkout-tab-new-address"') }
];

let staticPassed = true;
staticTests.forEach(t => {
    if (t.test) {
        console.log(`✅ [PASS] ${t.name}`);
    } else {
        console.log(`❌ [FAIL] ${t.name}`);
        staticPassed = false;
    }
});

if (!staticPassed) {
    console.error('\nStatic markup verification failed!');
    process.exit(1);
}

// 2. Behavioral & State Management Verification
console.log('\n--- Testing Dynamic Address States & User Lifecycle ---');

// Mock localStorage
const storage = {};
const mockLocalStorage = {
    getItem: (k) => storage[k] || null,
    setItem: (k, v) => { storage[k] = String(v); },
    removeItem: (k) => { delete storage[k]; },
    clear: () => { Object.keys(storage).forEach(k => delete storage[k]); }
};

function createMockElement(id, initialText = '') {
    return {
        id,
        innerText: initialText,
        innerHTML: initialText,
        value: initialText,
        checked: true,
        className: '',
        _classes: [],
        classList: {
            add: function(...c) { this._classes = (this._classes || []).concat(c.filter(Boolean)); },
            remove: function(...c) { this._classes = (this._classes || []).filter(x => !c.includes(x)); },
            contains: function(c) { return (this._classes || []).includes(c); }
        },
        setAttribute: () => {},
        getAttribute: () => null,
        addEventListener: () => {},
        removeEventListener: () => {},
        focus: () => {},
        scrollIntoView: () => {}
    };
}

const mockDom = {
    'address-mode-selector': createMockElement('address-mode-selector'),
    'saved-address-view': createMockElement('saved-address-view'),
    'form-input-fields': createMockElement('form-input-fields'),
    'new-address-header': createMockElement('new-address-header'),
    'new-address-header-title': createMockElement('new-address-header-title'),
    'btn-mode-saved': createMockElement('btn-mode-saved'),
    'btn-mode-new': createMockElement('btn-mode-new'),
    'saved-addr-name-phone': createMockElement('saved-addr-name-phone'),
    'saved-addr-full-text': createMockElement('saved-addr-full-text'),
    'saved-addr-sub-text': createMockElement('saved-addr-sub-text'),
    'saved-addr-gps-badge': createMockElement('saved-addr-gps-badge'),
    'saved-addr-gps-summary': createMockElement('saved-addr-gps-summary'),
    'saved-addr-maps-link': createMockElement('saved-addr-maps-link'),
    'save-as-default-address': createMockElement('save-as-default-address'),
    'order-customer-name': createMockElement('order-customer-name'),
    'order-customer-phone': createMockElement('order-customer-phone'),
    'order-customer-altphone': createMockElement('order-customer-altphone'),
    'order-customer-city': createMockElement('order-customer-city'),
    'order-customer-address': createMockElement('order-customer-address'),
    'order-customer-pincode': createMockElement('order-customer-pincode'),
    'order-customer-notes': createMockElement('order-customer-notes'),
    'remember-customer-details': createMockElement('remember-customer-details'),
    'location-detect-badge': createMockElement('location-detect-badge'),
    'fulfillment-card-delivery': createMockElement('fulfillment-card-delivery'),
    'fulfillment-card-pickup': createMockElement('fulfillment-card-pickup'),
    'delivery-radio-dot': createMockElement('delivery-radio-dot'),
    'pickup-radio-dot': createMockElement('pickup-radio-dot'),
    'address-container': createMockElement('address-container'),
    'store-pickup-info': createMockElement('store-pickup-info')
};

// Set initial classes matching HTML
mockDom['address-mode-selector'].classList.add('hidden');
mockDom['saved-address-view'].classList.add('hidden');
mockDom['new-address-header'].classList.add('hidden');

// Extract the script logic from checkout.html
const sandbox = {
    localStorage: mockLocalStorage,
    sessionStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
    document: {
        getElementById: (id) => mockDom[id] || null,
        activeElement: null
    },
    window: { currentLang: 'en' },
    showToastMessage: () => {},
    setTimeout: (fn) => fn(),
    console: console
};

vm.createContext(sandbox);

// Extract the customer/address script functions from checkout.html
const fnExtract = `
${checkoutHtml.substring(checkoutHtml.indexOf("let currentFulfillmentType = 'delivery';"), checkoutHtml.indexOf("// GPS Location Auto-Detection"))}
`;

vm.runInContext(fnExtract, sandbox);

// TEST 1: First-Time Customer Experience
console.log('\n[Scenario 1] First-Time Customer (Empty LocalStorage)');
sandbox.renderAddressSection();
const isSelectorHiddenFirstTime = mockDom['address-mode-selector'].classList.contains('hidden');
const isSavedViewHiddenFirstTime = mockDom['saved-address-view'].classList.contains('hidden');
const isFormVisibleFirstTime = !mockDom['form-input-fields'].classList.contains('hidden');

if (isSelectorHiddenFirstTime && isSavedViewHiddenFirstTime && isFormVisibleFirstTime) {
    console.log('✅ [PASS] First-time customer sees regular input form with zero unnecessary options');
} else {
    console.error('❌ [FAIL] First-time customer UI state incorrect!');
    process.exit(1);
}

// TEST 2: Customer Enters Address for First Time & Saves
console.log('\n[Scenario 2] Customer Enters Address for First Time');
mockDom['order-customer-name'].value = 'Aniket Mukherjee';
mockDom['order-customer-phone'].value = '9830123456';
mockDom['order-customer-address'].value = 'B-9/42, Central Park, Kalyani';
mockDom['order-customer-city'].value = 'Kalyani';
mockDom['order-customer-pincode'].value = '741235';
mockDom['save-as-default-address'].checked = true;

sandbox.saveCustomerDetails();

const savedRaw = mockLocalStorage.getItem('ezone_saved_address');
if (savedRaw) {
    const saved = JSON.parse(savedRaw);
    console.log(`Saved address in storage: ${saved.name}, ${saved.address}, PIN: ${saved.pincode}`);
    if (saved.name === 'Aniket Mukherjee' && saved.address.includes('Kalyani')) {
        console.log('✅ [PASS] Address was intelligently saved to localStorage (ezone_saved_address)');
    } else {
        console.error('❌ [FAIL] Address data mismatch!');
        process.exit(1);
    }
} else {
    console.error('❌ [FAIL] Address was not saved to ezone_saved_address!');
    process.exit(1);
}

// TEST 3: Returning Customer Experience
console.log('\n[Scenario 3] Returning Customer Revisited Checkout');
// Reset input form elements to empty to simulate fresh page load
mockDom['order-customer-name'].value = '';
mockDom['order-customer-phone'].value = '';
mockDom['order-customer-address'].value = '';
mockDom['order-customer-city'].value = '';
mockDom['order-customer-pincode'].value = '';

// Run restoreCustomerDetails() as occurs on checkout page load
sandbox.restoreCustomerDetails();

const isSelectorVisibleReturning = !mockDom['address-mode-selector'].classList.contains('hidden');
const isSavedViewVisibleReturning = !mockDom['saved-address-view'].classList.contains('hidden');
const isFormHiddenReturning = mockDom['form-input-fields'].classList.contains('hidden');
const cardText = mockDom['saved-addr-full-text'].innerText;
const cardRecipient = mockDom['saved-addr-name-phone'].innerText;

console.log(`Saved Card Display: ${cardRecipient}`);
console.log(`Saved Card Address: ${cardText}`);

if (isSelectorVisibleReturning && isSavedViewVisibleReturning && isFormHiddenReturning && cardText.includes('B-9/42')) {
    console.log('✅ [PASS] Returning customer automatically sees "Use Saved Address" card with active toggle');
} else {
    console.error('❌ [FAIL] Returning customer did not see saved address card properly!');
    process.exit(1);
}

// TEST 4: Background Form Synchronization for Order Placement
console.log('\n[Scenario 4] Synchronized Input Verification');
// Even though form is hidden, input elements MUST be populated with saved values
const inputAddressVal = mockDom['order-customer-address'].value;
const inputPhoneVal = mockDom['order-customer-phone'].value;
if (inputAddressVal === 'B-9/42, Central Park, Kalyani' && inputPhoneVal === '9830123456') {
    console.log('✅ [PASS] Underlying form inputs remain 100% synchronized with saved address for seamless order execution');
} else {
    console.error('❌ [FAIL] Form inputs were not synchronized!', { inputAddressVal, inputPhoneVal });
    process.exit(1);
}

// TEST 5: Switching to "Add New Address"
console.log('\n[Scenario 5] User clicks "Add New Address"');
sandbox.switchAddressMode('new');

const isSavedViewHiddenNewMode = mockDom['saved-address-view'].classList.contains('hidden');
const isFormVisibleNewMode = !mockDom['form-input-fields'].classList.contains('hidden');
const isNewHeaderVisible = !mockDom['new-address-header'].classList.contains('hidden');
const addressCleared = mockDom['order-customer-address'].value === '';

if (isSavedViewHiddenNewMode && isFormVisibleNewMode && isNewHeaderVisible && addressCleared) {
    console.log('✅ [PASS] Switched to new address entry mode with clean fields and back-link');
} else {
    console.error('❌ [FAIL] Add New Address mode state incorrect!');
    process.exit(1);
}

// TEST 6: User cancels adding new address
console.log('\n[Scenario 6] User cancels and returns to saved address');
sandbox.cancelEditSavedAddress();
if (!mockDom['saved-address-view'].classList.contains('hidden') && mockDom['form-input-fields'].classList.contains('hidden')) {
    console.log('✅ [PASS] Cleanly returned to saved address card view');
} else {
    console.error('❌ [FAIL] Return to saved address failed!');
    process.exit(1);
}

// TEST 7: Edit Saved Address
console.log('\n[Scenario 7] User clicks "Edit" on saved address card');
sandbox.editSavedAddress();
const isFormVisibleEdit = !mockDom['form-input-fields'].classList.contains('hidden');
const addressPopulatedForEdit = mockDom['order-customer-address'].value === 'B-9/42, Central Park, Kalyani';

if (isFormVisibleEdit && addressPopulatedForEdit) {
    console.log('✅ [PASS] Edit mode opened form pre-filled with existing saved address');
} else {
    console.error('❌ [FAIL] Edit saved address did not pre-fill correctly!');
    process.exit(1);
}

// TEST 8: Store Pickup Toggle Handling
console.log('\n[Scenario 8] Store Pickup Fulfillment Toggle');
sandbox.toggleFulfillmentType('pickup');
const isSelectorHiddenOnPickup = mockDom['address-mode-selector'].classList.contains('hidden');
const isSavedCardHiddenOnPickup = mockDom['saved-address-view'].classList.contains('hidden');
const isFormInputsVisibleOnPickup = !mockDom['form-input-fields'].classList.contains('hidden');

if (isSelectorHiddenOnPickup && isSavedCardHiddenOnPickup && isFormInputsVisibleOnPickup) {
    console.log('✅ [PASS] Store pickup gracefully hides street address options while keeping contact fields available');
} else {
    console.error('❌ [FAIL] Store pickup toggle state incorrect!');
    process.exit(1);
}

// Switch back to delivery
sandbox.toggleFulfillmentType('delivery');
if (!mockDom['address-mode-selector'].classList.contains('hidden')) {
    console.log('✅ [PASS] Switching back to delivery restores saved address selection');
} else {
    console.error('❌ [FAIL] Delivery restore failed!');
    process.exit(1);
}

console.log('\n🎉 ALL SAVED LOCATION & ADDRESS SUITE TESTS PASSED WITH 100% SUCCESS! 🎉');
