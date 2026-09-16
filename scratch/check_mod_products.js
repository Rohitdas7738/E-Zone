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

console.log('Old prods count:', oldProds.length);
console.log('Current prods count:', currProds.length);

const newlyAdded = [];
const existingUntouched = [];
const existingModified = [];

for (const p of currProds) {
  if (!oldIdMap.has(p.id)) {
    newlyAdded.push(p);
  } else {
    const oldP = oldIdMap.get(p.id);
    if (JSON.stringify(p) === JSON.stringify(oldP)) {
      existingUntouched.push(p);
    } else {
      existingModified.push({ curr: p, old: oldP });
    }
  }
}

console.log('Newly added count:', newlyAdded.length);
console.log('Existing untouched count:', existingUntouched.length);
console.log('Existing modified count:', existingModified.length);

console.log('\nExisting modified IDs:');
existingModified.forEach(item => {
  console.log(`- ${item.curr.id} | code: ${item.curr.code || 'none'} | name: ${item.curr.name}`);
});
