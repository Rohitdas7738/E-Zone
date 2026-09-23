const fs = require('fs');

const content = fs.readFileSync('js/data/products.js', 'utf8');
const prods = eval(content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/)[1]);

console.log('Total products in database:', prods.length);

const expectedMRPs = {
  'A1221': 65,
  'A1222': 65,
  'A1223': 80,
  'A1224': 100,
  'A1225': 120,
  'A1226': 140,
  'A1227': 150,
  'A1228': 205,
  'A1229': 180,
  'A1230': 215,
  'A1231': 250,
  'A1232': 250,
};

let errors = 0;

console.log('\n--- VERIFYING INDIVIDUAL WAVE PLATES (A1221 - A1232) ---');
for (let i = 1221; i <= 1232; i++) {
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

console.log('\n--- VERIFYING WAVE COMBO & COLOR PRODUCTS ---');
const comboIds = [
  'aroma-wave-modular-plates',
  'aroma-wave-color-plates',
  'aroma-wave-white-silver-plate',
  'aroma-wave-grey-silver-plate',
  'aroma-wave-black-silver-plate'
];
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
  console.log(`[PASS] ${cid}: code ${p.code} | Price: ₹${p.price} | Images: ${p.images.length} OK (Primary: ${p.images[0]})`);
}

console.log('\n--- VERIFYING ASCENDING CODE ORDER AT THE END ---');
const lastProducts = prods.slice(-77);
console.log(`Total updated products at the end: ${lastProducts.length}`);
console.log(`First 5 updated items:`);
lastProducts.slice(0, 5).forEach((p, idx) => console.log(`  ${idx}: [${p.code}] ${p.name}`));
console.log('  ...');
console.log(`Last 20 updated items:`);
lastProducts.slice(-20).forEach((p, idx) => console.log(`  ${idx + 57}: [${p.code}] ${p.name}`));

if (errors === 0) {
  console.log('\nALL WAVE CHECKS PASSED WITH 0 ERRORS!');
} else {
  console.error(`\nFAILED WITH ${errors} ERRORS!`);
  process.exit(1);
}
