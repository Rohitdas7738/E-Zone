const fs = require('fs');

const code = fs.readFileSync('js/data/products.js', 'utf8').replace('const originalProducts', 'global.originalProducts');
eval(code);

let noImageCount = 0;
let withImageCount = 0;
const noImageProducts = [];

global.originalProducts.forEach(p => {
  const hasImg = p.image || (p.images && p.images.length > 0);
  if (!hasImg) {
    noImageCount++;
    if (noImageProducts.length < 10) noImageProducts.push(p);
  } else {
    withImageCount++;
  }
});

console.log(`Total products: ${global.originalProducts.length}`);
console.log(`With image: ${withImageCount}`);
console.log(`Without image: ${noImageCount}`);
console.log('Sample without image:');
noImageProducts.forEach(p => {
  console.log(`  ID: ${p.id} | Name: "${p.name}" | Emoji: "${p.emoji}" | Image: ${p.image} | Images: ${JSON.stringify(p.images)}`);
});
