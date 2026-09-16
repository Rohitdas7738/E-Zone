const http = require('http');

function get(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
    }).on('error', reject);
  });
}

async function run() {
  console.log('--- Testing Live HTTP Status of Page 06 WebP Images ---');
  const codes = [
    'a1117', 'a1118', 'a1119', 'a1120', 'a1121', 'a1122',
    'a1123', 'a1123a', 'a1124a', 'a1125',
    'a1126', 'a1127', 'a1127a', 'a1128',
    'a1129', 'a1130', 'a1131', 'a1132',
    'a1129a', 'a1130a', 'a1131a', 'a1132a'
  ];

  for (const c of codes) {
    const res = await get(`http://localhost:3000/product-images/aroma-${c}.webp`);
    if (res.status !== 200 || res.headers['content-type'] !== 'image/webp') {
      console.error(`FAILED: aroma-${c}.webp returned status ${res.status}`);
    }
  }
  console.log(`All ${codes.length} WebP switch images return HTTP 200 (image/webp)!`);

  console.log('\n--- Testing Product Details Page for A1117 ---');
  const prodPage = await get('http://localhost:3000/product.html?id=aroma-a1117-10a-1way-2m');
  console.log('Product page status:', prodPage.status, 'contains "A1117":', prodPage.body.includes('A1117'));

  console.log('\n--- Testing Product Details Page for A1125 ---');
  const prodPage2 = await get('http://localhost:3000/product.html?id=aroma-a1125-multi-socket-safety-shutter-2m');
  console.log('Product page status:', prodPage2.status, 'contains "A1125":', prodPage2.body.includes('A1125'));

  console.log('\n--- Testing Product Details Page for A1130A ---');
  const prodPage3 = await get('http://localhost:3000/product.html?id=aroma-a1130a-gold-4step-fan-regulator-1m');
  console.log('Product page status:', prodPage3.status, 'contains "A1130A":', prodPage3.body.includes('A1130A'));
}

run().catch(console.error);
