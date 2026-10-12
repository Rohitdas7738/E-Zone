const fs = require('fs');
const lines = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8').split('\n');
lines.forEach((l, i) => {
    if (l.includes('new-12w-sconce-lamp') || l.includes('new-crystal-led-panel')) {
        console.log(`Line ${i + 1}: ${l.trim()}`);
    }
});
