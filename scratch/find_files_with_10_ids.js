const fs = require('fs');
const path = require('path');

const ids = [
  'st-neon-sc4', 'rc-flex-350', 'sw-ms16', 'sw-ms32',
  'sw-2', 'sw-bs', 'sw-5', 'sw-7', 'sw-9', 'sw-10'
];

function scanDir(dir) {
  for (const f of fs.readdirSync(dir)) {
    if (f === 'node_modules' || f === '.git' || f === 'scratch') continue;
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) scanDir(full);
    else if (f.endsWith('.js') || f.endsWith('.html') || f.endsWith('.json')) {
      const content = fs.readFileSync(full, 'utf8');
      ids.forEach(id => {
        if (content.includes(`"${id}"`) || content.includes(`'${id}'`) || content.includes(`>${id}<`)) {
          console.log(`File: ${full} contains ${id}`);
        }
      });
    }
  }
}

scanDir('.');
