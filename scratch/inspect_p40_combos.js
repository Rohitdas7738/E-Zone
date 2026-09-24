const fs = require('fs');

const content = fs.readFileSync('js/data/products.js', 'utf8');

const combos = [
    'aroma-surface-ac-box-mcb-socket',
    'aroma-heavy-mcb-distribution-box',
    'aroma-modular-mcb-enclosure-box',
    'aroma-ac-metal-box-mcb-metal-boxes',
    'aroma-spn-mcb-distribution-board-single-door',
    'aroma-spn-mcb-distribution-board-double-door'
];

combos.forEach(c => {
    const idx = content.indexOf(`id: "${c}"`);
    if (idx !== -1) {
        const chunk = content.slice(idx, idx + 800);
        console.log('=== ' + c + ' ===');
        const lines = chunk.split('\n').slice(0, 15);
        lines.forEach(l => console.log('  ' + l.trim()));
    } else {
        console.log('NOT FOUND:', c);
    }
});
