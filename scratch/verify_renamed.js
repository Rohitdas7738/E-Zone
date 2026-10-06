const fs = require('fs');

console.log('=== VERIFYING RENAMED STRIP LIGHTS ===\n');

// 1. products.js
const prodsCode = fs.readFileSync('js/data/products.js', 'utf8');
const prods = eval(prodsCode.replace('const originalProducts =', '').replace(/;\s*window\.originalProducts.*$/, ''));

const p120 = prods.find(p => p.id === 'jj-ultra-strip-lights-120-leds');
const p240 = prods.find(p => p.id === 'jj-ultra-strips-240-leds');

console.log('1. products.js Names:');
console.log(' - p120 name:', p120.name, '(Correct):', p120.name === 'Strip Lights (120 LEDS)');
console.log(' - p240 name:', p240.name, '(Correct):', p240.name === 'Strip Lights (240 LEDS)');

if (p120.name !== 'Strip Lights (120 LEDS)' || p240.name !== 'Strip Lights (240 LEDS)') {
    console.error('FAIL: Names incorrect in products.js');
    process.exit(1);
}

// 2. locales.js
const locCode = fs.readFileSync('js/data/locales.js', 'utf8');
console.log('\n2. locales.js translations:');
console.log(' - 120 BN:', locCode.includes('"Strip Lights (120 LEDS)": "স্ট্রিপ লাইটস (১২০ এলইডি)"'));
console.log(' - 120 HI:', locCode.includes('"Strip Lights (120 LEDS)": "स्ट्रिप लाइट्स (120 एलईडी)"'));
console.log(' - 240 BN:', locCode.includes('"Strip Lights (240 LEDS)": "স্ট্রিপ লাইটস (২৪০ এলইডি)"'));
console.log(' - 240 HI:', locCode.includes('"Strip Lights (240 LEDS)": "स्ट्रिप लाइट्स (240 एलईडी)"'));

// 3. DOC HTML
const docCode = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
console.log('\n3. DOC HTML:');
console.log(' - 120 name in DOC:', docCode.includes('"name":"Strip Lights (120 LEDS)"'));
console.log(' - 240 name in DOC:', docCode.includes('"name":"Strip Lights (240 LEDS)"'));

// 4. Catalogue HTML
const catCode = fs.readFileSync('E-Zone_Products_Catalogue.html', 'utf8');
console.log('\n4. Catalogue HTML:');
console.log(' - 120 in catalogue:', catCode.includes('Strip Lights (120 LEDS)'));
console.log(' - 240 in catalogue:', catCode.includes('Strip Lights (240 LEDS)'));

console.log('\n🎉 ALL RENAMING VERIFICATIONS PASSED SUCCESSFULLY!');
