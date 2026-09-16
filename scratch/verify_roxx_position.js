const http = require('http');

function fetch(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    }).on('error', reject);
  });
}

async function verify() {
  console.log('--- Verifying Server Endpoints ---');
  const homeRes = await fetch('http://localhost:3000/index.html');
  console.log('Home page status:', homeRes.status, 'HTML length:', homeRes.body.length);
  
  const productRes = await fetch('http://localhost:3000/product.html?id=aroma-a1101-master-1way');
  console.log('Product page status:', productRes.status, 'HTML length:', productRes.body.length);

  const cssRes = await fetch('http://localhost:3000/css/roxx-ai.css');
  console.log('roxx-ai.css status:', cssRes.status, 'CSS length:', cssRes.body.length);

  const modernCssRes = await fetch('http://localhost:3000/css/modern-ui.css');
  console.log('modern-ui.css status:', modernCssRes.status, 'CSS length:', modernCssRes.body.length);

  console.log('\n--- Checking roxx-expanded-mode in roxx-ai.css ---');
  const matches = cssRes.body.match(/#roxx-ai-widget\.roxx-expanded-mode\s*\{[^}]+\}/g);
  if (matches) {
    matches.forEach((m, idx) => console.log(`Rule ${idx + 1}:\n${m}\n`));
  } else {
    console.log('No matches found in roxx-ai.css');
  }

  console.log('\n--- Checking for any remaining translateX(-50%) on roxx in roxx-ai.css ---');
  const centerMatches = cssRes.body.split('\n').filter(line => line.includes('translateX(-50%)') || line.includes('left: 50%'));
  console.log('Lines with 50% / translateX(-50%):', centerMatches);

  console.log('\n--- Checking roxx-expanded-mode in modern-ui.css ---');
  const modernMatches = modernCssRes.body.match(/#roxx-ai-widget\.roxx-expanded-mode\s*\{[^}]+\}/g);
  if (modernMatches) {
    modernMatches.forEach((m, idx) => console.log(`Rule ${idx + 1}:\n${m}\n`));
  }

  console.log('\n--- Checking markup in index.html ---');
  const hasIndexWidget = homeRes.body.includes('id="roxx-ai-widget"') && homeRes.body.includes('id="roxx-ai-pill-trigger"');
  console.log('index.html contains widget & pill trigger:', hasIndexWidget);

  console.log('\n--- Checking markup in product.html ---');
  const hasProductWidget = productRes.body.includes('id="roxx-ai-widget"') && productRes.body.includes('id="roxx-ai-pill-trigger"');
  console.log('product.html contains widget & pill trigger:', hasProductWidget);
}

verify().catch(console.error);
