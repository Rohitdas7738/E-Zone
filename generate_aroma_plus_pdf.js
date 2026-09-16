const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const content = fs.readFileSync(path.join(__dirname, 'js/data/products.js'), 'utf8');
const arrayMatch = content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
if (!arrayMatch) {
  console.error('Could not extract products');
  process.exit(1);
}

const allProducts = eval(arrayMatch[1]);
// Filter for all Aroma Plus products
const products = allProducts.filter(p => String(p.brand || '').toLowerCase() === 'aroma plus');
console.log('Successfully loaded ' + products.length + ' Aroma Plus products.');

// Function to extract primary product code
function extractCode(p) {
  if (p.code) return String(p.code).trim().toUpperCase();

  if (p.subVariantPrices && typeof p.subVariantPrices === 'object') {
    const keys = Object.keys(p.subVariantPrices);
    if (keys.length > 0) {
      const m = keys[0].match(/^([A-Za-z0-9\-]+(?:\s+[A-Za-z0-9\-]+)?)/);
      if (m) {
        let c = m[1].trim().replace(':', '');
        if (c === 'Creon Plate') return 'A-1181';
        if (c === 'Crystal Glass') return 'A-1191';
        if (c === 'Smarto Plate') return 'A-1171';
        if (c === 'White Silver') return 'A-1221';
        if (c === '1M / 2M') return 'A-1201';
        if (c === 'Aroma Plus') {
          if (p.id.includes('cord')) return '2632';
          if (p.id.includes('computer')) return '2647';
        }
        return c.replace(/\s+/g, '').toUpperCase();
      }
    }
  }

  if (p.spec) {
    const m = p.spec.match(/\(([A-Za-z0-9\-]+)/);
    if (m) return m[1].trim().replace(/\s+/g, '').toUpperCase();
  }

  if (p.id === 'fn-7') return 'FN-07';
  if (p.id === 'fn-13') return 'FN-13';
  if (p.id === 'new-prod-cooler-fan') return 'FN-COOLER';

  const m = p.id.match(/(a-?\d+|b-?\d+|c-?\d+|t-?\d+|\d+)/i);
  if (m) return m[1].toUpperCase();

  return p.id.toUpperCase();
}

// Attach extracted code to each product
products.forEach(p => {
  p._code = extractCode(p);
});

// Custom natural sort for codes:
// Series A -> B -> C -> N -> T -> 2000s -> FN
function compareCodesAscending(aCode, bCode) {
  const cleanA = aCode.toUpperCase();
  const cleanB = bCode.toUpperCase();

  const isAlphaA = /^[A-Z]/i.test(cleanA);
  const isAlphaB = /^[A-Z]/i.test(cleanB);

  // If both start with letters or both with numbers, natural compare
  if (isAlphaA === isAlphaB) {
    return cleanA.localeCompare(cleanB, undefined, { numeric: true, sensitivity: 'base' });
  }

  // Letters (Catalogue Page 01 Artica Series: A1001, B1001, C1001, T1001...) come first
  return isAlphaA ? -1 : 1;
}

// Sort all products in ascending order by product code
products.sort((a, b) => {
  const codeComp = compareCodesAscending(a._code, b._code);
  if (codeComp !== 0) return codeComp;
  return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
});

console.log('Products sorted in ascending order. First 3:', products.slice(0, 3).map(p => p._code + ': ' + p.name));
console.log('Last 3:', products.slice(-3).map(p => p._code + ': ' + p.name));

let html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Aroma Plus - New Products Official Catalogue (Sorted by Code)</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@600;700;800&display=swap');
  
  @page {
    size: A4 portrait;
    margin: 8mm 8mm 10mm 8mm;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #0f172a;
    background: #ffffff;
    font-size: 9.5px;
    line-height: 1.35;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .banner-actions-bar {
    position: sticky;
    top: 0;
    z-index: 999;
    background: #dc2626;
    color: #ffffff;
    padding: 10px 18px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 4px 12px rgba(220, 38, 38, 0.25);
    margin-bottom: 12px;
  }

  .banner-text {
    font-size: 12px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .banner-actions {
    display: flex;
    gap: 8px;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 6px 12px;
    border-radius: 6px;
    font-size: 10.5px;
    font-weight: 700;
    text-decoration: none;
    cursor: pointer;
    border: none;
    transition: all 0.2s ease;
  }

  .btn-download {
    background: #ffffff;
    color: #b91c1c;
  }
  .btn-download:hover {
    background: #fef2f2;
  }

  .btn-print {
    background: #991b1b;
    color: #ffffff;
  }
  .btn-print:hover {
    background: #7f1d1d;
  }

  .btn-home {
    background: #1e293b;
    color: #cbd5e1;
    border: 1px solid #475569;
  }
  .btn-home:hover {
    color: #ffffff;
    background: #0f172a;
  }

  @media print {
    .no-print {
      display: none !important;
    }
  }

  .header {
    background: linear-gradient(135deg, #b91c1c 0%, #7f1d1d 100%);
    color: #ffffff;
    padding: 14px 18px;
    border-radius: 8px;
    margin-bottom: 10px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-left: 6px solid #f59e0b;
  }

  .header-title h1 {
    font-size: 18px;
    font-weight: 900;
    letter-spacing: -0.5px;
    color: #ffffff;
    margin-bottom: 2px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .header-title p {
    font-size: 10.5px;
    color: #fecaca;
    font-weight: 600;
  }

  .header-meta {
    text-align: right;
    font-size: 9px;
    color: #fef2f2;
    line-height: 1.45;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    margin-bottom: 12px;
  }

  .stat-card {
    background: #fef2f2;
    border: 1px solid #fecaca;
    padding: 6px 10px;
    border-radius: 6px;
  }

  .stat-card .label {
    font-size: 8px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #991b1b;
  }

  .stat-card .value {
    font-size: 13px;
    font-weight: 800;
    color: #7f1d1d;
    margin-top: 1px;
  }

  .catalogue-table-wrap {
    width: 100%;
    margin-bottom: 12px;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 9px;
    background: #ffffff;
  }

  thead {
    display: table-header-group;
  }

  tr {
    page-break-inside: avoid;
    page-break-after: auto;
  }

  th {
    background: #f1f5f9;
    color: #334155;
    font-weight: 800;
    font-size: 8.5px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    padding: 6px 6px;
    border-bottom: 2px solid #cbd5e1;
    text-align: left;
  }

  td {
    padding: 5px 6px;
    border-bottom: 1px solid #e2e8f0;
    vertical-align: middle;
  }

  tr:nth-child(even) td {
    background-color: #fafbfc;
  }

  .col-num {
    width: 24px;
    color: #94a3b8;
    font-size: 8px;
    font-weight: 700;
    text-align: center;
  }

  .col-code {
    width: 65px;
    white-space: nowrap;
  }

  .code-badge {
    display: inline-block;
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.5px;
    font-weight: 800;
    color: #b91c1c;
    background: #fee2e2;
    border: 1px solid #fca5a5;
    padding: 2px 6px;
    border-radius: 4px;
    letter-spacing: 0.2px;
  }

  .col-img {
    width: 44px;
    text-align: center;
  }

  .prod-thumb {
    width: 38px;
    height: 38px;
    object-fit: contain;
    border-radius: 4px;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    padding: 1px;
    display: block;
    margin: 0 auto;
  }

  .col-product {
    width: 195px;
    font-weight: 700;
    color: #0f172a;
    font-size: 9.5px;
  }

  .col-spec {
    font-size: 8px;
    color: #64748b;
    margin-top: 1px;
    font-weight: 400;
  }

  .col-variants {
    font-size: 8px;
  }

  .variant-tag {
    display: inline-block;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 3px;
    padding: 1px 4px;
    margin: 1px 1px;
    white-space: nowrap;
  }

  .variant-tag b {
    color: #0f172a;
  }

  .col-price {
    font-family: 'JetBrains Mono', monospace;
    font-weight: 800;
    color: #b91c1c;
    text-align: right;
    white-space: nowrap;
    width: 65px;
    font-size: 10px;
  }

  .section-divider-row td {
    background: #f1f5f9 !important;
    border-top: 2px solid #dc2626;
    border-bottom: 2px solid #cbd5e1;
    padding: 7px 10px;
    font-weight: 800;
    color: #0f172a;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .footer-note {
    margin-top: 12px;
    padding: 8px 12px;
    background: #fef2f2;
    border: 1px dashed #fecaca;
    border-radius: 6px;
    font-size: 8px;
    color: #991b1b;
    text-align: center;
    page-break-inside: avoid;
  }
</style>
</head>
<body>

<div class="no-print">
  <div class="banner-actions-bar">
    <div class="banner-text">
      ⚡ <strong>Aroma Plus – Official Catalogue (Ascending Order by Codes)</strong> (${products.length} Products Listed)
    </div>
    <div class="banner-actions">
      <a href="/download-aroma-pdf" class="btn btn-download" download="Aroma_Plus_New_Products_Catalogue.pdf">
        ⬇️ Download Aroma Plus PDF
      </a>
      <button onclick="window.print()" class="btn btn-print">
        🖨️ Print / Save As
      </a>
      <a href="/" class="btn btn-home">
        🏠 Return to Store
      </a>
    </div>
  </div>
</div>

<div class="header">
  <div class="header-title">
    <h1>⚡ AROMA PLUS — ELECTRIC SOLUTIONS</h1>
    <p>Official Products Inventory & Specifications Catalogue (Indexed in Ascending Code Order)</p>
  </div>
  <div class="header-meta">
    <div><strong>Brand:</strong> Aroma Plus Electric</div>
    <div><strong>Total Products:</strong> ${products.length} Items Listed</div>
    <div><strong>Order Format:</strong> Strictly Ascending by Product Code</div>
    <div><strong>Standard:</strong> ISI Certified Wholesale Inventory</div>
  </div>
</div>

<div class="stats-grid">
  <div class="stat-card">
    <div class="label">Total Products</div>
    <div class="value">${products.length} Items</div>
  </div>
  <div class="stat-card">
    <div class="label">Sorting Order</div>
    <div class="value">Ascending Codes</div>
  </div>
  <div class="stat-card">
    <div class="label">Primary Series</div>
    <div class="value">Artica Modular</div>
  </div>
  <div class="stat-card">
    <div class="label">Certification</div>
    <div class="value">ISI Certified</div>
  </div>
</div>

<div class="catalogue-table-wrap">
  <table>
    <thead>
      <tr>
        <th class="col-num">#</th>
        <th class="col-code">Code</th>
        <th class="col-img">Image</th>
        <th>Product Name & Description</th>
        <th>Codes / Variants / Packaging Options</th>
        <th style="text-align: right; width: 65px;">Price (₹)</th>
      </tr>
    </thead>
    <tbody>
`;

let currentSectionKey = '';
function getSectionTitle(code) {
  const c = code.toUpperCase();
  if (c.startsWith('A100') || c.startsWith('A-101') || c.startsWith('A-102')) {
    return '⚡ Artica Series - Core Modular Switches & 2M Heavy Duty (A1001 - A1022)';
  }
  if (c.startsWith('T100')) {
    return '⚡ Artica Series - Trak Aerodynamic Curved Switches (T1001 - T1007)';
  }
  if (c.startsWith('B100')) {
    return '⚡ Artica Series - Flat Minimalist Modular Switches (B1001 - B1007)';
  }
  if (c.startsWith('C100')) {
    return '⚡ Artica Series - Chrome Vertical Stripe Luxury Switches (C1001 - C1005)';
  }
  if (c.startsWith('A-105') || c.startsWith('A-106') || c.startsWith('A117') || c.startsWith('A118') || c.startsWith('A119') || c.startsWith('A120') || c.startsWith('A121') || c.startsWith('A122')) {
    return '⚡ Modular Cover Plates & Designer Frames (A-1051 - A1231)';
  }
  if (c.startsWith('A11') || c.startsWith('B11') || c.startsWith('C11') || c.startsWith('N11')) {
    return '⚡ Modular Switches, Sockets, Regulators & Support Modules (1M & 2M)';
  }
  if (c.startsWith('A125') || c.startsWith('A126') || c.startsWith('A127') || c.startsWith('A128')) {
    return '⚡ Modular Gang Boxes, Concealed PVC & GI Metal Boxes';
  }
  if (c.startsWith('24')) {
    return '⚡ Aeon Series - Switches, Sockets, Dimmers & Combined Units (2401 - 2439)';
  }
  if (c.startsWith('25')) {
    return '⚡ Aero+ Series - Switches, Sockets, Plugs & Lamp Holders (2501 - 2605)';
  }
  if (c.startsWith('26')) {
    return '⚡ Electrical Accessories, Bells, Flex Boxes & Power Strips (2612 - 2647)';
  }
  if (c.startsWith('27')) {
    return '⚡ Circuit Protection - MCB, Isolators, Changeover & RCCB (2701 - 2768)';
  }
  if (c.startsWith('28')) {
    return '⚡ Distribution Boards & Surface AC Enclosure Boxes (2802 - 2826)';
  }
  if (c.startsWith('FN')) {
    return '⚡ Fans & Portable Ventilation Gadgets';
  }
  return '⚡ Aroma Plus Products';
}

products.forEach((p, idx) => {
  const sectionTitle = getSectionTitle(p._code);
  if (sectionTitle !== currentSectionKey) {
    currentSectionKey = sectionTitle;
    html += `
      <tr class="section-divider-row">
        <td colspan="6">${sectionTitle}</td>
      </tr>
    `;
  }

  let variantsStr = '-';
  if (p.subVariantPrices && typeof p.subVariantPrices === 'object') {
    const vKeys = Object.keys(p.subVariantPrices);
    if (vKeys.length > 0) {
      variantsStr = vKeys.map(k => {
        const vp = p.subVariantPrices[k];
        const vPriceStr = (vp === '??' || isNaN(Number(vp))) ? '??' : `₹${vp}`;
        return `<span class="variant-tag"><b>${k}:</b> ${vPriceStr}</span>`;
      }).join(' ');
    }
  }

  const basePriceStr = (p.price === '??' || isNaN(Number(p.price))) ? '??' : `₹${Number(p.price).toLocaleString('en-IN')}`;
  const imgSrc = (Array.isArray(p.images) && p.images.length > 0) ? p.images[0] : `product-images/${p.id}.webp`;

  html += `
    <tr>
      <td class="col-num">${idx + 1}</td>
      <td class="col-code">
        <span class="code-badge">${p._code}</span>
      </td>
      <td class="col-img">
        <img src="${imgSrc}" alt="${p.name}" class="prod-thumb" onerror="this.style.display='none'">
      </td>
      <td class="col-product">
        <div>${p.name}</div>
        <div class="col-spec">${p.spec || ''}</div>
      </td>
      <td class="col-variants">${variantsStr}</td>
      <td class="col-price">${basePriceStr}</td>
    </tr>
  `;
});

html += `
    </tbody>
  </table>
</div>

<div class="footer-note">
  <strong>Aroma Plus Electric Solutions</strong> • Official Product Specifications & Catalogue. All series engineered for superior durability, sleek aesthetics, and safety. Prices available upon request or as listed.
</div>

</body>
</html>
`;

const htmlPath = path.join(__dirname, 'Aroma_Plus_New_Products_Catalogue.html');
const pdfPath = path.join(__dirname, 'Aroma_Plus_New_Products_Catalogue.pdf');

fs.writeFileSync(htmlPath, html, 'utf8');
console.log('Saved sorted Aroma Plus HTML to:', htmlPath);

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const browserBin = fs.existsSync(chromePath) ? chromePath : edgePath;

console.log('Generating Aroma Plus PDF with:', browserBin);
const cmd = `"${browserBin}" --headless --disable-gpu --run-all-compositor-stages-before-draw --print-to-pdf="${pdfPath}" --no-pdf-header-footer "${htmlPath}"`;
execSync(cmd, { stdio: 'inherit' });

if (fs.existsSync(pdfPath)) {
  const stats = fs.statSync(pdfPath);
  console.log('Aroma Plus PDF Generated Successfully! File size:', (stats.size / 1024).toFixed(2), 'KB');
} else {
  console.error('PDF file was not created.');
}
