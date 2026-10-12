const fs = require('fs');
const html = fs.readFileSync('checkout.html', 'utf8');
const lines = html.split('\n');

lines.forEach((l, i) => {
  if (l.includes('function ') && (l.includes('Summary') || l.includes('Total') || l.includes('Cart') || l.includes('Price') || l.includes('render'))) {
    console.log(`${i + 1}: ${l.trim()}`);
  }
});
