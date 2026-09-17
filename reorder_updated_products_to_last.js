const fs = require('fs');
const path = require('path');

const productsFilePath = path.join(__dirname, 'js/data/products.js');
const fileContent = fs.readFileSync(productsFilePath, 'utf8');

const arrayMatch = fileContent.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
if (!arrayMatch) {
  console.error('Could not find originalProducts array');
  process.exit(1);
}

const prods = eval(arrayMatch[1]);
console.log('Total input products:', prods.length);

const isUpdatedItem = (p) => {
  const s = JSON.stringify(p).toLowerCase();
  return s.includes('creon') || (s.includes('crystal') && p.category === 'Modular Plates');
};

const otherProducts = [];
const updatedItems = [];

for (const p of prods) {
  if (isUpdatedItem(p)) {
    updatedItems.push(p);
  } else {
    otherProducts.push(p);
  }
}

console.log('Base/Other products count:', otherProducts.length);
console.log('Updated Creon & Crystal items count:', updatedItems.length);

function parseCode(code) {
  if (!code) return { prefix: 'ZZZ', num: 999999, suffix: '' };
  const clean = String(code).trim().toUpperCase();
  const m = clean.match(/^([A-Za-z]+)[\s\-]?(\d+)(.*)$/);
  if (m) {
    return {
      prefix: m[1],
      num: parseInt(m[2], 10),
      suffix: m[3] || ''
    };
  }
  const mNum = clean.match(/^(\d+)(.*)$/);
  if (mNum) {
    return {
      prefix: '',
      num: parseInt(mNum[1], 10),
      suffix: mNum[2] || ''
    };
  }
  return { prefix: clean, num: 999999, suffix: '' };
}

function compareCodes(a, b) {
  const codeA = a.code || (a.name && a.name.match(/\[([A-Za-z0-9\-]+)\]/) ? a.name.match(/\[([A-Za-z0-9\-]+)\]/)[1] : '');
  const codeB = b.code || (b.name && b.name.match(/\[([A-Za-z0-9\-]+)\]/) ? b.name.match(/\[([A-Za-z0-9\-]+)\]/)[1] : '');
  const pa = parseCode(codeA);
  const pb = parseCode(codeB);
  if (pa.prefix !== pb.prefix) return pa.prefix.localeCompare(pb.prefix);
  if (pa.num !== pb.num) return pa.num - pb.num;
  if (pa.suffix !== pb.suffix) return pa.suffix.localeCompare(pb.suffix);
  const aColor = String(a.name).includes('Black') ? 2 : (String(a.name).includes('Grey') ? 1 : 0);
  const bColor = String(b.name).includes('Black') ? 2 : (String(b.name).includes('Grey') ? 1 : 0);
  return aColor - bColor;
}

updatedItems.sort(compareCodes);

const finalProducts = [...otherProducts, ...updatedItems];
console.log('Final combined total products:', finalProducts.length);

if (finalProducts.length !== prods.length) {
  console.error('Count mismatch! Aborting.');
  process.exit(1);
}

const outputCode = 'const originalProducts = ' + JSON.stringify(finalProducts, null, 4) + ';\n';
fs.writeFileSync(productsFilePath, outputCode, 'utf8');
console.log('Successfully reordered products so updated items are at the last in ascending code order!');
