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
// PAGE 22: SURFACE MODULAR GANG BOX & WITH SILVER BORDER
// 25% discount on catalogue MRP: price = Math.round(mrp * 0.75 * 100) / 100
// -------------------------------------------------------------
const gangBoxIndividualProducts = [
  // --- SURFACE MODULAR GANG BOX (PURE WHITE) ---
  {
    id: "aroma-a1251-1m-surface-gangbox",
    name: "Aroma Plus [A1251] 1 Module Surface Modular Gang Box (1M)",
    code: "A1251",
    brand: "Aroma plus",
    category: "accesories",
    price: 42,
    originalPrice: 56,
    discountPercent: 25,
    emoji: "📦",
    spec: "1 Module (1M) Surface modular gang box in pure white • Packaging: 20 pcs • MRP: ₹56.00",
    images: ["product-images/aroma-gangbox-a1251.webp"]
  },
  {
    id: "aroma-a1252-2m-surface-gangbox",
    name: "Aroma Plus [A1252] 2 Module Surface Modular Gang Box (2M)",
    code: "A1252",
    brand: "Aroma plus",
    category: "accesories",
    price: 45,
    originalPrice: 60,
    discountPercent: 25,
    emoji: "📦",
    spec: "2 Module (2M) Surface modular gang box in pure white • Packaging: 20 pcs • MRP: ₹60.00",
    images: ["product-images/aroma-gangbox-a1252.webp"]
  },
  {
    id: "aroma-a1253-3m-surface-gangbox",
    name: "Aroma Plus [A1253] 3 Module Surface Modular Gang Box (3M)",
    code: "A1253",
    brand: "Aroma plus",
    category: "accesories",
    price: 56.25,
    originalPrice: 75,
    discountPercent: 25,
    emoji: "📦",
    spec: "3 Module (3M) Surface modular gang box in pure white • Packaging: 10 pcs • MRP: ₹75.00",
    images: ["product-images/aroma-gangbox-a1253.webp"]
  },
  {
    id: "aroma-a1254-4m-surface-gangbox",
    name: "Aroma Plus [A1254] 4 Module Surface Modular Gang Box (4M)",
    code: "A1254",
    brand: "Aroma plus",
    category: "accesories",
    price: 63.75,
    originalPrice: 85,
    discountPercent: 25,
    emoji: "📦",
    spec: "4 Module (4M) Surface modular gang box in pure white • Packaging: 10 pcs • MRP: ₹85.00",
    images: ["product-images/aroma-gangbox-a1254.webp"]
  },
  {
    id: "aroma-a1255-6m-surface-gangbox",
    name: "Aroma Plus [A1255] 6 Module Surface Modular Gang Box (6M)",
    code: "A1255",
    brand: "Aroma plus",
    category: "accesories",
    price: 84.75,
    originalPrice: 113,
    discountPercent: 25,
    emoji: "📦",
    spec: "6 Module (6M) Surface modular gang box in pure white • Packaging: 10 pcs • MRP: ₹113.00",
    images: ["product-images/aroma-gangbox-a1255.webp"]
  },
  {
    id: "aroma-a1256-8m-sq-surface-gangbox",
    name: "Aroma Plus [A1256] 8 Module Square Surface Modular Gang Box (8M Sq)",
    code: "A1256",
    brand: "Aroma plus",
    category: "accesories",
    price: 125.25,
    originalPrice: 167,
    discountPercent: 25,
    emoji: "📦",
    spec: "8 Module Square (8M Sq) Surface modular gang box in pure white • Packaging: 10 pcs • MRP: ₹167.00",
    images: ["product-images/aroma-gangbox-a1256.webp"]
  },
  {
    id: "aroma-a1257-8m-hz-surface-gangbox",
    name: "Aroma Plus [A1257] 8 Module Horizontal Surface Modular Gang Box (8M Hz)",
    code: "A1257",
    brand: "Aroma plus",
    category: "accesories",
    price: 127.5,
    originalPrice: 170,
    discountPercent: 25,
    emoji: "📦",
    spec: "8 Module Horizontal (8M Hz) Surface modular gang box in pure white • Packaging: 10 pcs • MRP: ₹170.00",
    images: ["product-images/aroma-gangbox-a1257.webp"]
  },
  {
    id: "aroma-a1258-9m-hz-surface-gangbox",
    name: "Aroma Plus [A1258] 9 Module Horizontal Surface Modular Gang Box (9M Hz)",
    code: "A1258",
    brand: "Aroma plus",
    category: "accesories",
    price: 136.5,
    originalPrice: 182,
    discountPercent: 25,
    emoji: "📦",
    spec: "9 Module Horizontal (9M Hz) Surface modular gang box in pure white • Packaging: 10 pcs • MRP: ₹182.00",
    images: ["product-images/aroma-gangbox-a1258.webp"]
  },
  {
    id: "aroma-a1259-12m-surface-gangbox",
    name: "Aroma Plus [A1259] 12 Module Surface Modular Gang Box (12M)",
    code: "A1259",
    brand: "Aroma plus",
    category: "accesories",
    price: 153.75,
    originalPrice: 205,
    discountPercent: 25,
    emoji: "📦",
    spec: "12 Module (12M) Surface modular gang box in pure white • Packaging: 05 pcs • MRP: ₹205.00",
    images: ["product-images/aroma-gangbox-a1259.webp"]
  },
  {
    id: "aroma-a1260-16m-surface-gangbox",
    name: "Aroma Plus [A1260] 16 Module Surface Modular Gang Box (16M)",
    code: "A1260",
    brand: "Aroma plus",
    category: "accesories",
    price: 202.5,
    originalPrice: 270,
    discountPercent: 25,
    emoji: "📦",
    spec: "16 Module (16M) Surface modular gang box in pure white • Packaging: 05 pcs • MRP: ₹270.00",
    images: ["product-images/aroma-gangbox-a1260.webp"]
  },
  {
    id: "aroma-a1261-18m-surface-gangbox",
    name: "Aroma Plus [A1261] 18 Module Surface Modular Gang Box (18M)",
    code: "A1261",
    brand: "Aroma plus",
    category: "accesories",
    price: 202.5,
    originalPrice: 270,
    discountPercent: 25,
    emoji: "📦",
    spec: "18 Module (18M) Surface modular gang box in pure white • Packaging: 05 pcs • MRP: ₹270.00",
    images: ["product-images/aroma-gangbox-a1261.webp"]
  },

  // --- SURFACE MODULAR GANG BOX WITH SILVER BORDER ---
  {
    id: "aroma-a1251s-1m-silver-gangbox",
    name: "Aroma Plus [A1251S] 1 Module Surface Modular Gang Box with Silver Border (1M)",
    code: "A1251S",
    brand: "Aroma plus",
    category: "accesories",
    price: 46.5,
    originalPrice: 62,
    discountPercent: 25,
    emoji: "📦",
    spec: "1 Module (1M) Surface modular gang box with silver border • Packaging: 20 pcs • MRP: ₹62.00",
    images: ["product-images/aroma-gangbox-a1251s.webp"]
  },
  {
    id: "aroma-a1252s-2m-silver-gangbox",
    name: "Aroma Plus [A1252S] 2 Module Surface Modular Gang Box with Silver Border (2M)",
    code: "A1252S",
    brand: "Aroma plus",
    category: "accesories",
    price: 52.5,
    originalPrice: 70,
    discountPercent: 25,
    emoji: "📦",
    spec: "2 Module (2M) Surface modular gang box with silver border • Packaging: 20 pcs • MRP: ₹70.00",
    images: ["product-images/aroma-gangbox-a1252s.webp"]
  },
  {
    id: "aroma-a1253s-3m-silver-gangbox",
    name: "Aroma Plus [A1253S] 3 Module Surface Modular Gang Box with Silver Border (3M)",
    code: "A1253S",
    brand: "Aroma plus",
    category: "accesories",
    price: 63.75,
    originalPrice: 85,
    discountPercent: 25,
    emoji: "📦",
    spec: "3 Module (3M) Surface modular gang box with silver border • Packaging: 10 pcs • MRP: ₹85.00",
    images: ["product-images/aroma-gangbox-a1253s.webp"]
  },
  {
    id: "aroma-a1254s-4m-silver-gangbox",
    name: "Aroma Plus [A1254S] 4 Module Surface Modular Gang Box with Silver Border (4M)",
    code: "A1254S",
    brand: "Aroma plus",
    category: "accesories",
    price: 72.75,
    originalPrice: 97,
    discountPercent: 25,
    emoji: "📦",
    spec: "4 Module (4M) Surface modular gang box with silver border • Packaging: 10 pcs • MRP: ₹97.00",
    images: ["product-images/aroma-gangbox-a1254s.webp"]
  },
  {
    id: "aroma-a1255s-6m-silver-gangbox",
    name: "Aroma Plus [A1255S] 6 Module Surface Modular Gang Box with Silver Border (6M)",
    code: "A1255S",
    brand: "Aroma plus",
    category: "accesories",
    price: 97.5,
    originalPrice: 130,
    discountPercent: 25,
    emoji: "📦",
    spec: "6 Module (6M) Surface modular gang box with silver border • Packaging: 10 pcs • MRP: ₹130.00",
    images: ["product-images/aroma-gangbox-a1255s.webp"]
  },
  {
    id: "aroma-a1256s-8m-sq-silver-gangbox",
    name: "Aroma Plus [A1256S] 8 Module Square Surface Modular Gang Box with Silver Border (8M Sq)",
    code: "A1256S",
    brand: "Aroma plus",
    category: "accesories",
    price: 142.5,
    originalPrice: 190,
    discountPercent: 25,
    emoji: "📦",
    spec: "8 Module Square (8M Sq) Surface modular gang box with silver border • Packaging: 10 pcs • MRP: ₹190.00",
    images: ["product-images/aroma-gangbox-a1256s.webp"]
  },
  {
    id: "aroma-a1257s-8m-hz-silver-gangbox",
    name: "Aroma Plus [A1257S] 8 Module Horizontal Surface Modular Gang Box with Silver Border (8M Hz)",
    code: "A1257S",
    brand: "Aroma plus",
    category: "accesories",
    price: 146.25,
    originalPrice: 195,
    discountPercent: 25,
    emoji: "📦",
    spec: "8 Module Horizontal (8M Hz) Surface modular gang box with silver border • Packaging: 10 pcs • MRP: ₹195.00",
    images: ["product-images/aroma-gangbox-a1257s.webp"]
  },
  {
    id: "aroma-a1258s-9m-hz-silver-gangbox",
    name: "Aroma Plus [A1258S] 9 Module Horizontal Surface Modular Gang Box with Silver Border (9M Hz)",
    code: "A1258S",
    brand: "Aroma plus",
    category: "accesories",
    price: 153.75,
    originalPrice: 205,
    discountPercent: 25,
    emoji: "📦",
    spec: "9 Module Horizontal (9M Hz) Surface modular gang box with silver border • Packaging: 10 pcs • MRP: ₹205.00",
    images: ["product-images/aroma-gangbox-a1258s.webp"]
  },
  {
    id: "aroma-a1259s-12m-silver-gangbox",
    name: "Aroma Plus [A1259S] 12 Module Surface Modular Gang Box with Silver Border (12M)",
    code: "A1259S",
    brand: "Aroma plus",
    category: "accesories",
    price: 168.75,
    originalPrice: 225,
    discountPercent: 25,
    emoji: "📦",
    spec: "12 Module (12M) Surface modular gang box with silver border • Packaging: 05 pcs • MRP: ₹225.00",
    images: ["product-images/aroma-gangbox-a1259s.webp"]
  },
  {
    id: "aroma-a1260s-16m-silver-gangbox",
    name: "Aroma Plus [A1260S] 16 Module Surface Modular Gang Box with Silver Border (16M)",
    code: "A1260S",
    brand: "Aroma plus",
    category: "accesories",
    price: 228.75,
    originalPrice: 305,
    discountPercent: 25,
    emoji: "📦",
    spec: "16 Module (16M) Surface modular gang box with silver border • Packaging: 05 pcs • MRP: ₹305.00",
    images: ["product-images/aroma-gangbox-a1260s.webp"]
  },
  {
    id: "aroma-a1261s-18m-silver-gangbox",
    name: "Aroma Plus [A1261S] 18 Module Surface Modular Gang Box with Silver Border (18M)",
    code: "A1261S",
    brand: "Aroma plus",
    category: "accesories",
    price: 228.75,
    originalPrice: 305,
    discountPercent: 25,
    emoji: "📦",
    spec: "18 Module (18M) Surface modular gang box with silver border • Packaging: 05 pcs • MRP: ₹305.00",
    images: ["product-images/aroma-gangbox-a1261s.webp"]
  }
];

// Update existing combo cards with explicit codes & updated images
const existingGangboxUpdates = {
  "aroma-surface-modular-gang-box-white": {
    code: "A1251-A1261",
    price: 42,
    originalPrice: 56,
    discountPercent: 25,
    images: [
      "product-images/aroma-gangbox-a1253.webp",
      "product-images/aroma-gangbox-a1255.webp",
      "product-images/aroma-gangbox-a1259.webp",
      "product-images/aroma-gangbox-white-hero.webp"
    ]
  },
  "aroma-surface-modular-gang-box-silver": {
    code: "A1251S-A1261S",
    price: 46.5,
    originalPrice: 62,
    discountPercent: 25,
    images: [
      "product-images/aroma-gangbox-a1253s.webp",
      "product-images/aroma-gangbox-a1255s.webp",
      "product-images/aroma-gangbox-a1259s.webp",
      "product-images/aroma-gangbox-silver-hero.webp"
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

// Partition: Base products vs Updated items (Creon, Crystal, Kroma, Axon, Wave, Surface Gang Boxes)
const isUpdatedItem = (p) => {
  const s = JSON.stringify(p).toLowerCase();
  return s.includes('creon') || 
         (s.includes('crystal') && p.category === 'Modular Plates') || 
         s.includes('kroma') ||
         (s.includes('axon') && p.category === 'Modular Plates') ||
         (s.includes('wave') && p.category === 'Modular Plates') ||
         p.id === 'aroma-surface-modular-gang-box-white' ||
         p.id === 'aroma-surface-modular-gang-box-silver' ||
         (p.id && p.id.includes('gangbox') && p.code && p.code.startsWith('A12'));
};

const baseProducts = [];
const updatedProducts = [];

for (const p of currentProducts) {
  if (existingGangboxUpdates[p.id]) {
    Object.assign(p, existingGangboxUpdates[p.id]);
  }

  if (isUpdatedItem(p)) {
    updatedProducts.push(p);
  } else {
    baseProducts.push(p);
  }
}

// Add the 22 new Gang Box individual products
for (const np of gangBoxIndividualProducts) {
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
