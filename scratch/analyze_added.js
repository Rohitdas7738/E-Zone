const { execSync } = require('child_process');
const fs = require('fs');

// Get products from e05b096
const oldContent = execSync('git show e05b096:js/data/products.js', { maxBuffer: 50 * 1024 * 1024 }).toString();
const currentContent = fs.readFileSync('js/data/products.js', 'utf8');

const getProds = (content) => {
  const m = content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
  if (!m) return [];
  return eval(m[1]);
};

const oldProds = getProds(oldContent);
const currProds = getProds(currentContent);

console.log('Old products count (at e05b096):', oldProds.length);
console.log('Current products count:', currProds.length);

const oldIdSet = new Set(oldProds.map(p => p.id));
const addedProds = currProds.filter(p => !oldIdSet.has(p.id));
console.log('Added products count:', addedProds.length);

// Also let's check updated products among old products
const updatedOldProds = [];
for (const p of currProds) {
  if (oldIdSet.has(p.id)) {
    const oldP = oldProds.find(x => x.id === p.id);
    if (JSON.stringify(p) !== JSON.stringify(oldP)) {
      updatedOldProds.push({ id: p.id, code: p.code, name: p.name });
    }
  }
}
console.log('Updated existing products count:', updatedOldProds.length);
console.log('Sample updated existing:', updatedOldProds.map(p => `${p.id} (${p.code || 'no code'})`));

// Let's print out what newly added products have codes
const addedWithCode = addedProds.filter(p => p.code || p.name.match(/\[([A-Z0-9\-]+)\]/i));
console.log('Added products with code:', addedWithCode.length);
console.log('Added products without code:', addedProds.length - addedWithCode.length);

