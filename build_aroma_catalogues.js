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
const aromaProducts = allProducts.filter(p => String(p.brand || '').toLowerCase() === 'aroma plus');
console.log('Total Aroma Plus products in database:', aromaProducts.length);

// Extract clean product code
function extractCode(p) {
  if (p.code) return String(p.code).trim().toUpperCase();

  if (p.subVariantPrices && typeof p.subVariantPrices === 'object') {
    const keys = Object.keys(p.subVariantPrices);
    if (keys.length > 0) {
      const firstKey = keys[0];
      if (firstKey.startsWith('1M / 2M') || p.id.includes('kroma')) return 'A-1201';
      if (firstKey.includes('Creon Plate')) return 'A-1181';
      if (firstKey.includes('Crystal Glass')) return 'A-1191';
      if (firstKey.includes('Smarto Plate')) return 'A-1171';
      if (firstKey.includes('White Silver')) return 'A-1221';
      if (firstKey.includes('Aroma Plus')) {
        if (p.id.includes('cord')) return '2632';
        if (p.id.includes('computer')) return '2647';
      }
      const m = firstKey.match(/^([A-Za-z0-9\-]+(?:\s+[A-Za-z0-9\-]+)?)/);
      if (m) {
        let c = m[1].trim().replace(':', '');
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

function parseCode(code) {
  if (!code) return { hasLetter: true, letter: '', num: 0, suffix: '', isFan: false, raw: '' };
  const raw = String(code).trim().toUpperCase();

  if (raw.startsWith('FN')) {
    const numMatch = raw.match(/([0-9]+)/);
    return {
      hasLetter: true,
      letter: 'FN',
      num: numMatch ? parseInt(numMatch[1], 10) : 9999,
      suffix: raw,
      isFan: true,
      raw: raw
    };
  }

  const m = raw.match(/^([A-Z]+)[^0-9A-Z]*([0-9]+)(.*)$/);
  if (m) {
    return {
      hasLetter: true,
      letter: m[1],
      num: parseInt(m[2], 10),
      suffix: m[3] || '',
      isFan: false,
      raw: raw
    };
  }

  const numMatch = raw.match(/^([0-9]+)(.*)$/);
  if (numMatch) {
    return {
      hasLetter: false,
      letter: '',
      num: parseInt(numMatch[1], 10),
      suffix: numMatch[2] || '',
      isFan: false,
      raw: raw
    };
  }

  return {
    hasLetter: true,
    letter: raw,
    num: 0,
    suffix: '',
    isFan: false,
    raw: raw
  };
}

function compareCodes(c1, c2) {
  const p1 = parseCode(c1);
  const p2 = parseCode(c2);

  // Fans go to the very end
  if (p1.isFan && !p2.isFan) return 1;
  if (!p1.isFan && p2.isFan) return -1;
  if (p1.isFan && p2.isFan) {
    if (p1.num !== p2.num) return p1.num - p2.num;
    return p1.raw.localeCompare(p2.raw);
  }

  // Letters vs Letters (A -> B -> C -> N -> T)
  if (p1.hasLetter && p2.hasLetter) {
    if (p1.letter !== p2.letter) {
      return p1.letter.localeCompare(p2.letter);
    }
    if (p1.num !== p2.num) {
      return p1.num - p2.num;
    }
    return p1.suffix.localeCompare(p2.suffix);
  }

  // Letters before pure numbers
  if (p1.hasLetter && !p2.hasLetter) return -1;
  if (!p1.hasLetter && p2.hasLetter) return 1;

  // Pure numbers (2401 -> 2826)
  if (p1.num !== p2.num) {
    return p1.num - p2.num;
  }
  return p1.suffix.localeCompare(p2.suffix);
}

// Omit the redundant parent bundle cards from the PDF table so each product has 1 distinct card
const redundantParentIds = new Set([
  'aroma-rocker-switches-1m',
  'aroma-trak-switches-1m',
  'aroma-decent-switches-1m',
  'aroma-chrome-switches-1m',
  'aroma-sparkle-10a-switches-2m',
  'aroma-sparkle-20a-switches-2m',
  'aroma-enzo-modular-plates',
  'aroma-flat-modular-plates',
  'aroma-flat-white-plate',
  'aroma-flat-metallic-gold-plate',
  'aroma-flat-metallic-red-plate',
  'aroma-flat-texture-grey-wood-plate',
  'aroma-flat-texture-dark-walnut-plate',
  'aroma-flat-texture-light-oak-plate',
  'aroma-rocker-20-25a-switches-1m',
  'aroma-namo-switches-1m',
  'aroma-decent-20a-switches-1m',
  'aroma-decent-switches-2m'
]);

const cleanedProducts = aromaProducts.filter(p => !redundantParentIds.has(p.id));
cleanedProducts.forEach(p => p._code = extractCode(p));

// Separate Artica New Products
const articaIds = new Set([
  'aroma-a1001-core-1way', 'aroma-a1002-core-2way', 'aroma-a1003-core-bell', 'aroma-a1004-core-bell-ind',
  'aroma-a1005-core-20a-1way', 'aroma-a1006-core-20a-2way', 'aroma-a1007-core-20a-ind',
  'aroma-a1015-2m-1way', 'aroma-a1016-2m-2way', 'aroma-a1017-2m-bell', 'aroma-a1018-2m-bell-ind',
  'aroma-a1019-2m-20a-1way', 'aroma-a1020-2m-20a-2way', 'aroma-a1021-2m-20a-ind', 'aroma-a1022-2m-32a-dp',
  'aroma-a1023-1m-2pin-socket', 'aroma-a1024-2m-6a-5pin', 'aroma-a1025-2m-6a-3pin',
  'aroma-a1026-2m-6a-3pin-shutter', 'aroma-a1027-2m-6a-multi-shutter', 'aroma-a1028-2m-universal-multi-shutter',
  'aroma-a1029-2m-10a-20a-heavyduty', 'aroma-a1030-2m-16a-25a-power-shutter',
  'aroma-a1031-1m-indicator-red', 'aroma-a1032-1m-dummy-blank', 'aroma-a1033-1m-tv-socket',
  'aroma-a1034-1m-rj45-computer-socket', 'aroma-a1035-1m-usb-charger', 'aroma-a1036-1m-fuse-switch-module',
  'aroma-a1037-1m-fan-regulator', 'aroma-a1038-2m-fan-regulator', 'aroma-a1039-1m-4step-fan-regulator',
  'aroma-a1040-2m-5step-fan-regulator', 'aroma-a1041-1m-regulator-red-stripe',
  'aroma-a1042-2m-regulator-red-stripe', 'aroma-a1043-1m-4step-regulator-red-stripe',
  'aroma-a1044-2m-4step-regulator-red-stripe', 'aroma-a1045-2m-motor-starter-25a',
  'aroma-a1046-1m-mini-tripper-c16', 'aroma-a1047-2m-mini-tripper-c32a',
  'aroma-a1051-1m-enzo-plate', 'aroma-a1052-2m-enzo-plate', 'aroma-a1053-3m-enzo-plate',
  'aroma-a1054-4m-enzo-plate', 'aroma-a1055-6m-enzo-plate', 'aroma-a1056-8m-hz-enzo-plate',
  'aroma-a1057-8m-sq-enzo-plate', 'aroma-a1058-12m-enzo-plate', 'aroma-a1059-16m-enzo-plate',
  'aroma-a1060-18m-enzo-plate',
  'aroma-a1061-1m-flat-plate', 'aroma-a1062-2m-flat-plate', 'aroma-a1063-3m-flat-plate',
  'aroma-a1064-4m-flat-plate', 'aroma-a1065-6m-flat-plate', 'aroma-a1066-8m-hz-flat-plate',
  'aroma-a1067-8m-sq-flat-plate', 'aroma-a1068-12m-flat-plate', 'aroma-a1069-16m-flat-plate',
  'aroma-a1070-18m-flat-plate',
  'aroma-b1001-flat-1way', 'aroma-b1002-flat-2way', 'aroma-b1003-flat-bell', 'aroma-b1004-flat-bell-ind',
  'aroma-b1005-flat-20a-1way', 'aroma-b1006-flat-20a-2way', 'aroma-b1007-flat-20a-ind',
  'aroma-c1001-chrome-1way', 'aroma-c1002-chrome-2way', 'aroma-c1003-chrome-bell', 'aroma-c1004-chrome-20a-1way', 'aroma-c1005-chrome-20a-2way',
  'aroma-t1001-trak-1way', 'aroma-t1002-trak-2way', 'aroma-t1003-trak-bell', 'aroma-t1004-trak-bell-ind',
  'aroma-t1005-trak-20a-1way', 'aroma-t1006-trak-20a-2way', 'aroma-t1007-trak-20a-ind'
]);

const articaNewProducts = cleanedProducts.filter(p => articaIds.has(p.id));
const otherAromaProducts = cleanedProducts.filter(p => !articaIds.has(p.id));

// Sort Artica New Products strictly in ascending code order:
// A1001 -> A1007 -> A-1015 -> A-1022 -> B1001 -> B1007 -> C1001 -> C1005 -> T1001 -> T1007
articaNewProducts.sort((a, b) => compareCodes(a._code, b._code));

// Sort other Aroma products strictly in ascending code order
otherAromaProducts.sort((a, b) => compareCodes(a._code, b._code));

console.log(`Artica New Products count: ${articaNewProducts.length}`);
console.log(`Other Aroma products count: ${otherAromaProducts.length}`);

// Helper to render shared CSS
function getSharedStyles() {
  return `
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
      font-size: 9px;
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

    .btn-secondary-dl {
      background: #fef2f2;
      color: #991b1b;
      border: 1px solid #fecaca;
    }
    .btn-secondary-dl:hover {
      background: #fee2e2;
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
      font-size: 17px;
      font-weight: 900;
      letter-spacing: -0.5px;
      color: #ffffff;
      margin-bottom: 2px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .header-title p {
      font-size: 10px;
      color: #fecaca;
      font-weight: 600;
    }

    .header-meta {
      text-align: right;
      font-size: 8.5px;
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
      break-inside: avoid;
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
      width: 26px;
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
      width: 210px;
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

    .col-pkg {
      width: 75px;
      font-size: 8.5px;
      color: #475569;
      font-weight: 600;
      text-align: center;
    }

    .pkg-badge {
      display: inline-block;
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      border-radius: 3px;
      padding: 1px 5px;
      font-size: 8px;
      font-weight: 700;
      color: #334155;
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
      font-size: 9.5px;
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
  `;
}

// Section classifier for the complete catalogue
function getSectionTitle(code) {
  const c = code.toUpperCase();
  if (c.startsWith('A100') || c.startsWith('A-101') || c.startsWith('A-102') || c.startsWith('B100') || c.startsWith('C100') || c.startsWith('T100')) {
    return '🌟 Artica Modular Series — New Products Showcase (Page 01: A1001 - T1007)';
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

function extractPackaging(p) {
  if (p.specifications && p.specifications.Packaging) {
    return p.specifications.Packaging;
  }
  if (p.spec) {
    const m = p.spec.match(/Packaging:\s*([0-9]+\s*pcs)/i);
    if (m) return m[1];
  }
  if (p._code.startsWith('A-101') || p._code.startsWith('A-102')) return '10 Pcs / Box';
  if (p._code.startsWith('A100') || p._code.startsWith('B100') || p._code.startsWith('C100') || p._code.startsWith('T100')) return '20 Pcs / Box';
  return '10 Pcs / Box';
}

// -------------------------------------------------------------
// BUILD DOCUMENT 1: FULL AROMA PLUS NEW PRODUCTS CATALOGUE (183 ITEMS)
// Combining Artica Series (A1001->T1007) and Full Range (A-1051->FN)
// -------------------------------------------------------------
const allOrderedProducts = [...articaNewProducts, ...otherAromaProducts];

let fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Aroma Plus - Official Catalogue & Price List (Ascending Order by Codes)</title>
<style>
${getSharedStyles()}
</style>
</head>
<body>

<div class="no-print">
  <div class="banner-actions-bar">
    <div class="banner-text">
      ⚡ <strong>Aroma Plus – Official Catalogue (Strict Ascending Order by Codes)</strong> (${allOrderedProducts.length} Items Listed)
    </div>
    <div class="banner-actions">
      <a href="/download-aroma-pdf" class="btn btn-download" download="Aroma_Plus_New_Products_Catalogue.pdf">
        ⬇️ Download Full Catalogue PDF
      </a>
      <a href="/download-artica-pdf" class="btn btn-secondary-dl" download="Aroma_Plus_Artica_New_Products.pdf">
        📄 Download Artica Only PDF (34 Items)
      </a>
      <button onclick="window.print()" class="btn btn-print">
        🖨️ Print / Save
      </button>
      <a href="/" class="btn btn-home">
        🏠 Return to Store
      </a>
    </div>
  </div>
</div>

<div class="header">
  <div class="header-title">
    <h1>⚡ AROMA PLUS — ELECTRIC SOLUTIONS</h1>
    <p>Official New Products & Comprehensive Inventory Catalogue (Strict Ascending Order by Product Codes)</p>
  </div>
  <div class="header-meta">
    <div><strong>Brand:</strong> Aroma Plus Electric</div>
    <div><strong>Total Products:</strong> ${allOrderedProducts.length} Items Listed</div>
    <div><strong>Code Order:</strong> Strictly Ascending (A1001 → T1007 → 2826 → FN)</div>
    <div><strong>Standard:</strong> ISI Certified Wholesale Inventory</div>
  </div>
</div>

<div class="stats-grid">
  <div class="stat-card">
    <div class="label">Total Products</div>
    <div class="value">${allOrderedProducts.length} Items</div>
  </div>
  <div class="stat-card">
    <div class="label">Code Ordering</div>
    <div class="value">Strict Ascending</div>
  </div>
  <div class="stat-card">
    <div class="label">New Products</div>
    <div class="value">34 Artica Models</div>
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
        <th style="width: 80px; text-align: center;">Packaging</th>
        <th>Variants / Specs Options</th>
        <th style="text-align: right; width: 65px;">Price (₹)</th>
      </tr>
    </thead>
    <tbody>
`;

let currentFullSection = '';
allOrderedProducts.forEach((p, idx) => {
  const sectionTitle = getSectionTitle(p._code);
  if (sectionTitle !== currentFullSection) {
    currentFullSection = sectionTitle;
    fullHtml += `
      <tr class="section-divider-row">
        <td colspan="7">${sectionTitle}</td>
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
  const pkgStr = extractPackaging(p);

  fullHtml += `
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
      <td class="col-pkg">
        <span class="pkg-badge">${pkgStr}</span>
      </td>
      <td class="col-variants">${variantsStr}</td>
      <td class="col-price">${basePriceStr}</td>
    </tr>
  `;
});

fullHtml += `
    </tbody>
  </table>
</div>

<div class="footer-note">
  <strong>Aroma Plus Electric Solutions</strong> • Official Product Specifications & Catalogue. All series engineered for superior durability, sleek aesthetics, and safety. Prices subject to trade discounts.
</div>

</body>
</html>
`;

const fullHtmlPath = path.join(__dirname, 'Aroma_Plus_New_Products_Catalogue.html');
const fullPdfPath = path.join(__dirname, 'Aroma_Plus_New_Products_Catalogue.pdf');
fs.writeFileSync(fullHtmlPath, fullHtml, 'utf8');
console.log('Saved Full Aroma Plus HTML to:', fullHtmlPath);


// -------------------------------------------------------------
// BUILD DOCUMENT 2: DEDICATED ARTICA NEW PRODUCTS CATALOGUE (34 ITEMS)
// Page 01 Artica Series strictly ordered by code:
// A1001-A1007 -> A-1015-A-1022 -> B1001-B1007 -> C1001-C1005 -> T1001-T1007
// -------------------------------------------------------------
let articaHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Aroma Plus - Artica Series New Products Catalogue (Ascending Order)</title>
<style>
${getSharedStyles()}
</style>
</head>
<body>

<div class="no-print">
  <div class="banner-actions-bar">
    <div class="banner-text">
      🌟 <strong>Aroma Plus Artica Series – Official New Products Catalogue</strong> (All 34 Models in Ascending Code Order)
    </div>
    <div class="banner-actions">
      <a href="/download-artica-pdf" class="btn btn-download" download="Aroma_Plus_Artica_New_Products.pdf">
        ⬇️ Download Artica PDF
      </a>
      <a href="/download-aroma-pdf" class="btn btn-secondary-dl" download="Aroma_Plus_New_Products_Catalogue.pdf">
        📚 Download Complete Catalogue PDF
      </a>
      <button onclick="window.print()" class="btn btn-print">
        🖨️ Print / Save
      </button>
      <a href="/" class="btn btn-home">
        🏠 Return to Store
      </a>
    </div>
  </div>
</div>

<div class="header">
  <div class="header-title">
    <h1>🌟 AROMA PLUS — ARTICA SERIES (NEW PRODUCTS)</h1>
    <p>Official Page 01 Catalogue: Core, Trak, Flat, Chrome & 2M Heavy Duty Switches (Ascending Codes)</p>
  </div>
  <div class="header-meta">
    <div><strong>Series:</strong> Artica Modular Collection</div>
    <div><strong>Total Models:</strong> 34 Switch Models (Page 01)</div>
    <div><strong>Order:</strong> Ascending Codes (A1001 → T1007)</div>
    <div><strong>Standard:</strong> IS:3854 ISI Certified</div>
  </div>
</div>

<div class="stats-grid">
  <div class="stat-card">
    <div class="label">Core Series (1M)</div>
    <div class="value">A1001 – A1007</div>
  </div>
  <div class="stat-card">
    <div class="label">2M Heavy Duty</div>
    <div class="value">A-1015 – A-1022</div>
  </div>
  <div class="stat-card">
    <div class="label">Flat Series (1M)</div>
    <div class="value">B1001 – B1007</div>
  </div>
  <div class="stat-card">
    <div class="label">Chrome & Trak (1M)</div>
    <div class="value">C1001 & T1007</div>
  </div>
</div>

<div class="catalogue-table-wrap">
  <table>
    <thead>
      <tr>
        <th class="col-num">#</th>
        <th class="col-code">Code</th>
        <th class="col-img">Image</th>
        <th>Product Model & Description</th>
        <th style="width: 80px; text-align: center;">Packaging</th>
        <th style="width: 70px; text-align: center;">Module</th>
        <th style="text-align: right; width: 70px;">Price (₹)</th>
      </tr>
    </thead>
    <tbody>
`;

function getArticaSubheader(code) {
  if (code.startsWith('A100')) return '🔹 Core Series Modular Switches (1M) — A1001 to A1007';
  if (code.startsWith('A-1015') || code.startsWith('A-1016') || code.startsWith('A-1017') || code.startsWith('A-1018')) return '🔹 10 Amp. Modular Switches & Bell Push (2M Wide) — A-1015 to A-1018';
  if (code.startsWith('A-1019') || code.startsWith('A-1020') || code.startsWith('A-1021') || code.startsWith('A-1022')) return '🔹 20 Amp. & 32 Amp. DP Modular Switches (2M Wide) — A-1019 to A-1022';
  if (code.startsWith('B100')) return '🔹 Flat Series Minimalist Modern Switches (1M) — B1001 to B1007';
  if (code.startsWith('C100')) return '🔹 Chrome Series Vertical Stripe Luxury Switches (1M) — C1001 to C1005';
  if (code.startsWith('T100')) return '🔹 Trak Series Aerodynamic Curved Switches (1M) — T1001 to T1007';
  return '🔹 Artica Series Switches';
}

let currentArticaSub = '';
articaNewProducts.forEach((p, idx) => {
  const sub = getArticaSubheader(p._code);
  if (sub !== currentArticaSub) {
    currentArticaSub = sub;
    articaHtml += `
      <tr class="section-divider-row">
        <td colspan="7">${sub}</td>
      </tr>
    `;
  }

  const basePriceStr = (p.price === '??' || isNaN(Number(p.price))) ? '??' : `₹${Number(p.price).toLocaleString('en-IN')}`;
  const imgSrc = (Array.isArray(p.images) && p.images.length > 0) ? p.images[0] : `product-images/${p.id}.webp`;
  const pkgStr = extractPackaging(p);
  const modStr = (p._code.startsWith('A-101') || p._code.startsWith('A-102')) ? '2 Module (2M)' : '1 Module (1M)';

  articaHtml += `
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
      <td class="col-pkg">
        <span class="pkg-badge">${pkgStr}</span>
      </td>
      <td style="text-align: center; font-size: 8px; font-weight: 700; color: #475569;">
        ${modStr}
      </td>
      <td class="col-price">${basePriceStr}</td>
    </tr>
  `;
});

articaHtml += `
    </tbody>
  </table>
</div>

<div class="footer-note">
  <strong>Aroma Plus Artica Series</strong> • Page 01 New Products Official Price List. IS:3854 ISI Certified Heavy Duty Silver Inlay Contacts.
</div>

</body>
</html>
`;

const articaHtmlPath = path.join(__dirname, 'Aroma_Plus_Artica_New_Products.html');
const articaPdfPath = path.join(__dirname, 'Aroma_Plus_Artica_New_Products.pdf');
fs.writeFileSync(articaHtmlPath, articaHtml, 'utf8');
console.log('Saved Artica Only HTML to:', articaHtmlPath);


// -------------------------------------------------------------
// GENERATE PDFS USING BROWSER
// -------------------------------------------------------------
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const browserBin = fs.existsSync(chromePath) ? chromePath : edgePath;

console.log('Browser executable:', browserBin);

console.log('Generating Full Aroma Plus PDF...');
const tempFullPdf = path.join(__dirname, 'temp_full_catalog.pdf');
const fullCmd = `"${browserBin}" --headless --disable-gpu --run-all-compositor-stages-before-draw --print-to-pdf="${tempFullPdf}" --no-pdf-header-footer "${fullHtmlPath}"`;
try {
  execSync(fullCmd, { stdio: 'inherit' });
  if (fs.existsSync(tempFullPdf)) {
    try {
      fs.copyFileSync(tempFullPdf, fullPdfPath);
      fs.unlinkSync(tempFullPdf);
      const stats = fs.statSync(fullPdfPath);
      console.log('Full Aroma Plus PDF Generated! File size:', (stats.size / 1024).toFixed(2), 'KB');
    } catch (lockErr) {
      console.log('Destination PDF locked by open viewer. Saved as fresh copy.');
      fs.renameSync(tempFullPdf, fullPdfPath.replace('.pdf', '.fresh.pdf'));
    }
  }
} catch (e) {
  console.error('Error printing Full PDF:', e.message);
}

console.log('Generating Dedicated Artica New Products PDF...');
const tempArticaPdf = path.join(__dirname, 'temp_artica_catalog.pdf');
const articaCmd = `"${browserBin}" --headless --disable-gpu --run-all-compositor-stages-before-draw --print-to-pdf="${tempArticaPdf}" --no-pdf-header-footer "${articaHtmlPath}"`;
try {
  execSync(articaCmd, { stdio: 'inherit' });
  if (fs.existsSync(tempArticaPdf)) {
    try {
      fs.copyFileSync(tempArticaPdf, articaPdfPath);
      fs.unlinkSync(tempArticaPdf);
      const stats = fs.statSync(articaPdfPath);
      console.log('Artica New Products PDF Generated! File size:', (stats.size / 1024).toFixed(2), 'KB');
    } catch (lockErr) {
      console.log('Destination Artica PDF locked by open viewer. Saved as fresh copy.');
      fs.renameSync(tempArticaPdf, articaPdfPath.replace('.pdf', '.fresh.pdf'));
    }
  }
} catch (e) {
  console.error('Error printing Artica PDF:', e.message);
}

console.log('\n--- VERIFICATION OF FIRST 15 IN ARTICA ---');
articaNewProducts.slice(0, 15).forEach((p, i) => console.log(`${String(i+1).padStart(2, '0')}. [${p._code.padEnd(8)}] ${p.name}`));

console.log('\n--- VERIFICATION OF REMAINING 19 IN ARTICA ---');
articaNewProducts.slice(15).forEach((p, i) => console.log(`${String(i+16).padStart(2, '0')}. [${p._code.padEnd(8)}] ${p.name}`));
