const fs = require('fs');

console.log('=== VERIFICATION OF STRIP LIGHT IMAGES & PRODUCTS ===\n');

// 1. Check products.js
const prodsCode = fs.readFileSync('js/data/products.js', 'utf8');
const prods = eval(prodsCode.replace('const originalProducts =', '').replace(/;\s*window\.originalProducts.*$/, ''));

const p120 = prods.find(p => p.id === 'jj-ultra-strip-lights-120-leds');
const p240 = prods.find(p => p.id === 'jj-ultra-strips-240-leds');
const pRope25 = prods.find(p => p.id === 'jj-rope-light-25m');
const pRope50 = prods.find(p => p.id === 'jj-rope-light-50m');

console.log('1. Rope light images check:');
console.log(' - Rope 25 image:', pRope25.image, '(Uses rope light image):', pRope25.image.includes('jj-rope-light'));
console.log(' - Rope 50 image:', pRope50.image, '(Uses rope light image):', pRope50.image.includes('jj-rope-light'));

console.log('\n2. Strip light images check:');
[p120, p240].forEach(p => {
    console.log(` Product: ${p.name}`);
    console.log(`  - Flagship image: ${p.image}`);
    if (!p.image.includes('jj-strip-light')) {
        console.error(`  FAIL: ${p.id} flagship image should be jj-strip-light`);
        process.exit(1);
    }
    console.log(`  - Images count: ${p.images.length}`);
    p.images.forEach(img => {
        if (!img.includes('jj-strip-light')) {
            console.error(`  FAIL: Image ${img} does not contain jj-strip-light`);
            process.exit(1);
        }
        if (!fs.existsSync(img)) {
            console.error(`  FAIL: Image ${img} does not exist on disk`);
            process.exit(1);
        }
    });
    console.log('  - All 7 strip light images exist on disk!');
    
    // Check variantImages
    Object.entries(p.variantImages).forEach(([k, v]) => {
        if (!v.includes('jj-strip-light') || !fs.existsSync(v)) {
            console.error(`  FAIL: Variant image ${k} -> ${v} invalid`);
            process.exit(1);
        }
    });
    console.log('  - All variantImages point to jj-strip-light files and exist!');
});

// 3. Check config.js
console.log('\n3. config.js check:');
const cfgCode = fs.readFileSync('js/data/config.js', 'utf8');
const cfg120 = cfgCode.includes('"jj-ultra-strip-lights-120-leds": "jj-strip-light-warm-white"');
const cfg240 = cfgCode.includes('"jj-ultra-strips-240-leds": "jj-strip-light-warm-white"');
console.log(' - config.js 120 leds maps to jj-strip-light-warm-white:', cfg120);
console.log(' - config.js 240 leds maps to jj-strip-light-warm-white:', cfg240);
if (!cfg120 || !cfg240) {
    console.error('FAIL: config.js mapping incorrect');
    process.exit(1);
}

// 4. Check DOC HTML
console.log('\n4. DOC HTML check:');
const docCode = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
const doc120 = docCode.includes('"id":"jj-ultra-strip-lights-120-leds"') && docCode.includes('"image":"product-images/jj-strip-light-warm-white.webp"');
const doc240 = docCode.includes('"id":"jj-ultra-strips-240-leds"') && docCode.includes('"image":"product-images/jj-strip-light-warm-white.webp"');
const docCfg120 = docCode.includes('"jj-ultra-strip-lights-120-leds": "jj-strip-light-warm-white"');
const docCfg240 = docCode.includes('"jj-ultra-strips-240-leds": "jj-strip-light-warm-white"');
console.log(' - DOC HTML products use jj-strip-light:', doc120 && doc240);
console.log(' - DOC HTML PRODUCT_IMAGES maps to jj-strip-light:', docCfg120 && docCfg240);
if (!doc120 || !doc240 || !docCfg120 || !docCfg240) {
    console.error('FAIL: DOC HTML strip light images incorrect');
    process.exit(1);
}

console.log('\n🎉 ALL STRIP LIGHT IMAGE VERIFICATIONS PASSED!');
