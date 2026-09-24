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

// Page 34 Expected Products (40% off MRP)
const page34Data = [
  { code: '2620', mrp: 9, price: 5.40, name: '3.5" Round Ceiling Plate', img: 'product-images/aroma-plate-2620.webp' },
  { code: '2621', mrp: 10, price: 6.00, name: '4" Round Ceiling Plate', img: 'product-images/aroma-plate-2621.webp' },
  { code: '2622', mrp: 35, price: 21.00, name: '6"x 6" Round Ceiling Plate', img: 'product-images/aroma-plate-2622.webp' },
  { code: '2623', mrp: 18, price: 10.80, name: 'PVC Insulation Tape', img: 'product-images/aroma-tape-2623.webp' },
  { code: '2624', mrp: 240, price: 144.00, name: 'Smart Ding Dong Door Bell', img: 'product-images/aroma-bell-2624.webp' },
  { code: '2625', mrp: 275, price: 165.00, name: 'Cozy Silver Ding Dong Door Bell', img: 'product-images/aroma-bell-2625.webp' },
  { code: '2626', mrp: 263, price: 157.80, name: 'Cozy Red Ding Dong Door Bell', img: 'product-images/aroma-bell-2626.webp' },
  { code: '2627', mrp: 200, price: 120.00, name: 'Eco Ding Dong Door Bell', img: 'product-images/aroma-bell-2627.webp' },
  { code: '2628', mrp: 450, price: 270.00, name: 'Water Tank Over Flow Alarm', img: 'product-images/aroma-bell-2628.webp' },
  { code: '2628A', mrp: 430, price: 258.00, name: 'Multi Tune Musical Door Bell', img: 'product-images/aroma-bell-2628a.webp' },
  { code: '2629', mrp: 265, price: 159.00, name: 'Parrot Bell', img: 'product-images/aroma-bell-2629.webp' },
  { code: '2630', mrp: 195, price: 117.00, name: 'Neo Parrot Bell', img: 'product-images/aroma-bell-2630.webp' },
  { code: '2631', mrp: 195, price: 117.00, name: 'Wave Parrot Bell', img: 'product-images/aroma-bell-2631.webp' },
  { code: '2632', mrp: 330, price: 198.00, name: 'QUBA 2 Pin X 4 Mtrs. Flex Box', img: 'product-images/aroma-flex-2632.webp' },
  { code: '2633', mrp: 380, price: 228.00, name: 'QUBA 2 Pin X 8 Mtrs. Flex Box', img: 'product-images/aroma-flex-2632.webp' },
  { code: '2634', mrp: 380, price: 228.00, name: 'QUBA 3 Pin X 4 Mtrs. Flex Box', img: 'product-images/aroma-flex-2632.webp' },
  { code: '2635', mrp: 450, price: 270.00, name: 'AXON 2 Pin X 4 Mtrs. Flex Box', img: 'product-images/aroma-flex-2635.webp' },
  { code: '2636', mrp: 520, price: 312.00, name: 'AXON 2 Pin X 8 Mtrs. Flex Box', img: 'product-images/aroma-flex-2636.webp' },
  { code: '2637', mrp: 520, price: 312.00, name: 'AXON 3 Pin X 4 Mtrs. Flex Box', img: 'product-images/aroma-flex-2636.webp' },
  { code: '2638', mrp: 365, price: 219.00, name: 'QUANTA 2 Pin X 4 Mtrs. Flex Box', img: 'product-images/aroma-flex-2638.webp' },
  { code: '2639', mrp: 450, price: 270.00, name: 'QUANTA 2 Pin X 8 Mtrs. Flex Box', img: 'product-images/aroma-flex-2638.webp' },
  { code: '2640', mrp: 450, price: 270.00, name: 'QUANTA 3 Pin X 4 Mtrs. Flex Box', img: 'product-images/aroma-flex-2638.webp' },
  { code: '2641', mrp: 365, price: 219.00, name: 'ORIO 2 Pin X 4 Mtrs. Flex Box', img: 'product-images/aroma-flex-2641.webp' },
  { code: '2642', mrp: 450, price: 270.00, name: 'ORIO 2 Pin X 8 Mtrs. Flex Box', img: 'product-images/aroma-flex-2641.webp' },
  { code: '2643', mrp: 450, price: 270.00, name: 'ORIO 3 Pin X 4 Mtrs. Flex Box', img: 'product-images/aroma-flex-2641.webp' },
  { code: '2647', mrp: 570, price: 342.00, name: '1 Switch 4 Socket 1.5 Mtrs.', img: 'product-images/aroma-strip-2647.webp' },
  { code: '2648', mrp: 630, price: 378.00, name: '1 Switch 4 Socket 3 Mtrs.', img: 'product-images/aroma-strip-2647.webp' },
  { code: '2649', mrp: 695, price: 417.00, name: '1 Switch 4 Socket 5 Mtrs.', img: 'product-images/aroma-strip-2647.webp' },
  { code: '2650', mrp: 360, price: 216.00, name: 'KOLITE 1 Switch 4 Socket 1.5 Mtrs.', img: 'product-images/aroma-strip-2650.webp' },
  { code: '2651', mrp: 420, price: 252.00, name: 'KOLITE 1 Switch 4 Socket 3 Mtrs.', img: 'product-images/aroma-strip-2650.webp' },
  { code: '2652', mrp: 490, price: 294.00, name: 'KOLITE 1 Switch 4 Socket 5 Mtrs.', img: 'product-images/aroma-strip-2650.webp' }
];

console.log('\n=== VERIFYING PAGE 34 INDIVIDUAL PRODUCTS ===');
page34Data.forEach(item => {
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
  
  console.log(`[PASS] Code ${item.code}: ${p.name} | MRP ₹${p.originalPrice} -> ₹${p.price.toFixed(2)} (40% OFF)`);
});

// Combo products verification
const combos = [
  { id: 'aroma-ceiling-round-plates-insulation-tape', expectedCode: '2620-2623' },
  { id: 'aroma-ding-dong-door-bells-alarm', expectedCode: '2624-2628' },
  { id: 'aroma-musical-parrot-door-bells', expectedCode: '2628A-2631' },
  { id: 'aroma-quba-axon-flex-boxes', expectedCode: '2632-2637' },
  { id: 'aroma-quanta-orio-flex-boxes', expectedCode: '2638-2643' },
  { id: 'aroma-power-strips-kolite', expectedCode: '2647-2652' }
];

console.log('\n=== VERIFYING PAGE 34 COMBO PRODUCTS ===');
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
console.log('\n=== VERIFYING PAGE 34 LOCALES ===');
const localesContent = fs.readFileSync('js/data/locales.js', 'utf8');
page34Data.forEach(item => {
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
  console.log('\n🎉 ALL PAGE 34 AUDITS PASSED WITH ZERO ERRORS!');
} else {
  console.error(`\n❌ FOUND ${errors} ERRORS ON PAGE 34.`);
  process.exit(1);
}
