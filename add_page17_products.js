const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const productsFilePath = path.join(__dirname, 'js/data/products.js');
const fileContent = fs.readFileSync(productsFilePath, 'utf8');

const arrayMatch = fileContent.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
if (!arrayMatch) {
  console.error('Could not find originalProducts array');
  process.exit(1);
}

const currentProducts = eval(arrayMatch[1]);
console.log('Current total products:', currentProducts.length);

// Base products reference from commit e05b096
const oldContent = execSync('git show e05b096:js/data/products.js', { maxBuffer: 50 * 1024 * 1024 }).toString();
const oldMatch = oldContent.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
const oldProducts = eval(oldMatch[1]);
const oldIdSet = new Set(oldProducts.map(p => p.id));

// -------------------------------------------------------------
// PAGE 17: CRYSTAL MODULAR PLATES WITH BASE
// 25% discount on catalogue MRP: price = Math.round(mrp * 0.75 * 100) / 100
// -------------------------------------------------------------
const crystalIndividualPlates = [
  {
    id: "aroma-a1191-1m-crystal-plate",
    name: "Aroma Plus Crystal [A1191] 1 Module Glass Plate with Base (1M)",
    code: "A1191",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 270,
    originalPrice: 360,
    discountPercent: 25,
    emoji: "💎",
    spec: "1 Module (1M) Crystal luxury toughened glass cover plate with inner base & chrome silver bezel • Packaging: 10 pcs • MRP: ₹360.00",
    images: ["product-images/aroma-crystal-a1191.webp"],
    subVariantPrices: {
      "White Silver Glass": 270,
      "Pure Red Silver Glass": 270,
      "Peacock Blue Silver Glass": 270,
      "Copper Silver Glass": 270,
      "Metallic Grey Silver Glass": 270,
      "Matt Black Silver Glass": 270
    }
  },
  {
    id: "aroma-a1192-2m-crystal-plate",
    name: "Aroma Plus Crystal [A1192] 2 Module Glass Plate with Base (2M)",
    code: "A1192",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 270,
    originalPrice: 360,
    discountPercent: 25,
    emoji: "💎",
    spec: "2 Module (2M) Crystal luxury toughened glass cover plate with inner base & chrome silver bezel • Packaging: 10 pcs • MRP: ₹360.00",
    images: ["product-images/aroma-crystal-a1192.webp"],
    subVariantPrices: {
      "White Silver Glass": 270,
      "Pure Red Silver Glass": 270,
      "Peacock Blue Silver Glass": 270,
      "Copper Silver Glass": 270,
      "Metallic Grey Silver Glass": 270,
      "Matt Black Silver Glass": 270
    }
  },
  {
    id: "aroma-a1193-3m-crystal-plate",
    name: "Aroma Plus Crystal [A1193] 3 Module Glass Plate with Base (3M)",
    code: "A1193",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 315,
    originalPrice: 420,
    discountPercent: 25,
    emoji: "💎",
    spec: "3 Module (3M) Crystal luxury toughened glass cover plate with inner base & chrome silver bezel • Packaging: 10 pcs • MRP: ₹420.00",
    images: ["product-images/aroma-crystal-a1193.webp"],
    subVariantPrices: {
      "White Silver Glass": 315,
      "Pure Red Silver Glass": 315,
      "Peacock Blue Silver Glass": 315,
      "Copper Silver Glass": 315,
      "Metallic Grey Silver Glass": 315,
      "Matt Black Silver Glass": 315
    }
  },
  {
    id: "aroma-a1194-4m-crystal-plate",
    name: "Aroma Plus Crystal [A1194] 4 Module Glass Plate with Base (4M)",
    code: "A1194",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 352.5,
    originalPrice: 470,
    discountPercent: 25,
    emoji: "💎",
    spec: "4 Module (4M) Crystal luxury toughened glass cover plate with inner base & chrome silver bezel • Packaging: 10 pcs • MRP: ₹470.00",
    images: ["product-images/aroma-crystal-a1194.webp"],
    subVariantPrices: {
      "White Silver Glass": 352.5,
      "Pure Red Silver Glass": 352.5,
      "Peacock Blue Silver Glass": 352.5,
      "Copper Silver Glass": 352.5,
      "Metallic Grey Silver Glass": 352.5,
      "Matt Black Silver Glass": 352.5
    }
  },
  {
    id: "aroma-a1195-6m-crystal-plate",
    name: "Aroma Plus Crystal [A1195] 6 Module Glass Plate with Base (6M)",
    code: "A1195",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 427.5,
    originalPrice: 570,
    discountPercent: 25,
    emoji: "💎",
    spec: "6 Module (6M) Crystal luxury toughened glass cover plate with inner base & chrome silver bezel • Packaging: 10 pcs • MRP: ₹570.00",
    images: ["product-images/aroma-crystal-a1195.webp"],
    subVariantPrices: {
      "White Silver Glass": 427.5,
      "Pure Red Silver Glass": 427.5,
      "Peacock Blue Silver Glass": 427.5,
      "Copper Silver Glass": 427.5,
      "Metallic Grey Silver Glass": 427.5,
      "Matt Black Silver Glass": 427.5
    }
  },
  {
    id: "aroma-a1196-8m-hz-crystal-plate",
    name: "Aroma Plus Crystal [A1196] 8 Module Horizontal Glass Plate with Base (8M Hz)",
    code: "A1196",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 540,
    originalPrice: 720,
    discountPercent: 25,
    emoji: "💎",
    spec: "8 Module Horizontal (8M Hz) Crystal luxury toughened glass cover plate with inner base & chrome silver bezel • Packaging: 10 pcs • MRP: ₹720.00",
    images: ["product-images/aroma-crystal-a1196.webp"],
    subVariantPrices: {
      "White Silver Glass": 540,
      "Pure Red Silver Glass": 540,
      "Peacock Blue Silver Glass": 540,
      "Copper Silver Glass": 540,
      "Metallic Grey Silver Glass": 540,
      "Matt Black Silver Glass": 540
    }
  },
  {
    id: "aroma-a1197-8m-sq-crystal-plate",
    name: "Aroma Plus Crystal [A1197] 8 Module Square Glass Plate with Base (8M Sq)",
    code: "A1197",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 540,
    originalPrice: 720,
    discountPercent: 25,
    emoji: "💎",
    spec: "8 Module Square (8M Sq) Crystal luxury toughened glass cover plate with inner base & chrome silver bezel • Packaging: 10 pcs • MRP: ₹720.00",
    images: ["product-images/aroma-crystal-a1197.webp"],
    subVariantPrices: {
      "White Silver Glass": 540,
      "Pure Red Silver Glass": 540,
      "Peacock Blue Silver Glass": 540,
      "Copper Silver Glass": 540,
      "Metallic Grey Silver Glass": 540,
      "Matt Black Silver Glass": 540
    }
  },
  {
    id: "aroma-a1198-12m-crystal-plate",
    name: "Aroma Plus Crystal [A1198] 12 Module Glass Plate with Base (12M)",
    code: "A1198",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 690,
    originalPrice: 920,
    discountPercent: 25,
    emoji: "💎",
    spec: "12 Module (12M) Crystal luxury toughened glass cover plate with inner base & chrome silver bezel • Packaging: 05 pcs • MRP: ₹920.00",
    images: ["product-images/aroma-crystal-a1198.webp"],
    subVariantPrices: {
      "White Silver Glass": 690,
      "Pure Red Silver Glass": 690,
      "Peacock Blue Silver Glass": 690,
      "Copper Silver Glass": 690,
      "Metallic Grey Silver Glass": 690,
      "Matt Black Silver Glass": 690
    }
  },
  {
    id: "aroma-a1199-16m-crystal-plate",
    name: "Aroma Plus Crystal [A1199] 16 Module Glass Plate with Base (16M)",
    code: "A1199",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 772.5,
    originalPrice: 1030,
    discountPercent: 25,
    emoji: "💎",
    spec: "16 Module (16M) Crystal luxury toughened glass cover plate with inner base & chrome silver bezel • Packaging: 05 pcs • MRP: ₹1030.00",
    images: ["product-images/aroma-crystal-a1199.webp"],
    subVariantPrices: {
      "White Silver Glass": 772.5,
      "Pure Red Silver Glass": 772.5,
      "Peacock Blue Silver Glass": 772.5,
      "Copper Silver Glass": 772.5,
      "Metallic Grey Silver Glass": 772.5,
      "Matt Black Silver Glass": 772.5
    }
  },
  {
    id: "aroma-a1200-18m-crystal-plate",
    name: "Aroma Plus Crystal [A1200] 18 Module Glass Plate with Base (18M)",
    code: "A1200",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 900,
    originalPrice: 1200,
    discountPercent: 25,
    emoji: "💎",
    spec: "18 Module (18M) Crystal luxury toughened glass cover plate with inner base & chrome silver bezel • Packaging: 05 pcs • MRP: ₹1200.00",
    images: ["product-images/aroma-crystal-a1200.webp"],
    subVariantPrices: {
      "White Silver Glass": 900,
      "Pure Red Silver Glass": 900,
      "Peacock Blue Silver Glass": 900,
      "Copper Silver Glass": 900,
      "Metallic Grey Silver Glass": 900,
      "Matt Black Silver Glass": 900
    }
  }
];

// Color Plate Product: White Silver Glass (previously missing in catalog)
const whiteSilverGlassPlate = {
  id: "aroma-crystal-white-silver-plate",
  name: "Aroma Plus Crystal Series - White Silver Glass Modular Cover Plate",
  code: "A1193-WS",
  brand: "Aroma plus",
  category: "Modular Plates",
  price: 270,
  originalPrice: 360,
  discountPercent: 25,
  rating: 4.9,
  reviews: 36,
  badge: "CRYSTAL Series",
  isBestSeller: true,
  description: "Aroma Plus ELEVE11+ CRYSTAL White Silver premium toughened beveled glass cover plate with sleek silver inner bezel and heavy duty base grid.",
  features: [
    "Premium Ultra-Clear Toughened Glass Surface",
    "Precision Beveled Edges with Silver Inner Accent",
    "Scratch Resistant & Anti-Static Easy Clean Surface",
    "Supplied with Heavy Duty Polycarbonate Base Grid"
  ],
  specifications: {
    "Brand": "Aroma Plus",
    "Series": "CRYSTAL Glass",
    "Color": "White Silver Glass",
    "Sizes": "1M to 18M"
  },
  images: [
    "product-images/aroma-crystal-plate-white-silver.webp"
  ],
  subVariantPrices: {
    "A 1191: 1 Module (1M) - White Silver Glass": 270,
    "A 1192: 2 Module (2M) - White Silver Glass": 270,
    "A 1193: 3 Module (3M) - White Silver Glass": 315,
    "A 1194: 4 Module (4M) - White Silver Glass": 352.5,
    "A 1195: 6 Module (6M) - White Silver Glass": 427.5,
    "A 1196: 8 Module Horizontal (8M Hz) - White Silver Glass": 540,
    "A 1197: 8 Module Square (8M Sq) - White Silver Glass": 540,
    "A 1198: 12 Module (12M) - White Silver Glass": 690,
    "A 1199: 16 Module (16M) - White Silver Glass": 772.5,
    "A 1200: 18 Module (18M) - White Silver Glass": 900
  },
  variantImages: {
    "1M / 2M Crystal Glass Plate (White Silver)": "product-images/aroma-crystal-plate-white-silver.webp",
    "3M / 4M Crystal Glass Plate (White Silver)": "product-images/aroma-crystal-plate-white-silver.webp",
    "6M / 8M Crystal Glass Plate (White Silver)": "product-images/aroma-crystal-plate-white-silver.webp",
    "12M / 18M Crystal Glass Plate (White Silver)": "product-images/aroma-crystal-plate-white-silver.webp"
  }
};

// Update existing color plate products with exact codes & updated images
const existingCrystalUpdates = {
  "aroma-crystal-pure-red-plate": {
    code: "A1193-PR",
    price: 270,
    originalPrice: 360,
    discountPercent: 25,
    images: ["product-images/aroma-crystal-plate-pure-red-silver.webp"],
    subVariantPrices: {
      "A 1191: 1 Module (1M) - Pure Red Silver Glass": 270,
      "A 1192: 2 Module (2M) - Pure Red Silver Glass": 270,
      "A 1193: 3 Module (3M) - Pure Red Silver Glass": 315,
      "A 1194: 4 Module (4M) - Pure Red Silver Glass": 352.5,
      "A 1195: 6 Module (6M) - Pure Red Silver Glass": 427.5,
      "A 1196: 8 Module Horizontal (8M Hz) - Pure Red Silver Glass": 540,
      "A 1197: 8 Module Square (8M Sq) - Pure Red Silver Glass": 540,
      "A 1198: 12 Module (12M) - Pure Red Silver Glass": 690,
      "A 1199: 16 Module (16M) - Pure Red Silver Glass": 772.5,
      "A 1200: 18 Module (18M) - Pure Red Silver Glass": 900
    }
  },
  "aroma-crystal-peacock-blue-plate": {
    code: "A1193-PB",
    price: 270,
    originalPrice: 360,
    discountPercent: 25,
    images: ["product-images/aroma-crystal-plate-peacock-blue-silver.webp"],
    subVariantPrices: {
      "A 1191: 1 Module (1M) - Peacock Blue Silver Glass": 270,
      "A 1192: 2 Module (2M) - Peacock Blue Silver Glass": 270,
      "A 1193: 3 Module (3M) - Peacock Blue Silver Glass": 315,
      "A 1194: 4 Module (4M) - Peacock Blue Silver Glass": 352.5,
      "A 1195: 6 Module (6M) - Peacock Blue Silver Glass": 427.5,
      "A 1196: 8 Module Horizontal (8M Hz) - Peacock Blue Silver Glass": 540,
      "A 1197: 8 Module Square (8M Sq) - Peacock Blue Silver Glass": 540,
      "A 1198: 12 Module (12M) - Peacock Blue Silver Glass": 690,
      "A 1199: 16 Module (16M) - Peacock Blue Silver Glass": 772.5,
      "A 1200: 18 Module (18M) - Peacock Blue Silver Glass": 900
    }
  },
  "aroma-crystal-copper-silver-plate": {
    code: "A1193-CS",
    price: 270,
    originalPrice: 360,
    discountPercent: 25,
    images: ["product-images/aroma-crystal-plate-copper-silver.webp"],
    subVariantPrices: {
      "A 1191: 1 Module (1M) - Copper Silver Glass": 270,
      "A 1192: 2 Module (2M) - Copper Silver Glass": 270,
      "A 1193: 3 Module (3M) - Copper Silver Glass": 315,
      "A 1194: 4 Module (4M) - Copper Silver Glass": 352.5,
      "A 1195: 6 Module (6M) - Copper Silver Glass": 427.5,
      "A 1196: 8 Module Horizontal (8M Hz) - Copper Silver Glass": 540,
      "A 1197: 8 Module Square (8M Sq) - Copper Silver Glass": 540,
      "A 1198: 12 Module (12M) - Copper Silver Glass": 690,
      "A 1199: 16 Module (16M) - Copper Silver Glass": 772.5,
      "A 1200: 18 Module (18M) - Copper Silver Glass": 900
    }
  },
  "aroma-crystal-metallic-grey-plate": {
    code: "A1193-MG",
    price: 270,
    originalPrice: 360,
    discountPercent: 25,
    images: ["product-images/aroma-crystal-plate-metallic-grey-silver.webp"],
    subVariantPrices: {
      "A 1191: 1 Module (1M) - Metallic Grey Silver Glass": 270,
      "A 1192: 2 Module (2M) - Metallic Grey Silver Glass": 270,
      "A 1193: 3 Module (3M) - Metallic Grey Silver Glass": 315,
      "A 1194: 4 Module (4M) - Metallic Grey Silver Glass": 352.5,
      "A 1195: 6 Module (6M) - Metallic Grey Silver Glass": 427.5,
      "A 1196: 8 Module Horizontal (8M Hz) - Metallic Grey Silver Glass": 540,
      "A 1197: 8 Module Square (8M Sq) - Metallic Grey Silver Glass": 540,
      "A 1198: 12 Module (12M) - Metallic Grey Silver Glass": 690,
      "A 1199: 16 Module (16M) - Metallic Grey Silver Glass": 772.5,
      "A 1200: 18 Module (18M) - Metallic Grey Silver Glass": 900
    }
  },
  "aroma-crystal-matt-black-plate": {
    code: "A1193-MB",
    price: 270,
    originalPrice: 360,
    discountPercent: 25,
    images: ["product-images/aroma-crystal-plate-matt-black-silver.webp"],
    subVariantPrices: {
      "A 1191: 1 Module (1M) - Matt Black Silver Glass": 270,
      "A 1192: 2 Module (2M) - Matt Black Silver Glass": 270,
      "A 1193: 3 Module (3M) - Matt Black Silver Glass": 315,
      "A 1194: 4 Module (4M) - Matt Black Silver Glass": 352.5,
      "A 1195: 6 Module (6M) - Matt Black Silver Glass": 427.5,
      "A 1196: 8 Module Horizontal (8M Hz) - Matt Black Silver Glass": 540,
      "A 1197: 8 Module Square (8M Sq) - Matt Black Silver Glass": 540,
      "A 1198: 12 Module (12M) - Matt Black Silver Glass": 690,
      "A 1199: 16 Module (16M) - Matt Black Silver Glass": 772.5,
      "A 1200: 18 Module (18M) - Matt Black Silver Glass": 900
    }
  },
  "aroma-crystal-modular-plates": {
    code: "A1191-A1200",
    price: 270,
    originalPrice: 360,
    discountPercent: 25,
    subVariantPrices: {
      "A 1191: 1 Module (1M) Glass Plate": 270,
      "A 1192: 2 Module (2M) Glass Plate": 270,
      "A 1193: 3 Module (3M) Glass Plate": 315,
      "A 1194: 4 Module (4M) Glass Plate": 352.5,
      "A 1195: 6 Module (6M) Glass Plate": 427.5,
      "A 1196: 8 Module Horizontal (8M Hz) Glass Plate": 540,
      "A 1197: 8 Module Square (8M Sq) Glass Plate": 540,
      "A 1198: 12 Module (12M) Glass Plate": 690,
      "A 1199: 16 Module (16M) Glass Plate": 772.5,
      "A 1200: 18 Module (18M) Glass Plate": 900
    }
  },
  "aroma-crystal-color-plates": {
    code: "A1191-COLORS",
    price: 270,
    originalPrice: 360,
    discountPercent: 25,
    subVariantPrices: {
      "Crystal Glass: White Silver": 270,
      "Crystal Glass: Pure Red Silver": 270,
      "Crystal Glass: Peacock Blue Silver": 270,
      "Crystal Glass: Copper Silver": 270,
      "Crystal Glass: Metallic Grey Silver": 270,
      "Crystal Glass: Matt Black Silver": 270
    },
    images: [
      "product-images/aroma-crystal-plate-white-silver.webp",
      "product-images/aroma-crystal-plate-pure-red-silver.webp",
      "product-images/aroma-crystal-plate-peacock-blue-silver.webp",
      "product-images/aroma-crystal-plate-copper-silver.webp"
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

// Partition products: base (pre-yesterday) products vs updated products
const baseProducts = [];
const updatedProducts = [];

for (const p of currentProducts) {
  // Check if this product has an update in existingCrystalUpdates
  if (existingCrystalUpdates[p.id]) {
    Object.assign(p, existingCrystalUpdates[p.id]);
  }

  if (oldIdSet.has(p.id)) {
    baseProducts.push(p);
  } else {
    updatedProducts.push(p);
  }
}

console.log(`Initial Base Products: ${baseProducts.length}`);
console.log(`Initial Updated Products: ${updatedProducts.length}`);

// Add whiteSilverGlassPlate and individual plates if not already in updatedProducts or baseProducts
const allNewProducts = [...crystalIndividualPlates, whiteSilverGlassPlate];
const existingUpdatedIds = new Set(updatedProducts.map(p => p.id));
let addedCount = 0;

for (const np of allNewProducts) {
  if (!existingUpdatedIds.has(np.id)) {
    updatedProducts.push(np);
    addedCount++;
  } else {
    const idx = updatedProducts.findIndex(p => p.id === np.id);
    if (idx !== -1) {
      updatedProducts[idx] = np;
    }
  }
}

console.log(`Successfully incorporated ${addedCount} new Crystal plate products into updatedProducts.`);

// Sort updated products at the end in ascending code order
updatedProducts.sort(compareCodes);

// Combine final array: base products first, all updated products at the end in ascending code order
const finalProducts = [...baseProducts, ...updatedProducts];
console.log('Base products count:', baseProducts.length);
console.log('Updated products count (at the last):', updatedProducts.length);
console.log('Final total products in database:', finalProducts.length);

const outputCode = 'const originalProducts = ' + JSON.stringify(finalProducts, null, 4) + ';\n';
fs.writeFileSync(productsFilePath, outputCode, 'utf8');
console.log('Successfully written updated products to js/data/products.js!');
