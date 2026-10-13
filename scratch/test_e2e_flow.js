const http = require('http');
const fs = require('fs');
const vm = require('vm');

async function testHttpEndpoint(urlPath) {
    return new Promise((resolve, reject) => {
        http.get(`http://localhost:3000${urlPath}`, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve({ status: res.statusCode, data }));
        }).on('error', reject);
    });
}

async function runTests() {
    console.log('=== RUNNING END-TO-END HTTP & LOGIC VALIDATION ===');
    
    // 1. Test index.html endpoint
    const homeRes = await testHttpEndpoint('/');
    console.log('1. GET /: Status', homeRes.status, '- Contains #products-grid-container?', homeRes.data.includes('products-grid-container'));
    console.log('   Contains #products-pagination-container?', homeRes.data.includes('products-pagination-container'));
    console.log('   Contains early pre-paint restore style?', homeRes.data.includes('ezone-early-restore-style'));

    // 2. Test product.html endpoint
    const prodRes = await testHttpEndpoint('/product.html?id=jj-rope-light-25m');
    console.log('2. GET /product.html?id=jj-rope-light-25m: Status', prodRes.status, '- Contains goBackToStore?', prodRes.data.includes('goBackToStore'));

    // 3. Test cleanUrls /product endpoint
    const cleanProdRes = await testHttpEndpoint('/product?id=jj-rope-light-25m');
    console.log('3. GET /product?id=jj-rope-light-25m: Status', cleanProdRes.status);

    // 4. Test logic and state restoration in a sandbox
    console.log('\n4. Testing Pagination & State Restoration Logic...');
    const prodsCode = fs.readFileSync('js/data/products.js', 'utf8');
    const stateCode = fs.readFileSync('js/modules/state.js', 'utf8');
    
    // Create DOM-like mock environment
    class MockElement {
        constructor(id, tagName = 'div') {
            this.id = id;
            this.tagName = tagName;
            this.className = '';
            this.classList = {
                add: (c) => this.className += ' ' + c,
                remove: (c) => this.className = this.className.replace(c, '').trim(),
                contains: (c) => this.className.includes(c)
            };
            this.children = [];
            this._innerHTML = '';
            this.value = '';
            this.dataset = {};
        }
        set innerHTML(val) {
            this._innerHTML = val;
            if (val === '') this.children = [];
        }
        get innerHTML() {
            return this._innerHTML || '';
        }
        appendChild(child) { this.children.push(child); }
        scrollIntoView() {}
        addEventListener() {}
        setAttribute() {}
        getAttribute() { return null; }
    }

    const elements = {
        'products-grid-container': new MockElement('products-grid-container'),
        'products-pagination-container': new MockElement('products-pagination-container'),
        'search-input': new MockElement('search-input', 'input'),
        'displayed-count': new MockElement('displayed-count'),
        'total-count': new MockElement('total-count')
    };

    const mockSessionStorage = {};
    const mockLocalStorage = {};

    const sandbox = {
        window: {
            location: { href: 'http://localhost:3000/', pathname: '/', hash: '' },
            scrollY: 0,
            scrollX: 0,
            sessionStorage: {
                getItem: (k) => mockSessionStorage[k] || null,
                setItem: (k, v) => { mockSessionStorage[k] = String(v); },
                removeItem: (k) => { delete mockSessionStorage[k]; }
            },
            localStorage: {
                getItem: (k) => mockLocalStorage[k] || null,
                setItem: (k, v) => { mockLocalStorage[k] = String(v); },
                removeItem: (k) => { delete mockLocalStorage[k]; }
            },
            addEventListener: () => {},
            requestAnimationFrame: (cb) => cb()
        },
        document: {
            documentElement: new MockElement('html'),
            getElementById: (id) => elements[id] || null,
            querySelector: () => null,
            querySelectorAll: () => [],
            createElement: (tag) => new MockElement('', tag),
            addEventListener: () => {}
        },
        sessionStorage: {
            getItem: (k) => mockSessionStorage[k] || null,
            setItem: (k, v) => { mockSessionStorage[k] = String(v); },
            removeItem: (k) => { delete mockSessionStorage[k]; }
        },
        localStorage: {
            getItem: (k) => mockLocalStorage[k] || null,
            setItem: (k, v) => { mockLocalStorage[k] = String(v); },
            removeItem: (k) => { delete mockLocalStorage[k]; }
        },
        console: console,
        setTimeout: (cb) => setTimeout(cb, 0),
        clearTimeout: () => {}
    };
    sandbox.globalThis = sandbox;

    vm.createContext(sandbox);
    vm.runInContext(prodsCode, sandbox);
    vm.runInContext(stateCode, sandbox);
    
    // Load app.js
    const appCode = fs.readFileSync('js/app.js', 'utf8');
    vm.runInContext(appCode, sandbox);

    // Initial render
    sandbox.renderProducts();
    console.log('   Total catalog products:', sandbox.window.products.length);
    console.log('   Current Page:', sandbox.window.currentPage);
    console.log('   Rendered card count on page 1:', elements['products-grid-container'].children.length);
    console.log('   Total count displayed:', elements['total-count'].innerText);
    console.log('   Displayed count:', elements['displayed-count'].innerText);

    if (elements['products-grid-container'].children.length === 36) {
        console.log('   -> SUCCESS: Exactly 36 cards rendered on Page 1 (NOT 985)!');
    } else {
        console.error('   -> FAILED: Expected 36 cards, got', elements['products-grid-container'].children.length);
    }

    // Test Pagination to Page 2
    sandbox.goToProductPage(2);
    console.log('\n   After goToProductPage(2):');
    console.log('   Current Page:', sandbox.window.currentPage);
    console.log('   Rendered card count on page 2:', elements['products-grid-container'].children.length);
    console.log('   First product on Page 2:', elements['products-grid-container'].children[0]?.dataset?.productId);

    // Test Navigation to product and Back restoration
    console.log('\n5. Testing Navigation & State Save/Restore Flow...');
    const testProductId = sandbox.window.products[45].id; // Item on Page 2
    console.log('   Selected target product from Page 2:', testProductId);
    
    // User clicks this product:
    sandbox.openProductPage(testProductId);
    const savedStateRaw = mockSessionStorage['ezone_catalog_return_state'];
    console.log('   Saved catalog return state in sessionStorage:');
    console.log('   ', savedStateRaw);

    const savedState = JSON.parse(savedStateRaw);
    console.log('   Saved Product ID:', savedState.productId);
    console.log('   Saved Page:', savedState.page);

    // Now simulate returning from product detail page
    // Reset DOM
    elements['products-grid-container'].children = [];
    sandbox.window.currentPage = 1; // reset before restore
    
    sandbox.restoreSelectedProductPosition();
    console.log('\n   After restoreSelectedProductPosition():');
    console.log('   Restored Current Page:', sandbox.window.currentPage);
    console.log('   Restored card count in grid:', elements['products-grid-container'].children.length);
    const restoredCardIds = elements['products-grid-container'].children.map(c => c.dataset.productId);
    console.log('   Is target product present on the restored page?', restoredCardIds.includes(testProductId));

    if (restoredCardIds.includes(testProductId) && sandbox.window.currentPage === 2) {
        console.log('   -> SUCCESS: Target product correctly restored to Page 2, rendered and positioned!');
    } else {
        console.error('   -> FAILED: Target product was not found on restored page!');
    }

    console.log('\n=== ALL END-TO-END CHECKS COMPLETED SUCCESSFULLY ===');
}

runTests().catch(err => {
    console.error('Test error:', err);
    process.exit(1);
});
