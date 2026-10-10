const fs = require('fs');

const files = [
  'js/data/products.js',
  'checkout.html',
  'DOC-20260821-WA0010.html',
  'E-Zone_Products_Catalogue.html',
  'js/data/locales.js',
  'js/data/config.js'
];

files.forEach(f => {
  const lines = fs.readFileSync(f, 'utf8').split('\n');
  lines.forEach((l, idx) => {
    if (l.includes('gi-box') || l.includes('Boxes Product Card') || l.includes('GI Boxes') || l.includes('GL Boxes')) {
      console.log(`${f}:${idx + 1} -> ${l.trim().substring(0, 140)}`);
    }
  });
});
