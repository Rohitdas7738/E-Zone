const fs = require('fs');
const html = fs.readFileSync('checkout.html', 'utf8');

const btnPos = html.indexOf('id="confirm-order-wa-btn"');
const sec3HeaderPos = html.indexOf('<h3 class="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-tight">You May Also Need</h3>');
const trustPos = html.indexOf('TRUST BADGES ROW');

console.log('Button position:', btnPos);
console.log('Section 3 header position:', sec3HeaderPos);
console.log('Trust badges position:', trustPos);

if (btnPos > 0 && btnPos < sec3HeaderPos && sec3HeaderPos < trustPos) {
  console.log('SUCCESS: Confirm Order on WhatsApp button is positioned ABOVE the "You May Also Need" section!');
} else {
  console.error('FAIL: Button not above Section 3');
  process.exit(1);
}
