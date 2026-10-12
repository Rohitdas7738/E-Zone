const fs = require('fs');
const files = ['index.html', 'cart.html', 'checkout.html', 'product.html', 'wishlist.html', 'login.html', 'DOC-20260821-WA0010.html'];
files.forEach(f => {
    const c = fs.readFileSync(f, 'utf8');
    const lines = c.split('\n');
    lines.forEach((l, i) => {
        if (l.includes('ezone-auth-modal') || l.includes('nav-login') || l.includes('account-avatar') || l.includes('getStoredUser') || l.includes('account-user')) {
            console.log(`${f}:${i + 1}: ${l.trim().slice(0, 100)}`);
        }
    });
});
