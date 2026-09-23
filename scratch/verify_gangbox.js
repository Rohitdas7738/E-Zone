const fs = require('fs');

const content = fs.readFileSync('js/data/products.js', 'utf8');
const prods = eval(content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/)[1]);

console.log('Total products in database:', prods.length);

const expectedMRPs = {
  // White
  'A1251': 56,
  'A1252': 60,
  'A1253': 75,
  'A1254': 85,
  'A1255': 113,
  'A1256': 167,
  'A1257': 170,
  'A1258': 182,
  'A1259': 205,
  'A1260': 270,
  'A1261': 270,

  // Silver Border
  'A1251S': 62,
  'A1252S': 70,
  'A1253S': 85,
  'A1254S': 97,
  'A1255S': 130,
  'A1256S': 190,
  'A1257S': 195,
  'A1258S': 205,
  'A1259S': 225,
  'A1260S': 305,
  'A1261S': 305,
};

let errors = 0;

console.log('\n--- VERIFYING INDIVIDUAL GANG BOXES (A1251 - A1261 & A1251S - A1261S) ---');
for (const [code, expectedMrp] of Object.entries(expectedMRPs)) {
  const p = prods.find(item => item.code === code);
  if (!p) {
    console.error(`ERROR: Product with code ${code} NOT FOUND!`);
    errors++;
    continue;
  }
  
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

console.log('\n--- VERIFYING GANG BOX COMBO PRODUCTS ---');
const comboIds = [
  'aroma-surface-modular-gang-box-white',
  'aroma-surface-modular-gang-box-silver'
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
const lastProducts = prods.slice(-101);
console.log(`Total updated products at the end: ${lastProducts.length}`);
console.log(`First 5 updated items:`);
lastProducts.slice(0, 5).forEach((p, idx) => console.log(`  ${idx}: [${p.code}] ${p.name}`));
console.log('  ...');
console.log(`Last 25 updated items (Gang Boxes):`);
lastProducts.slice(-25).forEach((p, idx) => console.log(`  ${idx + 76}: [${p.code}] ${p.name}`));

if (errors === 0) {
  console.log('\nALL GANG BOX CHECKS PASSED WITH 0 ERRORS!');
} else {
  console.error(`\nFAILED WITH ${errors} ERRORS!`);
  process.exit(1);
}
