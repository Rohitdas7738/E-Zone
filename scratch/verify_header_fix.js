const http = require('http');

function get(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    }).on('error', reject);
  });
}

async function check() {
  console.log('--- Verifying Product Header Fix ---');
  const prodRes = await get('http://localhost:3000/product.html?id=aroma-a1101-master-1way');
  const hasAdvisor = prodRes.body.includes('PRODUCT ADVISOR');
  console.log('Contains "PRODUCT ADVISOR":', hasAdvisor);

  const cssRes = await get('http://localhost:3000/css/roxx-ai.css');
  const hasNowrap = cssRes.body.includes('.roxx-chat-header-title h3') && cssRes.body.includes('white-space: nowrap;');
  console.log('CSS contains white-space: nowrap for title and h3:', hasNowrap);

  const titleMatch = prodRes.body.match(/<div class="roxx-chat-header-title">([\s\S]*?)<\/div>/);
  if (titleMatch) {
    console.log('Product Header Title innerHTML:\n' + titleMatch[1].trim());
  }
}

check().catch(console.error);
