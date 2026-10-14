const fs = require('fs');

function inspectKeys(filename) {
    const content = fs.readFileSync(filename, 'utf8');
    const regex = /(?:localStorage|sessionStorage)\.(?:getItem|setItem|removeItem)\s*\(\s*['"`]([^'"`]+)['"`]/g;
    const keys = new Set();
    let m;
    while ((m = regex.exec(content)) !== null) {
        keys.add(m[1]);
    }
    return [...keys];
}

console.log('checkout.html keys:', inspectKeys('checkout.html'));
console.log('cart.html keys:', inspectKeys('cart.html'));
console.log('login.html keys:', inspectKeys('login.html'));
console.log('js/modules/auth.js keys:', inspectKeys('js/modules/auth.js'));
console.log('js/modules/wishlist.js keys:', inspectKeys('js/modules/wishlist.js'));
console.log('product.html keys:', inspectKeys('product.html'));
