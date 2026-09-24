const http = require('http');

const images = [
  'product-images/aroma-mcb-2733.webp',
  'product-images/aroma-mcb-2741.webp',
  'product-images/aroma-isolator-2749.webp',
  'product-images/aroma-isolator-2752.webp',
  'product-images/aroma-mcb-2740.webp',
  'product-images/aroma-mcb-2748.webp',
  'product-images/aroma-isolator-2751.webp',
  'product-images/aroma-isolator-2754.webp'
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
  console.log('Testing HTTP availability for Page 38 MCB & Isolator images...');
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
    console.log('\nAll sampled Page 38 image files returned HTTP 200 OK with valid bytes!');
  } else {
    console.error(`\n${failed} images failed HTTP check!`);
    process.exit(1);
  }
}

run();
