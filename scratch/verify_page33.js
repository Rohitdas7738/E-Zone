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

// Page 33 Expected Products (28% off MRP)
const page33Data = [
  { code: '2599', mrp: 113, price: 81.36, name: '3 Pin Conversion Multi Plug', img: 'product-images/aroma-multi-2599.webp' },
  { code: '2600', mrp: 80, price: 57.60, name: '3 Pin Conversion Multi Plug', img: 'product-images/aroma-multi-2600.webp' },
  { code: '2601', mrp: 70, price: 50.40, name: '6 Amp. 3 Pin Conv. Multi Plug', img: 'product-images/aroma-multi-2601.webp' },
  { code: '2602', mrp: 77, price: 55.44, name: 'International Multi Plug (Round)', img: 'product-images/aroma-multi-2602.webp' },
  { code: '2603', mrp: 115, price: 82.80, name: '6 to 16 Amp. Multi Plug', img: 'product-images/aroma-multi-2603.webp' },
  { code: '2604', mrp: 150, price: 108.00, name: '16 Amp. Universal Multi Plug', img: 'product-images/aroma-multi-2604.webp' },
  { code: '2605', mrp: 20, price: 14.40, name: 'Adaptor', img: 'product-images/aroma-adaptor-2605.webp' },
  { code: '2609', mrp: 35, price: 25.20, name: 'BC Parallel Adapter Holder', img: 'product-images/aroma-adaptor-2609.webp' },
  { code: '2610', mrp: 38, price: 27.36, name: '2 Pin Parallel Adapter Holder', img: 'product-images/aroma-adaptor-2610.webp' },
  { code: '2611', mrp: 35, price: 25.20, name: 'Multi Pendent Holder', img: 'product-images/aroma-adaptor-2611.webp' },
  { code: '2612', mrp: 30, price: 21.60, name: 'Greeno Line Tester', img: 'product-images/aroma-tester-2612.webp' },
  { code: '2613', mrp: 34, price: 24.48, name: 'Saathi Line Tester', img: 'product-images/aroma-tester-2613.webp' },
  { code: '2614', mrp: 40, price: 28.80, name: 'Saathi Double Light Line Tester', img: 'product-images/aroma-tester-2614.webp' },
  { code: '2615', mrp: 42, price: 30.24, name: 'Pritam Line Tester', img: 'product-images/aroma-tester-2615.webp' },
  { code: '2616', mrp: 35, price: 25.20, name: '1 Way Bed Switch', img: 'product-images/aroma-bedswitch-2616.webp' },
  { code: '2617', mrp: 38, price: 27.36, name: 'Bell Push Bed Switch', img: 'product-images/aroma-bedswitch-2617.webp' },
  { code: '2618', mrp: 150, price: 108.00, name: 'Metal Clad Protected Plug', img: 'product-images/aroma-metalclad-2618.webp' },
  { code: '2619', mrp: 160, price: 115.20, name: 'Metal Clad Protected Socket', img: 'product-images/aroma-metalclad-2619.webp' },
];

console.log('\n=== VERIFYING PAGE 33 INDIVIDUAL PRODUCTS ===');
page33Data.forEach(item => {
  const p = products.find(prod => prod.code === item.code);
  if (!p) {
    console.error(`[ERROR] Missing product for code ${item.code}`);
    errors++;
    return;
  }
  
  if (p.originalPrice !== item.mrp) {
    console.error(`[ERROR] Code ${item.code} MRP is ${p.originalPrice}, expected ${item.mrp}`);
    errors++;
  }
  
  if (Math.abs(p.price - item.price) > 0.01) {
    console.error(`[ERROR] Code ${item.code} price is ${p.price}, expected ${item.price}`);
    errors++;
  }
  
  if (!p.name.includes(`[${item.code}]`)) {
    console.error(`[ERROR] Code ${item.code} name "${p.name}" missing code bracket`);
    errors++;
  }
  
  if (!p.images || p.images.length === 0 || !fs.existsSync(p.images[0])) {
    console.error(`[ERROR] Missing image file for ${item.code}: ${p.images ? p.images[0] : 'none'}`);
    errors++;
  } else {
    console.log(`[OK] Code ${item.code}: ${p.name} | MRP: ₹${item.mrp} -> ₹${p.price} (-28%) | Image: ${p.images[0]}`);
  }
});

console.log('\n=== VERIFYING COMBO PRODUCTS ===');
const comboTests = [
  { id: 'aroma-aero-international-conversion-plugs', expectedCode: '2599-2604' },
  { id: 'aroma-aero-adaptors-parallel-holders', expectedCode: '2605-2611' },
  { id: 'aroma-aero-electrical-line-testers', expectedCode: '2612-2615' },
  { id: 'aroma-aero-bed-switches', expectedCode: '2616-2617' },
  { id: 'aroma-aero-metal-clad-protected-plug-socket', expectedCode: '2618-2619' }
];

comboTests.forEach(test => {
  const combo = products.find(p => p.id === test.id);
  if (!combo) {
    console.error(`[ERROR] Combo product ${test.id} not found!`);
    errors++;
  } else if (combo.code !== test.expectedCode) {
    console.error(`[ERROR] Combo product ${test.id} code is "${combo.code}", expected "${test.expectedCode}"`);
    errors++;
  } else {
    console.log(`[OK] Combo ${test.id}: code = ${combo.code}`);
  }
});

console.log('\n=== VERIFYING LOCALES / TRANSLATIONS ===');
const localesContent = fs.readFileSync('js/data/locales.js', 'utf8');
page33Data.forEach(item => {
  const p = products.find(prod => prod.code === item.code);
  if (p) {
    const fullName = p.name;
    const hasBn = localesContent.includes(`"${fullName}":`);
    if (!hasBn) {
      console.error(`[ERROR] Translation missing for "${fullName}"`);
      errors++;
    } else {
      console.log(`[OK] Translation found for ${fullName}`);
    }
  }
});

if (errors === 0) {
  console.log('\n=========================================');
  console.log('PAGE 33 VERIFICATION COMPLETE: 0 ERRORS');
  console.log('=========================================\n');
} else {
  console.error(`\n=========================================`);
  console.error(`PAGE 33 VERIFICATION FAILED: ${errors} ERRORS`);
  console.error(`=========================================\n`);
  process.exit(1);
}
