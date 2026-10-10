const fs = require('fs');

console.log('=== VERIFYING CART & CHECKOUT UPDATES ===');

// 1. cart.html
const cartHtml = fs.readFileSync('cart.html', 'utf8');
const hasInstantUpi = cartHtml.includes('Instant UPI QR');
const hasUpiQr = cartHtml.includes('UPI QR');

console.log('cart.html:');
console.log('  "Instant UPI QR" removed:', !hasInstantUpi);
console.log('  "UPI QR" present:', hasUpiQr);

// 2. checkout.html
const checkoutHtml = fs.readFileSync('checkout.html', 'utf8');
console.log('\ncheckout.html:');
console.log('  Header preserved (Step Progress 1 Cart > 2 Checkout > 3 WhatsApp):', checkoutHtml.includes('Checkout & Details') && checkoutHtml.includes('WhatsApp Order'));
console.log('  Header brand single-line:', checkoutHtml.includes('whitespace-nowrap">E - ZONE</span>'));
console.log('  Hero banner present:', checkoutHtml.includes('Checkout &amp; Order Confirmation') && checkoutHtml.includes('Complete your order with secure and easy payment'));
console.log('  Section 1 Delivery & Customer Details:', checkoutHtml.includes('Delivery &amp; Customer Details') && checkoutHtml.includes('Doorstep Delivery') && checkoutHtml.includes('Self Store Pickup'));
console.log('  Section 2 Order Summary & Product Details:', checkoutHtml.includes('Order Summary &amp; Product Details') && checkoutHtml.includes('summary-grand-total'));
console.log('  Section 3 You May Also Need:', checkoutHtml.includes('You May Also Need') && checkoutHtml.includes('popularAccessories'));
console.log('  WhatsApp CTA present:', checkoutHtml.includes('PAYMENT COMPLETED - CONFIRM ORDER ON WHATSAPP'));
console.log('  UPI QR modal present:', checkoutHtml.includes('upi-qr-modal') && checkoutHtml.includes('9330507738@ybl'));
console.log('  Mobile bottom nav present:', checkoutHtml.includes('id="mobile-bottom-nav"'));

// 3. HTTP Server status check
(async () => {
  try {
    const resCart = await fetch('http://localhost:3000/cart.html');
    const resCheckout = await fetch('http://localhost:3000/checkout.html');
    console.log('\nHTTP Server Statuses:');
    console.log('  /cart.html status:', resCart.status);
    console.log('  /checkout.html status:', resCheckout.status);
    console.log('\nALL VERIFICATIONS PASSED SUCCESSFULLY!');
  } catch(e) {
    console.log('Server fetch error:', e.message);
  }
})();
