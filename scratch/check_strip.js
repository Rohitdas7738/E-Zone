const fs = require('fs');
const content = fs.readFileSync('js/data/products.js', 'utf8');

// evaluate originalProducts
const vm = require('vm');
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(content + '\n; sandboxProducts = typeof originalProducts !== "undefined" ? originalProducts : (typeof products !== "undefined" ? products : []);', sandbox);

const prods = sandbox.sandboxProducts || [];
console.log('Total products:', prods.length);
const stripRelated = prods.filter(p => p.id.includes('strip') || p.id.includes('driver') || p.name.toLowerCase().includes('strip') || p.name.toLowerCase().includes('driver'));
stripRelated.forEach(p => {
    console.log(`ID: ${p.id} | Name: ${p.name} | Price: ${p.price} | Variants:`, p.subVariantPrices ? Object.keys(p.subVariantPrices) : 'none');
});
