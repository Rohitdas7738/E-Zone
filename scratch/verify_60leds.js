const fs = require('fs');

const productsCode = fs.readFileSync('js/data/products.js', 'utf8');
const originalProducts = eval(productsCode.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/)[1]);

console.log('Total products:', originalProducts.length);
console.log('First 4 products:');
originalProducts.slice(0, 4).forEach((p, idx) => {
    console.log(`[${idx}] ${p.id} | ${p.name} | ₹${p.price} | ${p.brand} | ${p.image}`);
});

const target = originalProducts.find(p => p.id === 'jj-rope-60leds-50m');
if (!target) {
    console.error('ERROR: jj-rope-60leds-50m not found!');
    process.exit(1);
}

console.log('\nTarget Product Details:');
console.log(JSON.stringify(target, null, 2));

const imgPath = target.image;
if (!fs.existsSync(imgPath)) {
    console.error('ERROR: Image file does not exist:', imgPath);
    process.exit(1);
}
console.log('Image exists. Size:', fs.statSync(imgPath).size, 'bytes');

const configCode = fs.readFileSync('js/data/config.js', 'utf8');
if (!configCode.includes('"jj-rope-60leds-50m"')) {
    console.error('ERROR: Missing in config.js PRODUCT_IMAGES');
    process.exit(1);
}
console.log('Verified in config.js PRODUCT_IMAGES');

const docCode = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
if (!docCode.includes('"jj-rope-60leds-50m"')) {
    console.error('ERROR: Missing in DOC-20260821-WA0010.html');
    process.exit(1);
}
console.log('Verified in DOC-20260821-WA0010.html');

console.log('\nALL CHECKS PASSED SUCCESSFULLY!');
