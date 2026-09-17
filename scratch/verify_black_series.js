const fs = require('fs');
const path = require('path');

const content = fs.readFileSync('js/data/products.js', 'utf8');
const originalProducts = eval(content.replace('const originalProducts =', ''));
console.log('Total products in database:', originalProducts.length);

const blackProducts = originalProducts.filter(p => p.id && p.id.includes('aroma-black'));
console.log('Total Aroma Black Series products found:', blackProducts.length);

let missingImages = 0;
for (const p of blackProducts) {
  for (const img of p.images) {
    if (!fs.existsSync(img)) {
      console.error(`MISSING IMAGE for ${p.id} (${p.code}): ${img}`);
      missingImages++;
    }
  }
}
if (missingImages === 0) {
  console.log('ALL images for Aroma Black Series exist on disk!');
}

// Check pricing: discountPercent should be 35
const wrongDiscount = blackProducts.filter(p => p.discountPercent !== 35);
console.log('Products without 35% discount:', wrongDiscount.length);

// Check sample calculations
console.log('\nSample Black Series products:');
for (const p of blackProducts.slice(0, 5)) {
  console.log(`- [${p.code}] ${p.name}: MRP ₹${p.originalPrice} -> ₹${p.price} (Saved ${p.discountPercent}%) [${p.images[0]}]`);
}
console.log('...');
for (const p of blackProducts.slice(-5)) {
  console.log(`- [${p.code}] ${p.name}: MRP ₹${p.originalPrice} -> ₹${p.price} (Saved ${p.discountPercent}%) [${p.images[0]}]`);
}

// Check ascending order at the end of originalProducts
const last50 = originalProducts.slice(-50);
console.log('\nLast 15 products in array:');
for (const p of last50.slice(-15)) {
  console.log(`- [${p.code || 'NO-CODE'}] ${p.name} (ID: ${p.id})`);
}
