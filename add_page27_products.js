const fs = require('fs');
const path = require('path');

const productsFilePath = path.join(__dirname, 'js/data/products.js');
const fileContent = fs.readFileSync(productsFilePath, 'utf8');

const arrayMatch = fileContent.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
if (!arrayMatch) {
  console.error('Could not find originalProducts array');
  process.exit(1);
}

const currentProducts = eval(arrayMatch[1]);
console.log('Current total products:', currentProducts.length);

// =============================================================
// PAGE 27: AERO+ SERIES
// 32% discount: price = Math.round(mrp * 0.68 * 100) / 100
// =============================================================
const p27_products = [
  // --- SMILE 6A. SWITCHES / INDICATOR ---
  {
    id: "aroma-aero-2501-smile-1way",
    name: "Aroma Plus AERO+ Series Smile [2501] 6A 1 Way Switch",
    code: "2501",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 16.32,
    originalPrice: 24,
    discountPercent: 32,
    emoji: "🔘",
    spec: "6A 1 Way switch in AERO+ Smile curved profile • ISI Certified (IS:3854) • Packaging: 20 pcs • MRP: ₹24.00",
    images: ["product-images/aroma-aero-2501.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Smile",
      "Type": "6A 1 Way Switch",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Certification": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-aero-2502-smile-2way",
    name: "Aroma Plus AERO+ Series Smile [2502] 6A 2 Way Switch",
    code: "2502",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 23.12,
    originalPrice: 34,
    discountPercent: 32,
    emoji: "🔘",
    spec: "6A 2 Way switch in AERO+ Smile curved profile • Packaging: 20 pcs • MRP: ₹34.00",
    images: ["product-images/aroma-aero-2502.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Smile",
      "Type": "6A 2 Way Switch",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-aero-2503-smile-bell-push",
    name: "Aroma Plus AERO+ Series Smile [2503] 6A Bell Push Switch",
    code: "2503",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 23.12,
    originalPrice: 34,
    discountPercent: 32,
    emoji: "🔔",
    spec: "6A Bell Push switch with bell symbol in AERO+ Smile profile • Packaging: 20 pcs • MRP: ₹34.00",
    images: ["product-images/aroma-aero-2503.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Smile",
      "Type": "6A Bell Push Switch",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-aero-2504-smile-neon-indicator",
    name: "Aroma Plus AERO+ Series Smile [2504] Neon Indicator",
    code: "2504",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 23.12,
    originalPrice: 34,
    discountPercent: 32,
    emoji: "🔴",
    spec: "Neon indicator with high-visibility red lens in AERO+ Smile profile • Packaging: 20 pcs • MRP: ₹34.00",
    images: ["product-images/aroma-aero-2504.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Smile",
      "Type": "Neon Indicator",
      "Voltage": "240V AC",
      "Lens Color": "Red",
      "Packaging": "20 pcs"
    }
  },

  // --- FINE 6A. SWITCHES / INDICATOR ---
  {
    id: "aroma-aero-2505-fine-1way",
    name: "Aroma Plus AERO+ Series Fine [2505] 6A 1 Way Switch",
    code: "2505",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 16.32,
    originalPrice: 24,
    discountPercent: 32,
    emoji: "🔘",
    spec: "6A 1 Way switch in AERO+ Fine geometric flat profile • ISI Certified (IS:3854) • Packaging: 20 pcs • MRP: ₹24.00",
    images: ["product-images/aroma-aero-2505.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Fine",
      "Type": "6A 1 Way Switch",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Certification": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-aero-2506-fine-2way",
    name: "Aroma Plus AERO+ Series Fine [2506] 6A 2 Way Switch",
    code: "2506",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 23.12,
    originalPrice: 34,
    discountPercent: 32,
    emoji: "🔘",
    spec: "6A 2 Way switch in AERO+ Fine geometric flat profile • Packaging: 20 pcs • MRP: ₹34.00",
    images: ["product-images/aroma-aero-2506.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Fine",
      "Type": "6A 2 Way Switch",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-aero-2507-fine-bell-push",
    name: "Aroma Plus AERO+ Series Fine [2507] 6A Bell Push Switch",
    code: "2507",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 23.12,
    originalPrice: 34,
    discountPercent: 32,
    emoji: "🔔",
    spec: "6A Bell Push switch with bell symbol in AERO+ Fine flat profile • Packaging: 20 pcs • MRP: ₹34.00",
    images: ["product-images/aroma-aero-2507.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Fine",
      "Type": "6A Bell Push Switch",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-aero-2508-fine-neon-indicator",
    name: "Aroma Plus AERO+ Series Fine [2508] Neon Indicator",
    code: "2508",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 23.12,
    originalPrice: 34,
    discountPercent: 32,
    emoji: "🔴",
    spec: "Neon indicator with high-visibility red lens in AERO+ Fine profile • Packaging: 20 pcs • MRP: ₹34.00",
    images: ["product-images/aroma-aero-2508.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Fine",
      "Type": "Neon Indicator",
      "Voltage": "240V AC",
      "Lens Color": "Red",
      "Packaging": "20 pcs"
    }
  },

  // --- SOCKETS ---
  {
    id: "aroma-aero-2509a-3pin-socket",
    name: "Aroma Plus AERO+ Series [2509A] 3 Pin Socket",
    code: "2509A",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 27.20,
    originalPrice: 40,
    discountPercent: 32,
    emoji: "🔌",
    spec: "3 Pin socket with phosphor bronze sleeves in AERO+ Series • ISI Certified (IS:1293) • Packaging: 10 pcs • MRP: ₹40.00",
    images: ["product-images/aroma-aero-2509a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "3 Pin Socket",
      "Voltage": "240V AC",
      "Certification": "IS:1293 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-aero-2510-2pin-socket",
    name: "Aroma Plus AERO+ Series [2510] 2 Pin Socket",
    code: "2510",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 23.12,
    originalPrice: 34,
    discountPercent: 32,
    emoji: "🔌",
    spec: "2 Pin socket with safety sleeves in AERO+ Series • Packaging: 20 pcs • MRP: ₹34.00",
    images: ["product-images/aroma-aero-2510.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "2 Pin Socket",
      "Voltage": "240V AC",
      "Packaging": "20 pcs"
    }
  },

  // --- DIMMERS & REGULATORS (Flush) ---
  {
    id: "aroma-aero-2511-mini-dimmer",
    name: "Aroma Plus AERO+ Series [2511] Mini Dimmer 450 Watts (Flush)",
    code: "2511",
    brand: "Aroma plus",
    category: "Fans",
    price: 95.20,
    originalPrice: 140,
    discountPercent: 32,
    emoji: "💡",
    spec: "Mini light dimmer 450W with flush-mount rotary dial in AERO+ Series • Packaging: 10 pcs • MRP: ₹140.00",
    images: ["product-images/aroma-aero-2511.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series (Flush)",
      "Type": "Mini Dimmer",
      "Wattage": "450 Watts",
      "Voltage": "240V AC",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-aero-2512-medium-dimmer",
    name: "Aroma Plus AERO+ Series [2512] Medium Dimmer 450 Watts (Flush)",
    code: "2512",
    brand: "Aroma plus",
    category: "Fans",
    price: 102.00,
    originalPrice: 150,
    discountPercent: 32,
    emoji: "💡",
    spec: "Medium light dimmer 450W with enlarged flush dial in AERO+ Series • Packaging: 10 pcs • MRP: ₹150.00",
    images: ["product-images/aroma-aero-2512.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series (Flush)",
      "Type": "Medium Dimmer",
      "Wattage": "450 Watts",
      "Voltage": "240V AC",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-aero-2513-4step-regulator",
    name: "Aroma Plus AERO+ Series [2513] 4 Step Fan Regulator (Flush)",
    code: "2513",
    brand: "Aroma plus",
    category: "Fans",
    price: 129.20,
    originalPrice: 190,
    discountPercent: 32,
    emoji: "🌀",
    spec: "4 Step hum-free fan regulator with flush rotary dial in AERO+ Series • Packaging: 10 pcs • MRP: ₹190.00",
    images: ["product-images/aroma-aero-2513.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series (Flush)",
      "Type": "4 Step Fan Regulator",
      "Voltage": "240V AC",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-aero-2514-5step-regulator",
    name: "Aroma Plus AERO+ Series [2514] 5 Step Fan Regulator (Flush)",
    code: "2514",
    brand: "Aroma plus",
    category: "Fans",
    price: 136.00,
    originalPrice: 200,
    discountPercent: 32,
    emoji: "🌀",
    spec: "5 Step hum-free fan regulator with circular fan graphic flush dial in AERO+ Series • Packaging: 10 pcs • MRP: ₹200.00",
    images: ["product-images/aroma-aero-2514.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series (Flush)",
      "Type": "5 Step Fan Regulator",
      "Voltage": "240V AC",
      "Packaging": "10 pcs"
    }
  },

  // --- DIMMERS & REGULATORS (Knob Ring - 'A' suffix) ---
  {
    id: "aroma-aero-2511a-mini-dimmer-knob",
    name: "Aroma Plus AERO+ Series [2511A] Mini Dimmer 450 Watts (Knob Ring)",
    code: "2511A",
    brand: "Aroma plus",
    category: "Fans",
    price: 102.00,
    originalPrice: 150,
    discountPercent: 32,
    emoji: "💡",
    spec: "Mini light dimmer 450W with tactile chrome knob ring in AERO+ Series • Packaging: 10 pcs • MRP: ₹150.00",
    images: ["product-images/aroma-aero-2511a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series (Knob)",
      "Type": "Mini Dimmer with Knob",
      "Wattage": "450 Watts",
      "Voltage": "240V AC",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-aero-2512a-medium-dimmer-knob",
    name: "Aroma Plus AERO+ Series [2512A] Medium Dimmer 450 Watts (Knob Ring)",
    code: "2512A",
    brand: "Aroma plus",
    category: "Fans",
    price: 108.80,
    originalPrice: 160,
    discountPercent: 32,
    emoji: "💡",
    spec: "Medium light dimmer 450W with tactile chrome knob ring in AERO+ Series • Packaging: 10 pcs • MRP: ₹160.00",
    images: ["product-images/aroma-aero-2512a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series (Knob)",
      "Type": "Medium Dimmer with Knob",
      "Wattage": "450 Watts",
      "Voltage": "240V AC",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-aero-2513a-4step-regulator-knob",
    name: "Aroma Plus AERO+ Series [2513A] 4 Step Fan Regulator (Knob Ring)",
    code: "2513A",
    brand: "Aroma plus",
    category: "Fans",
    price: 136.00,
    originalPrice: 200,
    discountPercent: 32,
    emoji: "🌀",
    spec: "4 Step hum-free fan regulator with tactile chrome knob ring in AERO+ Series • Packaging: 10 pcs • MRP: ₹200.00",
    images: ["product-images/aroma-aero-2513a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series (Knob)",
      "Type": "4 Step Fan Regulator with Knob",
      "Voltage": "240V AC",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-aero-2514a-5step-regulator-knob",
    name: "Aroma Plus AERO+ Series [2514A] 5 Step Fan Regulator (Knob Ring)",
    code: "2514A",
    brand: "Aroma plus",
    category: "Fans",
    price: 142.80,
    originalPrice: 210,
    discountPercent: 32,
    emoji: "🌀",
    spec: "5 Step hum-free fan regulator with tactile chrome knob ring in AERO+ Series • Packaging: 10 pcs • MRP: ₹210.00",
    images: ["product-images/aroma-aero-2514a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series (Knob)",
      "Type": "5 Step Fan Regulator with Knob",
      "Voltage": "240V AC",
      "Packaging": "10 pcs"
    }
  }
];

// Existing combo updates for Page 27
const existingComboUpdates = {
  'aroma-aero-smile-6a-switches': {
    code: '2501-2504',
    discountPercent: 32
  },
  'aroma-aero-fine-6a-switches': {
    code: '2505-2508',
    discountPercent: 32
  },
  'aroma-aero-sockets': {
    code: '2509A-2510',
    discountPercent: 32
  },
  'aroma-aero-dimmers-step-regulators': {
    code: '2511-2514',
    discountPercent: 32
  },
  'aroma-aero-knob-dimmers-regulators': {
    code: '2511A-2514A',
    discountPercent: 32
  }
};

// Helper to parse product code for ascending sort
function parseCode(code) {
  if (!code) return { group: 9, prefix: 'ZZZ', num: 999999, suffix: '' };
  const clean = String(code).trim().toUpperCase();
  
  // Group 1: A-prefix codes (e.g. A1181, A1262, A1262-A1270)
  const mA = clean.match(/^([A-Za-z]+)[\s\-]?(\d+)(.*)$/);
  if (mA) {
    return {
      group: 1,
      prefix: mA[1],
      num: parseInt(mA[2], 10),
      suffix: mA[3] || ''
    };
  }
  
  // Group 2: Pure numeric codes (e.g. 2401, 2401-2404, 2501, 2509A, 2511A)
  const mNum = clean.match(/^(\d+)(.*)$/);
  if (mNum) {
    return {
      group: 2,
      prefix: 'NUM',
      num: parseInt(mNum[1], 10),
      suffix: mNum[2] || ''
    };
  }
  
  return { group: 3, prefix: clean, num: 999999, suffix: '' };
}

function compareCodes(a, b) {
  const codeA = a.code || (a.name && a.name.match(/\[([A-Za-z0-9\-]+)\]/) ? a.name.match(/\[([A-Za-z0-9\-]+)\]/)[1] : '');
  const codeB = b.code || (b.name && b.name.match(/\[([A-Za-z0-9\-]+)\]/) ? b.name.match(/\[([A-Za-z0-9\-]+)\]/)[1] : '');
  const pa = parseCode(codeA);
  const pb = parseCode(codeB);
  
  if (pa.group !== pb.group) return pa.group - pb.group;
  if (pa.prefix !== pb.prefix) return pa.prefix.localeCompare(pb.prefix);
  if (pa.num !== pb.num) return pa.num - pb.num;
  if (pa.suffix !== pb.suffix) return pa.suffix.localeCompare(pb.suffix);
  
  const aColor = String(a.name).includes('Black') ? 2 : (String(a.name).includes('Grey') ? 1 : 0);
  const bColor = String(b.name).includes('Black') ? 2 : (String(b.name).includes('Grey') ? 1 : 0);
  return aColor - bColor;
}

// Partition: Base products vs Updated items
const isUpdatedItem = (p) => {
  const s = JSON.stringify(p).toLowerCase();
  return s.includes('creon') || 
         (s.includes('crystal') && p.category === 'Modular Plates') || 
         s.includes('kroma') ||
         (s.includes('axon') && p.category === 'Modular Plates') ||
         (s.includes('wave') && p.category === 'Modular Plates') ||
         p.id === 'aroma-surface-modular-gang-box-white' ||
         p.id === 'aroma-surface-modular-gang-box-silver' ||
         (p.id && p.id.includes('gangbox') && p.code && p.code.startsWith('A12')) ||
         // Page 23
         p.id === 'aroma-modular-open-surface-box-white' ||
         p.id === 'aroma-concealed-pvc-box-orange' ||
         p.id === 'aroma-concealed-metal-box-gi' ||
         (p.id && (p.id.includes('surface-box') || p.id.includes('pvc-box') || p.id.includes('metal-box')) && p.code && p.code.startsWith('A12')) ||
         // Page 25 & 26
         (p.id && p.id.startsWith('aroma-aeon-24')) ||
         p.id === 'aroma-aeon-6a-switches-indicator' ||
         p.id === 'aroma-aeon-sockets-fuse' ||
         p.id === 'aroma-aeon-dimmers-regulators' ||
         p.id === 'aroma-aeon-16a-switches-uni-socket' ||
         p.id === 'aroma-aeon-mini-3-in-one' ||
         p.id === 'aroma-combined-3-in-one-6-16a' ||
         p.id === 'aroma-double-ss-combined-junction-box' ||
         p.id === 'aroma-combined-5-in-one-6-16a' ||
         p.id === 'aroma-dp-switch-32a' ||
         p.id === 'aroma-tiny-tripper-mcb' ||
         // Page 27
         (p.id && p.id.startsWith('aroma-aero-25')) ||
         p.id === 'aroma-aero-smile-6a-switches' ||
         p.id === 'aroma-aero-fine-6a-switches' ||
         p.id === 'aroma-aero-sockets' ||
         p.id === 'aroma-aero-dimmers-step-regulators' ||
         p.id === 'aroma-aero-knob-dimmers-regulators';
};

const baseProducts = [];
const updatedProducts = [];

for (const p of currentProducts) {
  if (existingComboUpdates[p.id]) {
    Object.assign(p, existingComboUpdates[p.id]);
  }

  if (isUpdatedItem(p)) {
    updatedProducts.push(p);
  } else {
    baseProducts.push(p);
  }
}

// Add Page 27 individual products
for (const np of p27_products) {
  const idx = updatedProducts.findIndex(p => p.id === np.id);
  if (idx === -1) updatedProducts.push(np);
  else updatedProducts[idx] = np;
}

// Sort all updated items at the end in ascending code order
updatedProducts.sort(compareCodes);

// Combine final array
const finalProducts = [...baseProducts, ...updatedProducts];
console.log('Base products count (beginning):', baseProducts.length);
console.log('Updated products count (at the last):', updatedProducts.length);
console.log('Final total products in database:', finalProducts.length);

const outputCode = 'const originalProducts = ' + JSON.stringify(finalProducts, null, 4) + ';\n';
fs.writeFileSync(productsFilePath, outputCode, 'utf8');
console.log('Successfully written updated products to js/data/products.js!');
