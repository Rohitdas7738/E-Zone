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

// Page 32 Expected Products (28% off MRP)
const page32Data = [
  { code: '2583', mrp: 30, price: 21.60, name: 'Pilot Ceiling Rose', img: 'product-images/aroma-rose-2583.webp' },
  { code: '2584', mrp: 40, price: 28.80, name: 'Jumbo Ceiling Rose', img: 'product-images/aroma-rose-2584.webp' },
  { code: '2585', mrp: 60, price: 43.20, name: 'Urea 6 Amp. 3 Pin Top', img: 'product-images/aroma-plug-2585.webp' },
  { code: '2586', mrp: 100, price: 72.00, name: 'Urea 16 Amp. 3 Pin Top', img: 'product-images/aroma-plug-2586.webp' },
  { code: '2587', mrp: 60, price: 43.20, name: 'Orange 6 Amp. 3 Pin Top', img: 'product-images/aroma-plug-2587.webp' },
  { code: '2588', mrp: 100, price: 72.00, name: 'Orange 16 Amp. 3 Pin Top', img: 'product-images/aroma-plug-2588.webp' },
  { code: '2591', mrp: 52, price: 37.44, name: '6 Amp. Mini Conversion Plug', img: 'product-images/aroma-multi-2591.webp' },
  { code: '2592', mrp: 78, price: 56.16, name: '6 to 16 Amp. 3 Pin Multi Plug', img: 'product-images/aroma-multi-2592.webp' },
  { code: '2593', mrp: 67, price: 48.24, name: '6 Amp. 3 Pin Multi Plug', img: 'product-images/aroma-multi-2593.webp' },
  { code: '2594', mrp: 70, price: 50.40, name: '6 Amp. 3 Pin Conv. Multi Plug with 5 Way', img: 'product-images/aroma-multi-2594.webp' },
  { code: '2595', mrp: 45, price: 32.40, name: '2 Pin Conversion Multi Plug', img: 'product-images/aroma-multi-2595.webp' },
  { code: '2596', mrp: 70, price: 50.40, name: '6 Amp. 3 Pin Multi Plug', img: 'product-images/aroma-multi-2596.webp' },
  { code: '2597', mrp: 80, price: 57.60, name: '3 Pin Travel Uni. Multi Plug', img: 'product-images/aroma-multi-2597.webp' },
  { code: '2598', mrp: 89, price: 64.08, name: '3 Pin Travel Uni. Multi Plug with Indicator', img: 'product-images/aroma-multi-2598.webp' }
];

console.log('\n=== VERIFYING PAGE 32 INDIVIDUAL PRODUCTS ===');
page32Data.forEach(item => {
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
  { id: 'aroma-ceiling-rose-pilot-jumbo', expectedCode: '2583-2584' },
  { id: 'aroma-3pin-tops-urea-orange', expectedCode: '2585-2588' },
  { id: 'aroma-multi-conversion-plugs', expectedCode: '2591-2596' },
  { id: 'aroma-universal-travel-multi-plugs', expectedCode: '2597-2598' }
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
page32Data.forEach(item => {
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
  console.log('PAGE 32 VERIFICATION COMPLETE: 0 ERRORS');
  console.log('=========================================\n');
} else {
  console.error(`\n=========================================`);
  console.error(`PAGE 32 VERIFICATION FAILED: ${errors} ERRORS`);
  console.error(`=========================================\n`);
  process.exit(1);
}
