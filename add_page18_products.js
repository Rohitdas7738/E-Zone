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
// PAGE 18: KROMA MODULAR PLATES WITH BASE
// 25% discount on catalogue MRP: price = Math.round(mrp * 0.75 * 100) / 100
// -------------------------------------------------------------
const kromaIndividualPlates = [
  {
    id: "aroma-a1201-1m-kroma-plate",
    name: "Aroma Plus Kroma [A1201] 1 Module Plate with Base (1M)",
    code: "A1201",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 37.5,
    originalPrice: 50,
    discountPercent: 25,
    emoji: "🔲",
    spec: "1 Module (1M) Kroma contemporary aerodynamic curved cover plate with inner base • Packaging: 10 pcs • MRP: ₹50.00",
    images: ["product-images/aroma-kroma-a1201.webp"]
  },
  {
    id: "aroma-a1202-2m-kroma-plate",
    name: "Aroma Plus Kroma [A1202] 2 Module Plate with Base (2M)",
    code: "A1202",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 37.5,
    originalPrice: 50,
    discountPercent: 25,
    emoji: "🔲",
    spec: "2 Module (2M) Kroma contemporary aerodynamic curved cover plate with inner base • Packaging: 10 pcs • MRP: ₹50.00",
    images: ["product-images/aroma-kroma-a1202.webp"]
  },
  {
    id: "aroma-a1203-3m-kroma-plate",
    name: "Aroma Plus Kroma [A1203] 3 Module Plate with Base (3M)",
    code: "A1203",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 45,
    originalPrice: 60,
    discountPercent: 25,
    emoji: "🔲",
    spec: "3 Module (3M) Kroma contemporary aerodynamic curved cover plate with inner base • Packaging: 10 pcs • MRP: ₹60.00",
    images: ["product-images/aroma-kroma-a1203.webp"]
  },
  {
    id: "aroma-a1204-4m-kroma-plate",
    name: "Aroma Plus Kroma [A1204] 4 Module Plate with Base (4M)",
    code: "A1204",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 57,
    originalPrice: 76,
    discountPercent: 25,
    emoji: "🔲",
    spec: "4 Module (4M) Kroma contemporary aerodynamic curved cover plate with inner base • Packaging: 10 pcs • MRP: ₹76.00",
    images: ["product-images/aroma-kroma-a1204.webp"]
  },
  {
    id: "aroma-a1205-6m-kroma-plate",
    name: "Aroma Plus Kroma [A1205] 6 Module Plate with Base (6M)",
    code: "A1205",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 78.75,
    originalPrice: 105,
    discountPercent: 25,
    emoji: "🔲",
    spec: "6 Module (6M) Kroma contemporary aerodynamic curved cover plate with inner base • Packaging: 10 pcs • MRP: ₹105.00",
    images: ["product-images/aroma-kroma-a1205.webp"]
  },
  {
    id: "aroma-a1206-8m-hz-kroma-plate",
    name: "Aroma Plus Kroma [A1206] 8 Module Horizontal Plate with Base (8M Hz)",
    code: "A1206",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 94.5,
    originalPrice: 126,
    discountPercent: 25,
    emoji: "🔲",
    spec: "8 Module Horizontal (8M Hz) Kroma contemporary aerodynamic curved cover plate with inner base • Packaging: 10 pcs • MRP: ₹126.00",
    images: ["product-images/aroma-kroma-a1206.webp"]
  },
  {
    id: "aroma-a1207-8m-sq-kroma-plate",
    name: "Aroma Plus Kroma [A1207] 8 Module Square Plate with Base (8M Sq)",
    code: "A1207",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 94.5,
    originalPrice: 126,
    discountPercent: 25,
    emoji: "🔲",
    spec: "8 Module Square (8M Sq) Kroma contemporary aerodynamic curved cover plate with inner base • Packaging: 10 pcs • MRP: ₹126.00",
    images: ["product-images/aroma-kroma-a1207.webp"]
  },
  {
    id: "aroma-a1208-12m-kroma-plate",
    name: "Aroma Plus Kroma [A1208] 12 Module Plate with Base (12M)",
    code: "A1208",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 120,
    originalPrice: 160,
    discountPercent: 25,
    emoji: "🔲",
    spec: "12 Module (12M) Kroma contemporary aerodynamic curved cover plate with inner base • Packaging: 05 pcs • MRP: ₹160.00",
    images: ["product-images/aroma-kroma-a1208.webp"]
  },
  {
    id: "aroma-a1209-16m-kroma-plate",
    name: "Aroma Plus Kroma [A1209] 16 Module Plate with Base (16M)",
    code: "A1209",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 142.5,
    originalPrice: 190,
    discountPercent: 25,
    emoji: "🔲",
    spec: "16 Module (16M) Kroma contemporary aerodynamic curved cover plate with inner base • Packaging: 05 pcs • MRP: ₹190.00",
    images: ["product-images/aroma-kroma-a1209.webp"]
  },
  {
    id: "aroma-a1210-18m-kroma-plate",
    name: "Aroma Plus Kroma [A1210] 18 Module Plate with Base (18M)",
    code: "A1210",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 153.75,
    originalPrice: 205,
    discountPercent: 25,
    emoji: "🔲",
    spec: "18 Module (18M) Kroma contemporary aerodynamic curved cover plate with inner base • Packaging: 05 pcs • MRP: ₹205.00",
    images: ["product-images/aroma-kroma-a1210.webp"]
  }
];

// Update existing Kroma combo products with exact codes & updated images
const existingKromaUpdates = {
  "aroma-kroma-modular-plates": {
    code: "A1201-A1210",
    price: 37.5,
    originalPrice: 50,
    discountPercent: 25,
    images: [
      "product-images/aroma-kroma-a1203.webp",
      "product-images/aroma-kroma-a1201.webp",
      "product-images/aroma-kroma-a1206.webp"
    ],
    subVariantPrices: {
      "A 1201: 1 Module Kroma Plate (White)": 37.5,
      "A 1202: 2 Module Kroma Plate (White)": 37.5,
      "A 1203: 3 Module Kroma Plate (White)": 45,
      "A 1204: 4 Module Kroma Plate (White)": 57,
      "A 1205: 6 Module Kroma Plate (White)": 78.75,
      "A 1206: 8 Module Horizontal Kroma Plate (White)": 94.5,
      "A 1207: 8 Module Square Kroma Plate (White)": 94.5,
      "A 1208: 12 Module Kroma Plate (White)": 120,
      "A 1209: 16 Module Kroma Plate (White)": 142.5,
      "A 1210: 18 Module Kroma Plate (White)": 153.75
    }
  },
  "aroma-kroma-curved-plates-showcase": {
    code: "A1201-CURVED",
    price: 37.5,
    originalPrice: 50,
    discountPercent: 25,
    images: [
      "product-images/aroma-kroma-a1203.webp",
      "product-images/aroma-kroma-a1208.webp",
      "product-images/aroma-kroma-a1210.webp"
    ],
    subVariantPrices: {
      "1M / 2M Kroma Curved Plate (White)": 37.5,
      "3M / 4M Kroma Curved Plate (White)": 45,
      "6M / 8M Kroma Curved Plate (White)": 78.75,
      "12M / 18M Kroma Curved Plate (White)": 120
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

// Partition: Base products vs Updated items (Creon, Crystal, Kroma)
const isUpdatedItem = (p) => {
  const s = JSON.stringify(p).toLowerCase();
  return s.includes('creon') || 
         (s.includes('crystal') && p.category === 'Modular Plates') || 
         s.includes('kroma');
};

const baseProducts = [];
const updatedProducts = [];

for (const p of currentProducts) {
  if (existingKromaUpdates[p.id]) {
    Object.assign(p, existingKromaUpdates[p.id]);
  }

  if (isUpdatedItem(p)) {
    updatedProducts.push(p);
  } else {
    baseProducts.push(p);
  }
}

// Add the 10 new Kroma individual plates
for (const np of kromaIndividualPlates) {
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
