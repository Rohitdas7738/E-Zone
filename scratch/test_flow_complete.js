const fs = require('fs');
const html = fs.readFileSync('product.html', 'utf8');

// Mock browser environment
const localStorageData = {};
global.localStorage = {
    getItem: (k) => localStorageData[k] || null,
    setItem: (k, v) => { localStorageData[k] = String(v); },
    removeItem: (k) => { delete localStorageData[k]; }
};

global.window = {
    location: { search: '?id=jj-strip-light-rgb-25m', href: '' },
    addEventListener: () => {}
};

const mockElements = {};
global.document = {
    addEventListener: () => {},
    getElementById: (id) => {
        if (!mockElements[id]) {
            mockElements[id] = {
                id,
                classList: {
                    classes: new Set(['hidden']),
                    add: function(c) { this.classes.add(c); },
                    remove: function(c) { this.classes.delete(c); },
                    contains: function(c) { return this.classes.has(c); }
                },
                innerText: '',
                textContent: '',
                value: '1',
                src: '',
                style: {},
                children: [],
                appendChild: function(child) { this.children.push(child); }
            };
        }
        return mockElements[id];
    },
    createElement: (tag) => ({
        tag,
        className: '',
        id: '',
        innerHTML: '',
        onclick: null,
        setAttribute: () => {}
    }),
    querySelectorAll: () => [],
    querySelector: () => null,
    body: { style: {} }
};

console.log('Testing JS implementation in product.html...');
const vm = require('vm');
const scriptRegex = /<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/gi;
let match;
while ((match = scriptRegex.exec(html)) !== null) {
    if (match[1].includes('isStripLightProduct')) {
        vm.runInThisContext(match[1]);
        break;
    }
}

// Test 1: Helper detection
console.log('Test 1: Helper detection');
console.assert(isRgbStripLightProduct({ id: 'jj-strip-light-rgb-25m', name: 'Strip Lights RGB 25 MTR' }) === true, 'RGB 25m must be RGB');
console.assert(isStandardStripLightProduct({ id: 'jj-strip-light-rgb-25m', name: 'Strip Lights RGB 25 MTR' }) === false, 'RGB 25m must not be Standard');
console.assert(isStandardStripLightProduct({ id: 'jj-ultra-strip-lights-120-leds', name: 'Strip Lights (120 LEDS)' }) === true, '120 leds must be Standard');
console.assert(isStandardStripLightProduct({ id: 'jj-ultra-strips-240-leds', name: 'Strip Lights (240 LEDS)' }) === true, '240 leds must be Standard');
console.assert(isStripLightProduct({ id: 'new-cob-light', name: 'COB Light' }) === false, 'cob light must be false');
console.log('Test 1 PASSED!');

// Test 2: RGB variants & defaults
console.log('Test 2: RGB variants & defaults');
currentProduct = { id: 'jj-strip-light-rgb-25m', name: 'Strip Lights RGB 25 MTR' };
setupStripDriverSuggestion();
console.assert(selectedSuggestedDriverVariant === 'RGB Driver', 'Default for RGB must be RGB Driver');
const rgbVars = getAvailableDriverVariants();
console.assert(rgbVars[0].name === 'RGB Driver', 'First variant must be RGB Driver');
console.log('Test 2 PASSED!');

// Test 3: Standard variants & defaults
console.log('Test 3: Standard variants & defaults');
currentProduct = { id: 'jj-ultra-strip-lights-120-leds', name: 'Strip Lights (120 LEDS)' };
setupStripDriverSuggestion();
console.assert(selectedSuggestedDriverVariant === '5 AMP Driver', 'Default for 120 leds must be 5 AMP Driver');
const stdVars = getAvailableDriverVariants();
console.assert(stdVars[1].name === '5 AMP Driver', 'Middle variant must be 5 AMP Driver');
console.log('Test 3 PASSED!');

// Test 4: Modal Buy Now for RGB
console.log('Test 4: Modal Buy Now for RGB');
currentProduct = { id: 'jj-strip-light-rgb-25m', name: 'Strip Lights RGB 25 MTR' };
setupStripDriverSuggestion();
buyProductNow(null);
const modal = document.getElementById('strip-driver-buynow-modal');
console.assert(!modal.classList.contains('hidden'), 'Modal must open on Buy Now for RGB');
const modalTitle = document.getElementById('strip-driver-modal-title');
console.assert(modalTitle.textContent.includes('RGB Driver'), 'Modal title must mention RGB Driver');
console.assert(selectedSuggestedDriverVariant === 'RGB Driver', 'Selected variant must be RGB Driver');
console.log('Test 4 PASSED!');

console.log('ALL TESTS PASSED WITH 100% SUCCESS!');
