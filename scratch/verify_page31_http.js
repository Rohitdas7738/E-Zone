const http = require('http');
const fs = require('fs');

const content = fs.readFileSync('js/data/products.js', 'utf8');
const match = content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
const products = eval(match[1]);

const p31Codes = ['2561', '2562', '2563', '2564', '2565', '2566', '2565A', '2566A', '2567', '2568', '2569', '2570', '2571', '2572', '2573', '2576', '2577', '2578', '2579', '2580', '2581', '2582'];

const p31Products = products.filter(p => p31Codes.includes(p.code));

console.log(`Checking HTTP status for ${p31Products.length} Page 31 images on http://localhost:3000/...`);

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
  for (const p of p31Products) {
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
    console.log(`\nALL ${p31Products.length} IMAGES RETURNED HTTP 200 OK!`);
  } else {
    console.error(`\n${failed} IMAGES FAILED HTTP CHECK`);
    process.exit(1);
  }
}

run();
