const http = require('http');

const images = [
  'product-images/aroma-mcb-2703.webp',
  'product-images/aroma-mcb-2709.webp',
  'product-images/aroma-mcb-2717.webp',
  'product-images/aroma-mcb-2725.webp',
  'product-images/aroma-mcb-2701.webp',
  'product-images/aroma-mcb-2708.webp',
  'product-images/aroma-mcb-2716.webp',
  'product-images/aroma-mcb-2724.webp',
  'product-images/aroma-mcb-2732.webp'
];

async function checkImage(img) {
  return new Promise((resolve) => {
    http.get(`http://localhost:3000/${img}`, (res) => {
      let dataLen = 0;
      res.on('data', chunk => dataLen += chunk.length);
      res.on('end', () => {
        resolve({ img, statusCode: res.statusCode, length: dataLen });
      });
    }).on('error', (err) => {
      resolve({ img, error: err.message });
    });
  });
}

async function run() {
  console.log('Testing HTTP availability for Page 37 MCB images...');
  let failed = 0;
  for (const img of images) {
    const res = await checkImage(img);
    if (res.statusCode === 200 && res.length > 0) {
      console.log(`[HTTP 200 OK] ${res.img} (${res.length} bytes)`);
    } else {
      console.error(`[FAILED] ${res.img}:`, res);
      failed++;
    }
  }
  if (failed === 0) {
    console.log('\nAll sampled Page 37 MCB image files returned HTTP 200 OK with valid bytes!');
  } else {
    console.error(`\n${failed} images failed HTTP check!`);
    process.exit(1);
  }
}

run();
