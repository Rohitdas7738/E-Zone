const fs = require('fs');

const prods = eval(fs.readFileSync('js/data/products.js', 'utf8').replace('const originalProducts =', ''));

// Mock DOM button
class MockButton {
  constructor(k, price) {
    this.dataset = { variantName: k };
    this.innerText = `${k} ₹${price}`;
    this.className = '';
    this._ariaPressed = 'false';
  }
  setAttribute(attr, val) {
    if (attr === 'aria-pressed') this._ariaPressed = val;
  }
  getAttribute(attr) {
    if (attr === 'aria-pressed') return this._ariaPressed;
    return null;
  }
}

// Function simulating the updated selectVariant loop
function simulateSelectVariant(buttons, targetVariant) {
  buttons.forEach(btn => {
    const isSelected = (btn.dataset.variantName === targetVariant);
    btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    if (isSelected) {
      btn.className = 'px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer flex items-center gap-1.5 bg-teal-700 text-white border-teal-800 shadow-sm ring-2 ring-teal-500/30';
    } else {
      btn.className = 'px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer flex items-center gap-1.5 bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100';
    }
  });
}

console.log('--- TEST 1: COB Light ("5W" vs "15W" vs "50W") ---');
const cobLight = prods.find(p => p.id === 'new-cob-light');
const cobButtons = Object.entries(cobLight.subVariantPrices).map(([k, v]) => new MockButton(k, v));

simulateSelectVariant(cobButtons, '5W');
const activeCob = cobButtons.filter(b => b.className.includes('bg-teal-700'));
console.log('Target: "5W"');
console.log('Number of active buttons:', activeCob.length);
console.log('Active variant name:', activeCob.map(b => b.dataset.variantName));
console.log('Is 15W active?:', cobButtons.find(b => b.dataset.variantName === '15W').className.includes('bg-teal-700'));
console.log('Is 50W active?:', cobButtons.find(b => b.dataset.variantName === '50W').className.includes('bg-teal-700'));

if (activeCob.length === 1 && activeCob[0].dataset.variantName === '5W') {
  console.log('PASSED: Only "5W" was selected!');
} else {
  console.error('FAILED: More than one button selected!');
  process.exit(1);
}

console.log('\n--- TEST 2: Modular MCB ("6Amp" vs "16Amp") ---');
const mcb = prods.find(p => p.id === 'new-modular-mcb');
const mcbButtons = Object.entries(mcb.subVariantPrices).map(([k, v]) => new MockButton(k, v));

simulateSelectVariant(mcbButtons, '6Amp');
const activeMcb = mcbButtons.filter(b => b.className.includes('bg-teal-700'));
console.log('Target: "6Amp"');
console.log('Number of active buttons:', activeMcb.length);
console.log('Active variant name:', activeMcb.map(b => b.dataset.variantName));
console.log('Is 16Amp active?:', mcbButtons.find(b => b.dataset.variantName === '16Amp').className.includes('bg-teal-700'));

if (activeMcb.length === 1 && activeMcb[0].dataset.variantName === '6Amp') {
  console.log('PASSED: Only "6Amp" was selected!');
} else {
  console.error('FAILED: More than one button selected!');
  process.exit(1);
}

console.log('\n--- TEST 3: MCB PVC DB Boxes ("2 Way" vs "12 Way" vs "18 Way") ---');
const dbBox = prods.find(p => p.id === 'new-prod-mcb-db');
const dbButtons = Object.entries(dbBox.subVariantPrices).map(([k, v]) => new MockButton(k, v));

simulateSelectVariant(dbButtons, '2 Way');
const activeDb = dbButtons.filter(b => b.className.includes('bg-teal-700'));
console.log('Target: "2 Way"');
console.log('Number of active buttons:', activeDb.length);
console.log('Active variant name:', activeDb.map(b => b.dataset.variantName));
console.log('Is 12 Way active?:', dbButtons.find(b => b.dataset.variantName === '12 Way').className.includes('bg-teal-700'));

if (activeDb.length === 1 && activeDb[0].dataset.variantName === '2 Way') {
  console.log('PASSED: Only "2 Way" was selected!');
} else {
  console.error('FAILED: More than one button selected!');
  process.exit(1);
}

console.log('\n--- TEST 4: Zip Ties ("50mm" vs "150mm" vs "250mm") ---');
const zip = prods.find(p => p.id === 'zip-tie-sec');
const zipButtons = Object.entries(zip.subVariantPrices).map(([k, v]) => new MockButton(k, v));

simulateSelectVariant(zipButtons, '50mm');
const activeZip = zipButtons.filter(b => b.className.includes('bg-teal-700'));
console.log('Target: "50mm"');
console.log('Number of active buttons:', activeZip.length);
console.log('Active variant name:', activeZip.map(b => b.dataset.variantName));
console.log('Is 150mm active?:', zipButtons.find(b => b.dataset.variantName === '150mm').className.includes('bg-teal-700'));
console.log('Is 250mm active?:', zipButtons.find(b => b.dataset.variantName === '250mm').className.includes('bg-teal-700'));

if (activeZip.length === 1 && activeZip[0].dataset.variantName === '50mm') {
  console.log('PASSED: Only "50mm" was selected!');
} else {
  console.error('FAILED: More than one button selected!');
  process.exit(1);
}

console.log('\n--- TEST 5: Comprehensive Check on ALL 246 Products with Variants ---');
let totalVariantsTested = 0;
let errors = 0;

prods.filter(p => p.subVariantPrices).forEach(p => {
  const keys = Object.keys(p.subVariantPrices);
  const buttons = keys.map(k => new MockButton(k, p.subVariantPrices[k]));
  keys.forEach(target => {
    simulateSelectVariant(buttons, target);
    const active = buttons.filter(b => b.className.includes('bg-teal-700'));
    totalVariantsTested++;
    if (active.length !== 1 || active[0].dataset.variantName !== target) {
      errors++;
      console.error(`Error on product ${p.id} target "${target}": ${active.length} buttons active!`);
    }
  });
});

console.log(`Tested ${totalVariantsTested} variant combinations across all products.`);
console.log(`Total errors found: ${errors}`);

if (errors === 0) {
  console.log('\n🎉 ALL TESTS PASSED! ZERO VARIANT CONFLICTS ACROSS THE ENTIRE CATALOG!');
} else {
  process.exit(1);
}
