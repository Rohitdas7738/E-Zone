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
const oldIdSet = new Set(oldProds.map(p => p.id));

const addedProds = currProds.filter(p => !oldIdSet.has(p.id));

console.log('Added products:');
addedProds.forEach((p, idx) => {
  console.log(`${idx + 1}. id: ${p.id} | code: ${p.code} | name: ${p.name}`);
});
