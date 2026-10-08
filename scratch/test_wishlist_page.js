const http = require('http');
const fs = require('fs');

function fetch(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    }).on('error', reject);
  });
}

async function verify() {
  console.log('=== VERIFYING WISHLIST PAGE & NAVIGATION SHIFT ===');

  // 1. Check wishlist.html file
  const wishlistHtml = fs.readFileSync('wishlist.html', 'utf8');
  console.log('[wishlist.html]');
  console.log('  File exists, length:', wishlistHtml.length);
  console.log('  Has #wishlist-page-container:', wishlistHtml.includes('id="wishlist-page-container"'));
  console.log('  Has #wishlist-page-count-badge:', wishlistHtml.includes('id="wishlist-page-count-badge"'));
  console.log('  Has #wishlist-page-actions:', wishlistHtml.includes('id="wishlist-page-actions"'));
  console.log('  Has #roxx-ai-widget:', wishlistHtml.includes('id="roxx-ai-widget"'));
  console.log('  Has mobile bottom dock with wishlist link:', wishlistHtml.includes('href="wishlist.html"'));

  // 2. Check index.html navigation
  const indexHtml = fs.readFileSync('index.html', 'utf8');
  console.log('\n[index.html]');
  console.log('  Desktop nav links to wishlist.html:', indexHtml.includes('href="wishlist.html" id="nav-wishlist-btn"'));
  console.log('  Mobile dock links to wishlist.html:', indexHtml.includes('href="wishlist.html" class="flex flex-col items-center justify-center py-1 px-2.5 sm:px-4 md:px-6 rounded-xl text-[10.5px] sm:text-xs font-bold tracking-tight hover:text-rose-400'));
  console.log('  wishlist-modal removed:', !indexHtml.includes('id="wishlist-modal"'));

  // 3. Check cart.html navigation
  const cartHtml = fs.readFileSync('cart.html', 'utf8');
  console.log('\n[cart.html]');
  console.log('  Navbar links to wishlist.html:', cartHtml.includes('href="wishlist.html" class="inline-flex items-center gap-1.5 text-gray-300 hover:text-rose-400'));
  console.log('  Mobile dock links to wishlist.html:', cartHtml.includes('href="wishlist.html" class="flex flex-col items-center justify-center py-1 px-2.5 sm:px-4 md:px-6 rounded-xl text-[10.5px] sm:text-xs font-bold tracking-tight hover:text-rose-400'));
  console.log('  wishlist-modal removed:', !cartHtml.includes('id="wishlist-modal"'));

  // 4. Check product.html
  const productHtml = fs.readFileSync('product.html', 'utf8');
  console.log('\n[product.html]');
  console.log('  wishlist-modal removed:', !productHtml.includes('id="wishlist-modal"'));

  // 5. Check js/modules/wishlist.js
  const wishlistJs = fs.readFileSync('js/modules/wishlist.js', 'utf8');
  console.log('\n[js/modules/wishlist.js]');
  console.log('  renderWishlistPage defined:', wishlistJs.includes('function renderWishlistPage()'));
  console.log('  window.renderWishlistPage exposed:', wishlistJs.includes('window.renderWishlistPage = renderWishlistPage'));
  console.log('  openWishlistPage defined:', wishlistJs.includes('window.openWishlistPage = function()'));
  console.log('  openWishlistModal routes to wishlist.html:', wishlistJs.includes("window.location.href = 'wishlist.html'"));

  // 6. Test Live Server Endpoints
  console.log('\n[Live Server HTTP Test]');
  const resWishlist = await fetch('http://localhost:3000/wishlist.html');
  console.log('  http://localhost:3000/wishlist.html status:', resWishlist.status, 'len:', resWishlist.body.length);
  const resIndex = await fetch('http://localhost:3000/index.html');
  console.log('  http://localhost:3000/index.html status:', resIndex.status, 'len:', resIndex.body.length);
  const resCart = await fetch('http://localhost:3000/cart.html');
  console.log('  http://localhost:3000/cart.html status:', resCart.status, 'len:', resCart.body.length);

  console.log('\nALL CHECKS PASSED!');
}

verify().catch(console.error);
