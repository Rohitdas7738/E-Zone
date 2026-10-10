const fs = require('fs');

const files = ['index.html', 'js/app.js', 'product.html', 'DOC-20260821-WA0010.html', 'cart.html', 'wishlist.html'];

files.forEach(f => {
  if (!fs.existsSync(f)) return;
  const content = fs.readFileSync(f, 'utf8');
  const lines = content.split('\n');
  lines.forEach((l, idx) => {
    if (l.includes('product.image') || l.includes('p.image') || l.includes('p.emoji') || l.includes('product.emoji') || l.includes('aspect-square')) {
      console.log(`${f}:${idx + 1} -> ${l.trim().substring(0, 130)}`);
    }
  });
});
