const http = require('http');

http.get('http://localhost:3000/product.html', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    console.log('Contains product-main-image:', data.includes('id="product-main-image"'));
    console.log('Contains gallery-counter-badge:', data.includes('id="gallery-counter-badge"'));
    console.log('detail-card-rox-ai-btn absent:', !data.includes('detail-card-rox-ai-btn'));
    process.exit(res.statusCode === 200 ? 0 : 1);
  });
}).on('error', (err) => {
  console.error('Connection error:', err.message);
  process.exit(1);
});
