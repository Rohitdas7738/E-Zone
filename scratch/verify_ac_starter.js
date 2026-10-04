const fs = require('fs');

console.log('--- Verifying products.js ---');
const prodsCode = fs.readFileSync('js/data/products.js', 'utf8');
const prods = eval(prodsCode.replace('const originalProducts =', '').replace(/;\s*window\.originalProducts.*$/, ''));
const p = prods.find(x => x.id === 'ac-starter');

console.log('Product Found:', !!p);
console.log('Brand:', p.brand);
console.log('Price:', p.price);
console.log('Image:', p.image);
console.log('Images:', p.images);
console.log('Variant Images:', p.variantImages);
console.log('Sub Variant Prices:', p.subVariantPrices);

console.log('\n--- Verifying DOC-20260821-WA0010.html ---');
const doc = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
const hasDocPritam = doc.includes('{"id":"ac-starter","name":"AC Starter Unit","category":"switch and sockets","brand":"Pritam"');
const hasDocHavells = doc.includes('"id":"ac-starter","name":"AC Starter Unit","category":"switch and sockets","brand":"Havells"');
console.log('DOC has old Pritam:', hasDocPritam);
console.log('DOC has new Havells:', hasDocHavells);

console.log('\n--- Verifying image files exist ---');
const imgFiles = [
    'product-images/ac-starter-black.webp',
    'product-images/ac-starter-white.webp',
    'product-images/ac-starter.webp'
];
imgFiles.forEach(f => {
    console.log(f, 'exists:', fs.existsSync(f), 'size:', fs.existsSync(f) ? fs.statSync(f).size : 0);
});

console.log('\n--- Verifying product.html getVariantColorConfig for black ---');
const prodHtml = fs.readFileSync('product.html', 'utf8');
console.log('product.html has black color config:', prodHtml.includes("n === 'black' || n.includes('black')"));
