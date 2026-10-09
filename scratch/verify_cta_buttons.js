const fs = require('fs');
const prod = fs.readFileSync('product.html', 'utf8');
const modern = fs.readFileSync('css/modern-ui.css', 'utf8');
const dark = fs.readFileSync('css/dark-theme.css', 'utf8');

console.log('=== VERIFYING PRODUCT PAGE ACTION BUTTONS & ROX AI FLOATING PILL ===');

// 1. Desktop buy box hidden on mobile
const buyBoxHiddenMobile = prod.includes('hidden lg:grid grid-cols-1 sm:grid-cols-2 gap-3');
console.log('1. Inside card buttons hidden on mobile (hidden lg:grid):', buyBoxHiddenMobile);

// 2. Footer action bar has Add to Cart and Buy Now
const footerHasAddCart = prod.includes('class="mobile-cart-btn flex-1') && prod.includes('<span>Add to Cart</span>');
console.log('2. Footer bar has mobile-cart-btn (Add to Cart):', footerHasAddCart);

const footerHasBuyNow = prod.includes('class="mobile-buynow-btn flex-1') && prod.includes('<span>Buy Now</span>');
console.log('3. Footer bar has mobile-buynow-btn (Buy Now):', footerHasBuyNow);

// 4. Rox AI pill button exists in product.html
const roxPillExists = prod.includes('id="roxx-ai-pill-trigger"') && prod.includes('class="roxx-pill-btn"');
console.log('4. Rox AI pill trigger button exists:', roxPillExists);

// 5. CSS Light mode styling
const modernStylesCart = modern.includes('.mobile-cart-btn {');
console.log('5. modern-ui.css styles .mobile-cart-btn:', modernStylesCart);

const modernStylesBuyNow = modern.includes('.mobile-buynow-btn {');
console.log('6. modern-ui.css styles .mobile-buynow-btn:', modernStylesBuyNow);

const modernPositionsRox = modern.includes('#roxx-ai-widget.roxx-pill-mode') && modern.includes('bottom: calc(75px + env(safe-area-inset-bottom, 0px))');
console.log('7. modern-ui.css positions #roxx-ai-widget.roxx-pill-mode above footer:', modernPositionsRox);

// 8. CSS Dark mode styling
const darkStylesCart = dark.includes('html.dark .mobile-cart-btn {');
console.log('8. dark-theme.css styles html.dark .mobile-cart-btn:', darkStylesCart);

const darkStylesBuyNow = dark.includes('html.dark .mobile-buynow-btn {');
console.log('9. dark-theme.css styles html.dark .mobile-buynow-btn:', darkStylesBuyNow);

const allPassed = buyBoxHiddenMobile && footerHasAddCart && footerHasBuyNow && roxPillExists &&
                  modernStylesCart && modernStylesBuyNow && modernPositionsRox &&
                  darkStylesCart && darkStylesBuyNow;

if (allPassed) {
  console.log('\n>>> ALL 9 VERIFICATION CHECKS PASSED PERFECTLY! <<<');
} else {
  console.error('\n>>> SOME CHECKS FAILED! <<<');
  process.exit(1);
}
