const fs = require('fs');

const content = fs.readFileSync('js/data/products.js', 'utf8');
const match = content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
if (!match) {
    console.error('Failed to parse products.js');
    process.exit(1);
}

const products = eval(match[1]);
console.log('Total products in database:', products.length);

let errors = 0;

// Expected 26 products from Page 40
const p40_expected = [
    // Section 1
    { code: '2802', mrp: 720, price: 432.00, img: 'product-images/aroma-acbox-2802.webp' },
    
    // Section 2
    { code: '2804', mrp: 530, price: 318.00, img: 'product-images/aroma-db-heavy-2804.webp' },
    { code: '2805', mrp: 720, price: 432.00, img: 'product-images/aroma-db-heavy-2805.webp' },
    { code: '2806', mrp: 930, price: 558.00, img: 'product-images/aroma-db-heavy-2806.webp' },
    { code: '2807', mrp: 1220, price: 732.00, img: 'product-images/aroma-db-heavy-2807.webp' },
    
    // Section 3
    { code: '2808', mrp: 60, price: 36.00, img: 'product-images/aroma-db-enclosure-2808.webp' },
    { code: '2809', mrp: 90, price: 54.00, img: 'product-images/aroma-db-enclosure-2809.webp' },
    { code: '2808A', mrp: 60, price: 36.00, img: 'product-images/aroma-db-silverfoil-2808a.webp' },
    { code: '2809A', mrp: 90, price: 54.00, img: 'product-images/aroma-db-silverfoil-2809a.webp' },
    
    // Section 4
    { code: '2810', mrp: 650, price: 390.00, img: 'product-images/aroma-acmetal-2810.webp' },
    { code: '2811', mrp: 160, price: 96.00, img: 'product-images/aroma-mcbmetal-2811.webp' },
    { code: '2812', mrp: 160, price: 96.00, img: 'product-images/aroma-mcbmetal-2812.webp' },
    { code: '2813', mrp: 235, price: 141.00, img: 'product-images/aroma-mcbmetal-2813.webp' },
    { code: '2814', mrp: 235, price: 141.00, img: 'product-images/aroma-mcbmetal-2814.webp' },
    
    // Section 5
    { code: '2815', mrp: 345, price: 207.00, img: 'product-images/aroma-spn-singledoor-2815.webp' },
    { code: '2816', mrp: 400, price: 240.00, img: 'product-images/aroma-spn-singledoor-2816.webp' },
    { code: '2817', mrp: 475, price: 285.00, img: 'product-images/aroma-spn-singledoor-2817.webp' },
    { code: '2818', mrp: 540, price: 324.00, img: 'product-images/aroma-spn-singledoor-2818.webp' },
    { code: '2819', mrp: 610, price: 366.00, img: 'product-images/aroma-spn-singledoor-2819.webp' },
    { code: '2820', mrp: 720, price: 432.00, img: 'product-images/aroma-spn-singledoor-2820.webp' },
    
    // Section 6
    { code: '2821', mrp: 1000, price: 600.00, img: 'product-images/aroma-spn-doubledoor-2821.webp' },
    { code: '2822', mrp: 1170, price: 702.00, img: 'product-images/aroma-spn-doubledoor-2822.webp' },
    { code: '2823', mrp: 1250, price: 750.00, img: 'product-images/aroma-spn-doubledoor-2823.webp' },
    { code: '2824', mrp: 1400, price: 840.00, img: 'product-images/aroma-spn-doubledoor-2824.webp' },
    { code: '2825', mrp: 1560, price: 936.00, img: 'product-images/aroma-spn-doubledoor-2825.webp' },
    { code: '2826', mrp: 1800, price: 1080.00, img: 'product-images/aroma-spn-doubledoor-2826.webp' },
];

console.log('\n--- VERIFYING 26 PAGE 40 PRODUCTS (40% DISCOUNT) ---');
p40_expected.forEach((exp, idx) => {
    const p = products.find(prod => prod.code === exp.code);
    if (!p) {
        console.error(`[ERROR] Missing product for code ${exp.code}`);
        errors++;
        return;
    }
    if (p.originalPrice !== exp.mrp) {
        console.error(`[ERROR] MRP mismatch for ${exp.code}: expected ${exp.mrp}, got ${p.originalPrice}`);
        errors++;
    }
    if (Math.abs(p.price - exp.price) > 0.01) {
        console.error(`[ERROR] Price mismatch for ${exp.code}: expected ${exp.price}, got ${p.price}`);
        errors++;
    }
    if (!p.name.includes(`[${exp.code}]`)) {
        console.error(`[ERROR] Product ${exp.code} name "${p.name}" missing code in brackets`);
        errors++;
    }
    if (!p.images || p.images.length === 0 || !fs.existsSync(p.images[0])) {
        console.error(`[ERROR] Missing image for ${exp.code}: ${p.images ? p.images[0] : 'none'}`);
        errors++;
    }
    console.log(`[PASS] #${idx+1} [${exp.code}] ${p.name} | MRP: ₹${exp.mrp} -> ₹${exp.price} (-40%) | Image: ${p.images[0]}`);
});

// Verify 6 Combo Products
console.log('\n--- VERIFYING 6 PAGE 40 COMBO PRODUCTS ---');
const combosExpected = [
    { id: "aroma-surface-ac-box-mcb-socket", code: "2802" },
    { id: "aroma-heavy-mcb-distribution-box", code: "2804-2807" },
    { id: "aroma-modular-mcb-enclosure-box", code: "2808-2809A" },
    { id: "aroma-ac-metal-box-mcb-metal-boxes", code: "2810-2814" },
    { id: "aroma-spn-mcb-distribution-board-single-door", code: "2815-2820" },
    { id: "aroma-spn-mcb-distribution-board-double-door", code: "2821-2826" }
];

combosExpected.forEach(c => {
    const p = products.find(prod => prod.id === c.id);
    if (!p) {
        console.error(`[ERROR] Missing combo ${c.id}`);
        errors++;
        return;
    }
    if (p.code !== c.code) {
        console.error(`[ERROR] Combo ${c.id} code mismatch: expected ${c.code}, got ${p.code}`);
        errors++;
    }
    console.log(`[PASS] Combo [${p.code}] ${p.id} (₹${p.price})`);
});

// Verify Locales
console.log('\n--- VERIFYING LOCALES TRANSLATIONS ---');
const localesFile = fs.readFileSync('js/data/locales.js', 'utf8');
p40_expected.forEach(exp => {
    const p = products.find(prod => prod.code === exp.code);
    if (p) {
        if (!localesFile.includes(`"${p.name}":`)) {
            console.error(`[ERROR] Missing translations for "${p.name}"`);
            errors++;
        }
    }
});
console.log('All 26 product translations verified.');

if (products.length !== 1063) {
    console.error(`[ERROR] Total product count is ${products.length}, expected 1063`);
    errors++;
} else {
    console.log('Total products count verified: exactly 1063 products!');
}

if (errors === 0) {
    console.log('\n=============================================');
    console.log('PAGE 40 VERIFICATION COMPLETED WITH 0 ERRORS!');
    console.log('=============================================');
} else {
    console.error(`\nFAILED WITH ${errors} ERRORS`);
    process.exit(1);
}
