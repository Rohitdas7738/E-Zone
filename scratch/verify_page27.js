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
// 1. VERIFY PAGE 27 PRODUCTS (32% discount)
// ============================================================
const p27_expected = [
  // Smile 6A Switches / Indicator
  { code: '2501', mrp: 24.00, price: 16.32 },
  { code: '2502', mrp: 34.00, price: 23.12 },
  { code: '2503', mrp: 34.00, price: 23.12 },
  { code: '2504', mrp: 34.00, price: 23.12 },
  // Fine 6A Switches / Indicator
  { code: '2505', mrp: 24.00, price: 16.32 },
  { code: '2506', mrp: 34.00, price: 23.12 },
  { code: '2507', mrp: 34.00, price: 23.12 },
  { code: '2508', mrp: 34.00, price: 23.12 },
  // Sockets
  { code: '2509A', mrp: 40.00, price: 27.20 },
  { code: '2510', mrp: 34.00, price: 23.12 },
  // Dimmers & Regulators (Flush)
  { code: '2511', mrp: 140.00, price: 95.20 },
  { code: '2512', mrp: 150.00, price: 102.00 },
  { code: '2513', mrp: 190.00, price: 129.20 },
  { code: '2514', mrp: 200.00, price: 136.00 },
  // Dimmers & Regulators (Knob)
  { code: '2511A', mrp: 150.00, price: 102.00 },
  { code: '2512A', mrp: 160.00, price: 108.80 },
  { code: '2513A', mrp: 200.00, price: 136.00 },
  { code: '2514A', mrp: 210.00, price: 142.80 },
];

console.log('\n--- VERIFYING PAGE 27 INDIVIDUAL PRODUCTS (32% Discount) ---');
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
// 2. VERIFY PAGE 27 COMBO PRODUCTS
// ============================================================
console.log('\n--- VERIFYING PAGE 27 COMBO PRODUCTS ---');
const combos = [
  { id: 'aroma-aero-smile-6a-switches', expectedCode: '2501-2504' },
  { id: 'aroma-aero-fine-6a-switches', expectedCode: '2505-2508' },
  { id: 'aroma-aero-sockets', expectedCode: '2509A-2510' },
  { id: 'aroma-aero-dimmers-step-regulators', expectedCode: '2511-2514' },
  { id: 'aroma-aero-knob-dimmers-regulators', expectedCode: '2511A-2514A' }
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
// 3. PRINT LAST 35 ITEMS TO CONFIRM ASCENDING CODE ORDER AT END
// ============================================================
console.log('\n--- VERIFYING END OF DATABASE (LAST 35 ITEMS) ---');
const last35 = products.slice(-35);
last35.forEach((p, idx) => {
  console.log(`${products.length - 35 + idx}. [${p.code}] ${p.id} (₹${p.price})`);
});

if (errors === 0) {
  console.log('\n========================================');
  console.log('ALL PAGE 27 VERIFICATIONS PASSED WITH 0 ERRORS!');
  console.log('========================================');
} else {
  console.error(`\nTOTAL ERRORS FOUND: ${errors}`);
  process.exit(1);
}
