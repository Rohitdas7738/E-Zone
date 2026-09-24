const http = require('http');

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ statusCode: res.statusCode, body: data }));
    }).on('error', reject);
  });
}

async function run() {
  console.log('Testing HTTP server on port 3000...');
  
  // 1. Fetch homepage
  const home = await fetchUrl('http://localhost:3000/');
  console.log('Homepage status:', home.statusCode, 'Length:', home.body.length);
  
  // 2. Fetch products.js
  const prods = await fetchUrl('http://localhost:3000/js/data/products.js');
  console.log('products.js status:', prods.statusCode, 'Length:', prods.body.length);
  
  // Verify 2515 to 2530 are present in served products.js
  const codes = ['2515', '2516', '2517', '2518', '2519', '2520', '2521', '2522', '2523', '2524', '2525', '2527', '2528', '2529', '2530'];
  let missing = 0;
  for (const c of codes) {
    if (!prods.body.includes(`"code": "${c}"`)) {
      console.error('Missing code in served JS:', c);
      missing++;
    }
    // Check image served
    const imgRes = await fetchUrl(`http://localhost:3000/product-images/aroma-aero-${c}.webp`);
    if (imgRes.statusCode !== 200) {
      console.error(`Image for ${c} returned status ${imgRes.statusCode}`);
      missing++;
    }
  }
  
  if (missing === 0) {
    console.log(`ALL 15 Page 28 products and images served perfectly via HTTP!`);
  } else {
    console.error(`Found ${missing} errors.`);
    process.exit(1);
  }
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
