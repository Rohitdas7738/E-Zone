const http = require('http');

http.get('http://localhost:3000/checkout.html', (res) => {
  console.log('HTTP Status:', res.statusCode);
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Total bytes:', data.length);
    const btn = data.indexOf('id="confirm-order-wa-btn"');
    const sec3 = data.indexOf('<h3 class="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-tight">You May Also Need</h3>');
    console.log('Button index:', btn);
    console.log('Section 3 index:', sec3);
    console.log('Button is before Section 3:', btn < sec3);
  });
});
