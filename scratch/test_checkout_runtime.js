const fs = require('fs');
const vm = require('vm');

// Mock a lightweight browser environment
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
                add: () => {},
                remove: () => {},
                toggle: () => {},
                contains: () => false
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
    getItem: (k) => mockLocalStorage._data[k] || null,
    setItem: (k, v) => { mockLocalStorage._data[k] = String(v); },
    removeItem: (k) => { delete mockLocalStorage._data[k]; },
    clear: () => { mockLocalStorage._data = {}; }
};

const sandbox = {
    console: console,
    setTimeout: setTimeout,
    clearTimeout: clearTimeout,
    setInterval: setInterval,
    clearInterval: clearInterval,
    window: {},
    document: {
        getElementById: (id) => mockElement(id),
        querySelectorAll: () => [],
        querySelector: () => null,
        createElement: (tag) => mockElement(tag),
        body: mockElement('body'),
        addEventListener: () => {},
        removeEventListener: () => {}
    },
    localStorage: mockLocalStorage,
    sessionStorage: mockLocalStorage,
    navigator: {
        geolocation: {
            getCurrentPosition: () => {}
        }
    },
    location: { href: 'checkout.html', reload: () => {} }
};
sandbox.window = sandbox;

vm.createContext(sandbox);

const scriptFiles = [
    'js/data/locales.js',
    'js/data/products.js',
    'js/data/config.js',
    'js/modules/state.js',
    'js/modules/share.js',
    'js/modules/wishlist.js',
    'js/modules/cart.js'
];

scriptFiles.forEach(file => {
    try {
        const code = fs.readFileSync(file, 'utf8');
        vm.runInContext(code, sandbox);
        console.log(`Loaded ${file} successfully`);
    } catch (e) {
        console.error(`Error in ${file}:`, e);
    }
});

// Now extract inline script from checkout.html
const checkoutHtml = fs.readFileSync('checkout.html', 'utf8');
const inlineMatch = checkoutHtml.match(/<!-- Page Controller & Interactive Logic -->\s*<script>([\s\S]*?)<\/script>/);

if (inlineMatch) {
    try {
        vm.runInContext(inlineMatch[1], sandbox);
        console.log('Loaded inline script from checkout.html successfully');
    } catch (e) {
        console.error('Error in checkout.html inline script:', e);
    }
} else {
    console.log('Could not find inline script in checkout.html');
}

// Test renderCartPage with empty cart
try {
    sandbox.renderCartPage();
    console.log('renderCartPage() empty ran successfully');
} catch (e) {
    console.error('Error running renderCartPage() empty:', e);
}

// Test renderCartPage with realistic cart items
sandbox.cart = [
    {
        id: "jj-ultra-strip-lights-120-leds",
        name: "Strip Lights (120 LEDS)",
        brand: "JJ Ultra",
        category: "lights and decoratives light",
        price: 299,
        originalPrice: 399,
        qty: 2,
        selectedVariant: "Color: Warm White | 5 Meter",
        image: "product-images/jj-strip-light-warm-white.webp"
    },
    {
        id: "jj-led-driver-strip-lights",
        name: "LED Driver for Strip Lights",
        brand: "JJ Ultra",
        category: "accesories",
        price: 399,
        originalPrice: 499,
        qty: 1,
        selectedVariant: "5 AMP Driver",
        image: "product-images/jj-led-driver-strip.webp"
    }
];

try {
    sandbox.renderCartPage();
    console.log('renderCartPage() with items ran successfully');
    console.log('cart-items-container innerHTML length:', domElements['cart-items-container']?.innerHTML.length);
    console.log('summary-products-list innerHTML length:', domElements['summary-products-list']?.innerHTML.length);
    console.log('summary-items-total:', domElements['summary-items-total']?.innerText);
    console.log('summary-discount:', domElements['summary-discount']?.innerText);
    console.log('summary-grand-total:', domElements['summary-grand-total']?.innerText);
    console.log('summary-total-savings:', domElements['summary-total-savings']?.innerText);
} catch (e) {
    console.error('Error running renderCartPage() with items:', e);
}
