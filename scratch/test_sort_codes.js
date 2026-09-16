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

const addedProds = currProds.filter(p => !oldIdMap.has(p.id) && p.id !== 'aroma-trak-switches-1m');

const parse = (code) => {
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
  const pa = parse(codeA);
  const pb = parse(codeB);
  if (pa.prefix !== pb.prefix) return pa.prefix.localeCompare(pb.prefix);
  if (pa.num !== pb.num) return pa.num - pb.num;
  return pa.suffix.localeCompare(pb.suffix);
}

addedProds.sort(compareCodes);

console.log('Total added sorted products:', addedProds.length);
console.log('\n--- First 30 products ---');
addedProds.slice(0, 30).forEach((p, i) => console.log(`${i+1}. [${p.code}] ${p.name}`));

console.log('\n--- Next 30 products (31-60) ---');
addedProds.slice(30, 60).forEach((p, i) => console.log(`${i+31}. [${p.code}] ${p.name}`));

console.log('\n--- Last 30 products ---');
addedProds.slice(-30).forEach((p, i) => console.log(`${addedProds.length - 30 + i + 1}. [${p.code}] ${p.name}`));
