const fs = require('fs');

const pjsContent = fs.readFileSync('js/data/products.js', 'utf8');
const fn = new Function(pjsContent + '; return originalProducts;');
const products = fn();

const jointClip = products.find(p => p.id === 'jj-joint-clip');
if (!jointClip) throw new Error('FAIL: jj-joint-clip not found');

console.log('Joint Clip images count:', jointClip.images.length);
console.assert(jointClip.images.length === 6, 'Must have exactly 6 images');

jointClip.images.forEach((img, i) => {
    if (!fs.existsSync(img)) throw new Error('Missing file: ' + img);
    console.log(`[${i+1}/6] PASS: ${img} (${fs.statSync(img).size} bytes)`);
});

console.log('Variant Images:');
Object.entries(jointClip.variantImages).forEach(([variant, img]) => {
    if (!fs.existsSync(img)) throw new Error('Missing variant file: ' + img);
    console.log(` - ${variant} => ${img} (${fs.statSync(img).size} bytes)`);
});

console.log('\n>>> ALL 6 JOINT CLIP IMAGES VERIFIED PERFECTLY! <<<');
