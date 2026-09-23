const fs = require('fs');

const content = fs.readFileSync('js/data/products.js', 'utf8');

// Load products
const productsMatch = content.match(/const products\s*=\s*(\[[\s\S]*?\]);\s*(?:if\s*\(typeof|window\.products|module\.exports)/);
if (!productsMatch) {
    console.error("Could not match products array!");
    process.exit(1);
}

const products = eval(productsMatch[1]);
console.log("Total products loaded:", products.length);

const keywords = ['box', 'surface', 'concealed', 'metal', 'pvc', '126', '127', '128'];

const matched = products.filter(p => {
    const text = ((p.id || '') + ' ' + (p.name || '') + ' ' + (p.code || '') + ' ' + (p.category || '')).toLowerCase();
    return keywords.some(k => text.includes(k));
});

console.log(`Found ${matched.length} matched products:`);
matched.forEach(p => {
    console.log(`- [${p.id}] code: "${p.code || ''}", name: "${p.name}", price: ₹${p.price}`);
});
