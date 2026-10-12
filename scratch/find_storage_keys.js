const fs = require('fs');
const files = ['index.html', 'login.html', 'cart.html', 'checkout.html', 'product.html', 'js/modules/auth.js', 'js/app.js'];
files.forEach(f => {
    const c = fs.readFileSync(f, 'utf8');
    const matches = c.match(/ezone_[a-z0-9_]*user[a-z0-9_]*/gi) || [];
    console.log(f, [...new Set(matches)]);
});
