const fs = require('fs');
const vm = require('vm');

console.log('=== TESTING PRODUCT DETAIL PAGE EXECUTION ===');

// 1. Verify product exists in products.js
const baseline = JSON.parse(fs.readFileSync('scratch/original_products_baseline.json', 'utf8'));
const existsInBaseline = baseline.ids.includes('jj-ultra-strip-lights-120-leds');
console.log('Product in baseline IDs:', existsInBaseline);

const productsCode = fs.readFileSync('js/data/products.js', 'utf8');
const stateCode = fs.readFileSync('js/modules/state.js', 'utf8');

const sandbox = {
    window: {
        location: {
            search: '?id=jj-ultra-strip-lights-120-leds',
            pathname: '/product.html',
            href: 'http://localhost:3000/product.html?id=jj-ultra-strip-lights-120-leds'
        },
        addEventListener: () => {},
        matchMedia: () => ({ matches: false }),
        localStorage: { getItem: () => null, setItem: () => {} },
        sessionStorage: {
            getItem: (k) => k === 'ezone_catalog_return_state' ? '{"page":1}' : null,
            setItem: () => {},
            removeItem: () => {}
        }
    },
    document: {
        documentElement: { classList: { add: (c) => console.log('html.classList.add:', c), remove: (c) => console.log('html.classList.remove:', c) } },
        title: '',
        getElementById: (id) => ({
            id,
            innerText: '',
            textContent: '',
            innerHTML: '',
            style: {},
            classList: { add: () => {}, remove: () => {}, contains: () => false },
            setAttribute: () => {},
            appendChild: () => {}
        }),
        querySelectorAll: () => [],
        addEventListener: () => {}
    },
    URLSearchParams: class {
        get(key) { return key === 'id' ? 'jj-ultra-strip-lights-120-leds' : null; }
    },
    console: console,
    setTimeout: (cb) => cb(),
    clearTimeout: () => {}
};
sandbox.globalThis = sandbox;

vm.createContext(sandbox);
vm.runInContext(productsCode, sandbox);
vm.runInContext(stateCode, sandbox);

const prods = sandbox.window.products;
const target = prods.find(p => p.id === 'jj-ultra-strip-lights-120-leds');
console.log('Found in window.products:', !!target);
if (target) {
    console.log('Target product ID:', target.id);
    console.log('Target product Name:', target.name);
    console.log('Target product Category:', target.category);
    console.log('Target product Price:', target.price);
}

// Now test state-preserver.js execution
console.log('\nTesting state-preserver.js on product page:');
const statePreserverCode = fs.readFileSync('js/modules/state-preserver.js', 'utf8');
vm.runInContext(statePreserverCode, sandbox);

console.log('Done test_product_detail.');
