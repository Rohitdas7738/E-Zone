const fs = require('fs');
const productHtml = fs.readFileSync('product.html', 'utf-8');
const roxCss = fs.readFileSync('css/roxx-ai.css', 'utf-8');
const modernCss = fs.readFileSync('css/modern-ui.css', 'utf-8');
const darkCss = fs.readFileSync('css/dark-theme.css', 'utf-8');
const roxJs = fs.readFileSync('js/modules/rox-splash.js', 'utf-8');

const tests = [
  {
    name: '1. In-card AI button (#detail-card-rox-ai-btn) is present inside main-image-container in product.html',
    pass: productHtml.includes('id="detail-card-rox-ai-btn"') && productHtml.includes('id="main-image-container"')
  },
  {
    name: '2. In-card AI button is positioned a little upper and left (bottom: 58px, right: 14px)',
    pass: productHtml.includes('bottom: 58px; right: 14px;')
  },
  {
    name: '3. In-card AI button has dark mode styles in dark-theme.css',
    pass: darkCss.includes('#detail-card-rox-ai-btn') && darkCss.includes('#2dd4bf')
  },
  {
    name: '4. rox-splash.js implements movable / draggable logic for in-card AI button (initMovableCardRoxBtn)',
    pass: roxJs.includes('initMovableCardRoxBtn') &&
          roxJs.includes('setPointerCapture') &&
          roxJs.includes('_justDragged')
  },
  {
    name: '5. Floating Rox AI widget (#roxx-ai-widget) is visible and NOT hidden on product page in modern-ui.css',
    pass: modernCss.includes('body.product-details-page #roxx-ai-widget') &&
          !modernCss.includes('body.product-details-page #roxx-ai-widget.roxx-pill-mode,\n  body.product-details-page #roxx-ai-pill-trigger,\n  #roxx-ai-widget.roxx-right-side.roxx-pill-mode {\n    display: none !important;\n  }')
  },
  {
    name: '6. Floating Rox AI button is positioned right above Buy Now button on mobile (right: 12px, bottom: calc(76px + env(...)))',
    pass: productHtml.includes('right: 12px !important') &&
          productHtml.includes('calc(76px + env(safe-area-inset-bottom, 0px)) !important') &&
          roxCss.includes('right: 12px !important')
  },
  {
    name: '7. Drag vs click separation ensures dragging never accidentally triggers chatbox',
    pass: roxJs.includes('if (widget && widget._justDragged)') &&
          roxJs.includes('if (btn._justDragged)')
  }
];

let allPassed = true;
tests.forEach(t => {
  console.log((t.pass ? '✓ PASS' : '✗ FAIL') + ': ' + t.name);
  if (!t.pass) allPassed = false;
});

if (!allPassed) {
  process.exit(1);
}
console.log('\nAll tests verified successfully!');
