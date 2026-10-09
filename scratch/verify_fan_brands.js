const fs = require('fs');

console.log('=== VERIFYING FAN BRANDS UPDATE ===');

// Check products.js
const productsContent = fs.readFileSync('js/data/products.js', 'utf8');
const fn8Match = productsContent.match(/"id":\s*"fn-8"[\s\S]*?"brand":\s*"([^"]+)"/);
const fn9Match = productsContent.match(/"id":\s*"fn-9"[\s\S]*?"brand":\s*"([^"]+)"/);

console.log('js/data/products.js:');
console.log('  fn-8 (Heavy Weight Stand Farata Fan) Brand:', fn8Match ? fn8Match[1] : 'NOT FOUND');
console.log('  fn-9 (High Velocity Bullet Farata Fan) Brand:', fn9Match ? fn9Match[1] : 'NOT FOUND');

// Check E-Zone_Products_Catalogue.html
const catalogueContent = fs.readFileSync('E-Zone_Products_Catalogue.html', 'utf8');
const catFn8 = catalogueContent.includes('fn-8') && catalogueContent.includes('Heavy Weight Stand Farata Fan') && catalogueContent.includes('<span class="brand-badge">Orient</span>');
const catFn9 = catalogueContent.includes('fn-9') && catalogueContent.includes('High Velocity Bullet Farata Fan') && catalogueContent.includes('<span class="brand-badge">Crompton</span>');

console.log('\nE-Zone_Products_Catalogue.html:');
console.log('  fn-8 Orient badge present:', catFn8);
console.log('  fn-9 Crompton badge present:', catFn9);

// Check DOC-20260821-WA0010.html
const docContent = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
const docFn8 = docContent.includes('{"id":"fn-8","name":"Heavy Weight Stand Farata Fan","category":"Fans","brand":"Orient"');
const docFn9 = docContent.includes('{"id":"fn-9","name":"High Velocity Bullet Farata Fan","category":"Fans","brand":"Crompton"');

console.log('\nDOC-20260821-WA0010.html:');
console.log('  fn-8 brand Orient present:', docFn8);
console.log('  fn-9 brand Crompton present:', docFn9);

if (fn8Match && fn8Match[1] === 'Orient' && fn9Match && fn9Match[1] === 'Crompton' && catFn8 && catFn9 && docFn8 && docFn9) {
  console.log('\nALL BRAND UPDATES VERIFIED SUCCESSFULLY!');
} else {
  console.error('\nVERIFICATION FAILED!');
  process.exit(1);
}
