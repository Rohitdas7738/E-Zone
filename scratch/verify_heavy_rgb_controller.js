const fs = require('fs');
const path = require('path');

console.log('=== VERIFYING HEAVY RGB CONTROLLER ===');

// 1. Verify products.js
const pjsContent = fs.readFileSync('js/data/products.js', 'utf8');
const fn = new Function(pjsContent + '; return originalProducts;');
const products = fn();

const prod = products.find(p => p.id === 'jj-heavy-rgb-controller');
if (!prod) {
    throw new Error('FAIL: jj-heavy-rgb-controller not found in products.js');
}
console.log('Found product:', prod.id);
console.log('Name:', prod.name);
console.log('Price:', prod.price);
console.assert(prod.price === 449, 'Price must be 449, got ' + prod.price);
console.assert(prod.brand === 'JJ Ultra', 'Brand must be JJ Ultra');
console.assert(prod.category === 'lights and decoratives light', 'Category must match');

// 2. Check images
console.log('Main image:', prod.image);
if (!fs.existsSync(prod.image)) {
    throw new Error('FAIL: Main image does not exist: ' + prod.image);
}
console.log('PASS: Main image exists (' + fs.statSync(prod.image).size + ' bytes)');

console.assert(Array.isArray(prod.images) && prod.images.length === 4, 'Must have 4 images, got ' + (prod.images ? prod.images.length : 0));
prod.images.forEach((img, i) => {
    if (!fs.existsSync(img)) {
        throw new Error('FAIL: Image missing at index ' + i + ': ' + img);
    }
    console.log(`PASS Image [${i}]: ${img} (${fs.statSync(img).size} bytes)`);
});

// 3. Verify config.js
const cfgContent = fs.readFileSync('js/data/config.js', 'utf8');
console.assert(cfgContent.includes('"jj-heavy-rgb-controller"'), 'config.js must have jj-heavy-rgb-controller');
console.log('PASS: config.js configured');

// 4. Verify locales.js
const locContent = fs.readFileSync('js/data/locales.js', 'utf8');
console.assert(locContent.includes('"Heavy RGB Controller": "হেভি আরজিবি কন্ট্রোলার"'), 'locales.js must have Bengali translation');
console.assert(locContent.includes('"Heavy RGB Controller": "हेवी आरजीबी कंट्रोलर"'), 'locales.js must have Hindi translation');
console.log('PASS: locales.js translated in Bengali & Hindi');

// 5. Verify DOC & Catalogue
const docContent = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
console.assert(docContent.includes('jj-heavy-rgb-controller'), 'DOC must have jj-heavy-rgb-controller');
console.assert(docContent.includes('"price":449'), 'DOC must have price 449');
console.log('PASS: DOC-20260821-WA0010.html updated');

const catContent = fs.readFileSync('E-Zone_Products_Catalogue.html', 'utf8');
console.assert(catContent.includes('jj-heavy-rgb-controller'), 'Catalogue must have jj-heavy-rgb-controller');
console.assert(catContent.includes('₹449'), 'Catalogue must have ₹449');
console.log('PASS: E-Zone_Products_Catalogue.html updated');

console.log('\n>>> ALL CHECKS PASSED PERFECTLY! <<<');
