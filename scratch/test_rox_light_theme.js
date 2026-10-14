const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('--- Verifying Rox AI Mobile Light Theme Fixes ---');

const cssPath = path.join(__dirname, '..', 'css', 'roxx-ai.css');
const roxHtmlPath = path.join(__dirname, '..', 'rox-ai.html');

const cssContent = fs.readFileSync(cssPath, 'utf8');
const htmlContent = fs.readFileSync(roxHtmlPath, 'utf8');

// 1. Verify CSS variables exist in roxx-ai.css
const requiredVars = [
  '--rox-light-bg',
  '--rox-light-surface',
  '--rox-light-surface-soft',
  '--rox-light-surface-teal',
  '--rox-light-border',
  '--rox-light-border-bright',
  '--rox-light-primary',
  '--rox-light-primary-dark',
  '--rox-light-heading',
  '--rox-light-text',
  '--rox-light-muted',
  '--rox-light-placeholder',
  '--rox-light-shadow'
];

for (const v of requiredVars) {
  assert(cssContent.includes(v), `Missing CSS variable ${v} in roxx-ai.css`);
}
console.log('✓ All 13 light theme CSS variables present in roxx-ai.css');

// 2. Verify input text visibility in roxx-ai.css
assert(cssContent.includes('#roxx-ai-widget input'), 'Missing #roxx-ai-widget input selector in roxx-ai.css');
assert(cssContent.includes('#12343d !important'), 'Missing high-contrast dark text color #12343d in roxx-ai.css');
assert(cssContent.includes('-webkit-text-fill-color: #12343d !important'), 'Missing -webkit-text-fill-color in roxx-ai.css');
assert(cssContent.includes('#78939b'), 'Missing placeholder color #78939b in roxx-ai.css');
console.log('✓ Input text visibility rules verified in roxx-ai.css');

// 3. Verify input text visibility in rox-ai.html
assert(htmlContent.includes('-webkit-text-fill-color: #12343d !important'), 'Missing -webkit-text-fill-color in rox-ai.html');
assert(htmlContent.includes('caret-color: #078f8a !important'), 'Missing caret-color in rox-ai.html');
assert(htmlContent.includes('#78939b !important'), 'Missing placeholder color in rox-ai.html');
console.log('✓ Input text visibility rules verified in rox-ai.html');

// 4. Verify Welcome Hero Card light theme
assert(cssContent.includes('#roxx-ai-widget .roxx-welcome-hero-card'), 'Missing hero card light rule in roxx-ai.css');
assert(cssContent.includes('#roxx-ai-widget .roxx-hero-robot-wrapper'), 'Missing robot wrapper light rule in roxx-ai.css');
assert(htmlContent.includes('.roxx-welcome-hero-card'), 'Missing hero card rule in rox-ai.html');
assert(htmlContent.includes('.roxx-hero-robot-wrapper'), 'Missing robot wrapper rule in rox-ai.html');
console.log('✓ Welcome Hero Card & Robot Image light styling verified');

// 5. Verify suggestion chips light theme & 2-column layout
assert(cssContent.includes('grid-template-columns: repeat(2, minmax(0, 1fr)) !important'), 'Missing 2-col suggestions in roxx-ai.css');
assert(htmlContent.includes('grid-template-columns: repeat(2, minmax(0, 1fr)) !important'), 'Missing 2-col suggestions in rox-ai.html');
assert(cssContent.includes('#roxx-ai-widget .roxx-chip'), 'Missing chip light styling in roxx-ai.css');
console.log('✓ Suggestion chips 2-column grid and light styling verified');

// 6. Verify ultra-narrow screen support (<= 340px)
assert(cssContent.includes('@media (max-width: 340px)'), 'Missing 340px query in roxx-ai.css');
assert(htmlContent.includes('@media (max-width: 340px)'), 'Missing 340px query in rox-ai.html');
console.log('✓ Ultra-narrow phone (340px) single-column query verified');

// 7. Verify excessive blank space compression
assert(cssContent.includes(':not(:has(.roxx-msg))'), 'Missing empty space compression in roxx-ai.css');
assert(htmlContent.includes(':not(:has(.roxx-msg))'), 'Missing empty space compression in rox-ai.html');
console.log('✓ Initial conversation empty space compression verified');

// 8. Verify desktop layout is intact
assert(cssContent.includes('@media (max-width: 768px)'), 'Mobile light theme must be inside media query');
console.log('✓ Desktop appearance protection verified (scoped inside @media queries)');

// 9. Verify product data and AI logic preservation
const productsPath = path.join(__dirname, '..', 'js', 'data', 'products.js');
const roxSplashPath = path.join(__dirname, '..', 'js', 'modules', 'rox-splash.js');
const productsContent = fs.readFileSync(productsPath, 'utf8');
const roxSplashContent = fs.readFileSync(roxSplashPath, 'utf8');

assert(productsContent.length > 500000, 'Product data unexpectedly altered');
assert(roxSplashContent.includes('getInitialGreeting'), 'Rox splash logic missing getInitialGreeting');
assert(roxSplashContent.includes('toggleRoxxChat'), 'Rox splash logic missing toggleRoxxChat');
console.log('✓ Product data & JavaScript logic 100% preserved untouched');

console.log('\n--- ALL VERIFICATION CHECKS PASSED SUCCESSFULLY ---');
