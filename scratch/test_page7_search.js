const fs = require('fs');

const content = fs.readFileSync('js/data/products.js', 'utf8');
const products = eval(content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/)[1]);

function normalizeSearchText(t) {
  return String(t || '').toLowerCase().trim();
}

function testSearch(query) {
  const q = normalizeSearchText(query);
  const qClean = q.replace(/[^a-z0-9]/g, '');

  const matches = products.filter(p => {
    const name = normalizeSearchText(p.name);
    const code = normalizeSearchText(p.code);
    const spec = normalizeSearchText(p.spec);
    const nameClean = name.replace(/[^a-z0-9]/g, '');
    const codeClean = code.replace(/[^a-z0-9]/g, '');

    return (
      code.includes(q) ||
      codeClean.includes(qClean) ||
      name.includes(q) ||
      nameClean.includes(qClean) ||
      spec.includes(q)
    );
  });

  return matches;
}

const testQueries = ['A1133', 'A1138A', 'A1141', 'A1144', 'A1147', 'A1148', 'A1149A', 'A1152', 'A1157', 'A1160', 'USB', 'Buzzer', 'Isolator', 'Foot Light'];

console.log('--- Testing Search Matching for Page 07 ---');
testQueries.forEach(q => {
  const res = testSearch(q);
  console.log(`Query "${q}": found ${res.length} items (Top: "${res[0] ? res[0].name : 'none'}")`);
});
