const fs = require('fs');

const content = fs.readFileSync('js/data/products.js', 'utf8');
const fn = new Function(content + '; return originalProducts;');
const products = fn();

const p = products.find(x => x.id === 'jj-led-driver-strip-lights');
if (!p) throw new Error('Product not found in products.js');

console.log('Driver product:', p.name);
console.log('Primary image:', p.image);
console.log('Images list (count ' + p.images.length + '):', p.images);
console.log('Variant images:', p.variantImages);
console.log('Variant galleries keys:', Object.keys(p.variantGalleries || {}));

const allImages = new Set([
    p.image,
    ...p.images,
    ...Object.values(p.variantImages),
    ...(p.variantGalleries ? Object.values(p.variantGalleries).flat() : [])
]);

for (const img of allImages) {
    if (!fs.existsSync(img)) {
        throw new Error('Image file missing: ' + img);
    }
    const stat = fs.statSync(img);
    console.log('PASS:', img, '(' + stat.size + ' bytes)');
}

console.log('SUCCESS: All LED Driver images and gallery configurations are valid and verified!');
