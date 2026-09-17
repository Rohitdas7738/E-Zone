const fs = require('fs');

const content = fs.readFileSync('js/data/products.js', 'utf8');
const originalProducts = eval(content.replace('const originalProducts =', ''));

function searchProducts(query) {
  const q = query.toLowerCase().trim();
  return originalProducts.filter(p => {
    const nameMatch = p.name && p.name.toLowerCase().includes(q);
    const codeMatch = p.code && p.code.toLowerCase().includes(q);
    const specMatch = p.spec && p.spec.toLowerCase().includes(q);
    const descMatch = p.description && p.description.toLowerCase().includes(q);
    const idMatch = p.id && p.id.toLowerCase().includes(q);
    return nameMatch || codeMatch || specMatch || descMatch || idMatch;
  });
}

const queries = ['A1101', 'B1101', 'C1101', 'A1118', 'A1123', 'A1130', 'A1149', 'black series', 'matt black'];
console.log('--- SEARCH VERIFICATION ---');
for (const q of queries) {
  const results = searchProducts(q);
  console.log(`Query "${q}": ${results.length} matches found`);
  const blackResults = results.filter(p => (p.name && p.name.includes('Black')) || (p.id && p.id.includes('black')));
  console.log(`  -> Black series matches: ${blackResults.length}`);
}
