const fs = require('fs');

const productsCode = fs.readFileSync('js/data/products.js', 'utf8').replace('const originalProducts', 'global.originalProducts');
eval(productsCode);

const vmgQueries = [
  'neon flex single color strip light',
  'ice blue',
  'heavy flexible rice light string',
  'rice light',
  'ironclad heavy main switch 16 amp',
  'ironclad premium main switch 32 amp',
  'main switch'
];

const gmQueries = [
  '16 amp non modular power switch',
  'non modular power switch',
  'bed switch',
  'modular fan regulator',
  'tiny space',
  'ironclad main switch 16amp',
  'legacy',
  'kitkat cutout fuse 16a',
  'kitkat cutout fuse 32a',
  'cutout fuse'
];

console.log('--- SEARCHING FOR VMG TARGET PRODUCTS ---');
global.originalProducts.forEach((p, idx) => {
  const name = (p.name || '').toLowerCase();
  const spec = (p.spec || '').toLowerCase();
  const id = (p.id || '').toLowerCase();
  vmgQueries.forEach(q => {
    if (name.includes(q) || id.includes(q)) {
      console.log(`[VMG candidate] ID: ${p.id} | Name: "${p.name}" | Brand: "${p.brand}" | Price: ${p.price}`);
    }
  });
});

console.log('\n--- SEARCHING FOR GM TARGET PRODUCTS ---');
global.originalProducts.forEach((p, idx) => {
  const name = (p.name || '').toLowerCase();
  const spec = (p.spec || '').toLowerCase();
  const id = (p.id || '').toLowerCase();
  gmQueries.forEach(q => {
    if (name.includes(q) || id.includes(q)) {
      console.log(`[GM candidate] ID: ${p.id} | Name: "${p.name}" | Brand: "${p.brand}" | Price: ${p.price}`);
    }
  });
});
