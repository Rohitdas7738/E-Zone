const fs = require('fs');
const html = fs.readFileSync('product.html', 'utf8');

const modals = ['roxx-ai-widget', 'roxx-ai-pill-trigger', 'mobile-product-actions-bar'];
modals.forEach(id => {
  const re = new RegExp('<[^>]*id=["\']' + id + '["\'][^>]*>', 'i');
  const m = html.match(re);
  console.log(id, '->', m ? m[0] : 'NOT FOUND');
});
