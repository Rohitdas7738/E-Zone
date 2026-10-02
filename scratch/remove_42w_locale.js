const fs = require('fs');
let txt = fs.readFileSync('js/data/locales.js', 'utf8');

txt = txt.replace(/[ \t]*"42 Watt Mega Glow Hammer Lamp": [^\r\n]+,\r?\n/g, '');

fs.writeFileSync('js/data/locales.js', txt, 'utf8');
console.log('locales.js updated');
