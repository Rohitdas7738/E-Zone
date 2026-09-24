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

// Expected Page 39 products with 39% discount
const p39_expected = [
  // DOUBLE POLE CHANGEOVER
  { code: '2755', mrp: 560, price: 341.60, name: 'Aroma Plus [2755] Double Pole (DP) 40 Amp Changeover Switch 240/415V' },
  { code: '2756', mrp: 1000, price: 610.00, name: 'Aroma Plus [2756] Double Pole (DP) 63 Amp Changeover Switch 240/415V' },
  // FOUR POLE CHANGEOVER
  { code: '2757', mrp: 1300, price: 793.00, name: 'Aroma Plus [2757] Four Pole (FP) 40 Amp Changeover Switch 240/415V' },
  { code: '2758', mrp: 1950, price: 1189.50, name: 'Aroma Plus [2758] Four Pole (FP) 63 Amp Changeover Switch 240/415V' },
  // RESIDUAL CURRENT CIRCUIT BREAKER (RCCB) DOUBLE POLE (DP)
  { code: '2759', mrp: 1685, price: 1027.85, name: 'Aroma Plus [2759] Double Pole (DP) 25 Amp 30mA RCCB Earth Leakage Circuit Breaker' },
  { code: '2760', mrp: 1685, price: 1027.85, name: 'Aroma Plus [2760] Double Pole (DP) 40 Amp 30mA RCCB Earth Leakage Circuit Breaker' },
  { code: '2761', mrp: 1770, price: 1079.70, name: 'Aroma Plus [2761] Double Pole (DP) 63 Amp 30mA RCCB Earth Leakage Circuit Breaker' },
  { code: '2762', mrp: 1685, price: 1027.85, name: 'Aroma Plus [2762] Double Pole (DP) 25 Amp 100mA RCCB Earth Leakage Circuit Breaker' },
  { code: '2763', mrp: 1685, price: 1027.85, name: 'Aroma Plus [2763] Double Pole (DP) 40 Amp 100mA RCCB Earth Leakage Circuit Breaker' },
  { code: '2764', mrp: 1770, price: 1079.70, name: 'Aroma Plus [2764] Double Pole (DP) 63 Amp 100mA RCCB Earth Leakage Circuit Breaker' },
  { code: '2765', mrp: 1685, price: 1027.85, name: 'Aroma Plus [2765] Double Pole (DP) 25 Amp 300mA RCCB Earth Leakage Circuit Breaker' },
  { code: '2766', mrp: 1685, price: 1027.85, name: 'Aroma Plus [2766] Double Pole (DP) 40 Amp 300mA RCCB Earth Leakage Circuit Breaker' },
  { code: '2767', mrp: 1770, price: 1079.70, name: 'Aroma Plus [2767] Double Pole (DP) 63 Amp 300mA RCCB Earth Leakage Circuit Breaker' },
  // FOUR POLE (RCCB)
  { code: '2768', mrp: 2475, price: 1509.75, name: 'Aroma Plus [2768] Four Pole (FP) 25 Amp 30mA RCCB Earth Leakage Circuit Breaker' },
  { code: '2769', mrp: 2475, price: 1509.75, name: 'Aroma Plus [2769] Four Pole (FP) 40 Amp 30mA RCCB Earth Leakage Circuit Breaker' },
  { code: '2770', mrp: 2550, price: 1555.50, name: 'Aroma Plus [2770] Four Pole (FP) 63 Amp 30mA RCCB Earth Leakage Circuit Breaker' },
  { code: '2771', mrp: 2475, price: 1509.75, name: 'Aroma Plus [2771] Four Pole (FP) 25 Amp 100mA RCCB Earth Leakage Circuit Breaker' },
  { code: '2772', mrp: 2475, price: 1509.75, name: 'Aroma Plus [2772] Four Pole (FP) 40 Amp 100mA RCCB Earth Leakage Circuit Breaker' },
  { code: '2773', mrp: 2550, price: 1555.50, name: 'Aroma Plus [2773] Four Pole (FP) 63 Amp 100mA RCCB Earth Leakage Circuit Breaker' },
  { code: '2774', mrp: 2475, price: 1509.75, name: 'Aroma Plus [2774] Four Pole (FP) 25 Amp 300mA RCCB Earth Leakage Circuit Breaker' },
  { code: '2775', mrp: 2475, price: 1509.75, name: 'Aroma Plus [2775] Four Pole (FP) 40 Amp 300mA RCCB Earth Leakage Circuit Breaker' },
  { code: '2776', mrp: 2550, price: 1555.50, name: 'Aroma Plus [2776] Four Pole (FP) 63 Amp 300mA RCCB Earth Leakage Circuit Breaker' },
];

console.log('\n=== VERIFYING PAGE 39 INDIVIDUAL PRODUCTS ===');
p39_expected.forEach(exp => {
  const p = products.find(prod => prod.code === exp.code);
  if (!p) {
    console.error(`[ERROR] Missing product for code ${exp.code}`);
    errors++;
    return;
  }
  if (p.originalPrice !== exp.mrp) {
    console.error(`[ERROR] MRP mismatch for ${exp.code}: expected ${exp.mrp}, got ${p.originalPrice}`);
    errors++;
  }
  if (Math.abs(p.price - exp.price) > 0.01) {
    console.error(`[ERROR] Price mismatch for ${exp.code}: expected ${exp.price}, got ${p.price}`);
    errors++;
  }
  if (!p.name.includes(`[${exp.code}]`)) {
    console.error(`[ERROR] Code bracket missing in name for ${exp.code}: "${p.name}"`);
    errors++;
  }
  if (!p.images || p.images.length === 0 || !fs.existsSync(p.images[0])) {
    console.error(`[ERROR] Image missing on disk for ${exp.code}: ${p.images ? p.images[0] : 'none'}`);
    errors++;
  } else {
    console.log(`[PASS] Code ${exp.code}: ${p.name} | MRP ₹${p.originalPrice} -> ₹${p.price.toFixed(2)} (39% OFF)`);
  }
});

console.log('\n=== VERIFYING PAGE 39 COMBO PRODUCTS ===');
const combos = [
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
  } else {
    console.log(`[PASS] Combo ${c.id} -> code: ${p.code}`);
  }
});

console.log('\n=== VERIFYING PAGE 39 LOCALES ===');
const localesContent = fs.readFileSync('js/data/locales.js', 'utf8');
p39_expected.forEach(exp => {
  if (!localesContent.includes(`"${exp.name}"`)) {
    console.error(`[ERROR] Locale missing translation for: ${exp.name}`);
    errors++;
  }
});

if (errors === 0) {
  console.log('\n🎉 ALL PAGE 39 AUDITS PASSED WITH ZERO ERRORS!\n');
} else {
  console.error(`\n❌ TOTAL AUDIT ERRORS: ${errors}\n`);
  process.exit(1);
}
