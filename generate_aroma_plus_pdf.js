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

const categoryDisplayNames = {
  'switch and sockets': 'Artica Series Modular Switches, Sockets & Protection',
  'Modular Plates': 'Enzo & Flat Modular Cover Plates',
  'Fans': 'Aroma Plus Fans & Ventilation',
  'accesories': 'Aroma Plus Electrical Extension Accessories'
};

const grouped = {};
products.forEach(p => {
  const catKey = p.category || 'General';
  if (!grouped[catKey]) grouped[catKey] = [];
  grouped[catKey].push(p);
});

let html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Aroma Plus - New Products & Official Catalogue</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap');
  
  @page {
    size: A4 portrait;
    margin: 10mm 10mm 12mm 10mm;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #1e293b;
    background: #ffffff;
    font-size: 10px;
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
    margin-bottom: 14px;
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
    padding: 16px 20px;
    border-radius: 8px;
    margin-bottom: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-left: 6px solid #f59e0b;
  }

  .header-title h1 {
    font-size: 20px;
    font-weight: 900;
    letter-spacing: -0.5px;
    color: #ffffff;
    margin-bottom: 3px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .header-title p {
    font-size: 11px;
    color: #fecaca;
    font-weight: 600;
  }

  .header-meta {
    text-align: right;
    font-size: 9.5px;
    color: #fef2f2;
    line-height: 1.45;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    margin-bottom: 14px;
  }

  .stat-card {
    background: #fef2f2;
    border: 1px solid #fecaca;
    padding: 7px 10px;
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
    font-size: 14px;
    font-weight: 800;
    color: #7f1d1d;
    margin-top: 1px;
  }

  .category-section {
    margin-bottom: 14px;
    page-break-inside: auto;
  }

  .category-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #f8fafc;
    border-left: 4px solid #dc2626;
    padding: 5px 9px;
    border-radius: 0 5px 5px 0;
    margin-bottom: 5px;
    page-break-after: avoid;
  }

  .category-title {
    font-size: 11.5px;
    font-weight: 800;
    color: #0f172a;
  }

  .category-badge {
    font-size: 9px;
    font-weight: 700;
    background: #fee2e2;
    color: #991b1b;
    padding: 2px 7px;
    border-radius: 10px;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 4px;
    font-size: 9.5px;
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
    color: #475569;
    font-weight: 700;
    font-size: 8.5px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    padding: 5px 5px;
    border-bottom: 1.5px solid #cbd5e1;
    text-align: left;
  }

  td {
    padding: 5px 5px;
    border-bottom: 1px solid #f1f5f9;
    vertical-align: middle;
  }

  tr:nth-child(even) td {
    background-color: #fafbfc;
  }

  .col-id {
    font-family: 'JetBrains Mono', monospace;
    font-size: 8px;
    font-weight: 600;
    color: #64748b;
    white-space: nowrap;
    width: 55px;
  }

  .col-img {
    width: 46px;
    text-align: center;
  }

  .prod-thumb {
    width: 40px;
    height: 40px;
    object-fit: contain;
    border-radius: 4px;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    padding: 1px;
  }

  .col-product {
    font-weight: 700;
    color: #0f172a;
    width: 190px;
  }

  .col-spec {
    font-size: 8.5px;
    color: #64748b;
    margin-top: 1px;
    font-weight: 400;
  }

  .col-brand {
    width: 75px;
  }

  .brand-badge {
    display: inline-block;
    padding: 2px 5px;
    border-radius: 3px;
    font-size: 8px;
    font-weight: 700;
    background: #fee2e2;
    color: #991b1b;
    white-space: nowrap;
  }

  .col-variants {
    font-size: 8.5px;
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
    font-weight: 700;
    color: #b91c1c;
    text-align: right;
    white-space: nowrap;
    width: 65px;
    font-size: 10px;
  }

  .footer-note {
    margin-top: 14px;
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
      ⚡ <strong>Aroma Plus – New Products Official Catalogue</strong> (${products.length} Items Listed)
    </div>
    <div class="banner-actions">
      <a href="/download-aroma-pdf" class="btn btn-download" download="Aroma_Plus_New_Products_Catalogue.pdf">
        ⬇️ Download Aroma Plus PDF
      </a>
      <button onclick="window.print()" class="btn btn-print">
        🖨️ Print / Save As
      </button>
      <a href="/" class="btn btn-home">
        🏠 Return to Store
      </a>
    </div>
  </div>
</div>

<div class="header">
  <div class="header-title">
    <h1>⚡ AROMA PLUS — ELECTRIC SOLUTION</h1>
    <p>New Products Inventory & Specifications Catalogue</p>
  </div>
  <div class="header-meta">
    <div><strong>Brand:</strong> Aroma Plus Electric</div>
    <div><strong>Total Series:</strong> ${products.length} Product Lines</div>
    <div><strong>Pricing Status:</strong> Official Price On Enquiry (??)</div>
  </div>
</div>

<div class="stats-grid">
  <div class="stat-card">
    <div class="label">Brand Items</div>
    <div class="value">${products.length} Products</div>
  </div>
  <div class="stat-card">
    <div class="label">Categories</div>
    <div class="value">${Object.keys(grouped).length} Categories</div>
  </div>
  <div class="stat-card">
    <div class="label">Certification</div>
    <div class="value">ISI Certified</div>
  </div>
  <div class="stat-card">
    <div class="label">Price Standard</div>
    <div class="value">Wholesale Ready (??)</div>
  </div>
</div>
`;

let slNo = 1;
for (const [catKey, catProducts] of Object.entries(grouped)) {
  const catName = categoryDisplayNames[catKey] || catKey;
  html += `
  <div class="category-section">
    <div class="category-header">
      <div class="category-title">${catName}</div>
      <div class="category-badge">${catProducts.length} Product Series</div>
    </div>
    <table>
      <thead>
        <tr>
          <th style="width: 20px;">#</th>
          <th style="width: 46px;">Image</th>
          <th style="width: 55px;">ID</th>
          <th>Product Name & Specifications</th>
          <th>Codes / Variants / Options</th>
          <th style="text-align: right; width: 65px;">Price</th>
        </tr>
      </thead>
      <tbody>
  `;

  catProducts.forEach(p => {
    let variantsStr = '-';
    if (p.subVariantPrices && typeof p.subVariantPrices === 'object') {
      const vKeys = Object.keys(p.subVariantPrices);
      variantsStr = vKeys.map(k => {
        const vp = p.subVariantPrices[k];
        const vPriceStr = vp === '??' ? '??' : `₹${vp}`;
        return `<span class="variant-tag"><b>${k}:</b> ${vPriceStr}</span>`;
      }).join(' ');
    }

    const basePriceStr = p.price === '??' || isNaN(Number(p.price)) ? '??' : `₹${Number(p.price).toLocaleString('en-IN')}`;
    const imgSrc = (Array.isArray(p.images) && p.images.length > 0) ? p.images[0] : `product-images/${p.id}.webp`;

    html += `
      <tr>
        <td style="color: #94a3b8; font-size: 8px;">${slNo++}</td>
        <td class="col-img">
          <img src="${imgSrc}" alt="${p.name}" class="prod-thumb" onerror="this.style.display='none'">
        </td>
        <td class="col-id">${p.id}</td>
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
  `;
}

html += `
<div class="footer-note">
  <strong>Aroma Plus Electric Solutions</strong> • Official Product Specifications & Catalogue. All series engineered for superior durability, sleek aesthetics, and safety. Prices available upon request (??).
</div>

</body>
</html>
`;

const htmlPath = path.join(__dirname, 'Aroma_Plus_New_Products_Catalogue.html');
const pdfPath = path.join(__dirname, 'Aroma_Plus_New_Products_Catalogue.pdf');

fs.writeFileSync(htmlPath, html, 'utf8');
console.log('Saved Aroma Plus HTML to:', htmlPath);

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
