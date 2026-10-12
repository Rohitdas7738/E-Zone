const fs = require('fs');
const lines = fs.readFileSync('js/data/locales.js', 'utf8').split('\n');
lines.forEach((l, i) => {
    if (l.includes('12 Watt Sconce Wall Lamp') || l.includes('Crystal LED Panel Light')) {
        console.log(`Line ${i + 1}: ${l.trim()}`);
    }
});
