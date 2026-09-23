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

// -------------------------------------------------------------
// PAGE 20: WAVE MODULAR PLATES SUITABLE FOR WOODEN BOXES
// 25% discount on catalogue MRP: price = Math.round(mrp * 0.75 * 100) / 100
// -------------------------------------------------------------
const waveIndividualPlates = [
  {
    id: "aroma-a1221-1m-wave-plate",
    name: "Aroma Plus Wave [A1221] 1 Module Plate for Wooden Box (1M)",
    code: "A1221",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 48.75,
    originalPrice: 65,
    discountPercent: 25,
    emoji: "🔲",
    spec: "1 Module (1M) Wave wooden plate suitable for wooden boxes • Packaging: 10 pcs • MRP: ₹65.00",
    images: ["product-images/aroma-wave-a1221.webp"]
  },
  {
    id: "aroma-a1222-2m-wave-plate",
    name: "Aroma Plus Wave [A1222] 2 Module Plate for Wooden Box (2M)",
    code: "A1222",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 48.75,
    originalPrice: 65,
    discountPercent: 25,
    emoji: "🔲",
    spec: "2 Module (2M) Wave wooden plate suitable for wooden boxes • Packaging: 10 pcs • MRP: ₹65.00",
    images: ["product-images/aroma-wave-a1222.webp"]
  },
  {
    id: "aroma-a1223-3m-wave-plate",
    name: "Aroma Plus Wave [A1223] 3 Module Plate for Wooden Box (3M)",
    code: "A1223",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 60,
    originalPrice: 80,
    discountPercent: 25,
    emoji: "🔲",
    spec: "3 Module (3M) Wave wooden plate suitable for wooden boxes • Packaging: 10 pcs • MRP: ₹80.00",
    images: ["product-images/aroma-wave-a1223.webp"]
  },
  {
    id: "aroma-a1224-4m-wave-plate",
    name: "Aroma Plus Wave [A1224] 4 Module Plate for Wooden Box (4M)",
    code: "A1224",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 75,
    originalPrice: 100,
    discountPercent: 25,
    emoji: "🔲",
    spec: "4 Module (4M) Wave wooden plate suitable for wooden boxes • Packaging: 10 pcs • MRP: ₹100.00",
    images: ["product-images/aroma-wave-a1224.webp"]
  },
  {
    id: "aroma-a1225-6m-wave-plate",
    name: "Aroma Plus Wave [A1225] 6 Module Plate for Wooden Box (6M)",
    code: "A1225",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 90,
    originalPrice: 120,
    discountPercent: 25,
    emoji: "🔲",
    spec: "6 Module (6M) Wave wooden plate suitable for wooden boxes • Packaging: 10 pcs • MRP: ₹120.00",
    images: ["product-images/aroma-wave-a1225.webp"]
  },
  {
    id: "aroma-a1226-8m-hz-wave-plate",
    name: "Aroma Plus Wave [A1226] 8 Module Horizontal Plate for Wooden Box (8M Hz)",
    code: "A1226",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 105,
    originalPrice: 140,
    discountPercent: 25,
    emoji: "🔲",
    spec: "8 Module Horizontal (8M Hz) Wave wooden plate suitable for wooden boxes • Packaging: 10 pcs • MRP: ₹140.00",
    images: ["product-images/aroma-wave-a1226.webp"]
  },
  {
    id: "aroma-a1227-10m-hz-wave-plate",
    name: "Aroma Plus Wave [A1227] 10 Module Horizontal Plate for Wooden Box (10M Hz)",
    code: "A1227",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 112.5,
    originalPrice: 150,
    discountPercent: 25,
    emoji: "🔲",
    spec: "10 Module Horizontal (10M Hz) Wave wooden plate suitable for wooden boxes • Packaging: 10 pcs • MRP: ₹150.00",
    images: ["product-images/aroma-wave-a1227.webp"]
  },
  {
    id: "aroma-a1228-12m-hz-wave-plate",
    name: "Aroma Plus Wave [A1228] 12 Module Horizontal Plate for Wooden Box (12M Hz)",
    code: "A1228",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 153.75,
    originalPrice: 205,
    discountPercent: 25,
    emoji: "🔲",
    spec: "12 Module Horizontal (12M Hz) Wave wooden plate suitable for wooden boxes • Packaging: 10 pcs • MRP: ₹205.00",
    images: ["product-images/aroma-wave-a1228.webp"]
  },
  {
    id: "aroma-a1229-12m-sq-wave-plate",
    name: "Aroma Plus Wave [A1229] 12 Module Square Plate for Wooden Box (12M Sq)",
    code: "A1229",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 135,
    originalPrice: 180,
    discountPercent: 25,
    emoji: "🔲",
    spec: "12 Module Square (12M Sq) Wave wooden plate suitable for wooden boxes • Packaging: 10 pcs • MRP: ₹180.00",
    images: ["product-images/aroma-wave-a1229.webp"]
  },
  {
    id: "aroma-a1230-16m-wave-plate",
    name: "Aroma Plus Wave [A1230] 16 Module Plate for Wooden Box (16M)",
    code: "A1230",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 161.25,
    originalPrice: 215,
    discountPercent: 25,
    emoji: "🔲",
    spec: "16 Module (16M) Wave wooden plate suitable for wooden boxes • Packaging: 10 pcs • MRP: ₹215.00",
    images: ["product-images/aroma-wave-a1230.webp"]
  },
  {
    id: "aroma-a1231-18m-wave-plate",
    name: "Aroma Plus Wave [A1231] 18 Module Plate for Wooden Box (18M)",
    code: "A1231",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 187.5,
    originalPrice: 250,
    discountPercent: 25,
    emoji: "🔲",
    spec: "18 Module (18M) Wave wooden plate suitable for wooden boxes • Packaging: 10 pcs • MRP: ₹250.00",
    images: ["product-images/aroma-wave-a1231.webp"]
  },
  {
    id: "aroma-a1232-20m-wave-plate",
    name: "Aroma Plus Wave [A1232] 20 Module Plate for Wooden Box (20M)",
    code: "A1232",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 187.5,
    originalPrice: 250,
    discountPercent: 25,
    emoji: "🔲",
    spec: "20 Module (20M) Wave wooden plate suitable for wooden boxes • Packaging: 10 pcs • MRP: ₹250.00",
    images: ["product-images/aroma-wave-a1232.webp"]
  }
];

// Update existing Wave combo products with exact codes & updated hero images
const existingWaveUpdates = {
  "aroma-wave-modular-plates": {
    code: "A1221-A1232",
    price: 48.75,
    originalPrice: 65,
    discountPercent: 25,
    images: [
      "product-images/aroma-wave-a1223.webp",
      "product-images/aroma-wave-white-silver-plate.webp",
      "product-images/aroma-wave-grey-silver-plate.webp",
      "product-images/aroma-wave-black-silver-plate.webp"
    ]
  },
  "aroma-wave-color-plates": {
    code: "A1221-COLORS",
    price: 54,
    originalPrice: 72,
    discountPercent: 25,
    images: [
      "product-images/aroma-wave-white-silver-plate.webp",
      "product-images/aroma-wave-grey-silver-plate.webp",
      "product-images/aroma-wave-black-silver-plate.webp"
    ]
  },
  "aroma-wave-white-silver-plate": {
    code: "A1221-WS",
    price: 54,
    originalPrice: 72,
    discountPercent: 25,
    images: [
      "product-images/aroma-wave-white-silver-plate.webp",
      "product-images/aroma-wave-a1223.webp"
    ]
  },
  "aroma-wave-grey-silver-plate": {
    code: "A1221-GS",
    price: 86.25,
    originalPrice: 115,
    discountPercent: 25,
    images: [
      "product-images/aroma-wave-grey-silver-plate.webp",
      "product-images/aroma-wave-a1223.webp"
    ]
  },
  "aroma-wave-black-silver-plate": {
    code: "A1221-BS",
    price: 90,
    originalPrice: 120,
    discountPercent: 25,
    images: [
      "product-images/aroma-wave-black-silver-plate.webp",
      "product-images/aroma-wave-a1223.webp"
    ]
  }
};

// Helper to parse product code for ascending sort
function parseCode(code) {
  if (!code) return { prefix: 'ZZZ', num: 999999, suffix: '' };
  const clean = String(code).trim().toUpperCase();
  const m = clean.match(/^([A-Za-z]+)[\s\-]?(\d+)(.*)$/);
  if (m) {
    return {
      prefix: m[1],
      num: parseInt(m[2], 10),
      suffix: m[3] || ''
    };
  }
  const mNum = clean.match(/^(\d+)(.*)$/);
  if (mNum) {
    return {
      prefix: '',
      num: parseInt(mNum[1], 10),
      suffix: mNum[2] || ''
    };
  }
  return { prefix: clean, num: 999999, suffix: '' };
}

function compareCodes(a, b) {
  const codeA = a.code || (a.name && a.name.match(/\[([A-Za-z0-9\-]+)\]/) ? a.name.match(/\[([A-Za-z0-9\-]+)\]/)[1] : '');
  const codeB = b.code || (b.name && b.name.match(/\[([A-Za-z0-9\-]+)\]/) ? b.name.match(/\[([A-Za-z0-9\-]+)\]/)[1] : '');
  const pa = parseCode(codeA);
  const pb = parseCode(codeB);
  if (pa.prefix !== pb.prefix) return pa.prefix.localeCompare(pb.prefix);
  if (pa.num !== pb.num) return pa.num - pb.num;
  if (pa.suffix !== pb.suffix) return pa.suffix.localeCompare(pb.suffix);
  const aColor = String(a.name).includes('Black') ? 2 : (String(a.name).includes('Grey') ? 1 : 0);
  const bColor = String(b.name).includes('Black') ? 2 : (String(b.name).includes('Grey') ? 1 : 0);
  return aColor - bColor;
}

// Partition: Base products vs Updated items (Creon, Crystal, Kroma, Axon, Wave)
const isUpdatedItem = (p) => {
  const s = JSON.stringify(p).toLowerCase();
  return s.includes('creon') || 
         (s.includes('crystal') && p.category === 'Modular Plates') || 
         s.includes('kroma') ||
         (s.includes('axon') && p.category === 'Modular Plates') ||
         (s.includes('wave') && p.category === 'Modular Plates');
};

const baseProducts = [];
const updatedProducts = [];

for (const p of currentProducts) {
  if (existingWaveUpdates[p.id]) {
    Object.assign(p, existingWaveUpdates[p.id]);
  }

  if (isUpdatedItem(p)) {
    updatedProducts.push(p);
  } else {
    baseProducts.push(p);
  }
}

// Add the 12 new Wave individual plates
for (const np of waveIndividualPlates) {
  const existingIdx = updatedProducts.findIndex(p => p.id === np.id);
  if (existingIdx === -1) {
    updatedProducts.push(np);
  } else {
    updatedProducts[existingIdx] = np;
  }
}

// Sort all updated items at the end in ascending code order
updatedProducts.sort(compareCodes);

// Combine final array: base products first, all updated products at the last
const finalProducts = [...baseProducts, ...updatedProducts];
console.log('Base products count (at beginning):', baseProducts.length);
console.log('Updated products count (at the last):', updatedProducts.length);
console.log('Final total products in database:', finalProducts.length);

const outputCode = 'const originalProducts = ' + JSON.stringify(finalProducts, null, 4) + ';\n';
fs.writeFileSync(productsFilePath, outputCode, 'utf8');
console.log('Successfully written updated products to js/data/products.js!');
