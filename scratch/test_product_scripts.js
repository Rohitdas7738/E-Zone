const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('product.html', 'utf8');

// Extract all script tags in product.html
const scriptRegex = /<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi;
let match;
let inlineScripts = [];
while ((match = scriptRegex.exec(html)) !== null) {
    inlineScripts.push(match[1]);
}

console.log('Found inline script blocks:', inlineScripts.length);

// Setup mock browser environment
const mockDOM = {};
function getOrCreateEl(id) {
    if (!mockDOM[id]) {
        mockDOM[id] = {
            id,
            innerText: '',
            textContent: '',
            innerHTML: '',
            style: {},
            dataset: {},
            classList: {
                classes: new Set(),
                add: function(...c) { c.forEach(x => this.classes.add(x)); },
                remove: function(...c) { c.forEach(x => this.classes.delete(x)); },
                contains: function(x) { return this.classes.has(x); }
            },
            querySelector: () => null,
            querySelectorAll: () => [],
            setAttribute: () => {},
            getAttribute: () => null,
            appendChild: function(c) { (this.children = this.children || []).push(c); },
            addEventListener: () => {},
            removeEventListener: () => {},
            parentElement: null
        };
    }
    return mockDOM[id];
}

const sandbox = {
    window: {
        location: {
            search: '?id=jj-ultra-strip-lights-120-leds',
            pathname: '/product.html',
            href: 'http://localhost:3000/product.html?id=jj-ultra-strip-lights-120-leds'
        },
        addEventListener: () => {},
        removeEventListener: () => {},
        matchMedia: () => ({ matches: false }),
        localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
        sessionStorage: {
            getItem: (k) => k === 'ezone_catalog_return_state' ? '{"page":1}' : null,
            setItem: () => {},
            removeItem: () => {}
        },
        history: { length: 2, back: () => {}, replaceState: () => {} },
        scrollTo: () => {}
    },
    document: {
        documentElement: {
            classList: {
                classes: new Set(),
                add: function(...c) { c.forEach(x => this.classes.add(x)); },
                remove: function(...c) { c.forEach(x => this.classes.delete(x)); },
                contains: function(x) { return this.classes.has(x); }
            }
        },
        title: '',
        referrer: 'http://localhost:3000/',
        getElementById: (id) => getOrCreateEl(id),
        querySelector: (sel) => null,
        querySelectorAll: (sel) => [],
        createElement: (tag) => getOrCreateEl('mock_' + tag),
        addEventListener: () => {},
        removeEventListener: () => {}
    },
    URLSearchParams: class {
        constructor(search) { this.search = search; }
        get(key) { return key === 'id' ? 'jj-ultra-strip-lights-120-leds' : null; }
    },
    console: console,
    setTimeout: (cb) => { try { cb(); } catch(e) { console.error('setTimeout error:', e); } },
    clearTimeout: () => {},
    setInterval: () => {},
    clearInterval: () => {},
    localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
    sessionStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} }
};
sandbox.globalThis = sandbox;

// Load product dependencies
const productsCode = fs.readFileSync('js/data/products.js', 'utf8');
const localesCode = fs.readFileSync('js/data/locales.js', 'utf8');
const stateCode = fs.readFileSync('js/modules/state.js', 'utf8');
const filtersCode = fs.readFileSync('js/modules/filters.js', 'utf8');
const cartCode = fs.readFileSync('js/modules/cart.js', 'utf8');
const wishlistCode = fs.readFileSync('js/modules/wishlist.js', 'utf8');

vm.createContext(sandbox);
vm.runInContext(productsCode, sandbox);
vm.runInContext('window.originalProducts = originalProducts; window.products = originalProducts; globalThis.originalProducts = originalProducts; globalThis.products = originalProducts;', sandbox);
vm.runInContext(localesCode, sandbox);
vm.runInContext(stateCode, sandbox);
vm.runInContext(filtersCode, sandbox);
vm.runInContext(cartCode, sandbox);
vm.runInContext(wishlistCode, sandbox);

console.log('Dependencies loaded. Running product.html inline scripts...');

inlineScripts.forEach((code, idx) => {
    try {
        console.log(`Running inline script block ${idx + 1}...`);
        vm.runInContext(code, sandbox);
    } catch(e) {
        console.error(`ERROR in inline script block ${idx + 1}:`, e);
    }
});

// Run initProductPage
try {
    console.log('Testing initProductPage()...');
    vm.runInContext('if (typeof initProductPage === "function") initProductPage(); console.log("currentProduct inside VM:", currentProduct ? currentProduct.name : "null");', sandbox);
} catch(e) {
    console.error('ERROR in initProductPage():', e);
}
