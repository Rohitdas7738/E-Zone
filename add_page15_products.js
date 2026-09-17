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
// PAGE 15: SMARTO MODULAR PLATES WITH BASE
// 25% discount on catalogue MRP: price = Math.round(mrp * 0.75 * 100) / 100
// -------------------------------------------------------------
const smartoIndividualPlates = [
  {
    id: "aroma-a1171-1m-smarto-plate",
    name: "Aroma Plus Smarto [A1171] 1 Module Plate with Base (1M)",
    code: "A1171",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 41.25,
    originalPrice: 55,
    discountPercent: 25,
    emoji: "🔲",
    spec: "1 Module (1M) Smarto modern beveled cover plate with inner base & chrome inner border • Packaging: 10 pcs • MRP: ₹55.00",
    images: ["product-images/aroma-smarto-a1171.webp"],
    subVariantPrices: {
      "White (Standard)": 41.25,
      "White Silver": 45,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 82.5,
      "Texture (Carbon Black / White Black)": 90
    }
  },
  {
    id: "aroma-a1172-2m-smarto-plate",
    name: "Aroma Plus Smarto [A1172] 2 Module Plate with Base (2M)",
    code: "A1172",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 41.25,
    originalPrice: 55,
    discountPercent: 25,
    emoji: "🔲",
    spec: "2 Module (2M) Smarto modern beveled cover plate with inner base & chrome inner border • Packaging: 10 pcs • MRP: ₹55.00",
    images: ["product-images/aroma-smarto-a1172.webp"],
    subVariantPrices: {
      "White (Standard)": 41.25,
      "White Silver": 45,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 82.5,
      "Texture (Carbon Black / White Black)": 90
    }
  },
  {
    id: "aroma-a1173-3m-smarto-plate",
    name: "Aroma Plus Smarto [A1173] 3 Module Plate with Base (3M)",
    code: "A1173",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 48.75,
    originalPrice: 65,
    discountPercent: 25,
    emoji: "🔲",
    spec: "3 Module (3M) Smarto modern beveled cover plate with inner base & chrome inner border • Packaging: 10 pcs • MRP: ₹65.00",
    images: ["product-images/aroma-smarto-a1173.webp"],
    subVariantPrices: {
      "White (Standard)": 48.75,
      "White Silver": 56.25,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 90,
      "Texture (Carbon Black / White Black)": 108.75
    }
  },
  {
    id: "aroma-a1174-4m-smarto-plate",
    name: "Aroma Plus Smarto [A1174] 4 Module Plate with Base (4M)",
    code: "A1174",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 60,
    originalPrice: 80,
    discountPercent: 25,
    emoji: "🔲",
    spec: "4 Module (4M) Smarto modern beveled cover plate with inner base & chrome inner border • Packaging: 10 pcs • MRP: ₹80.00",
    images: ["product-images/aroma-smarto-a1174.webp"],
    subVariantPrices: {
      "White (Standard)": 60,
      "White Silver": 71.25,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 106.5,
      "Texture (Carbon Black / White Black)": 135
    }
  },
  {
    id: "aroma-a1175-6m-smarto-plate",
    name: "Aroma Plus Smarto [A1175] 6 Module Plate with Base (6M)",
    code: "A1175",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 86.25,
    originalPrice: 115,
    discountPercent: 25,
    emoji: "🔲",
    spec: "6 Module (6M) Smarto modern beveled cover plate with inner base & chrome inner border • Packaging: 10 pcs • MRP: ₹115.00",
    images: ["product-images/aroma-smarto-a1175.webp"],
    subVariantPrices: {
      "White (Standard)": 86.25,
      "White Silver": 105,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 146.25,
      "Texture (Carbon Black / White Black)": 202.5
    }
  },
  {
    id: "aroma-a1176-8m-hz-smarto-plate",
    name: "Aroma Plus Smarto [A1176] 8 Module Horizontal Plate with Base (8M Hz)",
    code: "A1176",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 101.25,
    originalPrice: 135,
    discountPercent: 25,
    emoji: "🔲",
    spec: "8 Module Horizontal (8M Hz) Smarto modern beveled cover plate with inner base & chrome inner border • Packaging: 10 pcs • MRP: ₹135.00",
    images: ["product-images/aroma-smarto-a1176.webp"],
    subVariantPrices: {
      "White (Standard)": 101.25,
      "White Silver": 129,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 195,
      "Texture (Carbon Black / White Black)": 232.5
    }
  },
  {
    id: "aroma-a1177-8m-sq-smarto-plate",
    name: "Aroma Plus Smarto [A1177] 8 Module Square Plate with Base (8M Sq)",
    code: "A1177",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 101.25,
    originalPrice: 135,
    discountPercent: 25,
    emoji: "🔲",
    spec: "8 Module Square (8M Sq) Smarto modern beveled cover plate with inner base & chrome inner border • Packaging: 10 pcs • MRP: ₹135.00",
    images: ["product-images/aroma-smarto-a1177.webp"],
    subVariantPrices: {
      "White (Standard)": 101.25,
      "White Silver": 129,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 195,
      "Texture (Carbon Black / White Black)": 232.5
    }
  },
  {
    id: "aroma-a1178-12m-smarto-plate",
    name: "Aroma Plus Smarto [A1178] 12 Module Plate with Base (12M)",
    code: "A1178",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 131.25,
    originalPrice: 175,
    discountPercent: 25,
    emoji: "🔲",
    spec: "12 Module (12M) Smarto modern beveled cover plate with inner base & chrome inner border • Packaging: 05 pcs • MRP: ₹175.00",
    images: ["product-images/aroma-smarto-a1178.webp"],
    subVariantPrices: {
      "White (Standard)": 131.25,
      "White Silver": 161.25,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 285,
      "Texture (Carbon Black / White Black)": 315
    }
  },
  {
    id: "aroma-a1179-16m-smarto-plate",
    name: "Aroma Plus Smarto [A1179] 16 Module Plate with Base (16M)",
    code: "A1179",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 157.5,
    originalPrice: 210,
    discountPercent: 25,
    emoji: "🔲",
    spec: "16 Module (16M) Smarto modern beveled cover plate with inner base & chrome inner border • Packaging: 05 pcs • MRP: ₹210.00",
    images: ["product-images/aroma-smarto-a1179.webp"],
    subVariantPrices: {
      "White (Standard)": 157.5,
      "White Silver": 195,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 292.5,
      "Texture (Carbon Black / White Black)": 341.25
    }
  },
  {
    id: "aroma-a1180-18m-smarto-plate",
    name: "Aroma Plus Smarto [A1180] 18 Module Plate with Base (18M)",
    code: "A1180",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 161.25,
    originalPrice: 215,
    discountPercent: 25,
    emoji: "🔲",
    spec: "18 Module (18M) Smarto modern beveled cover plate with inner base & chrome inner border • Packaging: 05 pcs • MRP: ₹215.00",
    images: ["product-images/aroma-smarto-a1180.webp"],
    subVariantPrices: {
      "White (Standard)": 161.25,
      "White Silver": 198.75,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 300,
      "Texture (Carbon Black / White Black)": 345
    }
  }
];

// Color Plate Product: White Black (previously missing in catalog)
const whiteBlackPlate = {
  id: "aroma-smarto-white-black-plate",
  name: "Aroma Plus Smarto Series - White Black Modular Plate",
  code: "A1173-WB",
  brand: "Aroma plus",
  category: "Modular Plates",
  price: 90,
  originalPrice: 120,
  discountPercent: 25,
  rating: 4.9,
  reviews: 31,
  badge: "SMARTO Series",
  isBestSeller: true,
  description: "Aroma Plus ELEVE11+ SMARTO White Black accent plate featuring a glossy white beveled frame with inner black contour border for striking architectural contrast.",
  features: [
    "High Gloss White Frame with Inner Black Contour",
    "SMARTO Modern Beveled Styling",
    "UV-Stabilized High Grade Polymer",
    "Supplied with Heavy Duty Base Grid"
  ],
  specifications: {
    "Brand": "Aroma Plus",
    "Series": "SMARTO",
    "Color": "White Black Accent",
    "Sizes": "1M to 18M"
  },
  images: [
    "product-images/aroma-smarto-plate-white-black.webp"
  ],
  subVariantPrices: {
    "A 1171: 1 Module (1M) - White Black": 90,
    "A 1172: 2 Module (2M) - White Black": 90,
    "A 1173: 3 Module (3M) - White Black": 108.75,
    "A 1174: 4 Module (4M) - White Black": 135,
    "A 1175: 6 Module (6M) - White Black": 202.5,
    "A 1176: 8 Module Horizontal (8M Hz) - White Black": 232.5,
    "A 1177: 8 Module Square (8M Sq) - White Black": 232.5,
    "A 1178: 12 Module (12M) - White Black": 315,
    "A 1179: 16 Module (16M) - White Black": 341.25,
    "A 1180: 18 Module (18M) - White Black": 345
  },
  variantImages: {
    "1M / 2M Smarto Plate (White Black)": "product-images/aroma-smarto-plate-white-black.webp",
    "3M / 4M Smarto Plate (White Black)": "product-images/aroma-smarto-plate-white-black.webp",
    "6M / 8M Smarto Plate (White Black)": "product-images/aroma-smarto-plate-white-black.webp",
    "12M / 18M Smarto Plate (White Black)": "product-images/aroma-smarto-plate-white-black.webp"
  }
};

// Update existing color plate products with exact codes & updated images
const existingColorUpdates = {
  "aroma-smarto-white-silver-plate": {
    code: "A1173-WS",
    price: 45,
    originalPrice: 60,
    discountPercent: 25,
    images: ["product-images/aroma-smarto-plate-white-silver.webp"]
  },
  "aroma-smarto-pure-red-plate": {
    code: "A1173-PR",
    price: 82.5,
    originalPrice: 110,
    discountPercent: 25,
    images: ["product-images/aroma-smarto-plate-pure-red.webp"]
  },
  "aroma-smarto-peacock-blue-plate": {
    code: "A1173-PB",
    price: 82.5,
    originalPrice: 110,
    discountPercent: 25,
    images: ["product-images/aroma-smarto-plate-peacock-blue.webp"]
  },
  "aroma-smarto-metallic-grey-plate": {
    code: "A1173-MG",
    price: 82.5,
    originalPrice: 110,
    discountPercent: 25,
    images: ["product-images/aroma-smarto-plate-metallic-grey.webp"]
  },
  "aroma-smarto-carbon-black-plate": {
    code: "A1173-CB",
    price: 90,
    originalPrice: 120,
    discountPercent: 25,
    images: ["product-images/aroma-smarto-plate-carbon-black.webp"]
  },
  "aroma-smarto-modular-plates": {
    code: "A1171-A1180",
    price: 41.25,
    originalPrice: 55,
    discountPercent: 25,
    images: [
      "product-images/aroma-smarto-a1173.webp",
      "product-images/aroma-smarto-a1171.webp",
      "product-images/aroma-smarto-a1176.webp"
    ]
  },
  "aroma-smarto-color-plates": {
    code: "A1171-COLORS",
    price: 45,
    originalPrice: 60,
    discountPercent: 25,
    images: [
      "product-images/aroma-smarto-plate-white-black.webp",
      "product-images/aroma-smarto-plate-white-silver.webp",
      "product-images/aroma-smarto-plate-pure-red.webp",
      "product-images/aroma-smarto-plate-peacock-blue.webp"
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
  // Check if this product has an update in existingColorUpdates
  if (existingColorUpdates[p.id]) {
    Object.assign(p, existingColorUpdates[p.id]);
  }

  if (oldIdSet.has(p.id)) {
    baseProducts.push(p);
  } else {
    updatedProducts.push(p);
  }
}

console.log(`Initial Base Products: ${baseProducts.length}`);
console.log(`Initial Updated Products: ${updatedProducts.length}`);

// Add whiteBlackPlate if not already in updatedProducts or baseProducts
const allNewProducts = [...smartoIndividualPlates, whiteBlackPlate];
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

console.log(`Successfully incorporated ${addedCount} new Smarto plate products into updatedProducts.`);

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
