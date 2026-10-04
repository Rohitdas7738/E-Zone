const fs = require('fs');

const prodCode = fs.readFileSync('js/data/products.js', 'utf8');
const match = prodCode.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
const prods = eval(match[1]);
const rope = prods.find(p => p.id === 'jj-rope-light-25m');
console.log('Rope light price:', rope.price);
console.log('Rope light subVariantPrices:', rope.subVariantPrices);

if (rope.price !== 800) {
    console.error("FAIL: Base price is not 800!");
    process.exit(1);
}

for (const [v, pr] of Object.entries(rope.subVariantPrices)) {
    if (pr !== 800) {
        console.error(`FAIL: Variant ${v} price is not 800!`);
        process.exit(1);
    }
}

const docHtml = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
if (!docHtml.includes('{"id":"jj-rope-light-25m","name":"Rope Light (120 LEDS) 25 METER","category":"lights and decoratives light","brand":"JJ Ultra","price":800')) {
    console.error("FAIL: DOC HTML not updated with price 800!");
    process.exit(1);
}

console.log("ALL PRICE 800 VERIFICATIONS PASSED!");
