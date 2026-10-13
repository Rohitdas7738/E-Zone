const fs = require('fs');
const vm = require('vm');
const crypto = require('crypto');

// Read baseline
const baseline = JSON.parse(fs.readFileSync('scratch/original_products_baseline.json', 'utf8'));

// Read current products
const code = fs.readFileSync('js/data/products.js', 'utf8');
const currentHash = crypto.createHash('sha256').update(code).digest('hex');

const sandbox = { globalThis: {} };
vm.createContext(sandbox);
vm.runInContext(code + '\nglobalThis.extractedProducts = typeof originalProducts !== "undefined" ? originalProducts : (typeof products !== "undefined" ? products : []);', sandbox);

const currentProds = sandbox.globalThis.extractedProducts;
const currentIds = currentProds.map(p => p.id);

console.log('--- DATA PRESERVATION VERIFICATION ---');
console.log('Baseline Count: ', baseline.count);
console.log('Current Count:  ', currentProds.length);
console.log('Baseline SHA256:', baseline.sha256);
console.log('Current SHA256: ', currentHash);

const countMatches = baseline.count === currentProds.length;
const hashMatches = baseline.sha256 === currentHash;
const idsMatch = JSON.stringify(baseline.ids) === JSON.stringify(currentIds);

console.log('Count matches?  ', countMatches);
console.log('Hash matches?   ', hashMatches);
console.log('IDs match?      ', idsMatch);

if (countMatches && hashMatches && idsMatch) {
    console.log('SUCCESS: All 985 products are 100% exactly preserved bit-for-bit!');
} else {
    console.error('ERROR: Product catalog has changed!');
    process.exit(1);
}
