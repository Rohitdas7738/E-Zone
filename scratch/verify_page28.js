const fs = require('fs');

const content = fs.readFileSync('js/data/products.js', 'utf8');
const match = content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
if (!match) {
  console.error('Failed to parse products.js');
  process.exit(1);
}

const products = eval(match[1]);
console.log('Total products in database:', products.length);

let errors = 0;

// ============================================================
// 1. VERIFY PAGE 28 PRODUCTS (28% discount)
// ============================================================
const p28_expected = [
  // 16A Switches / Socket / Fuse
  { code: '2515', mrp: 95.00, price: 68.40 },
  { code: '2516', mrp: 100.00, price: 72.00 },
  { code: '2517', mrp: 100.00, price: 72.00 },
  { code: '2518', mrp: 65.00, price: 46.80 },
  // Double Combined / 5 In 1
  { code: '2519', mrp: 450.00, price: 324.00 },
  { code: '2520', mrp: 160.00, price: 115.20 },
  { code: '2521', mrp: 300.00, price: 216.00 },
  { code: '2522', mrp: 235.00, price: 169.20 },
  // Combined with J. Box
  { code: '2523', mrp: 190.00, price: 136.80 },
  { code: '2524', mrp: 320.00, price: 230.40 },
  { code: '2525', mrp: 285.00, price: 205.20 },
  // D. P. Switch
  { code: '2527', mrp: 190.00, price: 136.80 },
  { code: '2528', mrp: 190.00, price: 136.80 },
  // Tiny Tripper
  { code: '2529', mrp: 175.00, price: 126.00 },
  { code: '2530', mrp: 405.00, price: 291.60 },
];

console.log('\n--- VERIFYING PAGE 28 INDIVIDUAL PRODUCTS (28% Discount) ---');
p28_expected.forEach(exp => {
  const p = products.find(prod => prod.code === exp.code);
  if (!p) {
    console.error(`[ERROR] Missing product for code ${exp.code}`);
    errors++;
    return;
  }
  if (Math.abs(p.price - exp.price) > 0.01) {
    console.error(`[ERROR] Price mismatch for ${exp.code}: expected ${exp.price}, got ${p.price}`);
    errors++;
  }
  if (Math.abs(p.originalPrice - exp.mrp) > 0.01) {
    console.error(`[ERROR] MRP mismatch for ${exp.code}: expected ${exp.mrp}, got ${p.originalPrice}`);
    errors++;
  }
  if (!p.images || p.images.length === 0 || !fs.existsSync(p.images[0])) {
    console.error(`[ERROR] Missing image file for ${exp.code}: ${p.images ? p.images[0] : 'none'}`);
    errors++;
  } else {
    const stats = fs.statSync(p.images[0]);
    if (stats.size === 0) {
      console.error(`[ERROR] Empty image file for ${exp.code}`);
      errors++;
    }
  }
});
console.log(`Page 28 verified (${p28_expected.length} products).`);

// ============================================================
// 2. VERIFY PAGE 28 COMBO PRODUCTS
// ============================================================
console.log('\n--- VERIFYING PAGE 28 COMBO PRODUCTS ---');
const combos = [
  { id: 'aroma-aero-16a-switches-socket-fuse', expectedCode: '2515-2518' },
  { id: 'aroma-aero-combined-units', expectedCode: '2519-2525' },
  { id: 'aroma-aero-dp-switches', expectedCode: '2527-2528' },
  { id: 'aroma-aero-tiny-tripper', expectedCode: '2529-2530' }
];

combos.forEach(c => {
  const p = products.find(prod => prod.id === c.id);
  if (!p) {
    console.error(`[ERROR] Combo product ${c.id} missing`);
    errors++;
  } else if (p.code !== c.expectedCode) {
    console.error(`[ERROR] Combo product ${c.id} code is "${p.code}", expected "${c.expectedCode}"`);
    errors++;
  }
});
console.log(`All ${combos.length} combo products verified.`);

// ============================================================
// 3. PRINT LAST 20 ITEMS AT END OF DATABASE
// ============================================================
console.log('\n--- VERIFYING END OF DATABASE (LAST 20 ITEMS) ---');
const last20 = products.slice(-20);
last20.forEach((p, idx) => {
  console.log(`${products.length - 20 + idx + 1}. [${p.code}] ${p.id} (MRP: ₹${p.originalPrice || '-'} | Price: ₹${p.price})`);
});

if (errors === 0) {
  console.log('\n========================================');
  console.log('ALL PAGE 28 VERIFICATIONS PASSED WITH 0 ERRORS!');
  console.log('========================================');
} else {
  console.error(`\nFAILED: Found ${errors} error(s) during verification.`);
  process.exit(1);
}
