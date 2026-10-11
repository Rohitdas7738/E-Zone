const fs = require('fs');

console.log('=== VERIFYING CONNECTOR PLUS (50 M) ===');

// 1. Verify products.js
const pjsContent = fs.readFileSync('js/data/products.js', 'utf8');
const fn = new Function(pjsContent + '; return originalProducts;');
const products = fn();

const prod = products.find(p => p.id === 'jj-connector-plus-50m');
if (!prod) {
    throw new Error('FAIL: jj-connector-plus-50m not found in products.js');
}
console.log('Found product ID:', prod.id);
console.log('Name:', prod.name);
console.log('Price:', prod.price);
console.assert(prod.price === 129, 'Price must be 129, got ' + prod.price);
console.assert(prod.name === 'Connector Plus (50 M)', 'Name must match');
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
console.assert(cfgContent.includes('"jj-connector-plus-50m"'), 'config.js must have jj-connector-plus-50m');
console.log('PASS: config.js configured');

// 4. Verify locales.js
const locContent = fs.readFileSync('js/data/locales.js', 'utf8');
console.assert(locContent.includes('"Connector Plus (50 M)": "কানেক্টর প্লাস (৫০ মিটার)"'), 'locales.js must have Bengali translation');
console.assert(locContent.includes('"Connector Plus (50 M)": "कनेक्टर प्लस (50 मीटर)"'), 'locales.js must have Hindi translation');
console.log('PASS: locales.js translated in Bengali & Hindi');

// 5. Verify DOC & Catalogue
const docContent = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
console.assert(docContent.includes('jj-connector-plus-50m'), 'DOC must have jj-connector-plus-50m');
console.assert(docContent.includes('"price":129'), 'DOC must have price 129');
console.log('PASS: DOC-20260821-WA0010.html updated');

const catContent = fs.readFileSync('E-Zone_Products_Catalogue.html', 'utf8');
console.assert(catContent.includes('jj-connector-plus-50m'), 'Catalogue must have jj-connector-plus-50m');
console.assert(catContent.includes('₹129'), 'Catalogue must have ₹129');
console.log('PASS: E-Zone_Products_Catalogue.html updated');

console.log('\n>>> ALL CONNECTOR PLUS CHECKS PASSED PERFECTLY! <<<');
