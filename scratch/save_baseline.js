const fs = require('fs');
const vm = require('vm');
const crypto = require('crypto');

const code = fs.readFileSync('js/data/products.js', 'utf8');
const sandbox = { globalThis: {} };
vm.createContext(sandbox);
vm.runInContext(code + '\nglobalThis.extractedProducts = typeof originalProducts !== "undefined" ? originalProducts : (typeof products !== "undefined" ? products : []);', sandbox);

const prods = sandbox.globalThis.extractedProducts;
const hash = crypto.createHash('sha256').update(code).digest('hex');

fs.writeFileSync('scratch/original_products_baseline.json', JSON.stringify({
    count: prods.length,
    sha256: hash,
    ids: prods.map(p => p.id),
    sampleFirst: prods[0],
    sampleLast: prods[prods.length - 1]
}, null, 2));

console.log('Baseline saved. Count:', prods.length, 'SHA256:', hash);
