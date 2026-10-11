const fs = require('fs');

const html = fs.readFileSync('checkout.html', 'utf8');
const lines = html.split('\n');

console.log('=== SECTIONS & HEADINGS IN CHECKOUT.HTML ===');
lines.forEach((l, i) => {
    if (l.match(/<h[1-4]|<section|id=["'][^"']*summary/i)) {
        console.log(`${i + 1}: ${l.trim()}`);
    }
});

console.log('\n=== ALL BUTTONS IN CHECKOUT.HTML ===');
lines.forEach((l, i) => {
    if (l.match(/<button/i)) {
        console.log(`${i + 1}: ${l.trim()}`);
    }
});

console.log('\n=== ALL SCRIPT TAGS IN CHECKOUT.HTML ===');
lines.forEach((l, i) => {
    if (l.match(/<script/i)) {
        console.log(`${i + 1}: ${l.trim()}`);
    }
});
