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
  { id: 'aroma-aero-2pin-tops-male-female', expectedCode: '2561-2566A' },
  { id: 'aroma-aero-pendent-lamp-holders', expectedCode: '2567-2569' },
  { id: 'aroma-aero-angle-batten-lamp-holders', expectedCode: '2570-2573' },
  { id: 'aroma-aero-designer-plate-lamp-holders', expectedCode: '2576-2579' },
  { id: 'aroma-aero-modular-lamp-holders-ceiling-rose', expectedCode: '2580-2582' },
  { id: 'aroma-ceiling-rose-pilot-jumbo', expectedCode: '2583-2584' },
  { id: 'aroma-3pin-tops-urea-orange', expectedCode: '2585-2588' },
  { id: 'aroma-multi-conversion-plugs', expectedCode: '2591-2596' },
  { id: 'aroma-universal-travel-multi-plugs', expectedCode: '2597-2598' },
  { id: 'aroma-aero-international-conversion-plugs', expectedCode: '2599-2604' },
  { id: 'aroma-aero-adaptors-parallel-holders', expectedCode: '2605-2611' },
  { id: 'aroma-aero-electrical-line-testers', expectedCode: '2612-2615' },
  { id: 'aroma-aero-bed-switches', expectedCode: '2616-2617' },
  { id: 'aroma-aero-metal-clad-protected-plug-socket', expectedCode: '2618-2619' },
  { id: 'aroma-ceiling-round-plates-insulation-tape', expectedCode: '2620-2623' },
  { id: 'aroma-ding-dong-door-bells-alarm', expectedCode: '2624-2628' },
  { id: 'aroma-musical-parrot-door-bells', expectedCode: '2628A-2631' },
  { id: 'aroma-quba-axon-flex-boxes', expectedCode: '2632-2637' },
  { id: 'aroma-quanta-orio-flex-boxes', expectedCode: '2638-2643' },
  { id: 'aroma-power-strips-kolite', expectedCode: '2647-2652' },
  { id: 'aroma-single-pole-c-series-mcb', expectedCode: '2701-2708' },
  { id: 'aroma-single-pole-neutral-spn-mcb', expectedCode: '2709-2716' },
  { id: 'aroma-double-pole-dp-c-series-mcb', expectedCode: '2717-2724' },
  { id: 'aroma-three-pole-tp-c-series-mcb', expectedCode: '2725-2732' },
  { id: 'aroma-three-pole-neutral-tpn-mcb', expectedCode: '2733-2740' },
  { id: 'aroma-four-pole-fp-c-series-mcb', expectedCode: '2741-2748' },
  { id: 'aroma-double-pole-dp-isolator', expectedCode: '2749-2751' },
  { id: 'aroma-four-pole-fp-isolator', expectedCode: '2752-2754' },
  { id: 'aroma-double-pole-dp-changeover-switch', expectedCode: '2755-2756' },
  { id: 'aroma-four-pole-fp-changeover-switch', expectedCode: '2757-2758' },
  { id: 'aroma-double-pole-dp-rccb', expectedCode: '2759-2767' },
  { id: 'aroma-four-pole-fp-rccb', expectedCode: '2768-2776' },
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
// 4C. VERIFY PAGE 31 PRODUCTS (32% discount)
// ============================================================
const p31_expected = [
  { code: '2561', mrp: 20, price: 13.60 },
  { code: '2562', mrp: 40, price: 27.20 },
  { code: '2563', mrp: 21, price: 14.28 },
  { code: '2564', mrp: 42, price: 28.56 },
  { code: '2565', mrp: 19, price: 12.92 },
  { code: '2566', mrp: 38, price: 25.84 },
  { code: '2565A', mrp: 30, price: 20.40 },
  { code: '2566A', mrp: 60, price: 40.80 },
  { code: '2567', mrp: 25, price: 17.00 },
  { code: '2568', mrp: 25, price: 17.00 },
  { code: '2569', mrp: 30, price: 20.40 },
  { code: '2570', mrp: 35, price: 23.80 },
  { code: '2571', mrp: 35, price: 23.80 },
  { code: '2572', mrp: 35, price: 23.80 },
  { code: '2573', mrp: 35, price: 23.80 },
  { code: '2576', mrp: 45, price: 30.60 },
  { code: '2577', mrp: 45, price: 30.60 },
  { code: '2578', mrp: 80, price: 54.40 },
  { code: '2579', mrp: 80, price: 54.40 },
  { code: '2580', mrp: 80, price: 54.40 },
  { code: '2581', mrp: 80, price: 54.40 },
  { code: '2582', mrp: 70, price: 47.60 },
];

console.log(`\nVerifying ${p31_expected.length} Page 31 products...`);
p31_expected.forEach(exp => {
  const p = products.find(prod => prod.code === exp.code);
  if (!p) {
    console.error(`[ERROR] Missing Page 31 product code ${exp.code}`);
    errors++;
  } else {
    if (p.originalPrice !== exp.mrp) {
      console.error(`[ERROR] Product ${exp.code} MRP is ${p.originalPrice}, expected ${exp.mrp}`);
      errors++;
    }
    if (Math.abs(p.price - exp.price) > 0.01) {
      console.error(`[ERROR] Product ${exp.code} price is ${p.price}, expected ${exp.price}`);
      errors++;
    }
    if (!p.name.includes(`[${exp.code}]`)) {
      console.error(`[ERROR] Product ${exp.code} name "${p.name}" missing code in brackets`);
      errors++;
    }
    if (!p.images || p.images.length === 0 || !fs.existsSync(p.images[0])) {
      console.error(`[ERROR] Missing image for ${exp.code}: ${p.images ? p.images[0] : 'none'}`);
      errors++;
    }
  }
});
console.log(`Page 31 verification finished.`);

// ============================================================
// 4D. VERIFY PAGE 32 PRODUCTS (28% discount)
// ============================================================
const p32_expected = [
  { code: '2583', mrp: 30, price: 21.60 },
  { code: '2584', mrp: 40, price: 28.80 },
  { code: '2585', mrp: 60, price: 43.20 },
  { code: '2586', mrp: 100, price: 72.00 },
  { code: '2587', mrp: 60, price: 43.20 },
  { code: '2588', mrp: 100, price: 72.00 },
  { code: '2591', mrp: 52, price: 37.44 },
  { code: '2592', mrp: 78, price: 56.16 },
  { code: '2593', mrp: 67, price: 48.24 },
  { code: '2594', mrp: 70, price: 50.40 },
  { code: '2595', mrp: 45, price: 32.40 },
  { code: '2596', mrp: 70, price: 50.40 },
  { code: '2597', mrp: 80, price: 57.60 },
  { code: '2598', mrp: 89, price: 64.08 },
];

console.log(`\nVerifying ${p32_expected.length} Page 32 products...`);
p32_expected.forEach(exp => {
  const p = products.find(prod => prod.code === exp.code);
  if (!p) {
    console.error(`[ERROR] Missing Page 32 product code ${exp.code}`);
    errors++;
  } else {
    if (p.originalPrice !== exp.mrp) {
      console.error(`[ERROR] Product ${exp.code} MRP is ${p.originalPrice}, expected ${exp.mrp}`);
      errors++;
    }
    if (Math.abs(p.price - exp.price) > 0.01) {
      console.error(`[ERROR] Product ${exp.code} price is ${p.price}, expected ${exp.price}`);
      errors++;
    }
    if (!p.name.includes(`[${exp.code}]`)) {
      console.error(`[ERROR] Product ${exp.code} name "${p.name}" missing code in brackets`);
      errors++;
    }
    if (!p.images || p.images.length === 0 || !fs.existsSync(p.images[0])) {
      console.error(`[ERROR] Missing image for ${exp.code}: ${p.images ? p.images[0] : 'none'}`);
      errors++;
    }
  }
});
console.log(`Page 32 verification finished.`);

// ============================================================
// 4E. VERIFY PAGE 33 PRODUCTS (28% discount)
// ============================================================
const p33_expected = [
  { code: '2599', mrp: 113, price: 81.36 },
  { code: '2600', mrp: 80, price: 57.60 },
  { code: '2601', mrp: 70, price: 50.40 },
  { code: '2602', mrp: 77, price: 55.44 },
  { code: '2603', mrp: 115, price: 82.80 },
  { code: '2604', mrp: 150, price: 108.00 },
  { code: '2605', mrp: 20, price: 14.40 },
  { code: '2609', mrp: 35, price: 25.20 },
  { code: '2610', mrp: 38, price: 27.36 },
  { code: '2611', mrp: 35, price: 25.20 },
  { code: '2612', mrp: 30, price: 21.60 },
  { code: '2613', mrp: 34, price: 24.48 },
  { code: '2614', mrp: 40, price: 28.80 },
  { code: '2615', mrp: 42, price: 30.24 },
  { code: '2616', mrp: 35, price: 25.20 },
  { code: '2617', mrp: 38, price: 27.36 },
  { code: '2618', mrp: 150, price: 108.00 },
  { code: '2619', mrp: 160, price: 115.20 },
];

console.log(`\nVerifying ${p33_expected.length} Page 33 products...`);
p33_expected.forEach(exp => {
  const p = products.find(prod => prod.code === exp.code);
  if (!p) {
    console.error(`[ERROR] Missing Page 33 product code ${exp.code}`);
    errors++;
  } else {
    if (p.originalPrice !== exp.mrp) {
      console.error(`[ERROR] Product ${exp.code} MRP is ${p.originalPrice}, expected ${exp.mrp}`);
      errors++;
    }
    if (Math.abs(p.price - exp.price) > 0.01) {
      console.error(`[ERROR] Product ${exp.code} price is ${p.price}, expected ${exp.price}`);
      errors++;
    }
    if (!p.name.includes(`[${exp.code}]`)) {
      console.error(`[ERROR] Product ${exp.code} name "${p.name}" missing code in brackets`);
      errors++;
    }
    if (!p.images || p.images.length === 0 || !fs.existsSync(p.images[0])) {
      console.error(`[ERROR] Missing image for ${exp.code}: ${p.images ? p.images[0] : 'none'}`);
      errors++;
    }
  }
});
console.log(`Page 33 verification finished.`);

// ============================================================
// 4F. VERIFY PAGE 34 PRODUCTS (40% discount)
// ============================================================
const p34_expected = [
  { code: '2620', mrp: 9, price: 5.40 },
  { code: '2621', mrp: 10, price: 6.00 },
  { code: '2622', mrp: 35, price: 21.00 },
  { code: '2623', mrp: 18, price: 10.80 },
  { code: '2624', mrp: 240, price: 144.00 },
  { code: '2625', mrp: 275, price: 165.00 },
  { code: '2626', mrp: 263, price: 157.80 },
  { code: '2627', mrp: 200, price: 120.00 },
  { code: '2628', mrp: 450, price: 270.00 },
  { code: '2628A', mrp: 430, price: 258.00 },
  { code: '2629', mrp: 265, price: 159.00 },
  { code: '2630', mrp: 195, price: 117.00 },
  { code: '2631', mrp: 195, price: 117.00 },
  { code: '2632', mrp: 330, price: 198.00 },
  { code: '2633', mrp: 380, price: 228.00 },
  { code: '2634', mrp: 380, price: 228.00 },
  { code: '2635', mrp: 450, price: 270.00 },
  { code: '2636', mrp: 520, price: 312.00 },
  { code: '2637', mrp: 520, price: 312.00 },
  { code: '2638', mrp: 365, price: 219.00 },
  { code: '2639', mrp: 450, price: 270.00 },
  { code: '2640', mrp: 450, price: 270.00 },
  { code: '2641', mrp: 365, price: 219.00 },
  { code: '2642', mrp: 450, price: 270.00 },
  { code: '2643', mrp: 450, price: 270.00 },
  { code: '2647', mrp: 570, price: 342.00 },
  { code: '2648', mrp: 630, price: 378.00 },
  { code: '2649', mrp: 695, price: 417.00 },
  { code: '2650', mrp: 360, price: 216.00 },
  { code: '2651', mrp: 420, price: 252.00 },
  { code: '2652', mrp: 490, price: 294.00 },
];

console.log(`\nVerifying ${p34_expected.length} Page 34 products (40% discount)...`);
p34_expected.forEach(exp => {
  const p = products.find(prod => prod.code === exp.code);
  if (!p) {
    console.error(`[ERROR] Missing Page 34 product code ${exp.code}`);
    errors++;
  } else {
    if (p.originalPrice !== exp.mrp) {
      console.error(`[ERROR] Product ${exp.code} MRP is ${p.originalPrice}, expected ${exp.mrp}`);
      errors++;
    }
    if (Math.abs(p.price - exp.price) > 0.01) {
      console.error(`[ERROR] Product ${exp.code} price is ${p.price}, expected ${exp.price}`);
      errors++;
    }
    if (!p.name.includes(`[${exp.code}]`)) {
      console.error(`[ERROR] Product ${exp.code} name "${p.name}" missing code in brackets`);
      errors++;
    }
    if (!p.images || p.images.length === 0 || !fs.existsSync(p.images[0])) {
      console.error(`[ERROR] Missing image for ${exp.code}: ${p.images ? p.images[0] : 'none'}`);
      errors++;
    }
  }
});
console.log(`Page 34 verification finished.`);

// ============================================================
// 4G. VERIFY PAGE 37 MCB PRODUCTS (33% discount)
// ============================================================
const p37_expected = [
  { code: '2701', mrp: 165, price: 110.55 },
  { code: '2702', mrp: 165, price: 110.55 },
  { code: '2703', mrp: 165, price: 110.55 },
  { code: '2704', mrp: 165, price: 110.55 },
  { code: '2705', mrp: 165, price: 110.55 },
  { code: '2706', mrp: 165, price: 110.55 },
  { code: '2707', mrp: 200, price: 134.00 },
  { code: '2708', mrp: 210, price: 140.70 },
  { code: '2709', mrp: 360, price: 241.20 },
  { code: '2710', mrp: 360, price: 241.20 },
  { code: '2711', mrp: 360, price: 241.20 },
  { code: '2712', mrp: 360, price: 241.20 },
  { code: '2713', mrp: 360, price: 241.20 },
  { code: '2714', mrp: 360, price: 241.20 },
  { code: '2715', mrp: 425, price: 284.75 },
  { code: '2716', mrp: 690, price: 462.30 },
  { code: '2717', mrp: 385, price: 257.95 },
  { code: '2718', mrp: 385, price: 257.95 },
  { code: '2719', mrp: 385, price: 257.95 },
  { code: '2720', mrp: 385, price: 257.95 },
  { code: '2721', mrp: 385, price: 257.95 },
  { code: '2722', mrp: 385, price: 257.95 },
  { code: '2723', mrp: 505, price: 338.35 },
  { code: '2724', mrp: 600, price: 402.00 },
  { code: '2725', mrp: 620, price: 415.40 },
  { code: '2726', mrp: 620, price: 415.40 },
  { code: '2727', mrp: 620, price: 415.40 },
  { code: '2728', mrp: 620, price: 415.40 },
  { code: '2729', mrp: 620, price: 415.40 },
  { code: '2730', mrp: 620, price: 415.40 },
  { code: '2731', mrp: 806, price: 540.02 },
  { code: '2732', mrp: 1065, price: 713.55 },
];

console.log(`\nVerifying ${p37_expected.length} Page 37 MCB products (33% discount)...`);
p37_expected.forEach(exp => {
  const p = products.find(prod => prod.code === exp.code);
  if (!p) {
    console.error(`[ERROR] Missing Page 37 product code ${exp.code}`);
    errors++;
  } else {
    if (p.originalPrice !== exp.mrp) {
      console.error(`[ERROR] Product ${exp.code} MRP is ${p.originalPrice}, expected ${exp.mrp}`);
      errors++;
    }
    if (Math.abs(p.price - exp.price) > 0.01) {
      console.error(`[ERROR] Product ${exp.code} price is ${p.price}, expected ${exp.price}`);
      errors++;
    }
    if (!p.name.includes(`[${exp.code}]`)) {
      console.error(`[ERROR] Product ${exp.code} name "${p.name}" missing code in brackets`);
      errors++;
    }
    if (!p.images || p.images.length === 0 || !fs.existsSync(p.images[0])) {
      console.error(`[ERROR] Missing image for ${exp.code}: ${p.images ? p.images[0] : 'none'}`);
      errors++;
    }
  }
});
console.log(`Page 37 MCB verification finished.`);

// ============================================================
// 4H. VERIFY PAGE 38 MCB & ISOLATOR PRODUCTS (35% discount)
// ============================================================
const p38_expected = [
  // Three Pole with Neutral (TPN) MCB
  { code: '2733', mrp: 850, price: 552.50 },
  { code: '2734', mrp: 850, price: 552.50 },
  { code: '2735', mrp: 850, price: 552.50 },
  { code: '2736', mrp: 850, price: 552.50 },
  { code: '2737', mrp: 850, price: 552.50 },
  { code: '2738', mrp: 850, price: 552.50 },
  { code: '2739', mrp: 1065, price: 692.25 },
  { code: '2740', mrp: 1380, price: 897.00 },
  // Four Pole (FP) MCB
  { code: '2741', mrp: 875, price: 568.75 },
  { code: '2742', mrp: 875, price: 568.75 },
  { code: '2743', mrp: 875, price: 568.75 },
  { code: '2744', mrp: 875, price: 568.75 },
  { code: '2745', mrp: 875, price: 568.75 },
  { code: '2746', mrp: 875, price: 568.75 },
  { code: '2747', mrp: 1090, price: 708.50 },
  { code: '2748', mrp: 1430, price: 929.50 },
  // Double Pole (DP) Isolator
  { code: '2749', mrp: 300, price: 195.00 },
  { code: '2750', mrp: 315, price: 204.75 },
  { code: '2751', mrp: 465, price: 302.25 },
  // Four Pole (FP) Isolator
  { code: '2752', mrp: 625, price: 406.25 },
  { code: '2753', mrp: 660, price: 429.00 },
  { code: '2754', mrp: 850, price: 552.50 },
];

console.log(`\nVerifying ${p38_expected.length} Page 38 MCB & Isolator products (35% discount)...`);
p38_expected.forEach(exp => {
  const p = products.find(prod => prod.code === exp.code);
  if (!p) {
    console.error(`[ERROR] Missing Page 38 product code ${exp.code}`);
    errors++;
  } else {
    if (p.originalPrice !== exp.mrp) {
      console.error(`[ERROR] Product ${exp.code} MRP is ${p.originalPrice}, expected ${exp.mrp}`);
      errors++;
    }
    if (Math.abs(p.price - exp.price) > 0.01) {
      console.error(`[ERROR] Product ${exp.code} price is ${p.price}, expected ${exp.price}`);
      errors++;
    }
    if (!p.name.includes(`[${exp.code}]`)) {
      console.error(`[ERROR] Product ${exp.code} name "${p.name}" missing code in brackets`);
      errors++;
    }
    if (!p.images || p.images.length === 0 || !fs.existsSync(p.images[0])) {
      console.error(`[ERROR] Missing image for ${exp.code}: ${p.images ? p.images[0] : 'none'}`);
      errors++;
    }
  }
});
console.log(`Page 38 MCB & Isolator verification finished.`);

// ============================================================
// 4I. VERIFY PAGE 39 CHANGEOVER & RCCB PRODUCTS (39% discount)
// ============================================================
const p39_expected = [
  // DOUBLE POLE CHANGEOVER
  { code: '2755', mrp: 560, price: 341.60 },
  { code: '2756', mrp: 1000, price: 610.00 },
  // FOUR POLE CHANGEOVER
  { code: '2757', mrp: 1300, price: 793.00 },
  { code: '2758', mrp: 1950, price: 1189.50 },
  // RESIDUAL CURRENT CIRCUIT BREAKER (RCCB) DOUBLE POLE (DP)
  { code: '2759', mrp: 1685, price: 1027.85 },
  { code: '2760', mrp: 1685, price: 1027.85 },
  { code: '2761', mrp: 1770, price: 1079.70 },
  { code: '2762', mrp: 1685, price: 1027.85 },
  { code: '2763', mrp: 1685, price: 1027.85 },
  { code: '2764', mrp: 1770, price: 1079.70 },
  { code: '2765', mrp: 1685, price: 1027.85 },
  { code: '2766', mrp: 1685, price: 1027.85 },
  { code: '2767', mrp: 1770, price: 1079.70 },
  // FOUR POLE (RCCB)
  { code: '2768', mrp: 2475, price: 1509.75 },
  { code: '2769', mrp: 2475, price: 1509.75 },
  { code: '2770', mrp: 2550, price: 1555.50 },
  { code: '2771', mrp: 2475, price: 1509.75 },
  { code: '2772', mrp: 2475, price: 1509.75 },
  { code: '2773', mrp: 2550, price: 1555.50 },
  { code: '2774', mrp: 2475, price: 1509.75 },
  { code: '2775', mrp: 2475, price: 1509.75 },
  { code: '2776', mrp: 2550, price: 1555.50 },
];

console.log(`\nVerifying ${p39_expected.length} Page 39 Changeover & RCCB products (39% discount)...`);
p39_expected.forEach(exp => {
  const p = products.find(prod => prod.code === exp.code);
  if (!p) {
    console.error(`[ERROR] Missing Page 39 product code ${exp.code}`);
    errors++;
  } else {
    if (p.originalPrice !== exp.mrp) {
      console.error(`[ERROR] Product ${exp.code} MRP is ${p.originalPrice}, expected ${exp.mrp}`);
      errors++;
    }
    if (Math.abs(p.price - exp.price) > 0.01) {
      console.error(`[ERROR] Product ${exp.code} price is ${p.price}, expected ${exp.price}`);
      errors++;
    }
    if (!p.name.includes(`[${exp.code}]`)) {
      console.error(`[ERROR] Product ${exp.code} name "${p.name}" missing code in brackets`);
      errors++;
    }
    if (!p.images || p.images.length === 0 || !fs.existsSync(p.images[0])) {
      console.error(`[ERROR] Missing image for ${exp.code}: ${p.images ? p.images[0] : 'none'}`);
      errors++;
    }
  }
});
console.log(`Page 39 Changeover & RCCB verification finished.`);

// ============================================================
// 4J. VERIFY PAGE 40 PRODUCTS (40% discount)
// ============================================================
const p40_expected = [
  // MCB Protected Socket
  { code: '2802', mrp: 720, price: 432.00 },
  // MCB Distribution Box (Heavy)
  { code: '2804', mrp: 530, price: 318.00 },
  { code: '2805', mrp: 720, price: 432.00 },
  { code: '2806', mrp: 930, price: 558.00 },
  { code: '2807', mrp: 1220, price: 732.00 },
  // Distribution Box
  { code: '2808', mrp: 60, price: 36.00 },
  { code: '2809', mrp: 90, price: 54.00 },
  { code: '2808A', mrp: 60, price: 36.00 },
  { code: '2809A', mrp: 90, price: 54.00 },
  // AC Metal Box / MCB Box (Metal)
  { code: '2810', mrp: 650, price: 390.00 },
  { code: '2811', mrp: 160, price: 96.00 },
  { code: '2812', mrp: 160, price: 96.00 },
  { code: '2813', mrp: 235, price: 141.00 },
  { code: '2814', mrp: 235, price: 141.00 },
  // SPN MCB Distribution Board (Single Door)
  { code: '2815', mrp: 345, price: 207.00 },
  { code: '2816', mrp: 400, price: 240.00 },
  { code: '2817', mrp: 475, price: 285.00 },
  { code: '2818', mrp: 540, price: 324.00 },
  { code: '2819', mrp: 610, price: 366.00 },
  { code: '2820', mrp: 720, price: 432.00 },
  // SPN MCB Distribution Board (Double Door)
  { code: '2821', mrp: 1000, price: 600.00 },
  { code: '2822', mrp: 1170, price: 702.00 },
  { code: '2823', mrp: 1250, price: 750.00 },
  { code: '2824', mrp: 1400, price: 840.00 },
  { code: '2825', mrp: 1560, price: 936.00 },
  { code: '2826', mrp: 1800, price: 1080.00 },
];

console.log(`\nVerifying ${p40_expected.length} Page 40 MCB Distribution Boxes & Boards (40% discount)...`);
p40_expected.forEach(exp => {
  const p = products.find(prod => prod.code === exp.code && !prod.subVariantPrices);
  if (!p) {
    console.error(`[ERROR] Missing Page 40 product code ${exp.code}`);
    errors++;
  } else {
    if (p.originalPrice !== exp.mrp) {
      console.error(`[ERROR] Product ${exp.code} MRP is ${p.originalPrice}, expected ${exp.mrp}`);
      errors++;
    }
    if (Math.abs(p.price - exp.price) > 0.01) {
      console.error(`[ERROR] Product ${exp.code} price is ${p.price}, expected ${exp.price}`);
      errors++;
    }
    if (!p.name.includes(`[${exp.code}]`)) {
      console.error(`[ERROR] Product ${exp.code} name "${p.name}" missing code in brackets`);
      errors++;
    }
    if (!p.images || p.images.length === 0 || !fs.existsSync(p.images[0])) {
      console.error(`[ERROR] Missing image for ${exp.code}: ${p.images ? p.images[0] : 'none'}`);
      errors++;
    }
  }
});
console.log(`Page 40 MCB Distribution Boxes & Boards verification finished.`);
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
