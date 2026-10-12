const fs = require('fs');
const files = ['index.html', 'login.html', 'cart.html', 'checkout.html', 'product.html', 'DOC-20260821-WA0010.html'];
files.forEach(f => {
    const c = fs.readFileSync(f, 'utf8');
    const lines = c.split('\n');
    lines.forEach((l, i) => {
        if (l.includes('auth-account') || l.includes('account-section') || l.includes('account-card') || l.includes('account-avatar') || (l.includes('id="account') || l.includes('id=\'account'))) {
            console.log(`${f}:${i + 1}: ${l.trim()}`);
        }
    });
});
