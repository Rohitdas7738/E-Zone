const fs = require('fs');
const code = fs.readFileSync('js/data/products.js', 'utf8');
const p = JSON.parse(code.replace(/^(?:const|var|let)\s+originalProducts\s*=\s*/, '').replace(/;\s*$/, ''));
const brands = new Set(p.map(x => x.brand));
console.log('Brands with generic/Generic:');
console.log([...brands].filter(b => String(b).toLowerCase().includes('generic')));
console.log('Sample of existing brands:');
console.log([...brands].slice(0, 15));
