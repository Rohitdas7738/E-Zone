const fs = require('fs');

const prods = eval(fs.readFileSync('js/data/products.js', 'utf8').replace('const originalProducts =', ''));

const checkIds = [
  { id: 'jj-rope-light-25m', expectedImg: 'product-images/jj-rope-light-green.webp' },
  { id: 'jj-ultra-strip-lights-120-leds', expectedImg: 'product-images/jj-strip-light-pink.webp' },
  { id: 'jj-ultra-strips-240-leds', expectedImg: 'product-images/jj-strip-light-ice-blue.webp' },
  { id: 'jj-rope-light-50m', expectedImg: 'product-images/jj-rope-light-50m-warm-white.webp' }
];

let allPassed = true;
checkIds.forEach(item => {
  const p = prods.find(x => x.id === item.id);
  if (!p) {
    console.error(`ERROR: Product ${item.id} not found!`);
    allPassed = false;
    return;
  }
  const imgOk = (p.image === item.expectedImg);
  const images0Ok = (p.images && p.images[0] === item.expectedImg);
  const fileExists = fs.existsSync(p.image);
  console.log(`[${item.id}]`);
  console.log(`  Name: ${p.name}`);
  console.log(`  Image: ${p.image} (Matches expected: ${imgOk})`);
  console.log(`  images[0]: ${p.images[0]} (Matches expected: ${images0Ok})`);
  console.log(`  File exists: ${fileExists}`);
  console.log(`  First variant in subVariantPrices: ${Object.keys(p.subVariantPrices)[0]}`);
  if (!imgOk || !images0Ok || !fileExists) allPassed = false;
});

const cfg = fs.readFileSync('js/data/config.js', 'utf8');
console.log('\nConfig check:');
console.log('jj-rope-light-25m in config:', cfg.includes('"jj-rope-light-25m": "jj-rope-light-green"'));
console.log('jj-ultra-strip-lights-120-leds in config:', cfg.includes('"jj-ultra-strip-lights-120-leds": "jj-strip-light-pink"'));
console.log('jj-ultra-strips-240-leds in config:', cfg.includes('"jj-ultra-strips-240-leds": "jj-strip-light-ice-blue"'));
console.log('jj-rope-light-50m in config:', cfg.includes('"jj-rope-light-50m": "jj-rope-light-50m-warm-white"'));

if (allPassed) {
  console.log('\n✓ ALL CHECKS PASSED PERFECTLY!');
} else {
  console.error('\n✗ SOME CHECKS FAILED!');
  process.exit(1);
}
