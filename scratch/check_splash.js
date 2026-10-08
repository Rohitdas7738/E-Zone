const fs = require('fs');
const prod = fs.readFileSync('product.html', 'utf8');
const idx = fs.readFileSync('index.html', 'utf8');
console.log('product.html has rox-splash:', prod.includes('id="rox-splash"'));
console.log('index.html has rox-splash:', idx.includes('id="rox-splash"'));
