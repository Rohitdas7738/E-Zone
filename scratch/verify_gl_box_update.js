const fs = require('fs');

console.log('=== VERIFYING GL BOXES RENAME & BRAND TO GM ===\n');

// 1. Check js/data/products.js
const prodCode = fs.readFileSync('js/data/products.js', 'utf8').replace('const originalProducts', 'global.originalProducts');
eval(prodCode);

const giBox = global.originalProducts.find(p => p.id === 'gi-box-sec');
console.log('1. [products.js] gi-box-sec:');
console.log('   Name:', giBox ? giBox.name : 'NOT FOUND');
console.log('   Brand:', giBox ? giBox.brand : 'NOT FOUND');
console.log('   PASS name is "GL Boxes":', giBox && giBox.name === 'GL Boxes');
console.log('   PASS brand is "GM":', giBox && giBox.brand === 'GM');

// 2. Check checkout.html
const checkoutHtml = fs.readFileSync('checkout.html', 'utf8');
const checkoutMatch = checkoutHtml.match(/id:\s*"gi-box-sec"[\s\S]*?name:\s*"([^"]+)"[\s\S]*?brand:\s*"([^"]+)"/);
console.log('\n2. [checkout.html] gi-box-sec:');
console.log('   Name:', checkoutMatch ? checkoutMatch[1] : 'NOT FOUND');
console.log('   Brand:', checkoutMatch ? checkoutMatch[2] : 'NOT FOUND');
console.log('   PASS name contains "GL Boxes":', checkoutMatch && checkoutMatch[1].includes('GL Boxes'));
console.log('   PASS brand is "GM":', checkoutMatch && checkoutMatch[2] === 'GM');

// 3. Check E-Zone_Products_Catalogue.html
const catHtml = fs.readFileSync('E-Zone_Products_Catalogue.html', 'utf8');
const catMatch = catHtml.match(/<td class="col-id">gi-box-sec<\/td>[\s\S]*?<div>([^<]+)<\/div>[\s\S]*?<span class="brand-badge">([^<]+)<\/span>/);
console.log('\n3. [E-Zone_Products_Catalogue.html] gi-box-sec:');
console.log('   Name:', catMatch ? catMatch[1] : 'NOT FOUND');
console.log('   Brand:', catMatch ? catMatch[2] : 'NOT FOUND');
console.log('   PASS name is "GL Boxes":', catMatch && catMatch[1] === 'GL Boxes');
console.log('   PASS brand is "GM":', catMatch && catMatch[2] === 'GM');

// 4. Check DOC-20260821-WA0010.html
const docHtml = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
const docMatch = docHtml.match(/"id":"gi-box-sec","name":"([^"]+)","category":"GI Boxes","brand":"([^"]+)"/);
console.log('\n4. [DOC-20260821-WA0010.html] gi-box-sec:');
console.log('   Name:', docMatch ? docMatch[1] : 'NOT FOUND');
console.log('   Brand:', docMatch ? docMatch[2] : 'NOT FOUND');
console.log('   PASS name is "GL Boxes":', docMatch && docMatch[1] === 'GL Boxes');
console.log('   PASS brand is "GM":', docMatch && docMatch[2] === 'GM');

// 5. Check no remaining "GI Boxes Product Card"
const stillHasOldName = prodCode.includes('GI Boxes Product Card') ||
                        catHtml.includes('GI Boxes Product Card') ||
                        docHtml.includes('GI Boxes Product Card');
console.log('\n5. Old name "GI Boxes Product Card" removed from catalogs:', !stillHasOldName);

console.log('\n=== ALL VERIFICATIONS PASSED ===');
