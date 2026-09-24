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

// Expected 22 products (35% off MRP)
const p38Data = [
  // TPN
  { code: '2733', mrp: 850, price: 552.50, name: 'Three Pole with Neutral (TPN) 6 Amp MCB', img: 'product-images/aroma-mcb-2733.webp' },
  { code: '2734', mrp: 850, price: 552.50, name: 'Three Pole with Neutral (TPN) 10 Amp MCB', img: 'product-images/aroma-mcb-2733.webp' },
  { code: '2735', mrp: 850, price: 552.50, name: 'Three Pole with Neutral (TPN) 16 Amp MCB', img: 'product-images/aroma-mcb-2733.webp' },
  { code: '2736', mrp: 850, price: 552.50, name: 'Three Pole with Neutral (TPN) 20 Amp MCB', img: 'product-images/aroma-mcb-2733.webp' },
  { code: '2737', mrp: 850, price: 552.50, name: 'Three Pole with Neutral (TPN) 25 Amp MCB', img: 'product-images/aroma-mcb-2733.webp' },
  { code: '2738', mrp: 850, price: 552.50, name: 'Three Pole with Neutral (TPN) 32 Amp MCB', img: 'product-images/aroma-mcb-2733.webp' },
  { code: '2739', mrp: 1065, price: 692.25, name: 'Three Pole with Neutral (TPN) 40 Amp MCB', img: 'product-images/aroma-mcb-2733.webp' },
  { code: '2740', mrp: 1380, price: 897.00, name: 'Three Pole with Neutral (TPN) 63 Amp MCB', img: 'product-images/aroma-mcb-2733.webp' },
  // FP MCB
  { code: '2741', mrp: 875, price: 568.75, name: 'Four Pole (FP) 6 Amp MCB', img: 'product-images/aroma-mcb-2741.webp' },
  { code: '2742', mrp: 875, price: 568.75, name: 'Four Pole (FP) 10 Amp MCB', img: 'product-images/aroma-mcb-2741.webp' },
  { code: '2743', mrp: 875, price: 568.75, name: 'Four Pole (FP) 16 Amp MCB', img: 'product-images/aroma-mcb-2741.webp' },
  { code: '2744', mrp: 875, price: 568.75, name: 'Four Pole (FP) 20 Amp MCB', img: 'product-images/aroma-mcb-2741.webp' },
  { code: '2745', mrp: 875, price: 568.75, name: 'Four Pole (FP) 25 Amp MCB', img: 'product-images/aroma-mcb-2741.webp' },
  { code: '2746', mrp: 875, price: 568.75, name: 'Four Pole (FP) 32 Amp MCB', img: 'product-images/aroma-mcb-2741.webp' },
  { code: '2747', mrp: 1090, price: 708.50, name: 'Four Pole (FP) 40 Amp MCB', img: 'product-images/aroma-mcb-2741.webp' },
  { code: '2748', mrp: 1430, price: 929.50, name: 'Four Pole (FP) 63 Amp MCB', img: 'product-images/aroma-mcb-2741.webp' },
  // DP Isolator
  { code: '2749', mrp: 300, price: 195.00, name: 'Double Pole (DP) 40 Amp Isolator', img: 'product-images/aroma-isolator-2749.webp' },
  { code: '2750', mrp: 315, price: 204.75, name: 'Double Pole (DP) 63 Amp Isolator', img: 'product-images/aroma-isolator-2749.webp' },
  { code: '2751', mrp: 465, price: 302.25, name: 'Double Pole (DP) 100 Amp Isolator', img: 'product-images/aroma-isolator-2749.webp' },
  // FP Isolator
  { code: '2752', mrp: 625, price: 406.25, name: 'Four Pole (FP) 40 Amp Isolator', img: 'product-images/aroma-isolator-2752.webp' },
  { code: '2753', mrp: 660, price: 429.00, name: 'Four Pole (FP) 63 Amp Isolator', img: 'product-images/aroma-isolator-2752.webp' },
  { code: '2754', mrp: 850, price: 552.50, name: 'Four Pole (FP) 100 Amp Isolator', img: 'product-images/aroma-isolator-2752.webp' }
];

console.log('\n=== VERIFYING PAGE 38 INDIVIDUAL PRODUCTS ===');
p38Data.forEach(item => {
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
  
  console.log(`[PASS] Code ${item.code}: ${p.name} | MRP ₹${p.originalPrice} -> ₹${p.price.toFixed(2)} (35% OFF)`);
});

// Combo products verification
const combos = [
  { id: 'aroma-three-pole-neutral-tpn-mcb', expectedCode: '2733-2740' },
  { id: 'aroma-four-pole-fp-c-series-mcb', expectedCode: '2741-2748' },
  { id: 'aroma-double-pole-dp-isolator', expectedCode: '2749-2751' },
  { id: 'aroma-four-pole-fp-isolator', expectedCode: '2752-2754' }
];

console.log('\n=== VERIFYING PAGE 38 COMBO PRODUCTS ===');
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
console.log('\n=== VERIFYING PAGE 38 LOCALES ===');
const localesContent = fs.readFileSync('js/data/locales.js', 'utf8');
p38Data.forEach(item => {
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
  console.log('\n🎉 ALL PAGE 38 AUDITS PASSED WITH ZERO ERRORS!');
} else {
  console.error(`\n❌ FOUND ${errors} ERRORS ON PAGE 38.`);
  process.exit(1);
}
