const fs = require('fs');
const lines = fs.readFileSync('js/data/products.js', 'utf8').split('\n');
const ids = ['dp-switch', '6a-3pin-top', '16a-3pin-top', 'sw-2pin-top'];

ids.forEach(id => {
  lines.forEach((line, idx) => {
    if (line.includes(`"id": "${id}"`)) {
      console.log(`${id} at line ${idx + 1}`);
    }
  });
});
