const fs = require('fs');
const content = fs.readFileSync('js/data/products.js', 'utf8');
const arrayMatch = content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
const prods = eval(arrayMatch[1]);

const page6Codes = [
  'A1117', 'A1118', 'A1119', 'A1120', 'A1121', 'A1122',
  'A1123', 'A1123A', 'A1124A', 'A1125',
  'A1126', 'A1127', 'A1127A', 'A1128',
  'A1129', 'A1130', 'A1131', 'A1132',
  'A1129A', 'A1130A', 'A1131A', 'A1132A'
];

console.log("Checking Page 06 codes against products.js:");
page6Codes.forEach(code => {
  const standalone = prods.find(p => p.code === code || (p.name && p.name.includes(`[${code}]`)));
  const inBundle = prods.filter(p => p.subVariantPrices && Object.keys(p.subVariantPrices).some(k => k.includes(code)));
  console.log(`${code.padEnd(8)}: Standalone: ${standalone ? standalone.id : 'NONE'}, Bundles: ${inBundle.map(b => b.id).join(', ') || 'NONE'}`);
});
