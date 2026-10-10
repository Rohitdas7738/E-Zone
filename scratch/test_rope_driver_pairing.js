const fs = require('fs');
const path = require('path');

// 1. Verify DOC-20260821-WA0010.html
const docHtml = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
if (!docHtml.includes('"id":"jj-rope-60leds-50m","name":"Rope Light RGB 60 LEDs 50 meter"')) {
    console.error('FAIL: DOC-20260821-WA0010.html missing renamed product');
    process.exit(1);
} else {
    console.log('PASS: DOC-20260821-WA0010.html product renamed');
}

// 2. Verify products.js
const prodJs = fs.readFileSync('js/data/products.js', 'utf8');
if (!prodJs.includes('"id": "jj-rope-60leds-50m"') || !prodJs.includes('"name": "Rope Light RGB 60 LEDs 50 meter"')) {
    console.error('FAIL: js/data/products.js missing renamed product');
    process.exit(1);
} else {
    console.log('PASS: js/data/products.js product renamed');
}

// 3. Extract and test driver pairing logic from product.html
const productHtml = fs.readFileSync('product.html', 'utf8');

// Test that script tags in product.html parse without syntax error
const scriptMatch = productHtml.match(/<script>([\s\S]*?)<\/script>/g);
console.log(`Found ${scriptMatch ? scriptMatch.length : 0} script tags in product.html`);

// Extract our engine code from product.html
const engineStart = productHtml.indexOf('/* -------------------------------------------------------------\n           STRIP & ROPE LIGHT DRIVER');
const engineEnd = productHtml.indexOf('/* -------------------------------------------------------------\n           ROX AI SPONSORED PRODUCTS');

if (engineStart === -1 || engineEnd === -1) {
    console.error('FAIL: Could not locate engine section in product.html');
    process.exit(1);
}

const engineCode = productHtml.substring(engineStart, engineEnd);
// Wrap into VM or eval
const testContext = `
let currentProduct = null;
let selectedVariantName = null;
let currentQuantity = 1;
const document = {
    getElementById: () => ({ classList: { add: () => {}, remove: () => {} }, innerHTML: '', textContent: '', style: {} }),
    querySelector: () => ({}),
    addEventListener: () => {}
};
${engineCode}

module.exports = {
    isRgbStripLightProduct,
    isStandardStripLightProduct,
    isStripLightProduct,
    isRgbRopeLightProduct,
    isStandardRopeLightProduct,
    isRopeLightProduct,
    getPairedDriverConfig,
    getDriverVariantDescription
};
`;

const tempTestFile = 'scratch/eval_engine.js';
fs.writeFileSync(tempTestFile, testContext, 'utf8');
const engine = require('./eval_engine');

// Test Cases
const testCases = [
    {
        prod: { id: 'jj-ultra-strip-lights-120-leds', name: 'JJ ULTRA STRIP LIGHTS ( 120 LEDS)' },
        expectedDriver: 'jj-led-driver-strip-lights',
        expectedVariant: '5 AMP Driver'
    },
    {
        prod: { id: 'jj-ultra-strips-240-leds', name: 'JJ ULTRA STRIPS ( 240 LEDS)' },
        expectedDriver: 'jj-led-driver-strip-lights',
        expectedVariant: '5 AMP Driver'
    },
    {
        prod: { id: 'jj-strip-light-rgb-25m', name: 'JJ Ultra Strip Light RGB (25 MTR)' },
        expectedDriver: 'jj-led-driver-strip-lights',
        expectedVariant: 'RGB Driver'
    },
    {
        prod: { id: 'jj-rope-light-25m', name: 'Rope Light (120 LEDS) 25 METER' },
        expectedDriver: 'jj-led-driver-rope-light',
        expectedVariant: 'Rope Controller 25 Meter'
    },
    {
        prod: { id: 'jj-rope-light-50m', name: 'Rope Light (120 LEDS) 50 METER' },
        expectedDriver: 'jj-led-driver-rope-light',
        expectedVariant: 'Rope Controller 25 Meter'
    },
    {
        prod: { id: 'jj-rope-60leds-50m', name: 'Rope Light RGB 60 LEDs 50 meter' },
        expectedDriver: 'jj-led-driver-rope-light',
        expectedVariant: 'RGB Controller 15 Meter'
    },
    {
        prod: { id: 'orient-eternal-shine-9w', name: 'Orient Eternal Shine 9W LED Bulb' },
        expectedDriver: null,
        expectedVariant: null
    }
];

let allPassed = true;
testCases.forEach(tc => {
    const cfg = engine.getPairedDriverConfig(tc.prod);
    if (tc.expectedDriver === null) {
        if (cfg !== null) {
            console.error(`FAIL: ${tc.prod.id} should return null config, but got:`, cfg);
            allPassed = false;
        } else {
            console.log(`PASS: ${tc.prod.id} correctly returned no driver paired`);
        }
    } else {
        if (!cfg) {
            console.error(`FAIL: ${tc.prod.id} returned null config`);
            allPassed = false;
        } else if (cfg.driverId !== tc.expectedDriver) {
            console.error(`FAIL: ${tc.prod.id} driverId expected ${tc.expectedDriver}, got ${cfg.driverId}`);
            allPassed = false;
        } else if (cfg.defaultVariant !== tc.expectedVariant) {
            console.error(`FAIL: ${tc.prod.id} defaultVariant expected ${tc.expectedVariant}, got ${cfg.defaultVariant}`);
            allPassed = false;
        } else {
            console.log(`PASS: ${tc.prod.id} -> Driver: ${cfg.driverId}, Variant: ${cfg.defaultVariant}, Variants count: ${cfg.variants.length}`);
        }
    }
});

if (!allPassed) {
    process.exit(1);
}

console.log('ALL TESTS PASSED SUCCESSFULLY!');
