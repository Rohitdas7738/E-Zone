const fs = require('fs');

const css1 = fs.readFileSync('css/dark-theme.css', 'utf8');
const css2 = fs.readFileSync('css/modern-ui.css', 'utf8');
const js = fs.readFileSync('js/app.js', 'utf8');

console.log('1. dark-theme.css has #products-grid-container > div rules:', css1.includes('html.dark #products-grid-container > div'));
console.log('2. dark-theme.css has html.dark .product-card rules:', css1.includes('html.dark .product-card'));
console.log('3. modern-ui.css uses var(--ez-surface):', css2.includes('background: var(--ez-surface) !important;'));
console.log('4. app.js has semantic product-card classes:', js.includes('product-card-details') && js.includes('product-card-price') && js.includes('product-card-img-wrapper'));
console.log('5. dark-theme.css defines --ez-surface:', css1.includes('--ez-surface: #07232a;'));
console.log('6. dark-theme.css has radiant price color #2dd4bf:', css1.includes('product-card-price') && css1.includes('#2dd4bf !important'));
console.log('7. dark-theme.css has dark glass wishlist button:', css1.includes('product-wishlist-btn') && css1.includes('rgba(4, 26, 33, 0.88)'));
