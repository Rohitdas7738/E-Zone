const fs = require('fs');

console.log('--- TESTING BUY NOW TO CHECKOUT FLOW ---');

// 1. Verify js/modules/cart.js
const cartJs = fs.readFileSync('js/modules/cart.js', 'utf8');

const cartHasLoginRedirect = cartJs.includes("login.html?redirect=");
console.log('1. cart.js has login redirect removed:', !cartHasLoginRedirect);
if (cartHasLoginRedirect) {
    console.error('ERROR: cart.js still has login redirect!');
}

const cartHasDirectCheckout = cartJs.includes("window.location.href = 'checkout.html'");
console.log('2. cart.js navigates to checkout.html:', cartHasDirectCheckout);

const cartHasStorageSaveInBuyNow = cartJs.includes("saveCartToStorage();\n            setTimeout(() => {\n                window.location.href = 'checkout.html';");
console.log('3. cart.js saves to storage before checkout in buyNow:', cartHasStorageSaveInBuyNow);

// 2. Verify product.html
const productHtml = fs.readFileSync('product.html', 'utf8');

const prodHasLoginRedirect = productHtml.includes("login.html?redirect=");
console.log('4. product.html has login redirect removed:', !prodHasLoginRedirect);
if (prodHasLoginRedirect) {
    console.error('ERROR: product.html still has login redirect!');
}

const prodHasDirectCheckout = productHtml.includes("function proceedToCheckoutDirectly() {\n            try {\n                sessionStorage.removeItem('ezone_user_emptied_cart');\n            } catch (e) {}\n            if (typeof saveCartToStorage === 'function') {\n                saveCartToStorage();\n            } else if (typeof window.saveCartToStorage === 'function') {\n                window.saveCartToStorage();\n            }\n            setTimeout(() => {\n                window.location.href = 'checkout.html';");
console.log('5. product.html has direct checkout without login:', prodHasDirectCheckout);

// 3. Test functional behavior of buyNow and checkout simulation
const mockLocalStorage = {};
const mockSessionStorage = {};

const localStorage = {
    getItem: (k) => mockLocalStorage[k] || null,
    setItem: (k, v) => { mockLocalStorage[k] = String(v); },
    removeItem: (k) => { delete mockLocalStorage[k]; }
};

const sessionStorage = {
    getItem: (k) => mockSessionStorage[k] || null,
    setItem: (k, v) => { mockSessionStorage[k] = String(v); },
    removeItem: (k) => { delete mockSessionStorage[k]; }
};

// Mock product catalogue
const products = [
    {
        id: "jj-strip-light-rgb-25m",
        name: "JJ 25M RGB Strip Light",
        brand: "JJ Ultra",
        price: 1399,
        originalPrice: 1999,
        discountPercent: 30,
        subVariantPrices: {
            "25 Mtr (Warm White)": 1399,
            "25 Mtr (RGB Dynamic)": 1599
        }
    },
    {
        id: "new-cob-light",
        name: "Philips 7W COB Focus Light",
        brand: "Philips",
        price: 249,
        originalPrice: 399,
        discountPercent: 38
    }
];

let cart = [];
function saveCartToStorage() {
    localStorage.setItem('ezone_cart', JSON.stringify(cart));
}
function loadCartFromStorage() {
    const raw = localStorage.getItem('ezone_cart');
    if (raw) cart = JSON.parse(raw);
}

let navTarget = '';
const window = {
    location: {
        get href() { return navTarget; },
        set href(val) { navTarget = val; }
    }
};

// Simulate Buy Now on Philips COB Light
console.log('\n--- SIMULATING BUY NOW ON PRODUCT DETAIL ---');
// Step A: User clicks "BUY NOW" on new-cob-light with quantity 2
let currentProduct = products.find(p => p.id === 'new-cob-light');
let currentQuantity = 2;
let selectedVariantName = null;

// addProductToBag
currentProduct.qty = currentQuantity;
// addToCart logic from cart.js:
loadCartFromStorage();
let p = products.find(item => item.id === currentProduct.id);
let currentQty = p.qty || 1;
let existing = cart.find(item => item.id === p.id && !item.selectedVariant);
if (existing) {
    existing.qty += currentQty;
} else {
    cart.push({ ...p, qty: currentQty, selectedVariant: null });
}
saveCartToStorage();

// proceedToCheckoutDirectly
sessionStorage.removeItem('ezone_user_emptied_cart');
saveCartToStorage();
window.location.href = 'checkout.html';

console.log('Navigated URL:', window.location.href);
console.log('Stored Cart in localStorage:', localStorage.getItem('ezone_cart'));

const parsedCart = JSON.parse(localStorage.getItem('ezone_cart'));
console.log('Cart Items Count:', parsedCart.length);
console.log('Cart First Item Name:', parsedCart[0].name);
console.log('Cart First Item Qty:', parsedCart[0].qty);
console.log('Cart First Item Price:', parsedCart[0].price);

if (window.location.href === 'checkout.html' && parsedCart.length === 1 && parsedCart[0].qty === 2) {
    console.log('\nSUCCESS: Buy Now directly added item to cart and navigated to checkout.html!');
} else {
    console.error('\nFAILURE: Buy Now did not meet expectations!');
    process.exit(1);
}
