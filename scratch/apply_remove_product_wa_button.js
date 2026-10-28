const fs = require('fs');

console.log('=== REMOVING ORDER ON WHATSAPP BUTTON FROM PRODUCT CARDS ===\n');

// 1. UPDATE product.html
let prodHtml = fs.readFileSync('product.html', 'utf8');

// Match and remove the detail-wa-btn anchor tag
const waBtnRegex = /\r?\n\s*<a id="detail-wa-btn"[\s\S]*?<\/a>/;
if (!waBtnRegex.test(prodHtml)) {
    throw new Error('FAIL: detail-wa-btn anchor not found in product.html');
}
prodHtml = prodHtml.replace(waBtnRegex, '');
console.log('✔ Removed #detail-wa-btn anchor from product.html');

// Add null check to lines 1602 & 1624
const jsWaUpdate1 = "document.getElementById('detail-wa-btn').href = `https://wa.me/919330507738?text=${encodeURIComponent(waMsg)}`;";
const jsWaSafe = "const detailWaBtn = document.getElementById('detail-wa-btn'); if (detailWaBtn) detailWaBtn.href = `https://wa.me/919330507738?text=${encodeURIComponent(waMsg)}`;";

if (!prodHtml.includes(jsWaUpdate1)) {
    throw new Error('FAIL: document.getElementById(\'detail-wa-btn\').href not found in product.html');
}
prodHtml = prodHtml.replaceAll(jsWaUpdate1, jsWaSafe);
console.log('✔ Added safe null-check for #detail-wa-btn in product.html JS logic');

fs.writeFileSync('product.html', prodHtml, 'utf8');

// 2. UPDATE DOC-20260821-WA0010.html
let docHtml = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
const docWaBtnRegex = /\r?\n\s*<a id="wa-btn-\$\{p\.id\}"[\s\S]*?<\/a>/;
if (!docWaBtnRegex.test(docHtml)) {
    throw new Error('FAIL: wa-btn-${p.id} anchor not found in DOC-20260821-WA0010.html');
}
docHtml = docHtml.replace(docWaBtnRegex, '');
console.log('✔ Removed #wa-btn-${p.id} anchor from DOC-20260821-WA0010.html');

fs.writeFileSync('DOC-20260821-WA0010.html', docHtml, 'utf8');

console.log('\n🎉 ALL UPDATES APPLIED SUCCESSFULLY!');

