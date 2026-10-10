const fs = require('fs');

const files = [
  'js/data/products.js',
  'checkout.html',
  'js/data/config.js',
  'js/data/locales.js',
  'DOC-20260821-WA0010.html',
  'E-Zone_Products_Catalogue.html'
];

files.forEach(f => {
  if (!fs.existsSync(f)) return;
  const content = fs.readFileSync(f, 'utf8');
  const lines = content.split('\n');
  lines.forEach((line, idx) => {
    if (
      (line.includes('dp-switch') || line.includes('6a-3pin-top') || line.includes('16a-3pin-top') || line.includes('sw-2pin-top')) &&
      (line.includes('Pritam') || line.includes('pritam') || line.includes('brand') || line.includes('Brand'))
    ) {
      console.log(`${f}:${idx + 1} -> ${line.trim()}`);
    }
  });
});
