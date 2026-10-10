const fs = require('fs');

console.log('=== VERIFYING COMING SOON PLACEHOLDERS ===\n');

let allPassed = true;

// 1. Check css/style.css
const styleCss = fs.readFileSync('css/style.css', 'utf8');
const hasInnerCss = styleCss.includes('.prod-placeholder-inner');
const hasIconCss = styleCss.includes('.prod-placeholder-icon-wrap');
const hasBadgeCss = styleCss.includes('.prod-coming-soon-badge');
const hasPulseCss = styleCss.includes('placeholderDotPulse');
console.log('1. css/style.css styles:');
console.log('   .prod-placeholder-inner:', hasInnerCss);
console.log('   .prod-placeholder-icon-wrap:', hasIconCss);
console.log('   .prod-coming-soon-badge:', hasBadgeCss);
console.log('   Pulse dot animation:', hasPulseCss);
if (!hasInnerCss || !hasIconCss || !hasBadgeCss || !hasPulseCss) allPassed = false;

// 2. Check css/dark-theme.css
const darkCss = fs.readFileSync('css/dark-theme.css', 'utf8');
const hasDarkPlaceholder = darkCss.includes('html.dark .prod-placeholder-icon-wrap') &&
                           darkCss.includes('html.dark .prod-coming-soon-badge');
console.log('\n2. css/dark-theme.css dark mode rules:');
console.log('   Dark mode rules present:', hasDarkPlaceholder);
if (!hasDarkPlaceholder) allPassed = false;

// 3. Check js/data/config.js
const configCode = fs.readFileSync('js/data/config.js', 'utf8');
const hasConfigHelper = configCode.includes('function getComingSoonPlaceholderHtml') &&
                        configCode.includes('prod-placeholder-inner') &&
                        configCode.includes('Coming Soon');
console.log('\n3. js/data/config.js:');
console.log('   getComingSoonPlaceholderHtml present:', hasConfigHelper);
if (!hasConfigHelper) allPassed = false;

// 4. Check js/app.js card rendering
const appCode = fs.readFileSync('js/app.js', 'utf8');
const hasAppPlaceholder = appCode.includes('prod-placeholder-inner') && appCode.includes('Coming Soon');
console.log('\n4. js/app.js:');
console.log('   Coming Soon in renderProducts():', hasAppPlaceholder);
if (!hasAppPlaceholder) allPassed = false;

// 5. Test rendering in simulated environment
const prodCode = fs.readFileSync('js/data/products.js', 'utf8').replace('const originalProducts', 'global.originalProducts');
eval(prodCode);

// Find a product without image
const sampleNoImg = global.originalProducts.find(p => !p.image && (!p.images || p.images.length === 0));
console.log(`\n5. Sample product without image: ID=${sampleNoImg.id}, Name="${sampleNoImg.name}"`);

const { getComingSoonPlaceholderHtml } = require('../js/data/config.js');
const phHtml = getComingSoonPlaceholderHtml();
console.log('   Placeholder HTML generated:', phHtml.includes('Coming Soon') && phHtml.includes('prod-placeholder-icon-wrap'));

// 6. Check product.html
const productHtml = fs.readFileSync('product.html', 'utf8');
const hasProductPh = productHtml.includes('prod-placeholder-inner') && productHtml.includes('Coming Soon');
console.log('\n6. product.html:');
console.log('   Coming Soon placeholder present:', hasProductPh);
if (!hasProductPh) allPassed = false;

// 7. Check cart.html
const cartHtml = fs.readFileSync('cart.html', 'utf8');
const hasCartPh = cartHtml.includes('prod-placeholder-inner') && cartHtml.includes('Coming Soon');
console.log('\n7. cart.html:');
console.log('   Coming Soon placeholder present:', hasCartPh);
if (!hasCartPh) allPassed = false;

// 8. Check DOC-20260821-WA0010.html
const docHtml = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
const hasDocPh = docHtml.includes('prod-placeholder-inner') && docHtml.includes('Coming Soon');
console.log('\n8. DOC-20260821-WA0010.html:');
console.log('   Coming Soon placeholder present:', hasDocPh);
if (!hasDocPh) allPassed = false;

// 9. Check js/modules/wishlist.js
const wishlistJs = fs.readFileSync('js/modules/wishlist.js', 'utf8');
const hasWishlistPh = wishlistJs.includes('prod-placeholder-inner') && wishlistJs.includes('Coming Soon');
console.log('\n9. js/modules/wishlist.js:');
console.log('   Coming Soon placeholder present:', hasWishlistPh);
if (!hasWishlistPh) allPassed = false;

console.log(`\nOVERALL STATUS: ${allPassed ? 'ALL CHECKS PASSED SUCCESSFULLY' : 'FAILURES FOUND'}`);
process.exit(allPassed ? 0 : 1);
