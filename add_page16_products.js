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
// PAGE 16: CREON MODULAR PLATES WITH BASE
// 25% discount on catalogue MRP: price = Math.round(mrp * 0.75 * 100) / 100
// -------------------------------------------------------------
const creonIndividualPlates = [
  {
    id: "aroma-a1181-1m-creon-plate",
    name: "Aroma Plus Creon [A1181] 1 Module Plate with Base (1M)",
    code: "A1181",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 45,
    originalPrice: 60,
    discountPercent: 25,
    emoji: "🔲",
    spec: "1 Module (1M) Creon modern squared cover plate with inner base & chrome inner border • Packaging: 10 pcs • MRP: ₹60.00",
    images: ["product-images/aroma-creon-a1181.webp"],
    subVariantPrices: {
      "White (Standard)": 45,
      "White Silver": 52.5,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 86.25,
      "Texture (Carbon Black / White Black)": 93.75
    }
  },
  {
    id: "aroma-a1182-2m-creon-plate",
    name: "Aroma Plus Creon [A1182] 2 Module Plate with Base (2M)",
    code: "A1182",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 45,
    originalPrice: 60,
    discountPercent: 25,
    emoji: "🔲",
    spec: "2 Module (2M) Creon modern squared cover plate with inner base & chrome inner border • Packaging: 10 pcs • MRP: ₹60.00",
    images: ["product-images/aroma-creon-a1182.webp"],
    subVariantPrices: {
      "White (Standard)": 45,
      "White Silver": 52.5,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 86.25,
      "Texture (Carbon Black / White Black)": 93.75
    }
  },
  {
    id: "aroma-a1183-3m-creon-plate",
    name: "Aroma Plus Creon [A1183] 3 Module Plate with Base (3M)",
    code: "A1183",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 52.5,
    originalPrice: 70,
    discountPercent: 25,
    emoji: "🔲",
    spec: "3 Module (3M) Creon modern squared cover plate with inner base & chrome inner border • Packaging: 10 pcs • MRP: ₹70.00",
    images: ["product-images/aroma-creon-a1183.webp"],
    subVariantPrices: {
      "White (Standard)": 52.5,
      "White Silver": 60,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 97.5,
      "Texture (Carbon Black / White Black)": 108.75
    }
  },
  {
    id: "aroma-a1184-4m-creon-plate",
    name: "Aroma Plus Creon [A1184] 4 Module Plate with Base (4M)",
    code: "A1184",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 71.25,
    originalPrice: 95,
    discountPercent: 25,
    emoji: "🔲",
    spec: "4 Module (4M) Creon modern squared cover plate with inner base & chrome inner border • Packaging: 10 pcs • MRP: ₹95.00",
    images: ["product-images/aroma-creon-a1184.webp"],
    subVariantPrices: {
      "White (Standard)": 71.25,
      "White Silver": 78.75,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 112.5,
      "Texture (Carbon Black / White Black)": 127.5
    }
  },
  {
    id: "aroma-a1185-6m-creon-plate",
    name: "Aroma Plus Creon [A1185] 6 Module Plate with Base (6M)",
    code: "A1185",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 90,
    originalPrice: 120,
    discountPercent: 25,
    emoji: "🔲",
    spec: "6 Module (6M) Creon modern squared cover plate with inner base & chrome inner border • Packaging: 10 pcs • MRP: ₹120.00",
    images: ["product-images/aroma-creon-a1185.webp"],
    subVariantPrices: {
      "White (Standard)": 90,
      "White Silver": 120,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 150,
      "Texture (Carbon Black / White Black)": 202.5
    }
  },
  {
    id: "aroma-a1186-8m-hz-creon-plate",
    name: "Aroma Plus Creon [A1186] 8 Module Horizontal Plate with Base (8M Hz)",
    code: "A1186",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 105,
    originalPrice: 140,
    discountPercent: 25,
    emoji: "🔲",
    spec: "8 Module Horizontal (8M Hz) Creon modern squared cover plate with inner base & chrome inner border • Packaging: 10 pcs • MRP: ₹140.00",
    images: ["product-images/aroma-creon-a1186.webp"],
    subVariantPrices: {
      "White (Standard)": 105,
      "White Silver": 142.5,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 206.25,
      "Texture (Carbon Black / White Black)": 225
    }
  },
  {
    id: "aroma-a1187-8m-sq-creon-plate",
    name: "Aroma Plus Creon [A1187] 8 Module Square Plate with Base (8M Sq)",
    code: "A1187",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 105,
    originalPrice: 140,
    discountPercent: 25,
    emoji: "🔲",
    spec: "8 Module Square (8M Sq) Creon modern squared cover plate with inner base & chrome inner border • Packaging: 10 pcs • MRP: ₹140.00",
    images: ["product-images/aroma-creon-a1187.webp"],
    subVariantPrices: {
      "White (Standard)": 105,
      "White Silver": 142.5,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 206.25,
      "Texture (Carbon Black / White Black)": 225
    }
  },
  {
    id: "aroma-a1188-12m-creon-plate",
    name: "Aroma Plus Creon [A1188] 12 Module Plate with Base (12M)",
    code: "A1188",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 131.25,
    originalPrice: 175,
    discountPercent: 25,
    emoji: "🔲",
    spec: "12 Module (12M) Creon modern squared cover plate with inner base & chrome inner border • Packaging: 05 pcs • MRP: ₹175.00",
    images: ["product-images/aroma-creon-a1188.webp"],
    subVariantPrices: {
      "White (Standard)": 131.25,
      "White Silver": 180,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 292.5,
      "Texture (Carbon Black / White Black)": 307.5
    }
  },
  {
    id: "aroma-a1189-16m-creon-plate",
    name: "Aroma Plus Creon [A1189] 16 Module Plate with Base (16M)",
    code: "A1189",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 161.25,
    originalPrice: 215,
    discountPercent: 25,
    emoji: "🔲",
    spec: "16 Module (16M) Creon modern squared cover plate with inner base & chrome inner border • Packaging: 05 pcs • MRP: ₹215.00",
    images: ["product-images/aroma-creon-a1189.webp"],
    subVariantPrices: {
      "White (Standard)": 161.25,
      "White Silver": 217.5,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 300,
      "Texture (Carbon Black / White Black)": 337.5
    }
  },
  {
    id: "aroma-a1190-18m-creon-plate",
    name: "Aroma Plus Creon [A1190] 18 Module Plate with Base (18M)",
    code: "A1190",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 165,
    originalPrice: 220,
    discountPercent: 25,
    emoji: "🔲",
    spec: "18 Module (18M) Creon modern squared cover plate with inner base & chrome inner border • Packaging: 05 pcs • MRP: ₹220.00",
    images: ["product-images/aroma-creon-a1190.webp"],
    subVariantPrices: {
      "White (Standard)": 165,
      "White Silver": 225,
      "Metallic (Pure Red / Peacock Blue / Metallic Grey)": 303.75,
      "Texture (Carbon Black / White Black)": 341.25
    }
  }
];

// Color Plate Product: White Black (previously missing in catalog)
const whiteBlackPlate = {
  id: "aroma-creon-white-black-plate",
  name: "Aroma Plus Creon Series - White Black Modular Plate",
  code: "A1183-WB",
  brand: "Aroma plus",
  category: "Modular Plates",
  price: 93.75,
  originalPrice: 125,
  discountPercent: 25,
  rating: 4.9,
  reviews: 35,
  badge: "CREON Series",
  isBestSeller: true,
  description: "Aroma Plus ELEVE11+ CREON White Black accent plate featuring a glossy white squared frame with inner black contour border for striking architectural contrast.",
  features: [
    "High Gloss White Frame with Inner Black Contour",
    "CREON Modern Squared Edge Styling",
    "UV-Stabilized High Grade Polymer",
    "Supplied with Heavy Duty Base Grid"
  ],
  specifications: {
    "Brand": "Aroma Plus",
    "Series": "CREON",
    "Color": "White Black Accent",
    "Sizes": "1M to 18M"
  },
  images: [
    "product-images/aroma-creon-plate-white-black.webp"
  ],
  subVariantPrices: {
    "A 1181: 1 Module (1M) - White Black": 93.75,
    "A 1182: 2 Module (2M) - White Black": 93.75,
    "A 1183: 3 Module (3M) - White Black": 108.75,
    "A 1184: 4 Module (4M) - White Black": 127.5,
    "A 1185: 6 Module (6M) - White Black": 202.5,
    "A 1186: 8 Module Horizontal (8M Hz) - White Black": 225,
    "A 1187: 8 Module Square (8M Sq) - White Black": 225,
    "A 1188: 12 Module (12M) - White Black": 307.5,
    "A 1189: 16 Module (16M) - White Black": 337.5,
    "A 1190: 18 Module (18M) - White Black": 341.25
  },
  variantImages: {
    "1M / 2M Creon Plate (White Black)": "product-images/aroma-creon-plate-white-black.webp",
    "3M / 4M Creon Plate (White Black)": "product-images/aroma-creon-plate-white-black.webp",
    "6M / 8M Creon Plate (White Black)": "product-images/aroma-creon-plate-white-black.webp",
    "12M / 18M Creon Plate (White Black)": "product-images/aroma-creon-plate-white-black.webp"
  }
};

// Update existing color plate products with exact codes & updated images
const existingColorUpdates = {
  "aroma-creon-white-silver-plate": {
    code: "A1183-WS",
    price: 52.5,
    originalPrice: 70,
    discountPercent: 25,
    images: ["product-images/aroma-creon-plate-white-silver.webp"]
  },
  "aroma-creon-pure-red-plate": {
    code: "A1183-PR",
    price: 86.25,
    originalPrice: 115,
    discountPercent: 25,
    images: ["product-images/aroma-creon-plate-pure-red.webp"]
  },
  "aroma-creon-peacock-blue-plate": {
    code: "A1183-PB",
    price: 86.25,
    originalPrice: 115,
    discountPercent: 25,
    images: ["product-images/aroma-creon-plate-peacock-blue.webp"]
  },
  "aroma-creon-metallic-grey-plate": {
    code: "A1183-MG",
    price: 86.25,
    originalPrice: 115,
    discountPercent: 25,
    images: ["product-images/aroma-creon-plate-metallic-grey.webp"]
  },
  "aroma-creon-carbon-black-plate": {
    code: "A1183-CB",
    price: 93.75,
    originalPrice: 125,
    discountPercent: 25,
    images: ["product-images/aroma-creon-plate-carbon-black.webp"]
  },
  "aroma-creon-modular-plates": {
    code: "A1181-A1190",
    price: 45,
    originalPrice: 60,
    discountPercent: 25,
    images: [
      "product-images/aroma-creon-a1183.webp",
      "product-images/aroma-creon-a1181.webp",
      "product-images/aroma-creon-a1186.webp"
    ]
  },
  "aroma-creon-color-plates": {
    code: "A1181-COLORS",
    price: 52.5,
    originalPrice: 70,
    discountPercent: 25,
    subVariantPrices: {
      "Creon Plate: White Black Accent": 93.75,
      "Creon Plate: White Silver Accent": 52.5,
      "Creon Plate: Pure Red Metallic": 86.25,
      "Creon Plate: Peacock Blue Metallic": 86.25,
      "Creon Plate: Metallic Grey (Gunmetal)": 86.25,
      "Creon Plate: Carbon Black Gloss": 93.75
    },
    images: [
      "product-images/aroma-creon-plate-white-silver.webp",
      "product-images/aroma-creon-plate-pure-red.webp",
      "product-images/aroma-creon-plate-peacock-blue.webp",
      "product-images/aroma-creon-plate-white-black.webp"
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

// Add whiteBlackPlate and individual plates if not already in updatedProducts or baseProducts
const allNewProducts = [...creonIndividualPlates, whiteBlackPlate];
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

console.log(`Successfully incorporated ${addedCount} new Creon plate products into updatedProducts.`);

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
