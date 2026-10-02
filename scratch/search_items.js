const fs = require('fs');
const content = fs.readFileSync('js/data/products.js', 'utf8');

const fn = new Function(content + '\nreturn originalProducts;');
const products = fn();

console.log('Total products:', products.length);

const targets = ['flowrus', 'washer', 'cap', 'kinato', 'kineto', 'dynamic', 'glow', '12watt', '16 watt', '15 watt'];
products.forEach((p, idx) => {
  const full = `${p.id} | ${p.name} | ${p.brand || ''} | ${p.spec || ''} | ${p.category || ''}`.toLowerCase();
  for (const t of targets) {
    if (full.includes(t)) {
      console.log(`[${idx}] ID: ${p.id} | Name: "${p.name}" | Brand: "${p.brand}" | Img: "${p.image}" | Imgs: ${JSON.stringify(p.images)}`);
      break;
    }
  }
});
