const fs = require('fs');

console.log('--- INSPECTING js/data/products.js ---');
const productsCode = fs.readFileSync('js/data/products.js', 'utf8').replace('const originalProducts', 'global.originalProducts');
eval(productsCode);

const ids = ['dp-switch', '6a-3pin-top', '16a-3pin-top', 'sw-2pin-top'];
const matchedInProducts = global.originalProducts.filter(p => ids.includes(p.id) || (p.name && (p.name.includes('Double Pole') || p.name.includes('3 Pin Top') || p.name.includes('2 Pin Top'))));

matchedInProducts.forEach(p => {
  console.log(`ID: ${p.id} | Name: "${p.name}" | Brand: "${p.brand}" | Price: ${p.price}`);
});
