const fs = require('fs');

console.log('=== VERIFYING ALL 10 BRAND REASSIGNMENTS ===\n');

const vmgTargets = [
  { id: 'st-neon-sc4', name: 'Neon Flex Single Color Strip Light - Ice Blue' },
  { id: 'rc-flex-350', name: 'Heavy Flexible Rice Light String with Adapter' },
  { id: 'sw-ms16', name: 'Ironclad Heavy Main Switch 16 Amp' },
  { id: 'sw-ms32', name: 'Ironclad Premium Main Switch 32 Amp' }
];

const gmTargets = [
  { id: 'sw-2', name: '16 Amp Non-Modular Power Switch' },
  { id: 'sw-bs', name: 'Premium Bed Switch (Hanging Type)' },
  { id: 'sw-5', name: 'Modular Fan Regulator (Tiny Space)' },
  { id: 'sw-7', name: 'Ironclad Main Switch 16 Amp (Legacy)' },
  { id: 'sw-9', name: 'Kitkat Cutout Fuse 16A' },
  { id: 'sw-10', name: 'Kitkat Cutout Fuse 32A' }
];

let allPassed = true;

// 1. Verify in js/data/products.js
console.log('--- 1. js/data/products.js ---');
const prodCode = fs.readFileSync('js/data/products.js', 'utf8').replace('const originalProducts', 'global.originalProducts');
eval(prodCode);

vmgTargets.forEach(t => {
  const p = global.originalProducts.find(x => x.id === t.id);
  const ok = p && p.brand === 'VMG';
  if (!ok) allPassed = false;
  console.log(`[VMG] ${t.id} -> Brand: "${p ? p.brand : 'NOT FOUND'}" (Expected: VMG) => ${ok ? 'PASS' : 'FAIL'}`);
});

gmTargets.forEach(t => {
  const p = global.originalProducts.find(x => x.id === t.id);
  const ok = p && p.brand === 'GM';
  if (!ok) allPassed = false;
  console.log(`[GM] ${t.id} -> Brand: "${p ? p.brand : 'NOT FOUND'}" (Expected: GM) => ${ok ? 'PASS' : 'FAIL'}`);
});

// 2. Verify in E-Zone_Products_Catalogue.html
console.log('\n--- 2. E-Zone_Products_Catalogue.html ---');
const catHtml = fs.readFileSync('E-Zone_Products_Catalogue.html', 'utf8');

vmgTargets.forEach(t => {
  const match = catHtml.match(new RegExp(`<td class="col-id">${t.id}<\\/td>[\\s\\S]*?<span class="brand-badge">([^<]+)<\\/span>`));
  const brand = match ? match[1] : 'NOT FOUND';
  const ok = brand === 'VMG';
  if (!ok) allPassed = false;
  console.log(`[VMG] ${t.id} -> Brand: "${brand}" (Expected: VMG) => ${ok ? 'PASS' : 'FAIL'}`);
});

gmTargets.forEach(t => {
  const match = catHtml.match(new RegExp(`<td class="col-id">${t.id}<\\/td>[\\s\\S]*?<span class="brand-badge">([^<]+)<\\/span>`));
  const brand = match ? match[1] : 'NOT FOUND';
  const ok = brand === 'GM';
  if (!ok) allPassed = false;
  console.log(`[GM] ${t.id} -> Brand: "${brand}" (Expected: GM) => ${ok ? 'PASS' : 'FAIL'}`);
});

// 3. Verify in DOC-20260821-WA0010.html
console.log('\n--- 3. DOC-20260821-WA0010.html ---');
const docHtml = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');

vmgTargets.forEach(t => {
  const match = docHtml.match(new RegExp(`"id":"${t.id}"[\\s\\S]*?"brand":"([^"]+)"`));
  const brand = match ? match[1] : 'NOT FOUND';
  const ok = brand === 'VMG';
  if (!ok) allPassed = false;
  console.log(`[VMG] ${t.id} -> Brand: "${brand}" (Expected: VMG) => ${ok ? 'PASS' : 'FAIL'}`);
});

gmTargets.forEach(t => {
  const match = docHtml.match(new RegExp(`"id":"${t.id}"[\\s\\S]*?"brand":"([^"]+)"`));
  const brand = match ? match[1] : 'NOT FOUND';
  const ok = brand === 'GM';
  if (!ok) allPassed = false;
  console.log(`[GM] ${t.id} -> Brand: "${brand}" (Expected: GM) => ${ok ? 'PASS' : 'FAIL'}`);
});

console.log(`\nOVERALL STATUS: ${allPassed ? 'ALL 10 PRODUCTS VERIFIED SUCCESSFULLY' : 'FAILURES DETECTED'}`);
process.exit(allPassed ? 0 : 1);
