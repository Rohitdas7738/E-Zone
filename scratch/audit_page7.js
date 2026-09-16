const fs = require('fs');

const content = fs.readFileSync('js/data/products.js', 'utf8');
const prods = eval(content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/)[1]);

const page7Codes = [
  'A1133', 'A1134', 'A1134A', 'A1135', 'A1136', 'A1138A',
  'A1139', 'A1141', 'A1142', 'A1143', 'A1144',
  'A1145', 'A1147', 'A1148', 'A1149',
  'A1149A', 'A1152', 'A1153',
  'A1157', 'A1158', 'A1159',
  'A1160', 'A1161'
];

console.log("Checking Page 07 codes against products.js:");
page7Codes.forEach(code => {
  const standalone = prods.find(p => p.code === code || (p.name && p.name.includes(`[${code}]`)));
  const inBundle = prods.filter(p => p.subVariantPrices && Object.keys(p.subVariantPrices).some(k => k.includes(code)));
  console.log(`${code.padEnd(8)}: Standalone: ${standalone ? standalone.id : 'NONE'}, Bundles: ${inBundle.map(b => b.id).join(', ') || 'NONE'}`);
});
