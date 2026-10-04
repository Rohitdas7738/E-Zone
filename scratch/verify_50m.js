const fs = require('fs');

console.log('--- Verifying products.js ---');
const prodsCode = fs.readFileSync('js/data/products.js', 'utf8');
const prods = eval(prodsCode.replace('const originalProducts =', '').replace(/;\s*window\.originalProducts.*$/, ''));

const p25 = prods.find(p => p.id === 'jj-rope-light-25m');
const p50 = prods.find(p => p.id === 'jj-rope-light-50m');

console.log('25m found:', !!p25, 'Price:', p25?.price);
console.log('50m found:', !!p50, 'Price:', p50?.price);

const idx25 = prods.findIndex(p => p.id === 'jj-rope-light-25m');
const idx50 = prods.findIndex(p => p.id === 'jj-rope-light-50m');
console.log('Index 25m:', idx25, 'Index 50m:', idx50, '(50m right beside 25m):', idx50 === idx25 + 1);

console.log('50m variants count:', Object.keys(p50.subVariantPrices).length);
console.log('50m images count:', p50.images.length);
console.log('50m variantImages count:', Object.keys(p50.variantImages).length);

console.log('\n--- Checking 50m image files ---');
p50.images.forEach(img => {
    console.log(img, 'exists:', fs.existsSync(img));
});
console.log('Flagship image:', p50.image, 'exists:', fs.existsSync(p50.image));
console.log('Default config image product-images/jj-rope-light-50m.webp exists:', fs.existsSync('product-images/jj-rope-light-50m.webp'));

console.log('\n--- Verifying DOC-20260821-WA0010.html ---');
const doc = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
console.log('DOC has 50m:', doc.includes('"id":"jj-rope-light-50m"'));
console.log('DOC PRODUCT_IMAGES has 50m:', doc.includes('"jj-rope-light-50m": "jj-rope-light-50m-warm-white"'));

console.log('\n--- Verifying config.js ---');
const cfg = fs.readFileSync('js/data/config.js', 'utf8');
console.log('config.js has 50m:', cfg.includes('"jj-rope-light-50m": "jj-rope-light-50m-warm-white"'));
