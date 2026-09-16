const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const productsFilePath = path.join(__dirname, 'js/data/products.js');
const fileContent = fs.readFileSync(productsFilePath, 'utf8');

const arrayMatch = fileContent.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
if (!arrayMatch) {
  console.error('Could not find originalProducts array');
  process.exit(1);
}

const currentProducts = eval(arrayMatch[1]);
console.log('Current total products:', currentProducts.length);

// Retrieve the base products list from commit e05b096 (the commit before yesterday's updates)
const oldContent = execSync('git show e05b096:js/data/products.js', { maxBuffer: 50 * 1024 * 1024 }).toString();
const oldMatch = oldContent.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
const oldProducts = eval(oldMatch[1]);
const oldIdSet = new Set(oldProducts.map(p => p.id));
console.log('Old base products count:', oldProducts.length);

// Helper to parse codes
const parseCode = (code) => {
  if (!code) return { prefix: '', num: 0, suffix: '', raw: '' };
  const clean = String(code).trim().toUpperCase().replace(/[-\s]/g, '');
  const match = clean.match(/^([A-Z]+)(\d+)(.*)$/);
  if (match) {
    return {
      prefix: match[1],
      num: parseInt(match[2], 10),
      suffix: match[3] || '',
      raw: code
    };
  }
  return { prefix: clean, num: 0, suffix: '', raw: code };
};

function compareCodes(a, b) {
  const codeA = a.code || (a.name && a.name.match(/\[([A-Za-z0-9\-]+)\]/) ? a.name.match(/\[([A-Za-z0-9\-]+)\]/)[1] : '');
  const codeB = b.code || (b.name && b.name.match(/\[([A-Za-z0-9\-]+)\]/) ? b.name.match(/\[([A-Za-z0-9\-]+)\]/)[1] : '');
  const pa = parseCode(codeA);
  const pb = parseCode(codeB);
  if (pa.prefix !== pb.prefix) return pa.prefix.localeCompare(pb.prefix);
  if (pa.num !== pb.num) return pa.num - pb.num;
  return pa.suffix.localeCompare(pb.suffix);
}

// Partition products into base/existing products vs newly added products
// aroma-trak-switches-1m is a bundle card created to accompany the other 1M switch bundles in base products
const baseProducts = [];
const addedProducts = [];

for (const p of currentProducts) {
  if (oldIdSet.has(p.id) || p.id === 'aroma-trak-switches-1m') {
    baseProducts.push(p);
  } else {
    addedProducts.push(p);
  }
}

console.log('Base products to keep at the beginning:', baseProducts.length);
console.log('Added products to place at the last in ascending order:', addedProducts.length);

// Sort added products in ascending order by their codes
addedProducts.sort(compareCodes);

// Combine: base products first, added products at the last
const finalProducts = [...baseProducts, ...addedProducts];
console.log('Final combined total products:', finalProducts.length);

if (finalProducts.length !== currentProducts.length) {
  console.error('Mismatch in product counts! Aborting.');
  process.exit(1);
}

// Write back to js/data/products.js
const outputCode = 'const originalProducts = ' + JSON.stringify(finalProducts, null, 4) + ';\n';
fs.writeFileSync(productsFilePath, outputCode, 'utf8');

console.log('Successfully written re-ordered products to js/data/products.js!');
console.log('First 5 added products at the end:');
addedProducts.slice(0, 5).forEach((p, idx) => console.log(`  ${idx + 1}. [${p.code}] ${p.name}`));
console.log('Last 5 added products at the end:');
addedProducts.slice(-5).forEach((p, idx) => console.log(`  ${addedProducts.length - 5 + idx + 1}. [${p.code}] ${p.name}`));
