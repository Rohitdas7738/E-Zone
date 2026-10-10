const fs = require('fs');

console.log('=== VERIFYING GM BRAND REASSIGNMENT ===\n');

const targetIds = ['dp-switch', '6a-3pin-top', '16a-3pin-top', 'sw-2pin-top'];

// 1. Check js/data/products.js
console.log('1. Checking js/data/products.js:');
const prodCode = fs.readFileSync('js/data/products.js', 'utf8').replace('const originalProducts', 'global.originalProducts');
eval(prodCode);

targetIds.forEach(id => {
  const item = global.originalProducts.find(p => p.id === id);
  if (!item) {
    console.error(`  ERROR: ${id} not found in products.js!`);
  } else {
    console.log(`  [products.js] ID: ${item.id} | Name: "${item.name}" | Brand: "${item.brand}" (Expected: GM) => ${item.brand === 'GM' ? 'PASS' : 'FAIL'}`);
  }
});

// 2. Check checkout.html
console.log('\n2. Checking checkout.html:');
const checkoutHtml = fs.readFileSync('checkout.html', 'utf8');

targetIds.forEach(id => {
  // Check in accessoryCatalog
  const regex = new RegExp(`id:\\s*["']${id}["'][\\s\\S]*?brand:\\s*["']([^"']+)["']`);
  const match = checkoutHtml.match(regex);
  if (match) {
    console.log(`  [checkout.html accessoryCatalog] ID: ${id} | Brand: "${match[1]}" => ${match[1] === 'GM' ? 'PASS' : 'FAIL'}`);
  } else {
    console.error(`  ERROR: ${id} not found in checkout.html accessoryCatalog!`);
  }
});

// Check Card 4 in checkout.html prerendered
const hasCard4Pritam = checkoutHtml.includes('Pritam 6 Amp 3 Pin Top');
const hasCard4Gm = checkoutHtml.includes('GM 6 Amp 3 Pin Top');
console.log('  [checkout.html prerendered Card 4] Has "GM 6 Amp 3 Pin Top":', hasCard4Gm);
console.log('  [checkout.html prerendered Card 4] No "Pritam 6 Amp 3 Pin Top":', !hasCard4Pritam);

// Check defaultStarterItems in checkout.html
const starterMatch = checkoutHtml.match(/id:\s*"6a-3pin-top"[\s\S]*?brand:\s*"([^"]+)"/);
console.log('  [checkout.html defaultStarterItems] 6a-3pin-top Brand:', starterMatch ? starterMatch[1] : 'NOT FOUND');

// 3. Check DOC-20260821-WA0010.html
console.log('\n3. Checking DOC-20260821-WA0010.html:');
const docHtml = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
targetIds.forEach(id => {
  const match = docHtml.match(new RegExp(`"id":"${id}"[\\s\\S]*?"brand":"([^"]+)"`));
  if (match) {
    console.log(`  [DOC-WA0010] ID: ${id} | Brand: "${match[1]}" => ${match[1] === 'GM' ? 'PASS' : 'FAIL'}`);
  }
});

// 4. Check E-Zone_Products_Catalogue.html
console.log('\n4. Checking E-Zone_Products_Catalogue.html:');
const catHtml = fs.readFileSync('E-Zone_Products_Catalogue.html', 'utf8');
targetIds.forEach(id => {
  const match = catHtml.match(new RegExp(`<td class="col-id">${id}</td>[\\s\\S]*?<span class="brand-badge">([^<]+)</span>`));
  if (match) {
    console.log(`  [Catalogue] ID: ${id} | Brand: "${match[1]}" => ${match[1] === 'GM' ? 'PASS' : 'FAIL'}`);
  }
});

console.log('\n=== ALL GM BRAND CHECKS COMPLETE ===');
