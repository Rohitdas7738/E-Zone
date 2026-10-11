const fs = require('fs');

// Simple test by evaluating in a wrapped function
const productsCode = fs.readFileSync('js/data/products.js', 'utf8');
const fn = new Function(productsCode + '\nreturn typeof products !== "undefined" ? products : originalProducts;');
const products = fn();

const productHtml = fs.readFileSync('product.html', 'utf8');
const scriptMatch = productHtml.match(/function getPairedDriverConfig[\s\S]*?return null;\s*\}/);

if (scriptMatch) {
    const code = scriptMatch[0];
    const testFn = new Function('products', 'isStripLightProduct', 'isRopeLightProduct', 'isRgbRopeLightProduct', 'isStandardRopeLightProduct', 'isRgbStripLightProduct', 'isStandardStripLightProduct', `${code}\nreturn getPairedDriverConfig;`);
    
    const getPairedDriverConfig = testFn(
        products,
        (p) => p && (p.category === 'Strip Lights' || (p.name && p.name.toLowerCase().includes('strip light'))),
        (p) => p && (p.category === 'Rope Lights' || (p.name && p.name.toLowerCase().includes('rope light'))),
        (p) => p && p.id === 'jj-rope-60leds-50m',
        (p) => p && (p.id === 'jj-rope-light-25m' || p.id === 'jj-rope-light-50m'),
        (p) => p && p.id === 'jj-strip-light-rgb-25m',
        (p) => p && (p.id === 'jj-ultra-strip-lights-120-leds' || p.id === 'jj-ultra-strip-lights-240-leds')
    );

    const testIds = [
        'jj-rope-light-25m',
        'jj-rope-60leds-50m',
        'jj-ultra-strip-lights-120-leds',
        'jj-strip-light-rgb-25m'
    ];

    testIds.forEach(id => {
        const prod = products.find(p => p.id === id);
        const cfg = getPairedDriverConfig(prod);
        console.log(`Product: ${id}`);
        if (cfg) {
            console.log(`  -> Pair Type: ${cfg.type}`);
            console.log(`  -> Driver Name: ${cfg.driverName}`);
            console.log(`  -> Default Variant: ${cfg.defaultVariant}`);
            console.log(`  -> Badge Class: ${cfg.badgeClass}`);
            console.log(`  -> Safe Tag: ${cfg.safeTagHtml}`);
        } else {
            console.log('  -> No pairing config found');
        }
    });
}
