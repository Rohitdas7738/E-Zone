const { execSync } = require('child_process');
const fs = require('fs');

const oldContent = execSync('git show e05b096:js/data/products.js', { maxBuffer: 50 * 1024 * 1024 }).toString();
const currentContent = fs.readFileSync('js/data/products.js', 'utf8');

const getProds = (content) => {
  const m = content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
  if (!m) return [];
  return eval(m[1]);
};

const oldProds = getProds(oldContent);
const currProds = getProds(currentContent);
const oldIdMap = new Map(oldProds.map(p => [p.id, p]));

console.log('--- ALL PRODUCTS THAT HAVE CODES ---');
const withCodes = currProds.filter(p => p.code || (p.name && p.name.match(/\[([A-Za-z0-9\-]+)\]/)));
console.log('Total products with codes:', withCodes.length);

const addedWithCodes = withCodes.filter(p => !oldIdMap.has(p.id));
console.log('Added products with codes:', addedWithCodes.length);

const existingWithCodes = withCodes.filter(p => oldIdMap.has(p.id));
console.log('Existing products with codes:', existingWithCodes.length);
console.log('Existing products with codes list:');
existingWithCodes.forEach(p => {
  console.log(`- ${p.id} | code: ${p.code} | name: ${p.name}`);
});
