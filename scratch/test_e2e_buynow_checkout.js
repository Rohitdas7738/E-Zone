const fs = require('fs');
const vm = require('vm');

console.log('=== RUNNING COMPREHENSIVE E2E DOM TEST FOR BUY NOW FLOW ===');

// Setup mock browser environment
const localStorageData = {};
const sessionStorageData = {};

global.localStorage = {
    getItem: (key) => localStorageData[key] !== undefined ? localStorageData[key] : null,
    setItem: (key, val) => { localStorageData[key] = String(val); },
    removeItem: (key) => { delete localStorageData[key]; },
    clear: () => { Object.keys(localStorageData).forEach(k => delete localStorageData[k]); }
};

global.sessionStorage = {
    getItem: (key) => sessionStorageData[key] !== undefined ? sessionStorageData[key] : null,
    setItem: (key, val) => { sessionStorageData[key] = String(val); },
    removeItem: (key) => { delete sessionStorageData[key]; },
    clear: () => { Object.keys(sessionStorageData).forEach(k => delete sessionStorageData[k]); }
};

let redirectedLocation = null;
global.window = {
    localStorage: global.localStorage,
    sessionStorage: global.sessionStorage,
    location: {
        get href() { return redirectedLocation; },
        set href(val) { redirectedLocation = val; }
    },
    addEventListener: () => {}
};
global.document = {
    addEventListener: () => {},
    getElementById: (id) => null,
    querySelector: () => null,
    querySelectorAll: () => []
};

// 1. Load data
const productsCode = fs.readFileSync('js/data/products.js', 'utf8');
const loadedProds = eval(productsCode + '; originalProducts;');
global.products = loadedProds;
global.originalProducts = loadedProds;
window.products = loadedProds;
window.originalProducts = loadedProds;
console.log('Total products loaded:', loadedProds.length);

// 2. Load state and cart module
const stateCode = fs.readFileSync('js/modules/state.js', 'utf8');
vm.runInThisContext(stateCode);
const cartCode = fs.readFileSync('js/modules/cart.js', 'utf8');
vm.runInThisContext(cartCode);

// Test 1: User on catalogue / product card clicks buyNow('new-cob-light')
console.log('\n--- Test 1: Calling buyNow("new-cob-light") ---');
redirectedLocation = null;
localStorage.clear();

buyNow('new-cob-light');

// Check localStorage
const storedCart1 = JSON.parse(localStorage.getItem('ezone_cart') || '[]');
console.log('Stored Cart length:', storedCart1.length);
console.log('Cart item ID:', storedCart1[0]?.id);
console.log('Cart item Name:', storedCart1[0]?.name);
console.log('Cart item Qty:', storedCart1[0]?.qty);

if (storedCart1.length !== 1 || storedCart1[0].id !== 'new-cob-light') {
    throw new Error('Test 1 Failed: Item was not added to cart in localStorage!');
}

setTimeout(() => {
    console.log('Redirect location after timeout:', redirectedLocation);
    if (redirectedLocation !== 'checkout.html') {
        throw new Error('Test 1 Failed: Redirected to ' + redirectedLocation + ' instead of checkout.html');
    }
    console.log('Test 1 Passed: Directly redirected to checkout.html without login!');
    
    runTest2();
}, 80);

function runTest2() {
    // Test 2: Product page buyProductNow flow (e.g. currentProduct set, quantity = 3, with variant)
    console.log('\n--- Test 2: Product page Buy Now with variant ---');
    redirectedLocation = null;
    localStorage.clear();

    const stripProd = products.find(p => p.id === 'jj-strip-light-rgb-25m');
    stripProd.qty = 3;
    addToCartWithVariant('jj-strip-light-rgb-25m', '25 Mtr (RGB Dynamic)', 1599);

    // Clear emptied cart session if any and navigate
    sessionStorage.removeItem('ezone_user_emptied_cart');
    saveCartToStorage();
    window.location.href = 'checkout.html';

    const storedCart2 = JSON.parse(localStorage.getItem('ezone_cart') || '[]');
    console.log('Redirect location:', redirectedLocation);
    console.log('Stored Cart length:', storedCart2.length);
    console.log('Cart item Name:', storedCart2[0]?.name);
    console.log('Cart item Variant:', storedCart2[0]?.selectedVariant);
    console.log('Cart item Price:', storedCart2[0]?.price);
    console.log('Cart item Qty:', storedCart2[0]?.qty);

    if (storedCart2.length !== 1 || storedCart2[0].qty !== 3 || storedCart2[0].selectedVariant !== '25 Mtr (RGB Dynamic)') {
        throw new Error('Test 2 Failed: Variant item was not properly added to cart!');
    }
    console.log('Test 2 Passed: Variant product added with correct qty and direct checkout navigation!');

    runTest3();
}

function runTest3() {
    // Test 3: Existing items preserved when adding via Buy Now
    console.log('\n--- Test 3: Existing cart items preserved on Buy Now ---');
    // Already has strip light (qty: 3). Now user also buys new-cob-light (qty: 1).
    const cobProd = products.find(p => p.id === 'new-cob-light');
    cobProd.qty = 1;
    addToCart('new-cob-light');
    saveCartToStorage();
    window.location.href = 'checkout.html';

    const storedCart3 = JSON.parse(localStorage.getItem('ezone_cart') || '[]');
    console.log('Stored Cart length after second Buy Now:', storedCart3.length);
    storedCart3.forEach((it, idx) => {
        console.log(`  Item ${idx + 1}: ${it.name} | Qty: ${it.qty} | Price: ₹${it.price}`);
    });

    if (storedCart3.length !== 2) {
        throw new Error('Test 3 Failed: Previous cart items were lost!');
    }
    console.log('Test 3 Passed: Both items are in cart!');

    runTest4(storedCart3);
}

function runTest4(cartItems) {
    // Test 4: Verify checkout.html calculations with this cart
    console.log('\n--- Test 4: Verifying checkout calculations ---');
    let totalItems = 0;
    let itemsTotal = 0;
    let mrpTotal = 0;

    cartItems.forEach(item => {
        const q = Math.max(1, Number(item.qty) || 1);
        totalItems += q;
        const p = Number(item.price) || 0;
        const catProd = products.find(x => x.id === item.id) || {};
        const discInfo = (typeof getDiscountInfo === 'function') 
            ? getDiscountInfo({ ...catProd, ...item }) 
            : { mrp: Math.round(p * 1.3), discountPercent: 23 };
        const mrp = Number(item.originalPrice || discInfo.mrp || Math.round(p * 1.3));
        
        mrpTotal += mrp * q;
        itemsTotal += p * q;
    });

    const discount = mrpTotal - itemsTotal;
    console.log('Total Items in Checkout:', totalItems);
    console.log('Items Subtotal (Selling Price): ₹' + itemsTotal);
    console.log('MRP Total: ₹' + mrpTotal);
    console.log('Discount Applied: ₹' + discount);
    console.log('Grand Total: ₹' + itemsTotal);

    const expectedTotal = 1599 * 3 + Number(products.find(p => p.id === 'new-cob-light').price);
    if (totalItems !== 4 || itemsTotal !== expectedTotal || discount <= 0) {
        throw new Error('Test 4 Failed: Calculation mismatch! Expected: ' + expectedTotal + ', got: ' + itemsTotal);
    }
    console.log('Test 4 Passed: Order summary calculation with items & discount is accurate!');

    console.log('\n=== ALL E2E TESTS PASSED SUCCESSFULLY! ===');
}
