const fs = require('fs');
const http = require('http');

const content = fs.readFileSync('js/data/products.js', 'utf8');
const prods = eval(content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/)[1]);

const page6Expected = [
  { code: 'A1117', mrp: 78, price: 58.5, img: 'product-images/aroma-a1117.webp' },
  { code: 'A1118', mrp: 95, price: 71.25, img: 'product-images/aroma-a1118.webp' },
  { code: 'A1119', mrp: 95, price: 71.25, img: 'product-images/aroma-a1119.webp' },
  { code: 'A1120', mrp: 115, price: 86.25, img: 'product-images/aroma-a1120.webp' },
  { code: 'A1121', mrp: 105, price: 78.75, img: 'product-images/aroma-a1121.webp' },
  { code: 'A1122', mrp: 205, price: 153.75, img: 'product-images/aroma-a1122.webp' },
  { code: 'A1123', mrp: 52, price: 39, img: 'product-images/aroma-a1123.webp' },
  { code: 'A1123A', mrp: 52, price: 39, img: 'product-images/aroma-a1123a.webp' },
  { code: 'A1124A', mrp: 54, price: 40.5, img: 'product-images/aroma-a1124a.webp' },
  { code: 'A1125', mrp: 100, price: 75, img: 'product-images/aroma-a1125.webp' },
  { code: 'A1126', mrp: 116, price: 87, img: 'product-images/aroma-a1126.webp' },
  { code: 'A1127', mrp: 130, price: 97.5, img: 'product-images/aroma-a1127.webp' },
  { code: 'A1127A', mrp: 130, price: 97.5, img: 'product-images/aroma-a1127a.webp' },
  { code: 'A1128', mrp: 140, price: 105, img: 'product-images/aroma-a1128.webp' },
  { code: 'A1129', mrp: 165, price: 123.75, img: 'product-images/aroma-a1129.webp' },
  { code: 'A1130', mrp: 245, price: 183.75, img: 'product-images/aroma-a1130.webp' },
  { code: 'A1131', mrp: 185, price: 138.75, img: 'product-images/aroma-a1131.webp' },
  { code: 'A1132', mrp: 255, price: 191.25, img: 'product-images/aroma-a1132.webp' },
  { code: 'A1129A', mrp: 175, price: 131.25, img: 'product-images/aroma-a1129a.webp' },
  { code: 'A1130A', mrp: 255, price: 191.25, img: 'product-images/aroma-a1130a.webp' },
  { code: 'A1131A', mrp: 195, price: 146.25, img: 'product-images/aroma-a1131a.webp' },
  { code: 'A1132A', mrp: 265, price: 198.75, img: 'product-images/aroma-a1132a.webp' }
];

console.log('--- Checking 22 Page 06 Products in Database ---');
let allOk = true;

page6Expected.forEach(item => {
  const p = prods.find(x => x.code === item.code);
  if (!p) {
    console.error(`MISSING PRODUCT: ${item.code}`);
    allOk = false;
    return;
  }
  const fileExists = fs.existsSync(p.images[0]);
  const priceOk = p.price === item.price;
  const mrpOk = p.originalPrice === item.mrp;
  const codeInName = p.name.includes(`[${item.code}]`);
  
  if (!fileExists || !priceOk || !mrpOk || !codeInName) {
    console.error(`ISSUE with ${item.code}: exists=${fileExists}, priceOk=${priceOk} (${p.price} vs ${item.price}), mrpOk=${mrpOk}, codeInName=${codeInName}`);
    allOk = false;
  } else {
    console.log(`✓ ${item.code.padEnd(8)}: "${p.name}" | ₹${p.price} (MRP ₹${p.originalPrice}) | img: ${p.images[0]}`);
  }
});

if (allOk) {
  console.log('\nAll 22 Page 06 products verified successfully in products.js!');
}
