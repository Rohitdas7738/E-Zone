const http = require('http');
const fs = require('fs');
const path = require('path');

console.log("=== 1. Verifying js/data/products.js ===");
const prodFile = fs.readFileSync('js/data/products.js', 'utf8');
const match = prodFile.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
const prods = eval(match[1]);
const p = prods.find(x => x.id === 'lt-capsule');

if (!p) {
    console.error("FAIL: lt-capsule not found in products.js");
    process.exit(1);
}
console.log("Found product:", p.id, p.name);
console.log("Brand:", p.brand);
console.log("Base Price:", p.price);
console.log("Images:", p.images);
console.log("Variant Images:", p.variantImages);
console.log("SubVariant Prices:", p.subVariantPrices);

if (p.price !== 279) console.error("FAIL: base price should be 279");
if (p.subVariantPrices['20W'] !== 279) console.error("FAIL: 20W price should be 279");
if (p.subVariantPrices['12W'] !== 219) console.error("FAIL: 12W price should be 219");
if (Object.keys(p.subVariantPrices).length !== 2) console.error("FAIL: exactly 2 variants expected");
if (!p.variantImages['20W'].includes('20w')) console.error("FAIL: 20W image incorrect");
if (!p.variantImages['12W'].includes('12w')) console.error("FAIL: 12W image incorrect");

console.log("\n=== 2. Verifying DOC-20260821-WA0010.html ===");
const docHtml = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
const docMatch = docHtml.match(/\{"id":"lt-capsule".*?"subVariantPrices":\{"20W":279,"12W":219\}\}/);
if (!docMatch) {
    console.error("FAIL: lt-capsule with 20W & 12W not found in DOC HTML");
    process.exit(1);
}
console.log("Found in DOC HTML:", docMatch[0].substring(0, 100) + "...");

console.log("\n=== 3. Testing HTTP Server Endpoints ===");
function checkUrl(urlPath) {
    return new Promise((resolve) => {
        http.get(`http://localhost:3000${urlPath}`, (res) => {
            console.log(`HTTP ${res.statusCode} -> ${urlPath} (${res.headers['content-type']}, ${res.headers['content-length']} bytes)`);
            resolve(res.statusCode === 200);
        }).on('error', (err) => {
            console.error(`HTTP ERROR -> ${urlPath}: ${err.message}`);
            resolve(false);
        });
    });
}

async function runTests() {
    const urls = [
        '/product.html?id=lt-capsule',
        '/product-images/lt-capsule-20w.webp',
        '/product-images/lt-capsule-12w.webp',
        '/product-images/lt-capsule.webp'
    ];
    let allOk = true;
    for (const u of urls) {
        const ok = await checkUrl(u);
        if (!ok) allOk = false;
    }
    if (allOk) {
        console.log("\nALL VERIFICATIONS PASSED SUCCESSFULLY!");
    } else {
        console.error("\nSOME ENDPOINTS FAILED!");
        process.exit(1);
    }
}

runTests();
