const http = require('http');

const images = [
  'product-images/aroma-plate-2620.webp',
  'product-images/aroma-plate-2621.webp',
  'product-images/aroma-plate-2622.webp',
  'product-images/aroma-tape-2623.webp',
  'product-images/aroma-bell-2624.webp',
  'product-images/aroma-bell-2625.webp',
  'product-images/aroma-bell-2626.webp',
  'product-images/aroma-bell-2627.webp',
  'product-images/aroma-bell-2628.webp',
  'product-images/aroma-bell-2628a.webp',
  'product-images/aroma-bell-2629.webp',
  'product-images/aroma-bell-2630.webp',
  'product-images/aroma-bell-2631.webp',
  'product-images/aroma-flex-2632.webp',
  'product-images/aroma-flex-2635.webp',
  'product-images/aroma-flex-2636.webp',
  'product-images/aroma-flex-2638.webp',
  'product-images/aroma-flex-2641.webp',
  'product-images/aroma-strip-2647.webp',
  'product-images/aroma-strip-2650.webp'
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
  console.log('Testing HTTP availability for Page 34 images...');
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
    console.log('\nAll 20 Page 34 image files returned HTTP 200 OK with valid bytes!');
  } else {
    console.error(`\n${failed} images failed HTTP check!`);
    process.exit(1);
  }
}

run();
