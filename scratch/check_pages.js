const fs = require('fs');

const files = ['index.html', 'cart.html', 'shop.html', 'product-detail.html', 'contact.html'];
files.forEach(f => {
  if (!fs.existsSync(f)) return;
  const content = fs.readFileSync(f, 'utf8');
  ['dp-switch', '6a-3pin-top', '16a-3pin-top', 'sw-2pin-top'].forEach(id => {
    if (content.includes(id)) console.log(f, 'has', id);
  });
});
