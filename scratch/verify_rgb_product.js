const fs = require('fs');

const prods = eval(fs.readFileSync('js/data/products.js', 'utf8').replace('const originalProducts =', ''));
const targetId = 'jj-strip-light-rgb-25m';
const product = prods.find(p => p.id === targetId);

if (!product) {
    console.error('FAILED: Product not found in products.js');
    process.exit(1);
}

console.log('✓ Found product in products.js:');
console.log(JSON.stringify(product, null, 2));

// Check image
if (!fs.existsSync(product.image)) {
    console.error('FAILED: Image file not found at:', product.image);
    process.exit(1);
}
console.log('✓ Image exists on disk:', product.image, `(${fs.statSync(product.image).size} bytes)`);

// Check config.js
const configCode = fs.readFileSync('js/data/config.js', 'utf8');
if (!configCode.includes(targetId)) {
    console.error('FAILED: Product ID not in config.js');
    process.exit(1);
}
console.log('✓ Product registered in js/data/config.js');

// Check locales.js
const localesCode = fs.readFileSync('js/data/locales.js', 'utf8');
if (!localesCode.includes('Strip Lights RGB 25 MTR')) {
    console.error('FAILED: Product translation not in locales.js');
    process.exit(1);
}
console.log('✓ Product translation registered in js/data/locales.js');

// Check DOC HTML
const docCode = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
if (!docCode.includes(targetId)) {
    console.error('FAILED: Product ID not in DOC-20260821-WA0010.html');
    process.exit(1);
}
console.log('✓ Product registered in DOC-20260821-WA0010.html');

console.log('\n=== ALL VERIFICATION CHECKS PASSED SUCCESSFULLY! ===');
