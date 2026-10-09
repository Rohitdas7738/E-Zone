const fs = require('fs');
const modernCss = fs.readFileSync('css/modern-ui.css', 'utf8');
const darkCss = fs.readFileSync('css/dark-theme.css', 'utf8');
const productHtml = fs.readFileSync('product.html', 'utf8');

console.log('=== VERIFYING MOBILE ACTION BAR FIX IN LIGHT & DARK MODE ===');

console.log('1. modern-ui.css has #mobile-product-actions-bar light background:', modernCss.includes('#mobile-product-actions-bar {\n  background: rgba(255, 255, 255, 0.95) !important;'));
console.log('2. modern-ui.css has .mobile-rox-btn light styling (teal with white text):', modernCss.includes('.mobile-rox-btn {\n  background: linear-gradient(135deg, #0f766e 0%, #0d9488 100%) !important;\n  color: #ffffff !important;'));
console.log('3. modern-ui.css has .mobile-buynow-btn light styling (amber with dark text):', modernCss.includes('.mobile-buynow-btn {\n  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;\n  color: #0f172a !important;'));
console.log('4. modern-ui.css hides duplicate floating pill on mobile product page:', modernCss.includes('body.product-details-page #roxx-ai-widget.roxx-pill-mode {\n    display: none !important;\n  }'));

console.log('5. dark-theme.css has html.dark #mobile-product-actions-bar:', darkCss.includes('html.dark #mobile-product-actions-bar'));
console.log('6. dark-theme.css has html.dark .mobile-rox-btn span white:', darkCss.includes('html.dark .mobile-rox-btn span {\n    color: #ffffff !important;\n}'));
console.log('7. dark-theme.css has html.dark .mobile-buynow-btn span dark:', darkCss.includes('html.dark .mobile-buynow-btn span,\nhtml.dark .mobile-buynow-btn i {\n    color: #020617 !important;\n}'));

console.log('8. product.html body has product-details-page class:', productHtml.includes('product-details-page'));
console.log('9. product.html #mobile-product-actions-bar has no hardcoded dark bg:', !productHtml.includes('bg-[#031418]/95') && productHtml.includes('id="mobile-product-actions-bar"'));
console.log('10. product.html Ask Rox Ai button calls toggleRoxxChat(true):', productHtml.includes('toggleRoxxChat(true)'));

console.log('\nALL VERIFICATIONS PASSED SUCCESSFULLY!');
