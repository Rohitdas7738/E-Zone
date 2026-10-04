const http = require('http');
const fs = require('fs');

console.log("=== 1. Verifying Products Database ===");
const code = fs.readFileSync('js/data/products.js', 'utf8');
const match = code.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
const prods = eval(match[1]);

const ropeIdx = prods.findIndex(p => p.id === 'jj-rope-light-25m');
const cobIdx = prods.findIndex(p => p.id === 'new-cob-light');

console.log(`Rope light index: ${ropeIdx}, COB light index: ${cobIdx}`);
if (ropeIdx === -1) {
    console.error("FAIL: jj-rope-light-25m not found in products.js");
    process.exit(1);
}
if (ropeIdx >= cobIdx) {
    console.error("FAIL: jj-rope-light-25m must be before new-cob-light");
    process.exit(1);
}

const p = prods[ropeIdx];
console.log("Product Name:", p.name);
console.log("Product Brand:", p.brand);
console.log("Variants in subVariantPrices:", Object.keys(p.subVariantPrices));
console.log("Variant images:", Object.keys(p.variantImages));

if (Object.keys(p.subVariantPrices).length !== 7) {
    console.error("FAIL: Exactly 7 variants expected, got", Object.keys(p.subVariantPrices).length);
    process.exit(1);
}

console.log("\n=== 2. Verifying DOC-20260821-WA0010.html ===");
const docHtml = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
const docRopePos = docHtml.indexOf('"id":"jj-rope-light-25m"');
const docCobPos = docHtml.indexOf('"id":"new-cob-light"');
console.log(`DOC HTML rope pos: ${docRopePos}, cob pos: ${docCobPos}`);
if (docRopePos === -1 || docRopePos >= docCobPos) {
    console.error("FAIL: jj-rope-light-25m not placed before new-cob-light in DOC HTML");
    process.exit(1);
}

console.log("\n=== 3. Testing HTTP Endpoints ===");
const urls = [
    '/product.html?id=jj-rope-light-25m',
    '/product-images/jj-rope-light-warm-white.webp',
    '/product-images/jj-rope-light-white.webp',
    '/product-images/jj-rope-light-blue.webp',
    '/product-images/jj-rope-light-green.webp',
    '/product-images/jj-rope-light-pink.webp',
    '/product-images/jj-rope-light-amber.webp',
    '/product-images/jj-rope-light-ice-blue.webp',
    '/product-images/jj-rope-light-25m.webp'
];

function check(u) {
    return new Promise((resolve) => {
        http.get(`http://localhost:3000${u}`, (res) => {
            console.log(`HTTP ${res.statusCode} -> ${u}`);
            resolve(res.statusCode === 200);
        }).on('error', (err) => {
            console.error(`ERROR -> ${u}: ${err.message}`);
            resolve(false);
        });
    });
}

async function run() {
    let ok = true;
    for (const u of urls) {
        const res = await check(u);
        if (!res) ok = false;
    }
    if (ok) {
        console.log("\nALL VERIFICATIONS PASSED!");
    } else {
        console.error("\nSOME TESTS FAILED");
        process.exit(1);
    }
}
run();
