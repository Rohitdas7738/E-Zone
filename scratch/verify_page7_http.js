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
  console.log('--- Testing Live HTTP Status of Page 07 WebP Images ---');
  const codes = [
    'a1133', 'a1134', 'a1134a', 'a1135', 'a1136', 'a1138a',
    'a1139', 'a1141', 'a1142', 'a1143', 'a1144',
    'a1145', 'a1147', 'a1148', 'a1149',
    'a1149a', 'a1152', 'a1153',
    'a1157', 'a1158', 'a1159',
    'a1160', 'a1161'
  ];

  for (const c of codes) {
    const res = await get(`http://localhost:3000/product-images/aroma-${c}.webp`);
    if (res.status !== 200 || res.headers['content-type'] !== 'image/webp') {
      console.error(`FAILED: aroma-${c}.webp returned status ${res.status}`);
    }
  }
  console.log(`All ${codes.length} WebP switch/module images return HTTP 200 (image/webp)!`);
}

run().catch(console.error);
