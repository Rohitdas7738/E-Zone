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

// Expected Page 29 products:
const p29_expected = [
  // MINI SURFACE GANG BOX
  { code: '2531', name: '1 WAY SURFACE GANG BOX', mrp: 28, price: 18.20, img: 'product-images/aroma-gangbox-2531.webp' },
  { code: '2532', name: '2 WAY SURFACE GANG BOX', mrp: 34, price: 22.10, img: 'product-images/aroma-gangbox-2532.webp' },
  { code: '2533', name: '3 WAY SURFACE GANG BOX', mrp: 40, price: 26.00, img: 'product-images/aroma-gangbox-2533.webp' },
  { code: '2534', name: '4 WAY SURFACE GANG BOX', mrp: 45, price: 29.25, img: 'product-images/aroma-gangbox-2534.webp' },
  { code: '2535', name: '5 WAY SURFACE GANG BOX', mrp: 55, price: 35.75, img: 'product-images/aroma-gangbox-2535.webp' },
  { code: '2536', name: '6 WAY SURFACE GANG BOX', mrp: 70, price: 45.50, img: 'product-images/aroma-gangbox-2536.webp' },
  { code: '2537', name: '7 WAY SURFACE GANG BOX', mrp: 80, price: 52.00, img: 'product-images/aroma-gangbox-2537.webp' },
  { code: '2538', name: '8 WAY SURFACE GANG BOX', mrp: 90, price: 58.50, img: 'product-images/aroma-gangbox-2538.webp' },
  // SQUARE BLOCK & CAMERA BOX
  { code: '2539', name: '4"x 4" SQUARE BLOCK WITH BRASS PART', mrp: 11, price: 7.15, img: 'product-images/aroma-block-2539.webp' },
  { code: '2540', name: '4"x 4" SQUARE BLOCK', mrp: 9, price: 5.85, img: 'product-images/aroma-block-2540.webp' },
  { code: '2541', name: '4"x 4" CAMERA BOX', mrp: 35, price: 22.75, img: 'product-images/aroma-block-2541.webp' },
  // CUTTING SWITCH BOARD (WHITE)
  { code: '2542', name: '4.5"x 4.5" CUTTING SWITCH BOARD', mrp: 63, price: 40.95, img: 'product-images/aroma-board-2542.webp' },
  { code: '2543', name: '4.5"x 7.5" CUTTING SWITCH BOARD', mrp: 92, price: 59.80, img: 'product-images/aroma-board-2543.webp' },
  { code: '2544', name: '6.5"x 8.5" CUTTING SWITCH BOARD', mrp: 130, price: 84.50, img: 'product-images/aroma-board-2544.webp' },
  { code: '2545', name: '8.5"x 10.5" CUTTING SWITCH BOARD', mrp: 170, price: 110.50, img: 'product-images/aroma-board-2545.webp' },
  { code: '2546', name: '10.5"x 12.5" CUTTING SWITCH BOARD', mrp: 250, price: 162.50, img: 'product-images/aroma-board-2546.webp' },
  // ABS PLATE SUITABLE FOR WOODEN BOXES
  { code: '2551', name: '4.5"x 4.5" ABS PLATE SUITABLE FOR WOODEN BOXES', mrp: 48, price: 31.20, img: 'product-images/aroma-absplate-2551.webp' },
  { code: '2552', name: '4.5"x 6.5" ABS PLATE SUITABLE FOR WOODEN BOXES', mrp: 60, price: 39.00, img: 'product-images/aroma-absplate-2552.webp' },
  { code: '2553', name: '4.5"x 7.5" ABS PLATE SUITABLE FOR WOODEN BOXES', mrp: 65, price: 42.25, img: 'product-images/aroma-absplate-2553.webp' },
];

console.log('=== VERIFYING INDIVIDUAL PRODUCTS ===');
p29_expected.forEach(exp => {
  const prod = products.find(p => p.code === exp.code);
  if (!prod) {
    console.error(`[ERROR] Missing product for code ${exp.code} (${exp.name})`);
    errors++;
    return;
  }

  // Check code in name
  if (!prod.name.includes(`[${exp.code}]`)) {
    console.error(`[ERROR] Product ${prod.id} name "${prod.name}" missing [${exp.code}]`);
    errors++;
  }

  // Check MRP
  if (prod.originalPrice !== exp.mrp) {
    console.error(`[ERROR] Product ${prod.id} MRP mismatch: got ${prod.originalPrice}, expected ${exp.mrp}`);
    errors++;
  }

  // Check Price (35% discount)
  if (prod.price !== exp.price) {
    console.error(`[ERROR] Product ${prod.id} Price mismatch: got ${prod.price}, expected ${exp.price}`);
    errors++;
  }

  // Check Image
  const imgPath = prod.images && prod.images[0];
  if (!imgPath) {
    console.error(`[ERROR] Product ${prod.id} missing image`);
    errors++;
  } else if (!fs.existsSync(imgPath)) {
    console.error(`[ERROR] Product ${prod.id} image not found on disk: ${imgPath}`);
    errors++;
  } else {
    const size = fs.statSync(imgPath).size;
    if (size < 1000) {
      console.error(`[ERROR] Product ${prod.id} image too small (${size} bytes): ${imgPath}`);
      errors++;
    }
  }

  console.log(`[OK] Code ${exp.code}: ${prod.name} | MRP: ₹${prod.originalPrice} -> ₹${prod.price} (-35%) | Image: ${imgPath}`);
});

console.log('\n=== VERIFYING COMBO PRODUCTS ===');
const comboExpected = [
  { id: 'aroma-aero-mini-surface-gang-box', code: '2531-2538' },
  { id: 'aroma-aero-square-block-camera-box', code: '2539-2541' },
  { id: 'aroma-aero-cutting-switch-board', code: '2542-2546' },
  { id: 'aroma-aero-abs-plates-wooden-boxes', code: '2551-2553' },
];

comboExpected.forEach(cmb => {
  const prod = products.find(p => p.id === cmb.id);
  if (!prod) {
    console.error(`[ERROR] Missing combo product ${cmb.id}`);
    errors++;
  } else if (prod.code !== cmb.code) {
    console.error(`[ERROR] Combo product ${cmb.id} code mismatch: got ${prod.code}, expected ${cmb.code}`);
    errors++;
  } else {
    console.log(`[OK] Combo ${cmb.id}: code = ${prod.code}`);
  }
});

console.log('\n=== VERIFYING LOCALES / TRANSLATIONS ===');
const localesContent = fs.readFileSync('js/data/locales.js', 'utf8');
p29_expected.forEach(exp => {
  const prod = products.find(p => p.code === exp.code);
  if (prod) {
    const escapedName = prod.name.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    if (!localesContent.includes(`"${escapedName}"`)) {
      console.error(`[ERROR] locales.js missing translation for: ${prod.name}`);
      errors++;
    } else {
      console.log(`[OK] Translation found for ${prod.name}`);
    }
  }
});

console.log('\n=========================================');
console.log(`PAGE 29 VERIFICATION COMPLETE: ${errors} ERRORS`);
console.log('=========================================');
if (errors > 0) process.exit(1);
