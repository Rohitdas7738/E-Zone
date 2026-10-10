const fs = require('fs');

const text = fs.readFileSync('checkout.html', 'utf8');
console.log('Has checkout-auth-badge:', text.includes('id="checkout-auth-badge"'));
console.log('Has Back to Cart:', text.includes('Back to</span> Cart'));
console.log('Has Step progress:', text.includes('Checkout & Details'));
console.log('Has WhatsApp CTA:', text.includes('PAYMENT COMPLETED - CONFIRM ORDER ON WHATSAPP'));

(async () => {
  const res = await fetch('http://localhost:3000/checkout.html');
  console.log('HTTP Status:', res.status);
})();
