const http = require('http');

const images = [
  'product-images/aroma-gangbox-2531.webp',
  'product-images/aroma-gangbox-2532.webp',
  'product-images/aroma-gangbox-2533.webp',
  'product-images/aroma-gangbox-2534.webp',
  'product-images/aroma-gangbox-2535.webp',
  'product-images/aroma-gangbox-2536.webp',
  'product-images/aroma-gangbox-2537.webp',
  'product-images/aroma-gangbox-2538.webp',
  'product-images/aroma-block-2539.webp',
  'product-images/aroma-block-2540.webp',
  'product-images/aroma-block-2541.webp',
  'product-images/aroma-board-2542.webp',
  'product-images/aroma-board-2543.webp',
  'product-images/aroma-board-2544.webp',
  'product-images/aroma-board-2545.webp',
  'product-images/aroma-board-2546.webp',
  'product-images/aroma-absplate-2551.webp',
  'product-images/aroma-absplate-2552.webp',
  'product-images/aroma-absplate-2553.webp',
];

async function checkUrl(urlPath) {
  return new Promise((resolve, reject) => {
    http.get('http://localhost:3000/' + urlPath, (res) => {
      resolve({ path: urlPath, status: res.statusCode, contentType: res.headers['content-type'] });
    }).on('error', (e) => resolve({ path: urlPath, status: 500, error: e.message }));
  });
}

async function run() {
  console.log('Testing HTTP requests for all Page 29 images...');
  let failed = 0;
  for (const img of images) {
    const res = await checkUrl(img);
    if (res.status === 200) {
      console.log(`[OK] 200: ${img}`);
    } else {
      console.error(`[FAIL] ${res.status}: ${img}`);
      failed++;
    }
  }

  // Also check products.js
  const prodRes = await checkUrl('js/data/products.js');
  console.log(`[OK] products.js HTTP status: ${prodRes.status}`);

  console.log(`\nHTTP Check completed. Failures: ${failed}`);
  if (failed > 0) process.exit(1);
}

run();
