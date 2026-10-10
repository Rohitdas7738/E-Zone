const fs = require('fs');

const lines = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8').split('\n');
const ids = [
  'st-neon-sc4', 'rc-flex-350', 'sw-ms16', 'sw-ms32',
  'sw-2', 'sw-bs', 'sw-5', 'sw-7', 'sw-9', 'sw-10'
];

ids.forEach(id => {
  lines.forEach((l, idx) => {
    if (l.includes(`"id":"${id}"`)) {
      console.log(`=== DOC ${id} at line ${idx + 1} ===`);
      console.log(l.trim().substring(0, 150));
    }
  });
});
