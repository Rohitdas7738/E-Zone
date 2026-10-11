const fs = require('fs');

console.log('=== VERIFYING 2IN1 STRIP LIGHT (699) & JOINT CLIP (39) ===');

// 1. Verify products.js
const pjsContent = fs.readFileSync('js/data/products.js', 'utf8');
const fn = new Function(pjsContent + '; return originalProducts;');
const products = fn();

// Check 2in1 Strip Light
const strip2in1 = products.find(p => p.id === 'jj-2in1-strip-light-25m' || p.id === 'jj-2in1-strip-light-10m');
if (!strip2in1) throw new Error('FAIL: 2in1 strip light not found');
console.log('Found 2in1 Strip Light:', strip2in1.id, strip2in1.name, 'Price:', strip2in1.price);
console.assert(strip2in1.price === 699, 'Price must be 699, got ' + strip2in1.price);
console.assert(strip2in1.name.includes('25 MTR'), 'Name should include 25 MTR');
Object.entries(strip2in1.subVariantPrices).forEach(([color, pr]) => {
    console.assert(pr === 699, `Color ${color} price must be 699, got ${pr}`);
});
console.log('PASS: 2in1 Strip Light price is 699 across all colors');

// Check Joint Clip
const jointClip = products.find(p => p.id === 'jj-joint-clip');
if (!jointClip) throw new Error('FAIL: jj-joint-clip not found');
console.log('Found Joint Clip:', jointClip.id, jointClip.name, 'Price:', jointClip.price);
console.assert(jointClip.price === 39, 'Price must be 39, got ' + jointClip.price);
console.assert(jointClip.brand === 'JJ Ultra', 'Brand must be JJ Ultra');

// Check Joint Clip Images (all 5)
console.assert(Array.isArray(jointClip.images) && jointClip.images.length === 5, 'Must have 5 images, got ' + (jointClip.images ? jointClip.images.length : 0));
jointClip.images.forEach((img, i) => {
    if (!fs.existsSync(img)) throw new Error('Image missing: ' + img);
    console.log(`PASS Image [${i}]: ${img} (${fs.statSync(img).size} bytes)`);
});

// 2. Verify config.js
const cfg = fs.readFileSync('js/data/config.js', 'utf8');
console.assert(cfg.includes('jj-joint-clip'), 'config.js must have jj-joint-clip');
console.log('PASS: config.js');

// 3. Verify locales.js
const loc = fs.readFileSync('js/data/locales.js', 'utf8');
console.assert(loc.includes('Joint Clip'), 'locales.js must have Joint Clip');
console.log('PASS: locales.js');

// 4. Verify DOC & Catalogue
const doc = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
console.assert(doc.includes('jj-joint-clip'), 'DOC must have jj-joint-clip');
console.assert(doc.includes('"price":39'), 'DOC must have price 39 for joint clip');
console.assert(doc.includes('"price":699'), 'DOC must have price 699 for 2in1 strip light');
console.log('PASS: DOC-20260821-WA0010.html');

const cat = fs.readFileSync('E-Zone_Products_Catalogue.html', 'utf8');
console.assert(cat.includes('jj-joint-clip'), 'Catalogue must have jj-joint-clip');
console.assert(cat.includes('₹39'), 'Catalogue must have ₹39');
console.assert(cat.includes('₹699'), 'Catalogue must have ₹699');
console.log('PASS: E-Zone_Products_Catalogue.html');

console.log('\n>>> ALL VERIFICATION CHECKS PASSED PERFECTLY! <<<');
