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
// PAGE 19: AXON MODULAR PLATES WITH BASE
// 25% discount on catalogue MRP: price = Math.round(mrp * 0.75 * 100) / 100
// -------------------------------------------------------------
const axonIndividualPlates = [
  {
    id: "aroma-a1211-1m-axon-plate",
    name: "Aroma Plus Axon [A1211] 1 Module Plate with Base (1M)",
    code: "A1211",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 48.75,
    originalPrice: 65,
    discountPercent: 25,
    emoji: "🔲",
    spec: "1 Module (1M) Axon ultra-slim geometric cover plate with inner base • Packaging: 10 pcs • MRP: ₹65.00",
    images: ["product-images/aroma-axon-a1211.webp"]
  },
  {
    id: "aroma-a1212-2m-axon-plate",
    name: "Aroma Plus Axon [A1212] 2 Module Plate with Base (2M)",
    code: "A1212",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 48.75,
    originalPrice: 65,
    discountPercent: 25,
    emoji: "🔲",
    spec: "2 Module (2M) Axon ultra-slim geometric cover plate with inner base • Packaging: 10 pcs • MRP: ₹65.00",
    images: ["product-images/aroma-axon-a1212.webp"]
  },
  {
    id: "aroma-a1213-3m-axon-plate",
    name: "Aroma Plus Axon [A1213] 3 Module Plate with Base (3M)",
    code: "A1213",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 56.25,
    originalPrice: 75,
    discountPercent: 25,
    emoji: "🔲",
    spec: "3 Module (3M) Axon ultra-slim geometric cover plate with inner base • Packaging: 10 pcs • MRP: ₹75.00",
    images: ["product-images/aroma-axon-a1213.webp"]
  },
  {
    id: "aroma-a1214-4m-axon-plate",
    name: "Aroma Plus Axon [A1214] 4 Module Plate with Base (4M)",
    code: "A1214",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 75,
    originalPrice: 100,
    discountPercent: 25,
    emoji: "🔲",
    spec: "4 Module (4M) Axon ultra-slim geometric cover plate with inner base • Packaging: 10 pcs • MRP: ₹100.00",
    images: ["product-images/aroma-axon-a1214.webp"]
  },
  {
    id: "aroma-a1215-6m-axon-plate",
    name: "Aroma Plus Axon [A1215] 6 Module Plate with Base (6M)",
    code: "A1215",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 97.5,
    originalPrice: 130,
    discountPercent: 25,
    emoji: "🔲",
    spec: "6 Module (6M) Axon ultra-slim geometric cover plate with inner base • Packaging: 10 pcs • MRP: ₹130.00",
    images: ["product-images/aroma-axon-a1215.webp"]
  },
  {
    id: "aroma-a1216-8m-hz-axon-plate",
    name: "Aroma Plus Axon [A1216] 8 Module Horizontal Plate with Base (8M Hz)",
    code: "A1216",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 112.5,
    originalPrice: 150,
    discountPercent: 25,
    emoji: "🔲",
    spec: "8 Module Horizontal (8M Hz) Axon ultra-slim geometric cover plate with inner base • Packaging: 10 pcs • MRP: ₹150.00",
    images: ["product-images/aroma-axon-a1216.webp"]
  },
  {
    id: "aroma-a1217-8m-sq-axon-plate",
    name: "Aroma Plus Axon [A1217] 8 Module Square Plate with Base (8M Sq)",
    code: "A1217",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 112.5,
    originalPrice: 150,
    discountPercent: 25,
    emoji: "🔲",
    spec: "8 Module Square (8M Sq) Axon ultra-slim geometric cover plate with inner base • Packaging: 10 pcs • MRP: ₹150.00",
    images: ["product-images/aroma-axon-a1217.webp"]
  },
  {
    id: "aroma-a1218-12m-axon-plate",
    name: "Aroma Plus Axon [A1218] 12 Module Plate with Base (12M)",
    code: "A1218",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 142.5,
    originalPrice: 190,
    discountPercent: 25,
    emoji: "🔲",
    spec: "12 Module (12M) Axon ultra-slim geometric cover plate with inner base • Packaging: 05 pcs • MRP: ₹190.00",
    images: ["product-images/aroma-axon-a1218.webp"]
  },
  {
    id: "aroma-a1219-16m-axon-plate",
    name: "Aroma Plus Axon [A1219] 16 Module Plate with Base (16M)",
    code: "A1219",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 183.75,
    originalPrice: 245,
    discountPercent: 25,
    emoji: "🔲",
    spec: "16 Module (16M) Axon ultra-slim geometric cover plate with inner base • Packaging: 05 pcs • MRP: ₹245.00",
    images: ["product-images/aroma-axon-a1219.webp"]
  },
  {
    id: "aroma-a1220-18m-axon-plate",
    name: "Aroma Plus Axon [A1220] 18 Module Plate with Base (18M)",
    code: "A1220",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 187.5,
    originalPrice: 250,
    discountPercent: 25,
    emoji: "🔲",
    spec: "18 Module (18M) Axon ultra-slim geometric cover plate with inner base • Packaging: 05 pcs • MRP: ₹250.00",
    images: ["product-images/aroma-axon-a1220.webp"]
  }
];

// Update existing Axon combo products with exact codes & 25% off prices
const existingAxonUpdates = {
  "aroma-axon-modular-plates": {
    code: "A1211-A1220",
    price: 48.75,
    originalPrice: 65,
    discountPercent: 25,
    images: [
      "product-images/aroma-axon-a1213.webp",
      "product-images/aroma-axon-hero-white.webp",
      "product-images/aroma-axon-hero-wood.webp"
    ],
    subVariantPrices: {
      "A 1211: 1 Module Axon Plate (White)": 48.75,
      "A 1212: 2 Module Axon Plate (White)": 48.75,
      "A 1213: 3 Module Axon Plate (White)": 56.25,
      "A 1214: 4 Module Axon Plate (White)": 75,
      "A 1215: 6 Module Axon Plate (White)": 97.5,
      "A 1216: 8 Module Horizontal Axon Plate (White)": 112.5,
      "A 1217: 8 Module Square Axon Plate (White)": 112.5,
      "A 1218: 12 Module Axon Plate (White)": 142.5,
      "A 1219: 16 Module Axon Plate (White)": 183.75,
      "A 1220: 18 Module Axon Plate (White)": 187.5
    },
    variantImages: {
      "A 1211: 1 Module Axon Plate (White)": "product-images/aroma-axon-a1211.webp",
      "A 1212: 2 Module Axon Plate (White)": "product-images/aroma-axon-a1212.webp",
      "A 1213: 3 Module Axon Plate (White)": "product-images/aroma-axon-a1213.webp",
      "A 1214: 4 Module Axon Plate (White)": "product-images/aroma-axon-a1214.webp",
      "A 1215: 6 Module Axon Plate (White)": "product-images/aroma-axon-a1215.webp",
      "A 1216: 8 Module Horizontal Axon Plate (White)": "product-images/aroma-axon-a1216.webp",
      "A 1217: 8 Module Square Axon Plate (White)": "product-images/aroma-axon-a1217.webp",
      "A 1218: 12 Module Axon Plate (White)": "product-images/aroma-axon-a1218.webp",
      "A 1219: 16 Module Axon Plate (White)": "product-images/aroma-axon-a1219.webp",
      "A 1220: 18 Module Axon Plate (White)": "product-images/aroma-axon-a1220.webp"
    }
  },
  "aroma-axon-wood-texture-plate": {
    code: "A1211-WOOD",
    price: 105,
    originalPrice: 140,
    discountPercent: 25,
    images: [
      "product-images/aroma-axon-hero-wood.webp",
      "product-images/aroma-axon-a1213.webp"
    ],
    subVariantPrices: {
      "A 1211: 1 Module (1M) - Wood Texture": 105,
      "A 1212: 2 Module (2M) - Wood Texture": 105,
      "A 1213: 3 Module (3M) - Wood Texture": 127.5,
      "A 1214: 4 Module (4M) - Wood Texture": 138.75,
      "A 1215: 6 Module (6M) - Wood Texture": 221.25,
      "A 1216: 8 Module Horizontal (8M Hz) - Wood Texture": 247.5,
      "A 1217: 8 Module Square (8M Sq) - Wood Texture": 247.5,
      "A 1218: 12 Module (12M) - Wood Texture": 322.5,
      "A 1219: 16 Module (16M) - Wood Texture": 356.25,
      "A 1220: 18 Module (18M) - Wood Texture": 360
    },
    variantImages: {
      "1M / 2M Axon Plate (Wood Texture)": "product-images/aroma-axon-hero-wood.webp",
      "3M / 4M Axon Plate (Wood Texture)": "product-images/aroma-axon-hero-wood.webp",
      "6M / 8M Axon Plate (Wood Texture)": "product-images/aroma-axon-hero-wood.webp",
      "12M / 18M Axon Plate (Wood Texture)": "product-images/aroma-axon-hero-wood.webp"
    }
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

// Partition: Base products vs Updated items (Creon, Crystal, Kroma, Axon)
const isUpdatedItem = (p) => {
  const s = JSON.stringify(p).toLowerCase();
  return s.includes('creon') || 
         (s.includes('crystal') && p.category === 'Modular Plates') || 
         s.includes('kroma') ||
         (s.includes('axon') && p.category === 'Modular Plates');
};

const baseProducts = [];
const updatedProducts = [];

for (const p of currentProducts) {
  if (existingAxonUpdates[p.id]) {
    Object.assign(p, existingAxonUpdates[p.id]);
  }

  if (isUpdatedItem(p)) {
    updatedProducts.push(p);
  } else {
    baseProducts.push(p);
  }
}

// Add the 10 new Axon individual plates
for (const np of axonIndividualPlates) {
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
