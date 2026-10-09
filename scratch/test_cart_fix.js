const fs = require('fs');

console.log('=== VERIFYING CART & NAVIGATION FIXES ===');

// 1. cart.html
const cartHtml = fs.readFileSync('cart.html', 'utf8');
console.log('cart.html:');
console.log('  Title is Shopping Cart:', cartHtml.includes('<title>Shopping Cart | E-ZONE Electric</title>'));
console.log('  H1 Shopping Cart:', cartHtml.includes('>Shopping Cart</h1>'));
console.log('  cart-page-items-list exists:', cartHtml.includes('id="cart-page-items-list"'));
console.log('  cart-proceed-checkout-btn exists:', cartHtml.includes('id="cart-proceed-checkout-btn"'));
console.log('  mobile-bottom-nav exists:', cartHtml.includes('id="mobile-bottom-nav"'));
console.log('  brand whitespace-nowrap exists:', cartHtml.includes('whitespace-nowrap">E - ZONE</span>'));
console.log('  proceedToCheckout directs to checkout.html:', cartHtml.includes("window.location.href = 'checkout.html';"));

// 2. checkout.html
const checkoutHtml = fs.readFileSync('checkout.html', 'utf8');
console.log('\ncheckout.html:');
console.log('  enforceCheckoutAuth removed:', !checkoutHtml.includes('enforceCheckoutAuth'));
console.log('  links back to cart.html:', checkoutHtml.includes('href="cart.html"'));
console.log('  brand whitespace-nowrap exists:', checkoutHtml.includes('whitespace-nowrap">E - ZONE</span>'));

// 3. index.html
const indexHtml = fs.readFileSync('index.html', 'utf8');
console.log('\nindex.html:');
console.log('  nav-cart-btn links to cart.html:', indexHtml.includes('href="cart.html" id="nav-cart-btn"'));
console.log('  mobile dock links to cart.html:', indexHtml.includes('href="cart.html"') && indexHtml.includes('mobile-bottom-cart-count'));

// 4. product.html
const prodHtml = fs.readFileSync('product.html', 'utf8');
console.log('\nproduct.html:');
console.log('  cart nav links to cart.html:', prodHtml.includes('href="cart.html" class="hover:text-amber-400 inline-flex'));

// 5. wishlist.html
const wishHtml = fs.readFileSync('wishlist.html', 'utf8');
console.log('\nwishlist.html:');
console.log('  cart nav links to cart.html:', wishHtml.includes('href="cart.html"'));

// 6. Test HTTP server endpoints
(async () => {
  const cartRes = await fetch('http://localhost:3000/cart.html');
  const checkoutRes = await fetch('http://localhost:3000/checkout.html');
  console.log('\nHTTP Server Statuses:');
  console.log('  /cart.html status:', cartRes.status);
  console.log('  /checkout.html status:', checkoutRes.status);
  console.log('\nALL VERIFICATIONS COMPLETE!');
})();
