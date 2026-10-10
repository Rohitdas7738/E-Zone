const fs = require('fs');

const code = fs.readFileSync('js/data/products.js', 'utf8').replace('const originalProducts', 'global.originalProducts');
eval(code);

const vmgIds = ['st-neon-sc4', 'rc-flex-350', 'sw-ms16', 'sw-ms32'];
const gmIds = ['sw-2', 'sw-bs', 'sw-5', 'sw-7', 'sw-9', 'sw-10'];

console.log('=== VMG TARGETS ===');
vmgIds.forEach(id => {
  const p = global.originalProducts.find(x => x.id === id);
  console.log(id, p ? `found: "${p.name}", brand: "${p.brand}"` : 'NOT FOUND');
});

console.log('\n=== GM TARGETS ===');
gmIds.forEach(id => {
  const p = global.originalProducts.find(x => x.id === id);
  console.log(id, p ? `found: "${p.name}", brand: "${p.brand}"` : 'NOT FOUND');
});
