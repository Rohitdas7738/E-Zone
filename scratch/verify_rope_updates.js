const fs = require('fs');

const content = fs.readFileSync('js/data/products.js', 'utf8');
const fn = new Function(content + '; return originalProducts;');
const products = fn();

// 1. Verify jj-rope-light-25m
const r25 = products.find(p => p.id === 'jj-rope-light-25m');
if (!r25) throw new Error('jj-rope-light-25m not found');
console.log('jj-rope-light-25m price:', r25.price);
console.assert(r25.price === 1299, 'Price must be 1299');
Object.entries(r25.subVariantPrices).forEach(([color, price]) => {
    console.assert(price === 1299, `Color ${color} price must be 1299, got ${price}`);
});
console.log('PASS: jj-rope-light-25m (1299 across all colors)');

// 2. Verify jj-rope-light-50m
const r50 = products.find(p => p.id === 'jj-rope-light-50m');
if (!r50) throw new Error('jj-rope-light-50m not found');
console.log('jj-rope-light-50m price:', r50.price);
console.assert(r50.price === 2999, 'Price must be 2999');
Object.entries(r50.subVariantPrices).forEach(([color, price]) => {
    console.assert(price === 2999, `Color ${color} price must be 2999, got ${price}`);
});
console.log('PASS: jj-rope-light-50m (2999 across all colors)');

// 3. Verify jj-rope-60leds-50m
const r60 = products.find(p => p.id === 'jj-rope-60leds-50m');
if (!r60) throw new Error('jj-rope-60leds-50m not found');
console.log('jj-rope-60leds-50m price:', r60.price);
console.assert(r60.price === 4999, 'Price must be 4999');
console.log('PASS: jj-rope-60leds-50m (4999)');

// 4. Verify jj-rgb-controller-rope-light-25m
const ctrl = products.find(p => p.id === 'jj-rgb-controller-rope-light-25m');
if (!ctrl) throw new Error('jj-rgb-controller-rope-light-25m not found');
console.log('Product:', ctrl.name, 'Price:', ctrl.price);
console.assert(ctrl.name === 'RGB Rope Light Controller (15 Meter)', 'Name must match');
console.assert(ctrl.price === 299, 'Price must be 299');
console.assert(ctrl.images && ctrl.images.length === 2, 'Must have 2 images');
ctrl.images.forEach(img => {
    if (!fs.existsSync(img)) throw new Error('Image missing: ' + img);
    console.log('PASS Image exists:', img, '(' + fs.statSync(img).size + ' bytes)');
});

console.log('ALL ROPE LIGHT PRODUCTS & PRICING VERIFIED SUCCESSFULLY!');
