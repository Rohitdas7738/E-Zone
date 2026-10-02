const fs = require('fs');
let txt = fs.readFileSync('js/data/locales.js', 'utf8');

txt = txt.replace(/"16 Watt Dynamic LED Lamp": "১৬ ওয়াট ডায়নামিক এলইডি ল্যাম্প",\r?\n/, '"15 Watt Dynamic LED Lamp": "১৫ ওয়াট ডায়নামিক এলইডি ল্যাম্প",\r\n');
txt = txt.replace(/"16 Watt Dynamic LED Lamp": "16 वॉट डायनेमिक एलईडी लैंप",\r?\n/, '"15 Watt Dynamic LED Lamp": "15 वॉट डायनेमिक एलईडी लैंप",\r\n');
txt = txt.replace(/[ \t]*"18 Watt Hyper Lumen Bulb": [^\r\n]+,\r?\n/g, '');

fs.writeFileSync('js/data/locales.js', txt, 'utf8');
console.log('locales.js updated successfully');
