const fs = require('fs');
const html = fs.readFileSync('product.html', 'utf8');

const scriptMatches = [...html.matchAll(/<script\s+src=["']([^"']+)["']/g)];
console.log('Scripts in product.html:');
scriptMatches.forEach(m => {
  const file = m[1];
  const exists = fs.existsSync(file);
  console.log(' -', file, exists ? 'EXISTS' : 'MISSING!');
});
