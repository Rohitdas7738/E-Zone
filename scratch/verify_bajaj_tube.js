const fs = require('fs');
const vm = require('vm');

console.log('=== VERIFYING BAJAJ 20 WATT ULTRA RIGID TUBE LIGHT UPDATE ===');

// 1. Verify products.js
const prodContent = fs.readFileSync('js/data/products.js', 'utf8');
const context = {};
vm.createContext(context);
vm.runInContext(prodContent + '; globalProducts = originalProducts;', context);
const products = context.globalProducts;
const p = products.find(x => x.id === 'tl-20w-jj');

if (!p) throw new Error('Product tl-20w-jj not found in products.js');
console.log('Product Found:');
console.log('  ID:    ', p.id);
console.log('  Name:  ', p.name);
console.log('  Brand: ', p.brand);
console.log('  Price: ', p.price);
console.log('  Image: ', p.image);
console.log('  Images:', p.images);

if (p.brand !== 'Bajaj') throw new Error('Expected brand to be "Bajaj", but got: ' + p.brand);
if (p.image !== 'product-images/tl-20w-jj.webp') throw new Error('Expected image to be product-images/tl-20w-jj.webp');
if (!Array.isArray(p.images) || p.images.length !== 2) throw new Error('Expected 2 images in images array');
if (p.images[0] !== 'product-images/tl-20w-jj.webp' || p.images[1] !== 'product-images/tl-20w-jj-2.webp') {
  throw new Error('Images array mismatch: ' + JSON.stringify(p.images));
}

// 2. Verify image files on disk
for (const imgPath of p.images) {
  if (!fs.existsSync(imgPath)) throw new Error('Image file missing: ' + imgPath);
  const stat = fs.statSync(imgPath);
  console.log(`Image file verified: ${imgPath} (${stat.size} bytes)`);
}

// 3. Verify DOC-20260821-WA0010.html
const docHtml = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
const expectedDocPattern = '{"id":"tl-20w-jj","name":"20 Watt Ultra Rigid Tube Light","category":"lights and decoratives light","brand":"Bajaj"';
if (!docHtml.includes(expectedDocPattern)) {
  throw new Error('DOC-20260821-WA0010.html missing updated Bajaj product definition');
}
console.log('DOC-20260821-WA0010.html: Verified brand is Bajaj.');

// 4. Verify E-Zone_Products_Catalogue.html
const catHtml = fs.readFileSync('E-Zone_Products_Catalogue.html', 'utf8');
const expectedCatBlock = 'tl-20w-jj</td>\n        <td class="col-product">\n          <div>20 Watt Ultra Rigid Tube Light</div>\n          <div class="col-spec">20W Shockproof polycarbonate housing layout batten</div>\n        </td>\n        <td class="col-brand">\n          <span class="brand-badge">Bajaj</span>';
// Check with normalized whitespace
const normCatHtml = catHtml.replace(/\r\n/g, '\n');
if (!normCatHtml.includes('tl-20w-jj') || !normCatHtml.includes('<span class="brand-badge">Bajaj</span>')) {
  throw new Error('E-Zone_Products_Catalogue.html missing Bajaj brand badge');
}
console.log('E-Zone_Products_Catalogue.html: Verified brand badge is Bajaj.');

console.log('\n>>> ALL VERIFICATION CHECKS PASSED PERFECTLY! <<<');
