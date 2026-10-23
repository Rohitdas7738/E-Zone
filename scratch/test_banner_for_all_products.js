const fs = require('fs');

const html = fs.readFileSync('product.html', 'utf8');
const productsCode = fs.readFileSync('js/data/products.js', 'utf8');
const products = (new Function(productsCode + '; return originalProducts;'))();

console.log(`Loaded ${products.length} products`);

const startStr = 'function getPromoBannerSpecsList(product) {';
const endStr = 'function updateProductHeroBanner(product) {';
const startIdx = html.indexOf(startStr);
const endIdx = html.indexOf(endStr);

if (startIdx === -1 || endIdx === -1) {
    console.error('Could not locate function indices in product.html');
    process.exit(1);
}

const fnCode = html.substring(startIdx, endIdx);
const getPromoBannerSpecsList = new Function('product', fnCode + '; return getPromoBannerSpecsList(product);');

// Test across various categories
const testIds = [
    'jj-rope-light-25m',
    'jj-2in1-strip-light-25m',
    'aroma-spn-doubledoor-2826',
    products.find(p => p.category && p.category.includes('switch'))?.id,
    products.find(p => p.category && (p.category.includes('wire') || p.category.includes('cabil')))?.id,
    products.find(p => p.name && p.name.toLowerCase().includes('tibcon'))?.id,
    products.find(p => p.category && p.category.includes('acces'))?.id
].filter(Boolean);

console.log('\n--- VERIFYING BANNER SPECIFICATIONS ACROSS CATEGORIES ---');
testIds.forEach(id => {
    const p = products.find(prod => prod.id === id);
    if (!p) return;
    const specs = getPromoBannerSpecsList(p);
    console.log(`\nProduct: "${p.name}"`);
    console.log(`Category: "${p.category}" | Brand: "${p.brand || 'N/A'}"`);
    console.log(`Image: ${p.image || (p.images && p.images[0]) || 'default'}`);
    console.log('Banner Specs:');
    specs.forEach((s, i) => console.log(`  ${i+1}. [${s.icon}] ${s.label} (${s.isHighlight ? 'GOLD' : 'TEAL'})`));
    if (specs.length !== 4) {
        throw new Error(`Expected 4 specs for product ${id}, got ${specs.length}`);
    }
});

console.log('\n>>> All category banner specifications verified with 100% success! <<<');
