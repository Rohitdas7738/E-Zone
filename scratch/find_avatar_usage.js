const fs = require('fs');
const path = require('path');

function search(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        if (file === 'node_modules' || file === '.git' || file === 'images' || file === 'product-images' || file === 'scratch') continue;
        const full = path.join(dir, file);
        if (fs.statSync(full).isDirectory()) {
            search(full);
        } else if (file.endsWith('.html') || file.endsWith('.js')) {
            const content = fs.readFileSync(full, 'utf8');
            const lines = content.split('\n');
            lines.forEach((l, i) => {
                if (l.includes('photoURL') || l.includes('avatar') || l.includes('user-avatar') || l.includes('profile-pic') || l.includes('profile-img') || l.includes('account-avatar') || (l.toLowerCase().includes('account') && l.toLowerCase().includes('image'))) {
                    console.log(`${full}:${i + 1}: ${l.trim().slice(0, 120)}`);
                }
            });
        }
    }
}

search('.');
