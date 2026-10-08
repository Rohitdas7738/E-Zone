const fs = require('fs');

['index.html', 'product.html'].forEach(file => {
  console.log('=== ' + file + ' ===');
  const html = fs.readFileSync(file, 'utf8');
  ['ezone-auth-modal', 'cart-summary-modal', 'wishlist-modal', 'share-product-modal', 'fullscreen-image-modal', 'image-popup-modal', 'subitem-modal', 'rox-product-modal'].forEach(id => {
    const match = html.match(new RegExp('<[^>]*id=[\"\']' + id + '[\"\'][^>]*>'));
    if (match) {
      console.log(id + ': ' + match[0]);
    } else {
      console.log(id + ': NOT FOUND');
    }
  });
});
