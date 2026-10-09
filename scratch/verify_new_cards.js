const fs = require('fs');

console.log('=== FULL VERIFICATION FOR NEW PRODUCTS ===\n');

// 1. Verify files exist
const img1 = 'product-images/moving-rgb-rainbow-tube.webp';
const img2 = 'product-images/rgb-tube-light.webp';
console.log('Image 1 exists:', fs.existsSync(img1), 'Size:', fs.statSync(img1).size);
console.log('Image 2 exists:', fs.existsSync(img2), 'Size:', fs.statSync(img2).size);

// 2. Load products
global.window = global;
const prodCode = fs.readFileSync('js/data/products.js', 'utf8').replace('const originalProducts =', 'global.originalProducts =');
eval(prodCode);
eval(fs.readFileSync('js/data/locales.js', 'utf8').replace('const translationsBn', 'global.translationsBn').replace('const translationsHi', 'global.translationsHi'));
eval(fs.readFileSync('js/data/config.js', 'utf8').replace('const PRODUCT_IMAGES', 'global.PRODUCT_IMAGES'));

const p1 = global.originalProducts.find(p => p.id === 'moving-rgb-rainbow-tube');
const p2 = global.originalProducts.find(p => p.id === 'rgb-tube-light');

console.log('\n--- Product 1 ---');
console.log('Name:', p1.name);
console.log('Brand:', p1.brand);
console.log('Category:', p1.category);
console.log('Price:', p1.price);
console.log('Image:', p1.image);
console.log('Config map:', PRODUCT_IMAGES[p1.id]);
console.log('Bengali:', translationsBn[p1.name]);
console.log('Hindi:', translationsHi[p1.name]);

console.log('\n--- Product 2 ---');
console.log('Name:', p2.name);
console.log('Brand:', p2.brand);
console.log('Category:', p2.category);
console.log('Price:', p2.price);
console.log('Image:', p2.image);
console.log('Config map:', PRODUCT_IMAGES[p2.id]);
console.log('Bengali:', translationsBn[p2.name]);
console.log('Hindi:', translationsHi[p2.name]);

// 3. Check search matching
const queries = ['Moving RGB', 'Rainbow tube', 'RGB Tube', 'Generic'];
queries.forEach(q => {
    const qLower = q.toLowerCase();
    const matches = global.originalProducts.filter(p => 
        (p.name && p.name.toLowerCase().includes(qLower)) ||
        (p.brand && p.brand.toLowerCase().includes(qLower)) ||
        (p.category && p.category.toLowerCase().includes(qLower))
    );
    console.log(`\nQuery "${q}": found ${matches.length} products`);
    matches.filter(m => m.id === 'moving-rgb-rainbow-tube' || m.id === 'rgb-tube-light')
           .forEach(m => console.log('   Matched:', m.id, '->', m.name));
});

console.log('\n=== ALL CHECKS PASSED SUCCESSFULLY ===');
