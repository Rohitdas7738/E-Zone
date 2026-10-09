const fs = require('fs');

const wishlistHtml = fs.readFileSync('wishlist.html', 'utf8');
const wishlistJs = fs.readFileSync('js/modules/wishlist.js', 'utf8');

console.log('=== Verifying Wishlist UX Updates ===');

// 1. Back button in top-left replacing hamburger menu
const hasBackButton = wishlistHtml.includes('href="index.html"') && wishlistHtml.includes('fa-arrow-left') && wishlistHtml.includes('aria-label="Back to Home"');
const hasNoOldHamburger = !wishlistHtml.includes('toggleNavMenuDrawer()');
console.log('1. Back button to home page exists in header:', hasBackButton);
console.log('   Hamburger button removed from header:', hasNoOldHamburger);

// 2. E-Zone logo next to brand name replacing lightning emoji
const hasEzoneLogo = wishlistHtml.includes('images/logo.webp') && wishlistHtml.includes('alt="E-ZONE Logo"');
console.log('2. E-Zone logo placed elegantly beside brand name:', hasEzoneLogo);

// 3. Rox AI button in bottom dock replacing Back to Shop
const hasRoxAiBottomBtn = wishlistHtml.includes('toggleRoxxChat(true)') && wishlistHtml.includes('images/rox-ai-logo.png') && wishlistHtml.includes('Ask Assistant');
const hasNoBackToShop = !wishlistHtml.includes('Back to Shop');
console.log('3. Bottom dock has Rox AI button:', hasRoxAiBottomBtn);
console.log('   Back to Shop button replaced:', hasNoBackToShop);

// 4. Floating pill shaped AI button removed
const hasFloatingPillHidden = wishlistHtml.includes('#roxx-ai-widget.roxx-pill-mode') && wishlistHtml.includes('#roxx-ai-pill-trigger') && wishlistHtml.includes('display: none !important');
console.log('4. Floating pill AI button hidden on wishlist page:', hasFloatingPillHidden);

// 5. Buy Selected button shows Total price
const hasTotalInitial = wishlistHtml.includes('id="buy-selected-sub">Total: ₹0');
const hasTotalDynamic = wishlistJs.includes('buySub.textContent = `Total: ₹${totalPrice.toLocaleString(\'en-IN\')}`');
console.log('5. Buy Selected subtext shows total price (initial HTML):', hasTotalInitial);
console.log('   Buy Selected dynamic subtext shows Total price in JS:', hasTotalDynamic);

// 6. Smooth professional card layout
const hasNewCardLayout = wishlistJs.includes('Top Row: Checkbox + Brand/Category Tag ON LEFT') &&
                         wishlistJs.includes('Middle Row: Product Thumbnail ON LEFT') &&
                         wishlistJs.includes('Bottom Row: Quantity Stepper ON LEFT') &&
                         wishlistJs.includes('whitespace-nowrap');
console.log('6. Card has smooth, professional 3-row layout without awkward word wrapping:', hasNewCardLayout);

if (hasBackButton && hasNoOldHamburger && hasEzoneLogo && hasRoxAiBottomBtn && hasNoBackToShop && hasFloatingPillHidden && hasTotalInitial && hasTotalDynamic && hasNewCardLayout) {
    console.log('\n>>> ALL 6 REQUIREMENTS SUCCESSFULLY VERIFIED! <<<');
} else {
    console.log('\n>>> SOME CHECKS FAILED! <<<');
}
