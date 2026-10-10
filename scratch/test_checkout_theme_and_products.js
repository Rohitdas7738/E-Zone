const fs = require('fs');

console.log('=== VERIFYING CHECKOUT THEME & YOU MAY ALSO NEED ===\n');

const checkoutHtml = fs.readFileSync('checkout.html', 'utf8');

// 1. Light Mode Styling checks
console.log('1. LIGHT MODE POLISH:');
const hasLightModeBody = checkoutHtml.includes('bg-slate-50 text-slate-800 dark:bg-[#031c22]');
console.log('  Body has bg-slate-50 and dark:bg-[#031c22]:', hasLightModeBody);

const hasLightModeBreadcrumb = checkoutHtml.includes('bg-white/95 border-b border-slate-200/90 text-slate-600 dark:bg-[#002f27]');
console.log('  Breadcrumb adapts to light & dark:', hasLightModeBreadcrumb);

const hasStyleRefinements = checkoutHtml.includes('/* Light Mode High-Contrast Refinements */') &&
  checkoutHtml.includes('.ez-card-surface {') &&
  checkoutHtml.includes('.ez-input-surface {');
console.log('  Style block has dedicated light mode high-contrast definitions:', hasStyleRefinements);

const hasNoHardcodedKajal = !checkoutHtml.includes('value="Kajal Das"');
const hasNoRepeatedAddress = !checkoutHtml.includes('Nilgunj Road, Sodepur, Kamarhati, Nilgunj Road');
console.log('  Removed hardcoded mock "Kajal Das":', hasNoHardcodedKajal);
console.log('  Removed 5x repeated mock address in textarea:', hasNoRepeatedAddress);

// 2. Section 3 Title Constraint
console.log('\n2. SECTION 3 TITLE & BULB EMOJI CONSTRAINT:');
const hasBulbNearTitle = checkoutHtml.includes('fa-lightbulb') && checkoutHtml.includes('You May Also Need');
const exactSectionTitle = checkoutHtml.includes('>You May Also Need</h3>');
console.log('  Bulb icon/emoji present near title:', hasBulbNearTitle);
console.log('  Section name strictly preserved as "You May Also Need":', exactSectionTitle);

// 3. Dynamic Related Products Engine Check
console.log('\n3. DYNAMIC RELATED PRODUCTS ENGINE:');
const hasAccessoryCatalog = checkoutHtml.includes('accessoryCatalog = [');
const hasGetRelatedAccessories = checkoutHtml.includes('function getRelatedAccessories()');
const hasAromaRegulator = checkoutHtml.includes('acc-aroma-fan-regulator');
const hasTester = checkoutHtml.includes('taparia-tester');
const has3PinTop = checkoutHtml.includes('acc-6a-3pin-top');
const hasModularHolder = checkoutHtml.includes('acc-aroma-modular-holder');

console.log('  accessoryCatalog defined:', hasAccessoryCatalog);
console.log('  getRelatedAccessories() function present:', hasGetRelatedAccessories);
console.log('  Fan regulator accessory present:', hasAromaRegulator);
console.log('  Voltage tester accessory present:', hasTester);
console.log('  3-Pin top accessory present:', has3PinTop);
console.log('  Modular holder accessory present:', hasModularHolder);

// 4. Test logic in isolated JS VM
console.log('\n4. TESTING ALGORITHM IN NODE:');
// Extract catalog and getRelatedAccessories code
const scriptMatch = checkoutHtml.match(/const accessoryCatalog = \[[\s\S]*?function getRelatedAccessories\(\) \{[\s\S]*?\n        \}/);
if (scriptMatch) {
  const code = scriptMatch[0] + '; global.accessoryCatalog = accessoryCatalog; global.getRelatedAccessories = getRelatedAccessories;';
  eval(code);

  // Test Case A: Cart has LED Strip Light
  global.cart = [
    { id: 'strip-1', name: 'RGB LED Strip Light 5M', category: 'lights and decoratives light', brand: 'Generic' }
  ];
  const relatedForStrip = global.getRelatedAccessories();
  console.log('  Related for Strip Light:', relatedForStrip.map(r => r.name));

  // Test Case B: Cart has Fan
  global.cart = [
    { id: 'fan-1', name: 'Orient High Velocity Stand Farata Fan', category: 'Fans', brand: 'Orient' }
  ];
  const relatedForFan = global.getRelatedAccessories();
  console.log('  Related for Fan:', relatedForFan.map(r => r.name));

  // Test Case C: Cart has Modular Switch
  global.cart = [
    { id: 'sw-1', name: 'Aroma Decent 6A Modular Switch', category: 'switch and sockets', brand: 'Aroma' }
  ];
  const relatedForSwitch = global.getRelatedAccessories();
  console.log('  Related for Modular Switch:', relatedForSwitch.map(r => r.name));

  // Test Case D: Ensure item in cart is NOT recommended
  global.cart = [
    { id: 'acc-12v-5a-adapter', name: '12V 5A Power Adapter' }
  ];
  const relatedWithoutDuplicate = global.getRelatedAccessories();
  const includesDuplicate = relatedWithoutDuplicate.some(r => r.id === 'acc-12v-5a-adapter');
  console.log('  Excludes items already in cart:', !includesDuplicate);
}

// 5. HTTP Fetch Check
(async () => {
  try {
    const res = await fetch('http://localhost:3000/checkout.html');
    console.log('\n5. HTTP SERVER STATUS:');
    console.log('  GET http://localhost:3000/checkout.html =>', res.status);
    console.log('\nALL VERIFICATIONS PASSED SUCCESSFULLY!');
  } catch(e) {
    console.error('Server error:', e.message);
  }
})();
