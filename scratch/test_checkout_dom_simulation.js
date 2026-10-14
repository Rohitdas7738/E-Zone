// DOM simulation test for checkout.html delivery logic
const fs = require('fs');
const assert = require('assert');

// Simple DOM Mock
class ElementMock {
    constructor(id) {
        this.id = id;
        this.value = '';
        this.innerText = '';
        this.innerHTML = '';
        this.className = '';
        this.classList = {
            classes: new Set(),
            add: (cls) => this.classList.classes.add(cls),
            remove: (cls) => this.classList.classes.delete(cls),
            contains: (cls) => this.classList.classes.has(cls)
        };
        this.listeners = {};
    }
    addEventListener(evt, fn) {
        if (!this.listeners[evt]) this.listeners[evt] = [];
        this.listeners[evt].push(fn);
    }
    trigger(evt) {
        if (this.listeners[evt]) {
            this.listeners[evt].forEach(fn => fn());
        }
    }
    scrollIntoView() {}
    focus() {}
}

const elements = {};
function getElement(id) {
    if (!elements[id]) {
        elements[id] = new ElementMock(id);
    }
    return elements[id];
}

global.document = {
    getElementById: (id) => getElement(id),
    querySelectorAll: () => [],
    addEventListener: () => {},
    removeEventListener: () => {}
};
global.window = global;
global.window.addEventListener = () => {};
global.window.removeEventListener = () => {};
global.localStorage = {
    store: {},
    getItem: (k) => global.localStorage.store[k] || null,
    setItem: (k, v) => { global.localStorage.store[k] = String(v); },
    removeItem: (k) => { delete global.localStorage.store[k]; }
};
global.sessionStorage = {
    store: {},
    getItem: (k) => global.sessionStorage.store[k] || null,
    setItem: (k, v) => { global.sessionStorage.store[k] = String(v); },
    removeItem: (k) => { delete global.sessionStorage.store[k]; }
};

// Load functions from checkout.html
const htmlContent = fs.readFileSync('checkout.html', 'utf8');

// Extract script content
const scriptMatch = htmlContent.match(/<script>([\s\S]*?)<\/script>[\s\S]*?<!-- POLICY/);
if (!scriptMatch) {
    console.error("Could not find script block!");
    process.exit(1);
}

// Prepare execution context with dummy globals
global.cart = [
    { id: 'item1', name: 'Anchor Switch', price: 49, qty: 2 }
];
global.products = [];
global.originalProducts = [];

// Evaluate the script in our mocked environment
try {
    eval(scriptMatch[1]);
    console.log("✓ Successfully parsed and executed checkout.html script!");
} catch (e) {
    console.error("Evaluation error:", e);
    process.exit(1);
}

async function runTests() {
    console.log("\n=== RUNNING CHECKOUT DOM WORKFLOW SIMULATION ===");

    // 1. Initial State (Kataganj / 0 km)
    getElement('order-customer-pincode').value = '741250';
    await updateDeliveryDistanceAndFee();

    assert.strictEqual(window.currentDeliveryCalc.fee, 0, "Initial fee should be 0 (Free)");
    assert.strictEqual(window.currentDeliveryCalc.isAvailable, true, "Initial delivery should be available");
    assert.strictEqual(getElement('delivery-distance-info-card').classList.contains('hidden'), false, "Info card should be visible");
    assert.strictEqual(getElement('delivery-unavailable-alert').classList.contains('hidden'), true, "Alert should be hidden");
    console.log("✓ Initial local distance (741250 / 0 km): Delivery fee = FREE, alert = hidden");

    // 2. Kanchrapara PIN 741245 (~3.7 km, slab: 3-5 km -> ₹30)
    getElement('order-customer-pincode').value = '741245';
    await updateDeliveryDistanceAndFee();
    assert.strictEqual(window.currentDeliveryCalc.dist, 3.7, "Distance for 741245 should be 3.7 km");
    assert.strictEqual(window.currentDeliveryCalc.fee, 30, "Fee for 741245 should be ₹30");
    assert.strictEqual(window.currentDeliveryCalc.isAvailable, true);
    assert.strictEqual(getElement('delivery-distance-info-card').classList.contains('hidden'), false);
    assert.strictEqual(getElement('delivery-unavailable-alert').classList.contains('hidden'), true);
    console.log("✓ Kanchrapara (741245 / 3.7 km): Delivery fee = ₹30, alert = hidden");

    // 3. Chakdaha PIN 741222 (~16.4 km, slab: 16-20 km -> ₹120)
    getElement('order-customer-pincode').value = '741222';
    await updateDeliveryDistanceAndFee();
    assert.strictEqual(window.currentDeliveryCalc.dist, 16.4, "Distance for 741222 should be 16.4 km");
    assert.strictEqual(window.currentDeliveryCalc.fee, 120, "Fee for 741222 should be ₹120");
    assert.strictEqual(window.currentDeliveryCalc.isAvailable, true);
    console.log("✓ Chakdaha (741222 / 16.4 km): Delivery fee = ₹120, alert = hidden");

    // 4. Krishnanagar City PIN 741102 (~51.7 km, > 50 km -> Red Alert!)
    getElement('order-customer-pincode').value = '741102';
    await updateDeliveryDistanceAndFee();
    assert.strictEqual(window.currentDeliveryCalc.dist, 51.7, "Distance for 741102 should be 51.7 km");
    assert.strictEqual(window.currentDeliveryCalc.isAvailable, false, "Should be unavailable for >50 km");
    assert.strictEqual(getElement('delivery-distance-info-card').classList.contains('hidden'), true, "Distance info card should be hidden when >50km");
    assert.strictEqual(getElement('delivery-unavailable-alert').classList.contains('hidden'), false, "Red alert must be visible when >50km");
    assert.strictEqual(getElement('delivery-alert-dist-val').innerText, '51.7 km');
    assert.strictEqual(getElement('footer-delivery-unavailable-warning').classList.contains('hidden'), false, "Footer warning must be visible when >50km");
    console.log("✓ Krishnanagar City (741102 / 51.7 km): Service Not Available In This Area RED ALERT displayed!");

    // Fill required customer name, phone, address
    getElement('order-customer-name').value = 'Test User';
    getElement('order-customer-phone').value = '9876543210';
    getElement('order-customer-address').value = 'Some Street Far Away';

    let openedUrl = null;
    global.window.open = (url) => { openedUrl = url; };

    confirmOrderOnWhatsApp();
    assert.strictEqual(openedUrl, null, "WhatsApp URL should NOT open when distance > 50 km");
    const toastEl = getElement('ezone-global-toast');
    console.log("Toast element classes:", Array.from(toastEl.classList.classes));
    console.log("Toast element content:", toastEl.innerHTML);
    assert.ok(toastEl.innerHTML.includes("Service Not Available In This Area"), "Toast message must contain Service Not Available In This Area");
    console.log("✓ Order placement blocked when > 50 km: WhatsApp prevented, toast error displayed!");

    // 6. Test Switching to Store Pickup
    toggleFulfillmentType('pickup');
    assert.strictEqual(getElement('delivery-unavailable-alert').classList.contains('hidden'), true, "Alert must hide when Store Pickup is chosen");
    assert.strictEqual(getElement('delivery-distance-info-card').classList.contains('hidden'), true, "Distance card hides in Store Pickup");
    assert.strictEqual(getElement('footer-delivery-unavailable-warning').classList.contains('hidden'), true, "Footer warning hides in Store Pickup");

    // Now try confirmOrderOnWhatsApp with Store Pickup
    openedUrl = null;
    confirmOrderOnWhatsApp();
    assert.ok(openedUrl !== null, "WhatsApp should open when Store Pickup is selected!");
    assert.ok(openedUrl.includes("Self%20Store%20Pickup"), "WhatsApp message must indicate Store Pickup");
    assert.ok(openedUrl.includes("FREE"), "WhatsApp message must indicate FREE delivery for Store Pickup");
    console.log("✓ Switch to Store Pickup: Red alert removed, delivery fee = FREE, order successfully confirmed on WhatsApp!");

    console.log("\nALL CHECKOUT DOM WORKFLOW SIMULATION TESTS PASSED 100%!");
}

runTests();
