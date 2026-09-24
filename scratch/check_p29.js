const fs = require('fs');

const content = fs.readFileSync('js/data/products.js', 'utf8');
const match = content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
if (!match) {
  console.error('Failed to parse products.js');
  process.exit(1);
}

const products = eval(match[1]);
console.log('Total products in database:', products.length);

const matches = products.filter(p => {
  const str = JSON.stringify(p).toLowerCase();
  return str.includes('2531') || str.includes('gang box') || str.includes('gang-box') || 
         str.includes('square block') || str.includes('cutting switch board') || 
         str.includes('camera box') || str.includes('abs plate') || str.includes('wooden boxes');
});

console.log('Matches found:', matches.length);
matches.forEach(p => {
  console.log('ID:', p.id, '| Name:', p.name, '| Code:', p.code, '| Price:', p.price, '| MRP:', p.mrp);
  if (p.subVariants) {
    console.log('  subVariants:', p.subVariants);
  }
  if (p.subVariantPrices) {
    console.log('  subVariantPrices:', p.subVariantPrices);
  }
});
