const fs = require('fs');

(async () => {
  const res = await fetch('http://localhost:3000/checkout.html');
  const text = await res.text();
  const idx = text.indexOf('>1</span>');
  if (idx !== -1) {
    console.log(text.substring(idx - 50, idx + 350));
  } else {
    console.log('Not found');
  }
})();
