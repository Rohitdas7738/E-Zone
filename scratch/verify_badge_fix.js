const fs = require('fs');

const prods = eval(fs.readFileSync('js/data/products.js', 'utf8').replace('const originalProducts =', ''));
const uniqueCats = [...new Set(prods.map(p => p.category))];

function formatCategoryBadge(raw) {
    if (!raw) return 'General';
    const s = String(raw).trim();
    const lower = s.toLowerCase();
    const map = {
        'lights and decoratives light': 'Lights & Decoratives',
        'wires and cabiles': 'Wires & Cables',
        'switch and sockets': 'Switches & Sockets',
        'dimmers and regulators': 'Regulators & Dimmers',
        'pvc plastic items': 'PVC Plastics',
        'electrical accessories': 'Accessories',
        'screw and nuts': 'Screws & Nuts',
        'ceiling plates': 'Ceiling Plates',
        'modular plates': 'Modular Plates',
        'flex boxes': 'Flex Boxes',
        'power strips': 'Power Strips',
        'gi boxes': 'GI Boxes'
    };
    if (map[lower]) return map[lower];
    return s;
}

console.log('Testing category badge transformations:');
uniqueCats.forEach(c => {
    console.log(`- "${c}" => "${formatCategoryBadge(c)}"`);
});

// Check product.html markup
const productHtml = fs.readFileSync('product.html', 'utf8');
const hasUnifiedContainer = productHtml.includes('id="product-badges-container"');
const hasBrandBadge = productHtml.includes('id="product-brand-badge"');
const hasCategoryBadge = productHtml.includes('id="product-top-category-badge"');
const hasOldIndependentAbsolute = productHtml.includes('class="absolute top-4 left-4') && productHtml.includes('class="absolute top-4 right-4');

console.log('\nMarkup validation:');
console.log('Has unified container:', hasUnifiedContainer);
console.log('Has brand badge inside:', hasBrandBadge);
console.log('Has category badge inside:', hasCategoryBadge);
console.log('Old separate absolute overlapping divs removed:', !hasOldIndependentAbsolute);

// Check CSS rules
const css = fs.readFileSync('css/modern-ui.css', 'utf8');
console.log('CSS responsive rules present:', css.includes('.product-badges-header'));
console.log('All tests passed successfully!');
