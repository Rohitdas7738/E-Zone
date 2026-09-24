const http = require('http');
const fs = require('fs');

const content = fs.readFileSync('js/data/products.js', 'utf8');
const match = content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
const products = eval(match[1]);

const p32Codes = ['2583', '2584', '2585', '2586', '2587', '2588', '2591', '2592', '2593', '2594', '2595', '2596', '2597', '2598'];

const p32Products = products.filter(p => p32Codes.includes(p.code));

console.log(`Checking HTTP status for ${p32Products.length} Page 32 images on http://localhost:3000/...`);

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
  for (const p of p32Products) {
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
    console.log(`\nALL ${p32Products.length} IMAGES RETURNED HTTP 200 OK!`);
  } else {
    console.error(`\n${failed} IMAGES FAILED HTTP CHECK`);
    process.exit(1);
  }
}

run();
