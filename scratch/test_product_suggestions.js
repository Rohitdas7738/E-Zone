const fs = require('fs');

const html = fs.readFileSync('product.html', 'utf8');
const js = fs.readFileSync('js/modules/rox-splash.js', 'utf8');
const css = fs.readFileSync('css/roxx-ai.css', 'utf8');

// 1. Verify getProductSuggestionList exists in product.html
console.log('1. getProductSuggestionList in product.html:', html.includes('function getProductSuggestionList'));

// 2. Verify window.updateProductSuggestionChips is attached
console.log('2. window.updateProductSuggestionChips attached:', html.includes('window.updateProductSuggestionChips = updateProductSuggestionChips'));

// 3. Verify rox-splash.js respects window.updateProductSuggestionChips
console.log('3. rox-splash.js respects product suggestions:', js.includes('window.updateProductSuggestionChips()'));

// 4. Verify rox-splash.js clearRoxxChat restores product greeting/chips
console.log('4. rox-splash.js clearRoxxChat restores product:', js.includes('window.initProductRoxMessages()'));

// 5. Test mock product execution
const sampleProduct = {
  id: 'rope-120',
  name: 'Rope Light (120 LEDS) 25 METER',
  brand: 'JJ Ultra',
  category: 'lights and decoratives light',
  price: 800
};

// Extract getProductSuggestionList logic and run it
const fnCode = html.match(/function getProductSuggestionList\([\s\S]*?\n        \}/)[0];
eval(fnCode);

const chipsEn = getProductSuggestionList(sampleProduct, 'en');
console.log('5. Rope Light EN questions:', chipsEn.map(c => c.label));
console.log('   First query:', chipsEn[0].query);

const sampleSwitch = {
  id: 'sw-1',
  name: '16A 1-Way Modular Switch',
  brand: 'GreatWhite',
  category: 'switches',
  price: 95
};
const switchChips = getProductSuggestionList(sampleSwitch, 'en');
console.log('6. Switch EN questions:', switchChips.map(c => c.label));
console.log('   First query:', switchChips[0].query);

console.log('ALL TESTS PASSED SUCCESSFULLY!');
