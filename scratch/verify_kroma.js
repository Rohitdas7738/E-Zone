const fs = require('fs');
const path = require('path');

const content = fs.readFileSync('js/data/products.js', 'utf8');
const prods = eval(content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/)[1]);

const kroma = prods.filter(p => {
  const s = JSON.stringify(p).toLowerCase();
  return s.includes('kroma');
});

console.log(`Checking ${kroma.length} Kroma products...`);

let missingImages = 0;
let invalidPrices = 0;
let missingCodes = 0;

for (const p of kroma) {
  // Check code
  if (!p.code) {
    console.error(`Missing code for ${p.id}`);
    missingCodes++;
  }

  // Check main images
  if (p.images) {
    for (const img of p.images) {
      if (!fs.existsSync(img)) {
        console.error(`Missing image for ${p.id}: ${img}`);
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

  // Check subvariants if present
  if (p.subVariantPrices) {
    for (const [k, v] of Object.entries(p.subVariantPrices)) {
      // check non-zero price
      if (typeof v !== 'number' || v <= 0) {
        console.warn(`Invalid subvariant price in ${p.id}: [${k}] = ${v}`);
        invalidPrices++;
      }
    }
  }
}

console.log(`Verification Complete: ${missingCodes} missing codes, ${missingImages} missing images, ${invalidPrices} invalid prices.`);
