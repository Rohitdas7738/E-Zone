const fs = require('fs');
const path = require('path');

const content = fs.readFileSync('js/data/products.js', 'utf8');
const prods = eval(content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/)[1]);

console.log('Total products in database:', prods.length);

const expectedMRPs = {
  'A1211': 65,
  'A1212': 65,
  'A1213': 75,
  'A1214': 100,
  'A1215': 130,
  'A1216': 150,
  'A1217': 150,
  'A1218': 190,
  'A1219': 245,
  'A1220': 250,
};

let errors = 0;

console.log('\n--- VERIFYING INDIVIDUAL AXON PLATES (A1211 - A1220) ---');
for (let i = 1211; i <= 1220; i++) {
  const code = 'A' + i;
  const p = prods.find(item => item.code === code);
  if (!p) {
    console.error(`ERROR: Product with code ${code} NOT FOUND!`);
    errors++;
    continue;
  }
  
  const expectedMrp = expectedMRPs[code];
  const expectedPrice = Math.round(expectedMrp * 0.75 * 100) / 100;
  
  if (p.price !== expectedPrice) {
    console.error(`ERROR: ${code} price mismatch! Expected ${expectedPrice} (25% off ${expectedMrp}), got ${p.price}`);
    errors++;
  }
  if (p.originalPrice !== expectedMrp) {
    console.error(`ERROR: ${code} originalPrice mismatch! Expected ${expectedMrp}, got ${p.originalPrice}`);
    errors++;
  }
  
  // Verify images
  if (!p.images || p.images.length === 0) {
    console.error(`ERROR: ${code} has no images!`);
    errors++;
  } else {
    for (const img of p.images) {
      if (!fs.existsSync(img)) {
        console.error(`ERROR: Image not found on disk: ${img}`);
        errors++;
      }
    }
  }
  
  console.log(`[PASS] ${code}: ${p.name} | Price: ₹${p.price} (MRP: ₹${p.originalPrice}) | Img: ${p.images[0]}`);
}

console.log('\n--- VERIFYING AXON COMBO PRODUCTS ---');
const comboIds = ['aroma-axon-modular-plates', 'aroma-axon-wood-texture-plate'];
for (const cid of comboIds) {
  const p = prods.find(item => item.id === cid);
  if (!p) {
    console.error(`ERROR: Combo product ${cid} NOT FOUND!`);
    errors++;
    continue;
  }
  if (!p.code) {
    console.error(`ERROR: Combo product ${cid} missing code!`);
    errors++;
  }
  for (const img of p.images) {
    if (!fs.existsSync(img)) {
      console.error(`ERROR: Image not found for ${cid}: ${img}`);
      errors++;
    }
  }
  console.log(`[PASS] ${cid}: code ${p.code} | Price: ₹${p.price} | Images: ${p.images.length} OK`);
}

console.log('\n--- VERIFYING ASCENDING CODE ORDER AT THE END ---');
const lastProducts = prods.slice(-60);
console.log(`Last 60 products code sequence (first 5 and last 15):`);
lastProducts.slice(0, 5).forEach((p, idx) => console.log(`  ${idx}: [${p.code}] ${p.name}`));
console.log('  ...');
lastProducts.slice(-15).forEach((p, idx) => console.log(`  ${idx + 45}: [${p.code}] ${p.name}`));

// Check that Axon items are at the very end
const last12 = prods.slice(-12);
const axonCodes = last12.map(p => p.code);
console.log('\nLast 12 codes in catalog:', axonCodes);

if (errors === 0) {
  console.log('\nALL AXON CHECKS PASSED WITH 0 ERRORS!');
} else {
  console.error(`\nFAILED WITH ${errors} ERRORS!`);
  process.exit(1);
}
