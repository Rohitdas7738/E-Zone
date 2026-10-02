const fs = require('fs');
const content = fs.readFileSync('js/data/products.js', 'utf8');

const fn = new Function(content + '\nreturn originalProducts;');
const products = fn();

console.log('--- SEARCH RESULTS ---');
products.forEach((p, idx) => {
  const name = (p.name || '').toLowerCase();
  const brand = (p.brand || '').toLowerCase();
  const id = (p.id || '').toLowerCase();

  // 1. star flowrus / bright led lamp
  if (name.includes('bright led') || (brand.includes('flowrus') && (name.includes('led') || name.includes('lamp') || name.includes('bulb')))) {
    console.log('[1. STAR FLOWRUS / BRIGHT LED]', idx, p.id, '|', p.name, '| Brand:', p.brand, '| Price:', p.price, '| Img:', p.image, '| Imgs:', p.images);
  }

  // 2. capwasher / washer
  if (name.includes('washer') || id.includes('washer')) {
    console.log('[2. WASHER]', idx, p.id, '|', p.name, '| Brand:', p.brand, '| Price:', p.price, '| Img:', p.image, '| Imgs:', p.images);
  }

  // 3. kinato / kineto glow pro
  if ((brand.includes('kinato') || brand.includes('kineto') || name.includes('kinato') || name.includes('kineto')) && (name.includes('glow') || name.includes('pro'))) {
    console.log('[3. KINATO GLOW PRO]', idx, p.id, '|', p.name, '| Brand:', p.brand, '| Price:', p.price, '| Img:', p.image, '| Imgs:', p.images);
  }

  // 4. kineto 16 watt dynamic / dynamic led lamp
  if (name.includes('dynamic') || (brand.includes('kinato') && name.includes('16'))) {
    console.log('[4. DYNAMIC / 16W / KINETO]', idx, p.id, '|', p.name, '| Brand:', p.brand, '| Price:', p.price, '| Img:', p.image, '| Imgs:', p.images);
  }
});
