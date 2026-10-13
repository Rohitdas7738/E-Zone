const fs = require('fs');
const vm = require('vm');

const code = fs.readFileSync('js/data/products.js', 'utf8');
const sandbox = { globalThis: {} };
vm.createContext(sandbox);
vm.runInContext(code + '\nglobalThis.extractedProducts = typeof originalProducts !== "undefined" ? originalProducts : (typeof products !== "undefined" ? products : []);', sandbox);

const prods = sandbox.globalThis.extractedProducts;
console.log('Product count:', prods ? prods.length : 'none');
if (prods) {
    const ids = prods.map(p => p.id);
    const uniqueIds = new Set(ids);
    console.log('Unique IDs:', uniqueIds.size);
    console.log('First 3 IDs:', ids.slice(0, 3));
    console.log('Last 3 IDs:', ids.slice(-3));
    
    // Check if any product has missing id, name, price, category, etc.
    let missingId = 0;
    prods.forEach(p => {
        if (!p.id) missingId++;
    });
    console.log('Missing IDs:', missingId);
}
