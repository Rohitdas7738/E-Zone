const fs = require('fs');
const http = require('http');

const productHtml = fs.readFileSync('product.html', 'utf8');
const roxxCss = fs.readFileSync('css/roxx-ai.css', 'utf8');
const darkCss = fs.readFileSync('css/dark-theme.css', 'utf8');

const t1 = !productHtml.includes('id="detail-card-rox-ai-btn"');
console.log('1. detail-card-rox-ai-btn removed from product.html:', t1 ? 'PASS' : 'FAIL');

const t2 = productHtml.includes('id="gallery-counter-badge"') && !productHtml.includes('id="gallery-counter-badge" class="pointer-events-auto bg-slate-950/75 backdrop-blur-md text-white font-mono text-[11px] font-bold px-2.5 py-1 rounded-lg border border-teal-500/30 select-none shadow-md hidden');
console.log('2. gallery-counter-badge present and visible in product.html:', t2 ? 'PASS' : 'FAIL');

const t3 = roxxCss.includes('width: 100% !important;') && roxxCss.includes('object-fit: cover !important;');
console.log('3. Logo full inside floating Rox AI button in roxx-ai.css:', t3 ? 'PASS' : 'FAIL');

const t4 = !darkCss.includes('#detail-card-rox-ai-btn');
console.log('4. detail-card-rox-ai-btn cleaned from dark-theme.css:', t4 ? 'PASS' : 'FAIL');

http.get('http://localhost:3000/product.html', (res) => {
  console.log('5. Server response status:', res.statusCode);
  if (t1 && t2 && t3 && t4 && res.statusCode === 200) {
    console.log('ALL CHECKS PASSED SUCCESSFULLY!');
    process.exit(0);
  } else {
    console.error('SOME CHECKS FAILED');
    process.exit(1);
  }
}).on('error', (err) => {
  console.error('Server connection error:', err.message);
  process.exit(1);
});
