const fs = require('fs');

console.log("=== 1. Checking js/data/products.js ===");
const pjs = fs.readFileSync('js/data/products.js', 'utf8');
const products = Function(pjs + '; return originalProducts;')();
const prod = products.find(p => p.id === 'jj-metal-concealed-profile-17mm-2m');

if (!prod) {
    console.error("FAIL: Product not found in products.js");
    process.exit(1);
}

console.log("Found product:", prod.name);
console.log("Brand:", prod.brand);
console.log("Category:", prod.category);
console.log("Base Price:", prod.price);
console.log("SubVariants:", prod.subVariantPrices);
console.log("Images count:", prod.images.length);
console.log("VariantImages:", prod.variantImages);

prod.images.forEach(img => {
    if (fs.existsSync(img)) {
        console.log(`  OK: ${img} (${fs.statSync(img).size} bytes)`);
    } else {
        console.error(`  FAIL: Missing ${img}`);
        process.exit(1);
    }
});

console.log("=== 2. Checking js/data/config.js ===");
const cfg = fs.readFileSync('js/data/config.js', 'utf8');
if (!cfg.includes('"jj-metal-concealed-profile-17mm-2m"')) {
    console.error("FAIL: Missing in config.js");
    process.exit(1);
}
console.log("OK: Found in config.js");

console.log("=== 3. Checking js/data/locales.js ===");
const loc = fs.readFileSync('js/data/locales.js', 'utf8');
if (!loc.includes('"Metal Concealed Profile 17MM (With End Cap and Clip) 2 Meter"')) {
    console.error("FAIL: Missing in locales.js");
    process.exit(1);
}
console.log("OK: Found in locales.js");

console.log("=== 4. Checking DOC-20260821-WA0010.html ===");
const doc = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
if (!doc.includes('"jj-metal-concealed-profile-17mm-2m"')) {
    console.error("FAIL: Missing in DOC-20260821-WA0010.html");
    process.exit(1);
}
console.log("OK: Found in DOC-20260821-WA0010.html");

console.log("=== 5. Checking E-Zone_Products_Catalogue.html ===");
const cat = fs.readFileSync('E-Zone_Products_Catalogue.html', 'utf8');
if (!cat.includes('jj-metal-concealed-profile-17mm-2m')) {
    console.error("FAIL: Missing in E-Zone_Products_Catalogue.html");
    process.exit(1);
}
console.log("OK: Found in E-Zone_Products_Catalogue.html");

console.log("=== 6. Checking js/modules/search.js ===");
const sjs = fs.readFileSync('js/modules/search.js', 'utf8');
if (!sjs.includes("'metal concealed profile':")) {
    console.error("FAIL: Missing in search.js");
    process.exit(1);
}
console.log("OK: Found in search.js");

console.log("\nALL VERIFICATIONS PASSED!");
