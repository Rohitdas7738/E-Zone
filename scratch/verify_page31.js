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

// Expected Page 31 products (32% discount: price = Math.round(mrp * 0.68 * 100) / 100)
const p31_expected = [
  // 2 PIN TOP
  { code: '2561', name: '2 PIN TOP (PC)', mrp: 20, price: 13.60, img: 'product-images/aroma-plug-2561.webp' },
  { code: '2562', name: 'MALE FEMALE (PC)', mrp: 40, price: 27.20, img: 'product-images/aroma-plug-2562.webp' },
  { code: '2563', name: 'FANCY 2 PIN TOP', mrp: 21, price: 14.28, img: 'product-images/aroma-plug-2563.webp' },
  { code: '2564', name: 'FANCY MALE FEMALE', mrp: 42, price: 28.56, img: 'product-images/aroma-plug-2564.webp' },
  // MALE FEMALE / PENDENT HOLDERS
  { code: '2565', name: '2 PIN TOP', mrp: 19, price: 12.92, img: 'product-images/aroma-plug-2565.webp' },
  { code: '2566', name: 'MALE FEMALE', mrp: 38, price: 25.84, img: 'product-images/aroma-plug-2566.webp' },
  { code: '2565A', name: '2 PIN TOP (HEAVY)', mrp: 30, price: 20.40, img: 'product-images/aroma-plug-2565a.webp' },
  { code: '2566A', name: 'MALE FEMALE (HEAVY)', mrp: 60, price: 40.80, img: 'product-images/aroma-plug-2566a.webp' },
  { code: '2567', name: 'PC WHITE PENDENT HOLDER (RING)', mrp: 25, price: 17.00, img: 'product-images/aroma-holder-2567.webp' },
  { code: '2568', name: 'PC BLACK PENDENT HOLDER (RING)', mrp: 25, price: 17.00, img: 'product-images/aroma-holder-2568.webp' },
  // PENDENT HOLDERS
  { code: '2569', name: 'SKIRT PENDENT HOLDER (WHITE)', mrp: 30, price: 20.40, img: 'product-images/aroma-holder-2569.webp' },
  // LAMP HOLDER (RING & AEXO)
  { code: '2570', name: 'ANGLE HOLDER (RING)', mrp: 35, price: 23.80, img: 'product-images/aroma-holder-2570.webp' },
  { code: '2571', name: 'BATTEN HOLDER (RING)', mrp: 35, price: 23.80, img: 'product-images/aroma-holder-2571.webp' },
  { code: '2572', name: 'AEXO ANGLE HOLDER (RING)', mrp: 35, price: 23.80, img: 'product-images/aroma-holder-2572.webp' },
  { code: '2573', name: 'AEXO BATTEN HOLDER (RING)', mrp: 35, price: 23.80, img: 'product-images/aroma-holder-2573.webp' },
  // LAMP HOLDER (ORANGE & 4.5"x4.5")
  { code: '2576', name: 'ORANGE ANGLE HOLDER', mrp: 45, price: 30.60, img: 'product-images/aroma-holder-2576.webp' },
  { code: '2577', name: 'ORANGE BATTEN HOLDER', mrp: 45, price: 30.60, img: 'product-images/aroma-holder-2577.webp' },
  { code: '2578', name: '4.5"x 4.5" ANGLE HOLDER', mrp: 80, price: 54.40, img: 'product-images/aroma-holder-2578.webp' },
  { code: '2579', name: '4.5"x 4.5" BATTEN HOLDER', mrp: 80, price: 54.40, img: 'product-images/aroma-holder-2579.webp' },
  // MODULAR LAMP HOLDER
  { code: '2580', name: 'MODULAR ANGLE HOLDER', mrp: 80, price: 54.40, img: 'product-images/aroma-holder-2580.webp' },
  { code: '2581', name: 'MODULAR BATTEN HOLDER', mrp: 80, price: 54.40, img: 'product-images/aroma-holder-2581.webp' },
  { code: '2582', name: 'MODULAR CEILING ROSE', mrp: 70, price: 47.60, img: 'product-images/aroma-holder-2582.webp' },
];

console.log('=== VERIFYING PAGE 31 INDIVIDUAL PRODUCTS ===');
p31_expected.forEach(exp => {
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

  // Check Price (32% discount)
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

  console.log(`[OK] Code ${exp.code}: ${prod.name} | MRP: ₹${prod.originalPrice} -> ₹${prod.price} (-32%) | Image: ${imgPath}`);
});

console.log('\n=== VERIFYING COMBO PRODUCTS ===');
const comboExpected = [
  { id: 'aroma-aero-2pin-tops-male-female', code: '2561-2566A' },
  { id: 'aroma-aero-pendent-lamp-holders', code: '2567-2569' },
  { id: 'aroma-aero-angle-batten-lamp-holders', code: '2570-2573' },
  { id: 'aroma-aero-designer-plate-lamp-holders', code: '2576-2579' },
  { id: 'aroma-aero-modular-lamp-holders-ceiling-rose', code: '2580-2582' },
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
p31_expected.forEach(exp => {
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
console.log(`PAGE 31 VERIFICATION COMPLETE: ${errors} ERRORS`);
console.log('=========================================');
if (errors > 0) process.exit(1);
