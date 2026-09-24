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

// Expected 32 products (33% off MRP)
const p37Data = [
  // Single Pole
  { code: '2701', mrp: 165, price: 110.55, name: 'Single Pole 6 Amp MCB', img: 'product-images/aroma-mcb-2703.webp' },
  { code: '2702', mrp: 165, price: 110.55, name: 'Single Pole 10 Amp MCB', img: 'product-images/aroma-mcb-2703.webp' },
  { code: '2703', mrp: 165, price: 110.55, name: 'Single Pole 16 Amp MCB', img: 'product-images/aroma-mcb-2703.webp' },
  { code: '2704', mrp: 165, price: 110.55, name: 'Single Pole 20 Amp MCB', img: 'product-images/aroma-mcb-2703.webp' },
  { code: '2705', mrp: 165, price: 110.55, name: 'Single Pole 25 Amp MCB', img: 'product-images/aroma-mcb-2703.webp' },
  { code: '2706', mrp: 165, price: 110.55, name: 'Single Pole 32 Amp MCB', img: 'product-images/aroma-mcb-2703.webp' },
  { code: '2707', mrp: 200, price: 134.00, name: 'Single Pole 40 Amp MCB', img: 'product-images/aroma-mcb-2703.webp' },
  { code: '2708', mrp: 210, price: 140.70, name: 'Single Pole 63 Amp MCB', img: 'product-images/aroma-mcb-2703.webp' },
  // SPN
  { code: '2709', mrp: 360, price: 241.20, name: 'Single Pole with Neutral (SPN) 6 Amp MCB', img: 'product-images/aroma-mcb-2709.webp' },
  { code: '2710', mrp: 360, price: 241.20, name: 'Single Pole with Neutral (SPN) 10 Amp MCB', img: 'product-images/aroma-mcb-2709.webp' },
  { code: '2711', mrp: 360, price: 241.20, name: 'Single Pole with Neutral (SPN) 16 Amp MCB', img: 'product-images/aroma-mcb-2709.webp' },
  { code: '2712', mrp: 360, price: 241.20, name: 'Single Pole with Neutral (SPN) 20 Amp MCB', img: 'product-images/aroma-mcb-2709.webp' },
  { code: '2713', mrp: 360, price: 241.20, name: 'Single Pole with Neutral (SPN) 25 Amp MCB', img: 'product-images/aroma-mcb-2709.webp' },
  { code: '2714', mrp: 360, price: 241.20, name: 'Single Pole with Neutral (SPN) 32 Amp MCB', img: 'product-images/aroma-mcb-2709.webp' },
  { code: '2715', mrp: 425, price: 284.75, name: 'Single Pole with Neutral (SPN) 40 Amp MCB', img: 'product-images/aroma-mcb-2709.webp' },
  { code: '2716', mrp: 690, price: 462.30, name: 'Single Pole with Neutral (SPN) 63 Amp MCB', img: 'product-images/aroma-mcb-2709.webp' },
  // DP
  { code: '2717', mrp: 385, price: 257.95, name: 'Double Pole (DP) 6 Amp MCB', img: 'product-images/aroma-mcb-2717.webp' },
  { code: '2718', mrp: 385, price: 257.95, name: 'Double Pole (DP) 10 Amp MCB', img: 'product-images/aroma-mcb-2717.webp' },
  { code: '2719', mrp: 385, price: 257.95, name: 'Double Pole (DP) 16 Amp MCB', img: 'product-images/aroma-mcb-2717.webp' },
  { code: '2720', mrp: 385, price: 257.95, name: 'Double Pole (DP) 20 Amp MCB', img: 'product-images/aroma-mcb-2717.webp' },
  { code: '2721', mrp: 385, price: 257.95, name: 'Double Pole (DP) 25 Amp MCB', img: 'product-images/aroma-mcb-2717.webp' },
  { code: '2722', mrp: 385, price: 257.95, name: 'Double Pole (DP) 32 Amp MCB', img: 'product-images/aroma-mcb-2717.webp' },
  { code: '2723', mrp: 505, price: 338.35, name: 'Double Pole (DP) 40 Amp MCB', img: 'product-images/aroma-mcb-2717.webp' },
  { code: '2724', mrp: 600, price: 402.00, name: 'Double Pole (DP) 63 Amp MCB', img: 'product-images/aroma-mcb-2717.webp' },
  // TP
  { code: '2725', mrp: 620, price: 415.40, name: 'Three Pole (TP) 6 Amp MCB', img: 'product-images/aroma-mcb-2725.webp' },
  { code: '2726', mrp: 620, price: 415.40, name: 'Three Pole (TP) 10 Amp MCB', img: 'product-images/aroma-mcb-2725.webp' },
  { code: '2727', mrp: 620, price: 415.40, name: 'Three Pole (TP) 16 Amp MCB', img: 'product-images/aroma-mcb-2725.webp' },
  { code: '2728', mrp: 620, price: 415.40, name: 'Three Pole (TP) 20 Amp MCB', img: 'product-images/aroma-mcb-2725.webp' },
  { code: '2729', mrp: 620, price: 415.40, name: 'Three Pole (TP) 25 Amp MCB', img: 'product-images/aroma-mcb-2725.webp' },
  { code: '2730', mrp: 620, price: 415.40, name: 'Three Pole (TP) 32 Amp MCB', img: 'product-images/aroma-mcb-2725.webp' },
  { code: '2731', mrp: 806, price: 540.02, name: 'Three Pole (TP) 40 Amp MCB', img: 'product-images/aroma-mcb-2725.webp' },
  { code: '2732', mrp: 1065, price: 713.55, name: 'Three Pole (TP) 63 Amp MCB', img: 'product-images/aroma-mcb-2725.webp' }
];

console.log('\n=== VERIFYING PAGE 37 INDIVIDUAL PRODUCTS ===');
p37Data.forEach(item => {
  const p = products.find(prod => prod.code === item.code);
  if (!p) {
    console.error(`MISSING PRODUCT: Code [${item.code}]`);
    errors++;
    return;
  }
  
  if (!p.name.includes(`[${item.code}]`)) {
    console.error(`NAME CODE MISMATCH: Code [${item.code}] not in name "${p.name}"`);
    errors++;
  }
  
  if (Math.abs(p.price - item.price) > 0.01) {
    console.error(`PRICE MISMATCH for [${item.code}]: Expected ₹${item.price.toFixed(2)}, got ₹${p.price}`);
    errors++;
  }
  
  if (p.originalPrice !== item.mrp) {
    console.error(`MRP MISMATCH for [${item.code}]: Expected ₹${item.mrp}, got ₹${p.originalPrice}`);
    errors++;
  }
  
  if (p.images && p.images.length > 0) {
    p.images.forEach(img => {
      if (!fs.existsSync(img)) {
        console.error(`IMAGE FILE NOT FOUND: ${img}`);
        errors++;
      } else {
        const stats = fs.statSync(img);
        if (stats.size === 0) {
          console.error(`IMAGE FILE EMPTY: ${img}`);
          errors++;
        }
      }
    });
  } else {
    console.error(`NO IMAGES for [${item.code}]`);
    errors++;
  }
  
  console.log(`[PASS] Code ${item.code}: ${p.name} | MRP ₹${p.originalPrice} -> ₹${p.price.toFixed(2)} (33% OFF)`);
});

// Combo products verification
const combos = [
  { id: 'aroma-single-pole-c-series-mcb', expectedCode: '2701-2708' },
  { id: 'aroma-single-pole-neutral-spn-mcb', expectedCode: '2709-2716' },
  { id: 'aroma-double-pole-dp-c-series-mcb', expectedCode: '2717-2724' },
  { id: 'aroma-three-pole-tp-c-series-mcb', expectedCode: '2725-2732' }
];

console.log('\n=== VERIFYING PAGE 37 COMBO PRODUCTS ===');
combos.forEach(c => {
  const p = products.find(prod => prod.id === c.id);
  if (!p) {
    console.error(`MISSING COMBO: ${c.id}`);
    errors++;
  } else if (p.code !== c.expectedCode) {
    console.error(`COMBO CODE MISMATCH: ${c.id}, expected "${c.expectedCode}", got "${p.code}"`);
    errors++;
  } else {
    console.log(`[PASS] Combo ${c.id} -> code: ${p.code}`);
  }
});

// Locales verification
console.log('\n=== VERIFYING PAGE 37 LOCALES ===');
const localesContent = fs.readFileSync('js/data/locales.js', 'utf8');
p37Data.forEach(item => {
  const p = products.find(prod => prod.code === item.code);
  if (p) {
    const expectedKey = JSON.stringify(p.name) + ':';
    if (!localesContent.includes(expectedKey)) {
      console.error(`MISSING TRANSLATIONS for: ${p.name}`);
      errors++;
    }
  }
});

if (errors === 0) {
  console.log('\n🎉 ALL PAGE 37 MCB AUDITS PASSED WITH ZERO ERRORS!');
} else {
  console.error(`\n❌ FOUND ${errors} ERRORS ON PAGE 37.`);
  process.exit(1);
}
