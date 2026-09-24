const http = require('http');
const fs = require('fs');

const content = fs.readFileSync('js/data/products.js', 'utf8');
const match = content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
const products = eval(match[1]);

const p33Codes = ['2599', '2600', '2601', '2602', '2603', '2604', '2605', '2609', '2610', '2611', '2612', '2613', '2614', '2615', '2616', '2617', '2618', '2619'];

const p33Products = products.filter(p => p33Codes.includes(p.code));

console.log(`Checking HTTP status for ${p33Products.length} Page 33 images on http://localhost:3000/...`);

async function checkUrl(url) {
  return new Promise((resolve) => {
    http.get(url, (res) => {
      resolve({ status: res.statusCode, headers: res.headers });
    }).on('error', (err) => {
      resolve({ status: 500, error: err.message });
    });
  });
}

async function run() {
  let failed = 0;
  for (const p of p33Products) {
    const imgPath = p.images[0].replace(/\\/g, '/');
    const url = `http://localhost:3000/${imgPath}`;
    const res = await checkUrl(url);
    if (res.status === 200) {
      console.log(`[HTTP 200] [${p.code}] ${imgPath}`);
    } else {
      console.error(`[HTTP ${res.status}] [${p.code}] ${imgPath}`);
      failed++;
    }
  }
  if (failed === 0) {
    console.log(`\nALL ${p33Products.length} IMAGES RETURNED HTTP 200 OK!`);
  } else {
    console.error(`\n${failed} IMAGES FAILED HTTP CHECK`);
    process.exit(1);
  }
}

run();
