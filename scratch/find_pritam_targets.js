const fs = require('fs');
const path = require('path');

const targets = ['dp-switch', '6a-3pin-top', '16a-3pin-top', 'sw-2pin-top', 'Double Pole', '2 Pin Top Power Plug Male', '6 Amp 3 Pin Top', '16 Amp 3 Pin Top'];

function searchDir(dir) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    if (f === 'node_modules' || f === '.git' || f === 'scratch') continue;
    const full = path.join(dir, f);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      searchDir(full);
    } else if (f.endsWith('.js') || f.endsWith('.html') || f.endsWith('.json')) {
      const content = fs.readFileSync(full, 'utf8');
      targets.forEach(t => {
        if (content.toLowerCase().includes(t.toLowerCase())) {
          console.log(`Found "${t}" in ${full}`);
        }
      });
    }
  }
}

searchDir('.');
