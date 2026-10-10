const fs = require('fs');

const lines = fs.readFileSync('E-Zone_Products_Catalogue.html', 'utf8').split('\n');
const ids = [
  'st-neon-sc4', 'rc-flex-350', 'sw-ms16', 'sw-ms32',
  'sw-2', 'sw-bs', 'sw-5', 'sw-7', 'sw-9', 'sw-10'
];

ids.forEach(id => {
  lines.forEach((l, idx) => {
    if (l.includes(`<td class="col-id">${id}</td>`)) {
      console.log(`=== Catalogue ${id} at line ${idx + 1} ===`);
      for (let i = Math.max(0, idx - 1); i < Math.min(lines.length, idx + 12); i++) {
        if (i > idx && lines[i].includes('</tr>')) {
          console.log(`${i + 1}: ${lines[i]}`);
          break;
        }
        console.log(`${i + 1}: ${lines[i]}`);
      }
    }
  });
});
