const fs = require('fs');

const content = fs.readFileSync('js/data/products.js', 'utf8');
const prods = eval(content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/)[1]);

const page7Expected = [
  { code: 'A1133', mrp: 16, price: 12, img: 'product-images/aroma-a1133.webp' },
  { code: 'A1134', mrp: 56, price: 42, img: 'product-images/aroma-a1134.webp' },
  { code: 'A1134A', mrp: 60, price: 45, img: 'product-images/aroma-a1134a.webp' },
  { code: 'A1135', mrp: 62, price: 46.5, img: 'product-images/aroma-a1135.webp' },
  { code: 'A1136', mrp: 72, price: 54, img: 'product-images/aroma-a1136.webp' },
  { code: 'A1138A', mrp: 520, price: 390, img: 'product-images/aroma-a1138a.webp' },
  { code: 'A1139', mrp: 105, price: 78.75, img: 'product-images/aroma-a1139.webp' },
  { code: 'A1141', mrp: 160, price: 120, img: 'product-images/aroma-a1141.webp' },
  { code: 'A1142', mrp: 180, price: 135, img: 'product-images/aroma-a1142.webp' },
  { code: 'A1143', mrp: 180, price: 135, img: 'product-images/aroma-a1143.webp' },
  { code: 'A1144', mrp: 170, price: 127.5, img: 'product-images/aroma-a1144.webp' },
  { code: 'A1145', mrp: 140, price: 105, img: 'product-images/aroma-a1145.webp' },
  { code: 'A1147', mrp: 350, price: 262.5, img: 'product-images/aroma-a1147.webp' },
  { code: 'A1148', mrp: 185, price: 138.75, img: 'product-images/aroma-a1148.webp' },
  { code: 'A1149', mrp: 410, price: 307.5, img: 'product-images/aroma-a1149.webp' },
  { code: 'A1149A', mrp: 310, price: 232.5, img: 'product-images/aroma-a1149a.webp' },
  { code: 'A1152', mrp: 150, price: 112.5, img: 'product-images/aroma-a1152.webp' },
  { code: 'A1153', mrp: 204, price: 153, img: 'product-images/aroma-a1153.webp' },
  { code: 'A1157', mrp: 350, price: 262.5, img: 'product-images/aroma-a1157.webp' },
  { code: 'A1158', mrp: 340, price: 255, img: 'product-images/aroma-a1158.webp' },
  { code: 'A1159', mrp: 352, price: 264, img: 'product-images/aroma-a1159.webp' },
  { code: 'A1160', mrp: 50, price: 37.5, img: 'product-images/aroma-a1160.webp' },
  { code: 'A1161', mrp: 50, price: 37.5, img: 'product-images/aroma-a1161.webp' }
];

console.log('--- Checking 23 Page 07 Products in Database ---');
let allOk = true;

page7Expected.forEach(item => {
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
  console.log('\nAll 23 Page 07 products verified successfully in products.js!');
}
