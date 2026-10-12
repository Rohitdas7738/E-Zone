const fs = require('fs');
const html = fs.readFileSync('checkout.html', 'utf8');
const lines = html.split('\n');

lines.forEach((l, i) => {
  if (l.includes('SECTION') || l.includes('confirm-order') || l.includes('<footer') || l.includes('payment') || l.includes('order-summary')) {
    console.log(`${i + 1}: ${l.trim()}`);
  }
});
