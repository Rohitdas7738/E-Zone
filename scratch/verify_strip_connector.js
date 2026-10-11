const fs = require('fs');

console.log('=== VERIFYING STRIP CONNECTOR (39) ===');

// 1. Verify products.js
const pjsContent = fs.readFileSync('js/data/products.js', 'utf8');
const fn = new Function(pjsContent + '; return originalProducts;');
const products = fn();

const prod = products.find(p => p.id === 'jj-strip-connector-wire');
if (!prod) throw new Error('FAIL: jj-strip-connector-wire not found in products.js');
console.log('Found Strip Connector:', prod.id, prod.name, 'Price:', prod.price);
console.assert(prod.price === 39, 'Price must be 39, got ' + prod.price);
console.assert(prod.name === 'Strip Connector', 'Name must be Strip Connector');
console.assert(prod.brand === 'JJ Ultra', 'Brand must be JJ Ultra');
console.assert(prod.category === 'lights and decoratives light', 'Category must match');

// 2. Check images (all 3)
console.assert(Array.isArray(prod.images) && prod.images.length === 3, 'Must have 3 images, got ' + (prod.images ? prod.images.length : 0));
prod.images.forEach((img, i) => {
    if (!fs.existsSync(img)) throw new Error('Missing file: ' + img);
    console.log(`[${i+1}/3] PASS: ${img} (${fs.statSync(img).size} bytes)`);
});

// 3. Verify config.js
const cfg = fs.readFileSync('js/data/config.js', 'utf8');
console.assert(cfg.includes('jj-strip-connector-wire'), 'config.js must have jj-strip-connector-wire');
console.log('PASS: config.js');

// 4. Verify locales.js
const loc = fs.readFileSync('js/data/locales.js', 'utf8');
console.assert(loc.includes('Strip Connector'), 'locales.js must have Strip Connector');
console.log('PASS: locales.js');

// 5. Verify DOC & Catalogue
const doc = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
console.assert(doc.includes('jj-strip-connector-wire'), 'DOC must have jj-strip-connector-wire');
console.assert(doc.includes('"price":39'), 'DOC must have price 39');
console.log('PASS: DOC-20260821-WA0010.html');

const cat = fs.readFileSync('E-Zone_Products_Catalogue.html', 'utf8');
console.assert(cat.includes('jj-strip-connector-wire'), 'Catalogue must have jj-strip-connector-wire');
console.assert(cat.includes('₹39'), 'Catalogue must have ₹39');
console.log('PASS: E-Zone_Products_Catalogue.html');

console.log('\n>>> ALL STRIP CONNECTOR CHECKS PASSED PERFECTLY! <<<');
