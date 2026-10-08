const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const modalIds = [
  'ezone-auth-modal',
  'cart-summary-modal',
  'wishlist-modal',
  'share-product-modal',
  'fullscreen-image-modal',
  'image-popup-modal',
  'subitem-modal',
  'rox-product-modal'
];

modalIds.forEach(id => {
  const m = html.match(new RegExp('<[^>]*id=["\']' + id + '["\'][^>]*>', 'i'));
  if (m) {
    const hasHidden = m[0].includes('hidden');
    console.log(id, 'FOUND. Has hidden class:', hasHidden, '| Tag:', m[0].slice(0, 80));
  } else {
    console.log(id, 'NOT FOUND in index.html');
  }
});
