const fs = require('fs');

// Load products
const productsData = eval(fs.readFileSync('js/data/products.js', 'utf8').replace('const originalProducts =', ''));

// Read product.html to extract the functions
const htmlContent = fs.readFileSync('product.html', 'utf8');

// We test the logic defined in product.html
const fnExtractor = (code, fnName) => {
    const start = code.indexOf(`function ${fnName}(`);
    if (start === -1) throw new Error(`Function ${fnName} not found`);
    let openBraces = 0;
    let foundFirst = false;
    let end = start;
    for (let i = start; i < code.length; i++) {
        if (code[i] === '{') {
            openBraces++;
            foundFirst = true;
        } else if (code[i] === '}') {
            openBraces--;
            if (foundFirst && openBraces === 0) {
                end = i + 1;
                break;
            }
        }
    }
    return code.substring(start, end);
};

const contextCode = `
${fnExtractor(htmlContent, 'isRgbStripLightProduct')}
${fnExtractor(htmlContent, 'is2in1StripLightProduct')}
${fnExtractor(htmlContent, 'isStandardStripLightProduct')}
${fnExtractor(htmlContent, 'isRgbRopeLightProduct')}
${fnExtractor(htmlContent, 'isStandardRopeLightProduct')}
${fnExtractor(htmlContent, 'isLightRequiringDriver')}
${fnExtractor(htmlContent, 'getPairedDriverConfig')}
`;

const sandbox = {};
const fn = new Function('sandbox', `with(sandbox) { ${contextCode}; return { isRgbStripLightProduct, is2in1StripLightProduct, isStandardStripLightProduct, isRgbRopeLightProduct, isStandardRopeLightProduct, isLightRequiringDriver, getPairedDriverConfig }; }`);
const funcs = fn(sandbox);

console.log('Testing User Requirements:\n');

// 1. For JJ ultra Rope Light (120 LEDS) 25 METER ,JJ ultra Rope Light (120 LEDS) 50 METER the products in essential pair will be Rope Controller 25 Meter and Connector Plug (50 M)
console.log('--- TEST POINT 1 ---');
['jj-rope-light-25m', 'jj-rope-light-50m'].forEach(id => {
    const prod = productsData.find(p => p.id === id);
    if (!prod) throw new Error(`Product not found: ${id}`);
    const cfg = funcs.getPairedDriverConfig(prod);
    console.log(`Product: "${prod.name}" (${prod.id})`);
    console.log(`  Matched:`, cfg ? cfg.type : 'NONE');
    const variantNames = cfg.variants.map(v => v.name);
    console.log(`  Essential Pair Options:`, variantNames);
    if (!variantNames.includes('Rope Controller 25 Meter') || !variantNames.includes('Connector Plug (50 M)')) {
        throw new Error(`Point 1 failed for ${id}`);
    }
});

// 2. For jj ultra Rope Light RGB 60 LEDs 50 meter the products in essential pair will be Rope Controller 25 Meter and Heavy RGB Controller
console.log('\n--- TEST POINT 2 ---');
const prod2 = productsData.find(p => p.id === 'jj-rope-60leds-50m');
if (!prod2) throw new Error('Product not found: jj-rope-60leds-50m');
const cfg2 = funcs.getPairedDriverConfig(prod2);
console.log(`Product: "${prod2.name}" (${prod2.id})`);
console.log(`  Matched:`, cfg2 ? cfg2.type : 'NONE');
const variantNames2 = cfg2.variants.map(v => v.name);
console.log(`  Essential Pair Options:`, variantNames2);
if (!variantNames2.includes('Rope Controller 25 Meter') || !variantNames2.includes('Heavy RGB Controller')) {
    throw new Error('Point 2 failed');
}

// 3. For JJ ultra Strip Lights (120 LEDS) and JJ ultra Strip Lights (240 LEDS) the products in essential pair will be 3 AMP Driver , 5 AMP Driver , 10 AMP Driver
console.log('\n--- TEST POINT 3 ---');
['jj-ultra-strip-lights-120-leds', 'jj-ultra-strips-240-leds'].forEach(id => {
    const prod = productsData.find(p => p.id === id);
    if (!prod) throw new Error(`Product not found: ${id}`);
    const cfg = funcs.getPairedDriverConfig(prod);
    console.log(`Product: "${prod.name}" (${prod.id})`);
    console.log(`  Matched:`, cfg ? cfg.type : 'NONE');
    const variantNames = cfg.variants.map(v => v.name);
    console.log(`  Essential Pair Options:`, variantNames);
    if (!variantNames.includes('3 AMP Driver') || !variantNames.includes('5 AMP Driver') || !variantNames.includes('10 AMP Driver')) {
        throw new Error(`Point 3 failed for ${id}`);
    }
});

// 4. For jj ultra strip lights RGB 25 MTR the product in the essectial pair will be RGB controller for RGB Strip Lights
console.log('\n--- TEST POINT 4 ---');
const prod4 = productsData.find(p => p.id === 'jj-strip-light-rgb-25m');
if (!prod4) throw new Error('Product not found: jj-strip-light-rgb-25m');
const cfg4 = funcs.getPairedDriverConfig(prod4);
console.log(`Product: "${prod4.name}" (${prod4.id})`);
console.log(`  Matched:`, cfg4 ? cfg4.type : 'NONE');
const variantNames4 = cfg4.variants.map(v => v.name);
console.log(`  Essential Pair Options:`, variantNames4);
if (!variantNames4.includes('RGB Controller for RGB Strip Lights')) {
    throw new Error('Point 4 failed');
}

// 5. For jj ultra 2 in 1 Strip Light (25 MTR) the product in the essential pair will be joint clip and strip connector
console.log('\n--- TEST POINT 5 ---');
const prod5 = productsData.find(p => p.id === 'jj-2in1-strip-light-25m');
if (!prod5) throw new Error('Product not found: jj-2in1-strip-light-25m');
const cfg5 = funcs.getPairedDriverConfig(prod5);
console.log(`Product: "${prod5.name}" (${prod5.id})`);
console.log(`  Matched:`, cfg5 ? cfg5.type : 'NONE');
const variantNames5 = cfg5.variants.map(v => v.name);
console.log(`  Essential Pair Options:`, variantNames5);
if (!variantNames5.includes('Joint Clip') || !variantNames5.includes('Strip Connector')) {
    throw new Error('Point 5 failed');
}

// Check false positives
console.log('\n--- CHECK FALSE POSITIVES ACROSS ENTIRE CATALOG ---');
const allMatched = productsData.filter(p => funcs.isLightRequiringDriver(p));
console.log(`Total catalog products matching Essential Pair requirement: ${allMatched.length}`);
allMatched.forEach(p => console.log(` - [${p.id}] ${p.name}`));

if (allMatched.length === 7) {
    console.log('\n✅ ALL 5 POINTS VERIFIED PERFECTLY! ZERO FALSE POSITIVES!');
} else {
    console.error(`Unexpected count: ${allMatched.length}`);
    process.exit(1);
}
