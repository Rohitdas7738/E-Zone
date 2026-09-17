const fs = require('fs');
const path = require('path');

const content = fs.readFileSync('js/data/products.js', 'utf8');
const prods = eval(content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/)[1]);

const relevant = prods.filter(p => {
  const s = JSON.stringify(p).toLowerCase();
  return s.includes('creon') || (s.includes('crystal') && p.category === 'Modular Plates');
});

console.log(`Checking ${relevant.length} Creon & Crystal products...`);

let missingImages = 0;
let invalidPrices = 0;

for (const p of relevant) {
  // Check main images
  if (p.images) {
    for (const img of p.images) {
      if (!fs.existsSync(img)) {
        console.error(`Missing image for ${p.id}: ${img}`);
        missingImages++;
      }
    }
  }

  // Check variantImages if present
  if (p.variantImages) {
    for (const [k, img] of Object.entries(p.variantImages)) {
      if (!fs.existsSync(img)) {
        console.error(`Missing variant image for ${p.id} [${k}]: ${img}`);
        missingImages++;
      }
    }
  }

  // Check discount
  if (p.originalPrice && p.price) {
    const expected = Math.round(p.originalPrice * 0.75 * 100) / 100;
    if (Math.abs(p.price - expected) > 0.01) {
      console.warn(`Price mismatch for ${p.id}: price=${p.price}, expected=${expected} (orig=${p.originalPrice})`);
      invalidPrices++;
    }
  }
}

console.log(`Verification Complete: ${missingImages} missing images, ${invalidPrices} invalid prices.`);
