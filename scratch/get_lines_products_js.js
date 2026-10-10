const fs = require('fs');

const lines = fs.readFileSync('js/data/products.js', 'utf8').split('\n');
const ids = [
  'st-neon-sc4', 'rc-flex-350', 'sw-ms16', 'sw-ms32',
  'sw-2', 'sw-bs', 'sw-5', 'sw-7', 'sw-9', 'sw-10'
];

ids.forEach(id => {
  lines.forEach((l, idx) => {
    if (l.includes(`"id": "${id}"`)) {
      console.log(`=== ${id} at line ${idx + 1} ===`);
      for (let i = Math.max(0, idx - 1); i < Math.min(lines.length, idx + 15); i++) {
        if (i > idx && lines[i].trim().startsWith('{')) break;
        console.log(`${i + 1}: ${lines[i]}`);
      }
    }
  });
});
