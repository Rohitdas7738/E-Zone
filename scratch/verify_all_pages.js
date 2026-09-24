const fs = require('fs');
const path = require('path');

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
// 1. VERIFY PAGE 23 PRODUCTS (30% discount)
// ============================================================
const p23_expected = [
  // Modular Open Surface Box
  { code: 'A1262', mrp: 80, price: 56.00 },
  { code: 'A1263', mrp: 90, price: 63.00 },
  { code: 'A1264', mrp: 100, price: 70.00 },
  { code: 'A1265', mrp: 135, price: 94.50 },
  { code: 'A1266', mrp: 180, price: 126.00 },
  { code: 'A1267', mrp: 180, price: 126.00 },
  { code: 'A1268', mrp: 210, price: 147.00 },
  { code: 'A1269', mrp: 270, price: 189.00 },
  { code: 'A1270', mrp: 270, price: 189.00 },
  // Concealed PVC Box
  { code: 'A1271', mrp: 50, price: 35.00 },
  { code: 'A1272', mrp: 60, price: 42.00 },
  { code: 'A1273', mrp: 70, price: 49.00 },
  { code: 'A1274', mrp: 100, price: 70.00 },
  { code: 'A1275', mrp: 110, price: 77.00 },
  { code: 'A1276', mrp: 120, price: 84.00 },
  { code: 'A1277', mrp: 140, price: 98.00 },
  { code: 'A1278', mrp: 200, price: 140.00 },
  // Concealed Metal GI Box
  { code: 'A1280', mrp: 82, price: 57.40 },
  { code: 'A1281', mrp: 94, price: 65.80 },
  { code: 'A1282', mrp: 110, price: 77.00 },
  { code: 'A1283', mrp: 155, price: 108.50 },
  { code: 'A1284', mrp: 185, price: 129.50 },
  { code: 'A1285', mrp: 187, price: 130.90 },
  { code: 'A1286', mrp: 235, price: 164.50 },
  { code: 'A1287', mrp: 260, price: 182.00 },
  { code: 'A1288', mrp: 285, price: 199.50 },
];

console.log('\n--- VERIFYING PAGE 23 (30% Discount) ---');
p23_expected.forEach(exp => {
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
  if (!p.images || p.images.length === 0 || !fs.existsSync(p.images[0])) {
    console.error(`[ERROR] Missing image for ${exp.code}: ${p.images ? p.images[0] : 'none'}`);
    errors++;
  }
});
console.log(`Page 23 verified (${p23_expected.length} products).`);

// ============================================================
// 2. VERIFY PAGE 25 PRODUCTS (35% discount)
// ============================================================
const p25_expected = [
  { code: '2401', mrp: 25, price: 16.25 },
  { code: '2402', mrp: 35, price: 22.75 },
  { code: '2403', mrp: 35, price: 22.75 },
  { code: '2404', mrp: 35, price: 22.75 },
  { code: '2409', mrp: 43, price: 27.95 },
  { code: '2410', mrp: 35, price: 22.75 },
  { code: '2411', mrp: 65, price: 42.25 },
  { code: '2415', mrp: 142, price: 92.30 },
  { code: '2416', mrp: 153, price: 99.45 },
  { code: '2417', mrp: 194, price: 126.10 },
  { code: '2418', mrp: 205, price: 133.25 },
  { code: '2425', mrp: 100, price: 65.00 },
  { code: '2426', mrp: 110, price: 71.50 },
  { code: '2427', mrp: 110, price: 71.50 },
  { code: '2430', mrp: 130, price: 84.50 },
];

console.log('\n--- VERIFYING PAGE 25 (35% Discount) ---');
p25_expected.forEach(exp => {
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
  if (!p.images || p.images.length === 0 || !fs.existsSync(p.images[0])) {
    console.error(`[ERROR] Missing image for ${exp.code}: ${p.images ? p.images[0] : 'none'}`);
    errors++;
  }
});
console.log(`Page 25 verified (${p25_expected.length} products).`);

// ============================================================
// 3. VERIFY PAGE 26 PRODUCTS (28% discount)
// ============================================================
const p26_expected = [
  { code: '2431', mrp: 163, price: 117.36 },
  { code: '2432', mrp: 195, price: 140.40 },
  { code: '2433', mrp: 250, price: 180.00 },
  { code: '2434', mrp: 393, price: 282.96 },
  { code: '2435', mrp: 238, price: 171.36 },
  { code: '2436', mrp: 290, price: 208.80 },
  { code: '2437', mrp: 192, price: 138.24 },
  { code: '2438', mrp: 192, price: 138.24 },
  { code: '2439', mrp: 176, price: 126.72 },
  { code: '2440', mrp: 407, price: 293.04 },
];

console.log('\n--- VERIFYING PAGE 26 (28% Discount) ---');
p26_expected.forEach(exp => {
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
  if (!p.images || p.images.length === 0 || !fs.existsSync(p.images[0])) {
    console.error(`[ERROR] Missing image for ${exp.code}: ${p.images ? p.images[0] : 'none'}`);
    errors++;
  }
});
console.log(`Page 26 verified (${p26_expected.length} products).`);

// ============================================================
// 4. VERIFY PAGE 27 PRODUCTS (32% discount)
// ============================================================
const p27_expected = [
  { code: '2501', mrp: 24, price: 16.32 },
  { code: '2502', mrp: 34, price: 23.12 },
  { code: '2503', mrp: 34, price: 23.12 },
  { code: '2504', mrp: 34, price: 23.12 },
  { code: '2505', mrp: 24, price: 16.32 },
  { code: '2506', mrp: 34, price: 23.12 },
  { code: '2507', mrp: 34, price: 23.12 },
  { code: '2508', mrp: 34, price: 23.12 },
  { code: '2509A', mrp: 40, price: 27.20 },
  { code: '2510', mrp: 34, price: 23.12 },
  { code: '2511', mrp: 140, price: 95.20 },
  { code: '2512', mrp: 150, price: 102.00 },
  { code: '2513', mrp: 190, price: 129.20 },
  { code: '2514', mrp: 200, price: 136.00 },
  { code: '2511A', mrp: 150, price: 102.00 },
  { code: '2512A', mrp: 160, price: 108.80 },
  { code: '2513A', mrp: 200, price: 136.00 },
  { code: '2514A', mrp: 210, price: 142.80 },
];

console.log('\n--- VERIFYING PAGE 27 (32% Discount) ---');
p27_expected.forEach(exp => {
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
  if (!p.images || p.images.length === 0 || !fs.existsSync(p.images[0])) {
    console.error(`[ERROR] Missing image for ${exp.code}: ${p.images ? p.images[0] : 'none'}`);
    errors++;
  }
});
console.log(`Page 27 verified (${p27_expected.length} products).`);

// ============================================================
// 5. VERIFY PAGE 28 PRODUCTS (28% discount)
// ============================================================
const p28_expected = [
  { code: '2515', mrp: 95, price: 68.40 },
  { code: '2516', mrp: 100, price: 72.00 },
  { code: '2517', mrp: 100, price: 72.00 },
  { code: '2518', mrp: 65, price: 46.80 },
  { code: '2519', mrp: 450, price: 324.00 },
  { code: '2520', mrp: 160, price: 115.20 },
  { code: '2521', mrp: 300, price: 216.00 },
  { code: '2522', mrp: 235, price: 169.20 },
  { code: '2523', mrp: 190, price: 136.80 },
  { code: '2524', mrp: 320, price: 230.40 },
  { code: '2525', mrp: 285, price: 205.20 },
  { code: '2527', mrp: 190, price: 136.80 },
  { code: '2528', mrp: 190, price: 136.80 },
  { code: '2529', mrp: 175, price: 126.00 },
  { code: '2530', mrp: 405, price: 291.60 },
];

console.log('\n--- VERIFYING PAGE 28 (28% Discount) ---');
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
  if (!p.images || p.images.length === 0 || !fs.existsSync(p.images[0])) {
    console.error(`[ERROR] Missing image for ${exp.code}: ${p.images ? p.images[0] : 'none'}`);
    errors++;
  }
});
console.log(`Page 28 verified (${p28_expected.length} products).`);

// ============================================================
// 6. VERIFY COMBO PRODUCTS CODES
// ============================================================
console.log('\n--- VERIFYING COMBO PRODUCTS CODES ---');
const combos = [
  { id: 'aroma-modular-open-surface-box-white', expectedCode: 'A1262-A1270' },
  { id: 'aroma-concealed-pvc-box-orange', expectedCode: 'A1271-A1278' },
  { id: 'aroma-concealed-metal-box-gi', expectedCode: 'A1280-A1288' },
  { id: 'aroma-aeon-6a-switches-indicator', expectedCode: '2401-2404' },
  { id: 'aroma-aeon-sockets-fuse', expectedCode: '2409-2411' },
  { id: 'aroma-aeon-dimmers-regulators', expectedCode: '2415-2418' },
  { id: 'aroma-aeon-16a-switches-uni-socket', expectedCode: '2425-2427' },
  { id: 'aroma-aeon-mini-3-in-one', expectedCode: '2430-SET' },
  { id: 'aroma-combined-3-in-one-6-16a', expectedCode: '2431-2432' },
  { id: 'aroma-double-ss-combined-junction-box', expectedCode: '2433-2434' },
  { id: 'aroma-combined-5-in-one-6-16a', expectedCode: '2435-2436' },
  { id: 'aroma-dp-switch-32a', expectedCode: '2437-2438' },
  { id: 'aroma-tiny-tripper-mcb', expectedCode: '2439-2440' },
  { id: 'aroma-aero-smile-6a-switches', expectedCode: '2501-2504' },
  { id: 'aroma-aero-fine-6a-switches', expectedCode: '2505-2508' },
  { id: 'aroma-aero-sockets', expectedCode: '2509A-2510' },
  { id: 'aroma-aero-dimmers-step-regulators', expectedCode: '2511-2514' },
  { id: 'aroma-aero-knob-dimmers-regulators', expectedCode: '2511A-2514A' },
  { id: 'aroma-aero-16a-switches-socket-fuse', expectedCode: '2515-2518' },
  { id: 'aroma-aero-combined-units', expectedCode: '2519-2525' },
  { id: 'aroma-aero-dp-switches', expectedCode: '2527-2528' },
  { id: 'aroma-aero-tiny-tripper', expectedCode: '2529-2530' },
  { id: 'aroma-aero-mini-surface-gang-box', expectedCode: '2531-2538' },
  { id: 'aroma-aero-square-block-camera-box', expectedCode: '2539-2541' },
  { id: 'aroma-aero-cutting-switch-board', expectedCode: '2542-2546' },
  { id: 'aroma-aero-abs-plates-wooden-boxes', expectedCode: '2551-2553' },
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
// 4B. VERIFY PAGE 29 PRODUCTS (35% discount)
// ============================================================
const p29_expected = [
  { code: '2531', mrp: 28, price: 18.20 },
  { code: '2532', mrp: 34, price: 22.10 },
  { code: '2533', mrp: 40, price: 26.00 },
  { code: '2534', mrp: 45, price: 29.25 },
  { code: '2535', mrp: 55, price: 35.75 },
  { code: '2536', mrp: 70, price: 45.50 },
  { code: '2537', mrp: 80, price: 52.00 },
  { code: '2538', mrp: 90, price: 58.50 },
  { code: '2539', mrp: 11, price: 7.15 },
  { code: '2540', mrp: 9, price: 5.85 },
  { code: '2541', mrp: 35, price: 22.75 },
  { code: '2542', mrp: 63, price: 40.95 },
  { code: '2543', mrp: 92, price: 59.80 },
  { code: '2544', mrp: 130, price: 84.50 },
  { code: '2545', mrp: 170, price: 110.50 },
  { code: '2546', mrp: 250, price: 162.50 },
  { code: '2551', mrp: 48, price: 31.20 },
  { code: '2552', mrp: 60, price: 39.00 },
  { code: '2553', mrp: 65, price: 42.25 },
];

console.log(`\nVerifying ${p29_expected.length} Page 29 products...`);
p29_expected.forEach(exp => {
  const p = products.find(prod => prod.code === exp.code);
  if (!p) {
    console.error(`[ERROR] Missing Page 29 product code ${exp.code}`);
    errors++;
  } else {
    if (p.originalPrice !== exp.mrp) {
      console.error(`[ERROR] Product ${exp.code} MRP is ${p.originalPrice}, expected ${exp.mrp}`);
      errors++;
    }
    if (p.price !== exp.price) {
      console.error(`[ERROR] Product ${exp.code} price is ${p.price}, expected ${exp.price}`);
      errors++;
    }
    if (!p.name.includes(`[${exp.code}]`)) {
      console.error(`[ERROR] Product ${exp.code} name "${p.name}" missing code in brackets`);
      errors++;
    }
  }
});
console.log(`Page 29 verification finished.`);

// ============================================================
// 5. PRINT LAST 30 CODES TO CONFIRM ASCENDING ORDER AT THE END
// ============================================================
console.log('\n--- VERIFYING END OF DATABASE (LAST 40 ITEMS) ---');
const last40 = products.slice(-40);
last40.forEach((p, idx) => {
  console.log(`${products.length - 40 + idx}. [${p.code}] ${p.id} (₹${p.price})`);
});

if (errors === 0) {
  console.log('\n========================================');
  console.log('ALL VERIFICATIONS PASSED WITH 0 ERRORS!');
  console.log('========================================');
} else {
  console.error(`\nTOTAL ERRORS FOUND: ${errors}`);
  process.exit(1);
}
