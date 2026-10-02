const fs = require('fs');
const path = require('path');

// 1. Check products.js
const content = fs.readFileSync('js/data/products.js', 'utf8');
const fn = new Function(content + '\nreturn originalProducts;');
const products = fn();

const targets = ['bl-12w-sf', 'capwasher-sec', 'bl-12w-pr', 'bl-16w-pr'];

console.log('=== VERIFYING PRODUCTS IN js/data/products.js ===');
targets.forEach(id => {
  const p = products.find(x => x.id === id);
  if (!p) {
    console.error('ERROR: Product not found:', id);
    return;
  }
  console.log(`Product [${p.id}]:`);
  console.log(`  Name: ${p.name}`);
  console.log(`  Brand: ${p.brand}`);
  console.log(`  Price: ₹${p.price}`);
  console.log(`  Spec: ${p.spec}`);
  console.log(`  Primary Image: ${p.image}`);
  console.log(`  Gallery Images: ${JSON.stringify(p.images)}`);

  // Check file existence
  if (p.image) {
    const pPath = path.join(__dirname, '..', p.image);
    console.log(`  Exists (${p.image}): ${fs.existsSync(pPath)} (size: ${fs.existsSync(pPath) ? fs.statSync(pPath).size : 0} bytes)`);
  }
  if (Array.isArray(p.images)) {
    p.images.forEach(img => {
      const pPath = path.join(__dirname, '..', img);
      console.log(`  Exists (${img}): ${fs.existsSync(pPath)} (size: ${fs.existsSync(pPath) ? fs.statSync(pPath).size : 0} bytes)`);
    });
  }
  console.log('');
});
