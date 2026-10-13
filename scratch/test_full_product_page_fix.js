const fs = require('fs');
const vm = require('vm');

console.log('=== VERIFYING PRODUCT DETAIL PAGE FIX ===');

// 1. Simulate the exact browser environment
const stateStorage = {
    'ezone_catalog_return_state': JSON.stringify({
        version: 3,
        category: 'lights and decoratives light',
        brand: 'JJ Ultra',
        search: '',
        page: 1,
        scrollY: 1450,
        timestamp: Date.now()
    }),
    'ezone_return_product_id': 'jj-ultra-strip-lights-120-leds',
    'ezone_return_from_product': 'true'
};

const domElements = {};

function createMockElement(tag, id = '') {
    const el = {
        tagName: tag.toUpperCase(),
        id: id,
        innerText: '',
        textContent: '',
        innerHTML: '',
        dataset: {},
        style: {},
        classList: {
            _list: new Set(),
            add: function(...classes) { classes.forEach(c => this._list.add(c)); },
            remove: function(...classes) { classes.forEach(c => this._list.delete(c)); },
            contains: function(c) { return this._list.has(c); },
            toggle: function(c, val) { if (val === undefined) val = !this._list.has(c); if (val) this._list.add(c); else this._list.delete(c); return val; },
            toString: function() { return Array.from(this._list).join(' '); }
        },
        children: [],
        appendChild: function(child) { this.children.push(child); return child; },
        removeChild: function(child) { const idx = this.children.indexOf(child); if (idx >= 0) this.children.splice(idx, 1); return child; },
        setAttribute: function(k, v) { this[k] = v; },
        getAttribute: function(k) { return this[k] || null; },
        querySelector: function(sel) {
            for (let child of this.children) {
                if (child.classList && sel.startsWith('.') && child.classList.contains(sel.slice(1))) return child;
                if (child.id && sel.startsWith('#') && child.id === sel.slice(1)) return child;
            }
            return null;
        },
        querySelectorAll: function(sel) { return []; },
        addEventListener: function() {},
        removeEventListener: function() {}
    };
    if (id) domElements[id] = el;
    return el;
}

const docElement = createMockElement('html', 'html');
const bodyElement = createMockElement('body', 'body');
bodyElement.classList.add('bg-slate-50', 'font-sans', 'text-slate-800', 'min-h-screen', 'flex', 'flex-col', 'justify-between', 'product-details-page');

const sandbox = {
    window: {
        location: {
            pathname: '/product.html',
            search: '?id=jj-ultra-strip-lights-120-leds',
            href: 'http://localhost:3000/product.html?id=jj-ultra-strip-lights-120-leds',
            origin: 'http://localhost:3000'
        },
        history: { length: 2, scrollRestoration: 'auto', back: () => {}, replaceState: () => {} },
        sessionStorage: {
            getItem: (k) => stateStorage[k] || null,
            setItem: (k, v) => { stateStorage[k] = String(v); },
            removeItem: (k) => { delete stateStorage[k]; }
        },
        localStorage: {
            getItem: (k) => null,
            setItem: (k, v) => {},
            removeItem: (k) => {}
        },
        addEventListener: () => {},
        removeEventListener: () => {},
        matchMedia: () => ({ matches: false }),
        scrollTo: () => {}
    },
    document: {
        documentElement: docElement,
        body: bodyElement,
        title: '',
        referrer: 'http://localhost:3000/index.html',
        getElementById: (id) => domElements[id] || createMockElement('div', id),
        createElement: (tag) => createMockElement(tag),
        querySelector: (sel) => {
            if (sel === 'body') return bodyElement;
            if (sel === 'html') return docElement;
            if (sel.startsWith('#')) return domElements[sel.slice(1)] || createMockElement('div', sel.slice(1));
            return createMockElement('div');
        },
        querySelectorAll: (sel) => [],
        addEventListener: () => {},
        removeEventListener: () => {}
    },
    URLSearchParams: class {
        constructor(search) { this.search = search; }
        get(key) { return key === 'id' ? 'jj-ultra-strip-lights-120-leds' : null; }
    },
    URL: class {
        constructor(url, base) { this.href = url; this.origin = 'http://localhost:3000'; this.pathname = '/index.html'; }
    },
    console: console,
    setTimeout: (cb) => { cb(); },
    clearTimeout: () => {},
    setInterval: () => {},
    clearInterval: () => {}
};
sandbox.globalThis = sandbox;

vm.createContext(sandbox);

// 2. Load head safeguard script from product.html
console.log('1. Testing head safeguard script...');
vm.runInContext(`
    try {
        document.documentElement.classList.remove('ezone-restoring-state');
    } catch(e) {}
`, sandbox);

// 3. Load state-preserver.js
console.log('2. Loading js/modules/state-preserver.js...');
const statePreserverCode = fs.readFileSync('js/modules/state-preserver.js', 'utf8');
vm.runInContext(statePreserverCode, sandbox);

console.log('Class list on html after state-preserver.js:', Array.from(docElement.classList._list));
const hasRestoringOnHtml = docElement.classList.contains('ezone-restoring-state');
console.log('Is ezone-restoring-state on <html>?', hasRestoringOnHtml);
if (hasRestoringOnHtml) {
    console.error('FAIL: ezone-restoring-state was erroneously added to html on product page!');
    process.exit(1);
} else {
    console.log('PASS: ezone-restoring-state was NOT added to <html>!');
}

// 4. Load products and state dependencies
console.log('3. Loading products & state dependencies...');
const productsCode = fs.readFileSync('js/data/products.js', 'utf8');
vm.runInContext(productsCode, sandbox);
vm.runInContext('window.originalProducts = originalProducts; window.products = originalProducts; globalThis.originalProducts = originalProducts; globalThis.products = originalProducts;', sandbox);
vm.runInContext(fs.readFileSync('js/data/locales.js', 'utf8'), sandbox);
vm.runInContext(fs.readFileSync('js/modules/state.js', 'utf8'), sandbox);
vm.runInContext(fs.readFileSync('js/modules/filters.js', 'utf8'), sandbox);
vm.runInContext(fs.readFileSync('js/modules/cart.js', 'utf8'), sandbox);
vm.runInContext(fs.readFileSync('js/modules/wishlist.js', 'utf8'), sandbox);

// 5. Load product.html inline script
console.log('4. Running product.html inline controller scripts...');
const html = fs.readFileSync('product.html', 'utf8');
const scriptRegex = /<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi;
let match;
while ((match = scriptRegex.exec(html)) !== null) {
    vm.runInContext(match[1], sandbox);
}

// 6. Verify product initialization
console.log('5. Verifying product page data initialization...');
vm.runInContext('if (typeof startProductApp === "function") startProductApp(); else if (typeof initProductPage === "function") initProductPage();', sandbox);

const productTitle = domElements['product-title'] ? domElements['product-title'].innerText : '';
const productIdTag = domElements['product-id-tag'] ? domElements['product-id-tag'].innerText : '';
const productPrice = domElements['product-display-price'] ? domElements['product-display-price'].innerText : '';
const productMrp = domElements['product-mrp-price'] ? domElements['product-mrp-price'].innerText : '';
const waBtnHref = domElements['detail-wa-btn'] ? domElements['detail-wa-btn'].href : '';

console.log('Product Title:', productTitle);
console.log('Product ID Tag:', productIdTag);
console.log('Product Price:', productPrice);
console.log('Product MRP:', productMrp);
console.log('WhatsApp Order Link:', waBtnHref);

if (!productTitle || !productIdTag.includes('jj-ultra-strip-lights-120-leds')) {
    console.error('FAIL: Product details failed to populate correctly!');
    process.exit(1);
} else {
    console.log('PASS: Product details correctly populated for jj-ultra-strip-lights-120-leds!');
}

console.log('\nALL PRODUCT DETAIL PAGE INTEGRITY CHECKS PASSED SUCCESSFULLY!');
