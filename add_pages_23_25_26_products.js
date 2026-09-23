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
// PAGE 23: MODULAR OPEN SURFACE BOX, CONCEALED PVC BOX, CONCEALED METAL BOXES
// 30% discount: price = Math.round(mrp * 0.70 * 100) / 100
// =============================================================
const p23_products = [
  // --- Modular Open Surface Box (White Unbreakable) ---
  {
    id: "aroma-a1262-1-2m-surface-box",
    name: "Aroma Plus [A1262] 1-2 Module Modular Open Surface Box (White)",
    code: "A1262",
    brand: "Aroma plus",
    category: "accesories",
    price: 56.00,
    originalPrice: 80,
    discountPercent: 30,
    emoji: "📦",
    spec: "1-2 Module (1-2M) Surface unbreakable box with brass inserts • Packaging: 20 pcs • MRP: ₹80.00",
    images: ["product-images/aroma-box-open-surface-white.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Open Surface Box",
      "Module": "1-2 Module (1-2M)",
      "Color": "Pure White",
      "Material": "Unbreakable Engineering Plastic with Brass Bushes",
      "Standard": "IS:14772 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1263-3m-surface-box",
    name: "Aroma Plus [A1263] 3 Module Modular Open Surface Box (White)",
    code: "A1263",
    brand: "Aroma plus",
    category: "accesories",
    price: 63.00,
    originalPrice: 90,
    discountPercent: 30,
    emoji: "📦",
    spec: "3 Module (3M) Surface unbreakable box with brass inserts • Packaging: 10 pcs • MRP: ₹90.00",
    images: ["product-images/aroma-box-open-surface-white.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Open Surface Box",
      "Module": "3 Module (3M)",
      "Color": "Pure White",
      "Material": "Unbreakable Engineering Plastic with Brass Bushes",
      "Standard": "IS:14772 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1264-4m-surface-box",
    name: "Aroma Plus [A1264] 4 Module Modular Open Surface Box (White)",
    code: "A1264",
    brand: "Aroma plus",
    category: "accesories",
    price: 70.00,
    originalPrice: 100,
    discountPercent: 30,
    emoji: "📦",
    spec: "4 Module (4M) Surface unbreakable box with brass inserts • Packaging: 10 pcs • MRP: ₹100.00",
    images: ["product-images/aroma-box-open-surface-white.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Open Surface Box",
      "Module": "4 Module (4M)",
      "Color": "Pure White",
      "Material": "Unbreakable Engineering Plastic with Brass Bushes",
      "Standard": "IS:14772 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1265-6m-surface-box",
    name: "Aroma Plus [A1265] 6 Module Modular Open Surface Box (White)",
    code: "A1265",
    brand: "Aroma plus",
    category: "accesories",
    price: 94.50,
    originalPrice: 135,
    discountPercent: 30,
    emoji: "📦",
    spec: "6 Module (6M) Surface unbreakable box with brass inserts • Packaging: 10 pcs • MRP: ₹135.00",
    images: ["product-images/aroma-box-open-surface-white.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Open Surface Box",
      "Module": "6 Module (6M)",
      "Color": "Pure White",
      "Material": "Unbreakable Engineering Plastic with Brass Bushes",
      "Standard": "IS:14772 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1266-8m-sq-surface-box",
    name: "Aroma Plus [A1266] 8 Module Square Modular Open Surface Box (White)",
    code: "A1266",
    brand: "Aroma plus",
    category: "accesories",
    price: 126.00,
    originalPrice: 180,
    discountPercent: 30,
    emoji: "📦",
    spec: "8 Module Square (8M Sq) Surface unbreakable box with brass inserts • Packaging: 05 pcs • MRP: ₹180.00",
    images: ["product-images/aroma-box-open-surface-white.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Open Surface Box",
      "Module": "8 Module Square (8M Sq)",
      "Color": "Pure White",
      "Material": "Unbreakable Engineering Plastic with Brass Bushes",
      "Standard": "IS:14772 ISI Certified",
      "Packaging": "05 pcs"
    }
  },
  {
    id: "aroma-a1267-8m-hz-surface-box",
    name: "Aroma Plus [A1267] 8 Module Horizontal Modular Open Surface Box (White)",
    code: "A1267",
    brand: "Aroma plus",
    category: "accesories",
    price: 126.00,
    originalPrice: 180,
    discountPercent: 30,
    emoji: "📦",
    spec: "8 Module Horizontal (8M Hz) Surface unbreakable box with brass inserts • Packaging: 10 pcs • MRP: ₹180.00",
    images: ["product-images/aroma-box-open-surface-white.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Open Surface Box",
      "Module": "8 Module Horizontal (8M Hz)",
      "Color": "Pure White",
      "Material": "Unbreakable Engineering Plastic with Brass Bushes",
      "Standard": "IS:14772 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1268-12m-surface-box",
    name: "Aroma Plus [A1268] 12 Module Modular Open Surface Box (White)",
    code: "A1268",
    brand: "Aroma plus",
    category: "accesories",
    price: 147.00,
    originalPrice: 210,
    discountPercent: 30,
    emoji: "📦",
    spec: "12 Module (12M) Surface unbreakable box with brass inserts • Packaging: 05 pcs • MRP: ₹210.00",
    images: ["product-images/aroma-box-open-surface-white.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Open Surface Box",
      "Module": "12 Module (12M)",
      "Color": "Pure White",
      "Material": "Unbreakable Engineering Plastic with Brass Bushes",
      "Standard": "IS:14772 ISI Certified",
      "Packaging": "05 pcs"
    }
  },
  {
    id: "aroma-a1269-16m-surface-box",
    name: "Aroma Plus [A1269] 16 Module Modular Open Surface Box (White)",
    code: "A1269",
    brand: "Aroma plus",
    category: "accesories",
    price: 189.00,
    originalPrice: 270,
    discountPercent: 30,
    emoji: "📦",
    spec: "16 Module (16M) Surface unbreakable box with brass inserts • Packaging: 05 pcs • MRP: ₹270.00",
    images: ["product-images/aroma-box-open-surface-white.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Open Surface Box",
      "Module": "16 Module (16M)",
      "Color": "Pure White",
      "Material": "Unbreakable Engineering Plastic with Brass Bushes",
      "Standard": "IS:14772 ISI Certified",
      "Packaging": "05 pcs"
    }
  },
  {
    id: "aroma-a1270-18m-surface-box",
    name: "Aroma Plus [A1270] 18 Module Modular Open Surface Box (White)",
    code: "A1270",
    brand: "Aroma plus",
    category: "accesories",
    price: 189.00,
    originalPrice: 270,
    discountPercent: 30,
    emoji: "📦",
    spec: "18 Module (18M) Surface unbreakable box with brass inserts • Packaging: 05 pcs • MRP: ₹270.00",
    images: ["product-images/aroma-box-open-surface-white.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Open Surface Box",
      "Module": "18 Module (18M)",
      "Color": "Pure White",
      "Material": "Unbreakable Engineering Plastic with Brass Bushes",
      "Standard": "IS:14772 ISI Certified",
      "Packaging": "05 pcs"
    }
  },

  // --- Concealed PVC Box (Orange Heavy Duty) ---
  {
    id: "aroma-a1271-1-2m-pvc-box",
    name: "Aroma Plus [A1271] 1-2 Module Concealed PVC Box (Orange)",
    code: "A1271",
    brand: "Aroma plus",
    category: "accesories",
    price: 35.00,
    originalPrice: 50,
    discountPercent: 30,
    emoji: "📦",
    spec: "1-2 Module (1-2M) Concealed PVC flush box with brass pillars in orange • Packaging: 20 pcs • MRP: ₹50.00",
    images: ["product-images/aroma-box-concealed-pvc-orange.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Concealed PVC Box",
      "Module": "1-2 Module (1-2M)",
      "Color": "High-Visibility Orange",
      "Material": "High-Impact Flame-Retardant PVC with Brass Bushes",
      "Standard": "IS:14772 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1272-3m-pvc-box",
    name: "Aroma Plus [A1272] 3 Module Concealed PVC Box (Orange)",
    code: "A1272",
    brand: "Aroma plus",
    category: "accesories",
    price: 42.00,
    originalPrice: 60,
    discountPercent: 30,
    emoji: "📦",
    spec: "3 Module (3M) Concealed PVC flush box with brass pillars in orange • Packaging: 10 pcs • MRP: ₹60.00",
    images: ["product-images/aroma-box-concealed-pvc-orange.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Concealed PVC Box",
      "Module": "3 Module (3M)",
      "Color": "High-Visibility Orange",
      "Material": "High-Impact Flame-Retardant PVC with Brass Bushes",
      "Standard": "IS:14772 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1273-4m-pvc-box",
    name: "Aroma Plus [A1273] 4 Module Concealed PVC Box (Orange)",
    code: "A1273",
    brand: "Aroma plus",
    category: "accesories",
    price: 49.00,
    originalPrice: 70,
    discountPercent: 30,
    emoji: "📦",
    spec: "4 Module (4M) Concealed PVC flush box with brass pillars in orange • Packaging: 10 pcs • MRP: ₹70.00",
    images: ["product-images/aroma-box-concealed-pvc-orange.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Concealed PVC Box",
      "Module": "4 Module (4M)",
      "Color": "High-Visibility Orange",
      "Material": "High-Impact Flame-Retardant PVC with Brass Bushes",
      "Standard": "IS:14772 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1274-6m-pvc-box",
    name: "Aroma Plus [A1274] 6 Module Concealed PVC Box (Orange)",
    code: "A1274",
    brand: "Aroma plus",
    category: "accesories",
    price: 70.00,
    originalPrice: 100,
    discountPercent: 30,
    emoji: "📦",
    spec: "6 Module (6M) Concealed PVC flush box with brass pillars in orange • Packaging: 10 pcs • MRP: ₹100.00",
    images: ["product-images/aroma-box-concealed-pvc-orange.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Concealed PVC Box",
      "Module": "6 Module (6M)",
      "Color": "High-Visibility Orange",
      "Material": "High-Impact Flame-Retardant PVC with Brass Bushes",
      "Standard": "IS:14772 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1275-8m-sq-pvc-box",
    name: "Aroma Plus [A1275] 8 Module Square Concealed PVC Box (Orange)",
    code: "A1275",
    brand: "Aroma plus",
    category: "accesories",
    price: 77.00,
    originalPrice: 110,
    discountPercent: 30,
    emoji: "📦",
    spec: "8 Module Square (8M Sq) Concealed PVC flush box with brass pillars in orange • Packaging: 10 pcs • MRP: ₹110.00",
    images: ["product-images/aroma-box-concealed-pvc-orange.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Concealed PVC Box",
      "Module": "8 Module Square (8M Sq)",
      "Color": "High-Visibility Orange",
      "Material": "High-Impact Flame-Retardant PVC with Brass Bushes",
      "Standard": "IS:14772 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1276-8m-hz-pvc-box",
    name: "Aroma Plus [A1276] 8 Module Horizontal Concealed PVC Box (Orange)",
    code: "A1276",
    brand: "Aroma plus",
    category: "accesories",
    price: 84.00,
    originalPrice: 120,
    discountPercent: 30,
    emoji: "📦",
    spec: "8 Module Horizontal (8M Hz) Concealed PVC flush box with brass pillars in orange • Packaging: 10 pcs • MRP: ₹120.00",
    images: ["product-images/aroma-box-concealed-pvc-orange.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Concealed PVC Box",
      "Module": "8 Module Horizontal (8M Hz)",
      "Color": "High-Visibility Orange",
      "Material": "High-Impact Flame-Retardant PVC with Brass Bushes",
      "Standard": "IS:14772 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1277-12m-pvc-box",
    name: "Aroma Plus [A1277] 12 Module Concealed PVC Box (Orange)",
    code: "A1277",
    brand: "Aroma plus",
    category: "accesories",
    price: 98.00,
    originalPrice: 140,
    discountPercent: 30,
    emoji: "📦",
    spec: "12 Module (12M) Concealed PVC flush box with brass pillars in orange • Packaging: 05 pcs • MRP: ₹140.00",
    images: ["product-images/aroma-box-concealed-pvc-orange.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Concealed PVC Box",
      "Module": "12 Module (12M)",
      "Color": "High-Visibility Orange",
      "Material": "High-Impact Flame-Retardant PVC with Brass Bushes",
      "Standard": "IS:14772 ISI Certified",
      "Packaging": "05 pcs"
    }
  },
  {
    id: "aroma-a1278-18m-pvc-box",
    name: "Aroma Plus [A1278] 18 Module Concealed PVC Box (Orange)",
    code: "A1278",
    brand: "Aroma plus",
    category: "accesories",
    price: 140.00,
    originalPrice: 200,
    discountPercent: 30,
    emoji: "📦",
    spec: "18 Module (18M) Concealed PVC flush box with brass pillars in orange • Packaging: 05 pcs • MRP: ₹200.00",
    images: ["product-images/aroma-box-concealed-pvc-orange.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Concealed PVC Box",
      "Module": "18 Module (18M)",
      "Color": "High-Visibility Orange",
      "Material": "High-Impact Flame-Retardant PVC with Brass Bushes",
      "Standard": "IS:14772 ISI Certified",
      "Packaging": "05 pcs"
    }
  },

  // --- Concealed Metal Boxes (GI) ---
  {
    id: "aroma-a1280-1-2m-metal-box",
    name: "Aroma Plus [A1280] 1-2 Module Concealed Metal GI Box",
    code: "A1280",
    brand: "Aroma plus",
    category: "GI Boxes",
    price: 57.40,
    originalPrice: 82,
    discountPercent: 30,
    emoji: "📦",
    spec: "1-2 Module (1-2M) Galvanized iron concealed metal box with earthing screw • Packaging: 20 pcs • MRP: ₹82.00",
    images: ["product-images/aroma-box-concealed-metal-gi.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Concealed Metal Box",
      "Module": "1-2 Module (1-2M)",
      "Color": "Metallic Zinc Silver",
      "Material": "Heavy Gauge Galvanized Iron (GI) Steel Sheet",
      "Standard": "IS:513 / IS:14772 Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1281-3m-metal-box",
    name: "Aroma Plus [A1281] 3 Module Concealed Metal GI Box",
    code: "A1281",
    brand: "Aroma plus",
    category: "GI Boxes",
    price: 65.80,
    originalPrice: 94,
    discountPercent: 30,
    emoji: "📦",
    spec: "3 Module (3M) Galvanized iron concealed metal box with earthing screw • Packaging: 20 pcs • MRP: ₹94.00",
    images: ["product-images/aroma-box-concealed-metal-gi.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Concealed Metal Box",
      "Module": "3 Module (3M)",
      "Color": "Metallic Zinc Silver",
      "Material": "Heavy Gauge Galvanized Iron (GI) Steel Sheet",
      "Standard": "IS:513 / IS:14772 Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1282-4m-metal-box",
    name: "Aroma Plus [A1282] 4 Module Concealed Metal GI Box",
    code: "A1282",
    brand: "Aroma plus",
    category: "GI Boxes",
    price: 77.00,
    originalPrice: 110,
    discountPercent: 30,
    emoji: "📦",
    spec: "4 Module (4M) Galvanized iron concealed metal box with earthing screw • Packaging: 10 pcs • MRP: ₹110.00",
    images: ["product-images/aroma-box-concealed-metal-gi.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Concealed Metal Box",
      "Module": "4 Module (4M)",
      "Color": "Metallic Zinc Silver",
      "Material": "Heavy Gauge Galvanized Iron (GI) Steel Sheet",
      "Standard": "IS:513 / IS:14772 Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1283-6m-metal-box",
    name: "Aroma Plus [A1283] 6 Module Concealed Metal GI Box",
    code: "A1283",
    brand: "Aroma plus",
    category: "GI Boxes",
    price: 108.50,
    originalPrice: 155,
    discountPercent: 30,
    emoji: "📦",
    spec: "6 Module (6M) Galvanized iron concealed metal box with earthing screw • Packaging: 10 pcs • MRP: ₹155.00",
    images: ["product-images/aroma-box-concealed-metal-gi.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Concealed Metal Box",
      "Module": "6 Module (6M)",
      "Color": "Metallic Zinc Silver",
      "Material": "Heavy Gauge Galvanized Iron (GI) Steel Sheet",
      "Standard": "IS:513 / IS:14772 Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1284-8m-sq-metal-box",
    name: "Aroma Plus [A1284] 8 Module Square Concealed Metal GI Box",
    code: "A1284",
    brand: "Aroma plus",
    category: "GI Boxes",
    price: 129.50,
    originalPrice: 185,
    discountPercent: 30,
    emoji: "📦",
    spec: "8 Module Square (8M Sq) Galvanized iron concealed metal box with earthing screw • Packaging: 05 pcs • MRP: ₹185.00",
    images: ["product-images/aroma-box-concealed-metal-gi.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Concealed Metal Box",
      "Module": "8 Module Square (8M Sq)",
      "Color": "Metallic Zinc Silver",
      "Material": "Heavy Gauge Galvanized Iron (GI) Steel Sheet",
      "Standard": "IS:513 / IS:14772 Certified",
      "Packaging": "05 pcs"
    }
  },
  {
    id: "aroma-a1285-8m-hz-metal-box",
    name: "Aroma Plus [A1285] 8 Module Horizontal Concealed Metal GI Box",
    code: "A1285",
    brand: "Aroma plus",
    category: "GI Boxes",
    price: 130.90,
    originalPrice: 187,
    discountPercent: 30,
    emoji: "📦",
    spec: "8 Module Horizontal (8M Hz) Galvanized iron concealed metal box with earthing screw • Packaging: 05 pcs • MRP: ₹187.00",
    images: ["product-images/aroma-box-concealed-metal-gi.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Concealed Metal Box",
      "Module": "8 Module Horizontal (8M Hz)",
      "Color": "Metallic Zinc Silver",
      "Material": "Heavy Gauge Galvanized Iron (GI) Steel Sheet",
      "Standard": "IS:513 / IS:14772 Certified",
      "Packaging": "05 pcs"
    }
  },
  {
    id: "aroma-a1286-12m-metal-box",
    name: "Aroma Plus [A1286] 12 Module Concealed Metal GI Box",
    code: "A1286",
    brand: "Aroma plus",
    category: "GI Boxes",
    price: 164.50,
    originalPrice: 235,
    discountPercent: 30,
    emoji: "📦",
    spec: "12 Module (12M) Galvanized iron concealed metal box with earthing screw • Packaging: 05 pcs • MRP: ₹235.00",
    images: ["product-images/aroma-box-concealed-metal-gi.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Concealed Metal Box",
      "Module": "12 Module (12M)",
      "Color": "Metallic Zinc Silver",
      "Material": "Heavy Gauge Galvanized Iron (GI) Steel Sheet",
      "Standard": "IS:513 / IS:14772 Certified",
      "Packaging": "05 pcs"
    }
  },
  {
    id: "aroma-a1287-16m-metal-box",
    name: "Aroma Plus [A1287] 16 Module Concealed Metal GI Box",
    code: "A1287",
    brand: "Aroma plus",
    category: "GI Boxes",
    price: 182.00,
    originalPrice: 260,
    discountPercent: 30,
    emoji: "📦",
    spec: "16 Module (16M) Galvanized iron concealed metal box with earthing screw • Packaging: 05 pcs • MRP: ₹260.00",
    images: ["product-images/aroma-box-concealed-metal-gi.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Concealed Metal Box",
      "Module": "16 Module (16M)",
      "Color": "Metallic Zinc Silver",
      "Material": "Heavy Gauge Galvanized Iron (GI) Steel Sheet",
      "Standard": "IS:513 / IS:14772 Certified",
      "Packaging": "05 pcs"
    }
  },
  {
    id: "aroma-a1288-18m-metal-box",
    name: "Aroma Plus [A1288] 18 Module Concealed Metal GI Box",
    code: "A1288",
    brand: "Aroma plus",
    category: "GI Boxes",
    price: 199.50,
    originalPrice: 285,
    discountPercent: 30,
    emoji: "📦",
    spec: "18 Module (18M) Galvanized iron concealed metal box with earthing screw • Packaging: 05 pcs • MRP: ₹285.00",
    images: ["product-images/aroma-box-concealed-metal-gi.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "ELEVE11+ Concealed Metal Box",
      "Module": "18 Module (18M)",
      "Color": "Metallic Zinc Silver",
      "Material": "Heavy Gauge Galvanized Iron (GI) Steel Sheet",
      "Standard": "IS:513 / IS:14772 Certified",
      "Packaging": "05 pcs"
    }
  }
];

// =============================================================
// PAGE 25: AEON PC SERIES
// 35% discount: price = Math.round(mrp * 0.65 * 100) / 100
// =============================================================
const p25_products = [
  {
    id: "aroma-aeon-2401-6a-1way-switch",
    name: "Aroma Plus Aeon PC Series [2401] 6A 1 Way Switch",
    code: "2401",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 16.25,
    originalPrice: 25,
    discountPercent: 35,
    emoji: "🔘",
    spec: "6A 1 Way switch in AEON PC Series • ISI Certified (IS:3854) • Packaging: 20 pcs • MRP: ₹25.00",
    images: ["product-images/aroma-aeon-2401.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "6A 1 Way Switch",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Certification": "IS:3854 ISI Certified",
      "Packaging": "20 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2402-6a-2way-switch",
    name: "Aroma Plus Aeon PC Series [2402] 6A 2 Way Switch",
    code: "2402",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 22.75,
    originalPrice: 35,
    discountPercent: 35,
    emoji: "🔘",
    spec: "6A 2 Way switch in AEON PC Series • Packaging: 20 pcs • MRP: ₹35.00",
    images: ["product-images/aroma-aeon-2402.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "6A 2 Way Switch",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Packaging": "20 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2403-6a-bell-push",
    name: "Aroma Plus Aeon PC Series [2403] 6A Bell Push Switch",
    code: "2403",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 22.75,
    originalPrice: 35,
    discountPercent: 35,
    emoji: "🔔",
    spec: "6A Bell Push switch with bell symbol in AEON PC Series • Packaging: 20 pcs • MRP: ₹35.00",
    images: ["product-images/aroma-aeon-2403.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "6A Bell Push Switch",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Packaging": "20 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2404-neon-indicator",
    name: "Aroma Plus Aeon PC Series [2404] Neon Indicator",
    code: "2404",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 22.75,
    originalPrice: 35,
    discountPercent: 35,
    emoji: "🔴",
    spec: "Neon indicator with high-visibility red lens in AEON PC Series • Packaging: 20 pcs • MRP: ₹35.00",
    images: ["product-images/aroma-aeon-2404.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "Neon Indicator",
      "Voltage": "240V AC",
      "Lens Color": "Red",
      "Packaging": "20 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2409-3pin-socket",
    name: "Aroma Plus Aeon PC Series [2409] 3 Pin Socket",
    code: "2409",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 27.95,
    originalPrice: 43,
    discountPercent: 35,
    emoji: "🔌",
    spec: "3 Pin socket in AEON PC Series • ISI Certified (IS:1293) • Packaging: 10 pcs • MRP: ₹43.00",
    images: ["product-images/aroma-aeon-2409.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "3 Pin Socket",
      "Voltage": "240V AC",
      "Certification": "IS:1293 ISI Certified",
      "Packaging": "10 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2410-2pin-socket",
    name: "Aroma Plus Aeon PC Series [2410] 2 Pin Socket",
    code: "2410",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 22.75,
    originalPrice: 35,
    discountPercent: 35,
    emoji: "🔌",
    spec: "2 Pin socket with safety sleeves in AEON PC Series • Packaging: 20 pcs • MRP: ₹35.00",
    images: ["product-images/aroma-aeon-2410.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "2 Pin Socket",
      "Voltage": "240V AC",
      "Packaging": "20 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2411-kit-kat-fuse",
    name: "Aroma Plus Aeon PC Series [2411] Kit Kat Fuse",
    code: "2411",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 42.25,
    originalPrice: 65,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Kit Kat fuse unit with porcelain carrier in AEON PC Series • Packaging: 10 pcs • MRP: ₹65.00",
    images: ["product-images/aroma-aeon-2411.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "Kit Kat Fuse",
      "Voltage": "240V AC",
      "Packaging": "10 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2415-mini-dimmer",
    name: "Aroma Plus Aeon PC Series [2415] Mini Dimmer 450 Watts",
    code: "2415",
    brand: "Aroma plus",
    category: "Fans",
    price: 92.30,
    originalPrice: 142,
    discountPercent: 35,
    emoji: "💡",
    spec: "Mini light dimmer 450W with rotary control in AEON PC Series • Packaging: 10 pcs • MRP: ₹142.00",
    images: ["product-images/aroma-aeon-2415.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "Mini Dimmer",
      "Wattage": "450 Watts",
      "Voltage": "240V AC",
      "Packaging": "10 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2416-medium-dimmer",
    name: "Aroma Plus Aeon PC Series [2416] Medium Dimmer 450 Watts",
    code: "2416",
    brand: "Aroma plus",
    category: "Fans",
    price: 99.45,
    originalPrice: 153,
    discountPercent: 35,
    emoji: "💡",
    spec: "Medium light dimmer 450W with enlarged rotary dial in AEON PC Series • Packaging: 10 pcs • MRP: ₹153.00",
    images: ["product-images/aroma-aeon-2416.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "Medium Dimmer",
      "Wattage": "450 Watts",
      "Voltage": "240V AC",
      "Packaging": "10 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2417-4step-regulator",
    name: "Aroma Plus Aeon PC Series [2417] 4 Step Fan Regulator",
    code: "2417",
    brand: "Aroma plus",
    category: "Fans",
    price: 126.10,
    originalPrice: 194,
    discountPercent: 35,
    emoji: "🌀",
    spec: "4 Step hum-free fan regulator with step rotary knob in AEON PC Series • Packaging: 10 pcs • MRP: ₹194.00",
    images: ["product-images/aroma-aeon-2417.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "4 Step Fan Regulator",
      "Voltage": "240V AC",
      "Packaging": "10 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2418-5step-regulator",
    name: "Aroma Plus Aeon PC Series [2418] 5 Step Fan Regulator",
    code: "2418",
    brand: "Aroma plus",
    category: "Fans",
    price: 133.25,
    originalPrice: 205,
    discountPercent: 35,
    emoji: "🌀",
    spec: "5 Step hum-free fan regulator with circular fan graphic in AEON PC Series • Packaging: 10 pcs • MRP: ₹205.00",
    images: ["product-images/aroma-aeon-2418.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "5 Step Fan Regulator",
      "Voltage": "240V AC",
      "Packaging": "10 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2425-16a-1way-switch",
    name: "Aroma Plus Aeon PC Series [2425] 16 Amp. 1 Way Switch",
    code: "2425",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 65.00,
    originalPrice: 100,
    discountPercent: 35,
    emoji: "🔘",
    spec: "16 Amp. 1 Way heavy duty switch with 16A marking in AEON PC Series • ISI Certified (IS:3854) • Packaging: 10 pcs • MRP: ₹100.00",
    images: ["product-images/aroma-aeon-2425.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "16 Amp 1 Way Switch",
      "Current Rating": "16 Amp",
      "Voltage": "240V AC",
      "Certification": "IS:3854 ISI Certified",
      "Packaging": "10 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2426-16a-2way-switch",
    name: "Aroma Plus Aeon PC Series [2426] 16 Amp. 2 Way Switch",
    code: "2426",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 71.50,
    originalPrice: 110,
    discountPercent: 35,
    emoji: "🔘",
    spec: "16 Amp. 2 Way heavy duty switch with double wave marking in AEON PC Series • Packaging: 10 pcs • MRP: ₹110.00",
    images: ["product-images/aroma-aeon-2426.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "16 Amp 2 Way Switch",
      "Current Rating": "16 Amp",
      "Voltage": "240V AC",
      "Packaging": "10 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2427-16a-uni-socket",
    name: "Aroma Plus Aeon PC Series [2427] 16 Amp. Universal Socket",
    code: "2427",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 71.50,
    originalPrice: 110,
    discountPercent: 35,
    emoji: "🔌",
    spec: "16 Amp. multi universal socket with shutter protection in AEON PC Series • ISI Certified (IS:1293) • Packaging: 10 pcs • MRP: ₹110.00",
    images: ["product-images/aroma-aeon-2427.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "16 Amp Universal Socket",
      "Current Rating": "16 Amp",
      "Voltage": "240V AC",
      "Certification": "IS:1293 ISI Certified",
      "Packaging": "10 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2430-mini-3in1",
    name: "Aroma Plus Aeon PC Series [2430] 6A Mini 3 in One Combined Unit with Indicator & Junction Box",
    code: "2430",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 84.50,
    originalPrice: 130,
    discountPercent: 35,
    emoji: "📦",
    spec: "6 Amp. switch socket combined unit with neon indicator and matching junction surface box in AEON PC Series • ISI Certified • Packaging: 10 pcs • MRP: ₹130.00",
    images: ["product-images/aroma-aeon-2430.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "6A Mini 3 in One Combined Unit",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Includes": "Switch, Multi Socket, Indicator, Junction Box",
      "Certification": "IS:3854 ISI Certified",
      "Packaging": "10 pcs",
      "Colors": "White / Brown"
    }
  }
];

// =============================================================
// PAGE 26: AEON PC SERIES COMBINED UNITS, D.P. SWITCH & TINY TRIPPER
// 28% discount: price = Math.round(mrp * 0.72 * 100) / 100
// =============================================================
const p26_products = [
  {
    id: "aroma-aeon-2431-3in1-ss-combined",
    name: "Aroma Plus Aeon PC Series [2431] 6 & 16 Amp. 3 in 1 S.S. Combined",
    code: "2431",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 117.36,
    originalPrice: 163,
    discountPercent: 28,
    emoji: "📦",
    spec: "6 & 16 Amp. 3 in 1 switch socket combined flush unit • Packaging: 5 pcs • MRP: ₹163.00",
    images: ["product-images/aroma-aeon-2431.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "6 & 16 Amp 3 in 1 S.S. Combined",
      "Current Rating": "6A / 16A",
      "Voltage": "240V AC",
      "Packaging": "5 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2432-3in1-ss-combined-box",
    name: "Aroma Plus Aeon PC Series [2432] 6 & 16 Amp. 3 in 1 S.S. Combined with Junction Box",
    code: "2432",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 140.40,
    originalPrice: 195,
    discountPercent: 28,
    emoji: "📦",
    spec: "6 & 16 Amp. 3 in 1 switch socket combined unit with matching junction box • Packaging: 5 pcs • MRP: ₹195.00",
    images: ["product-images/aroma-aeon-2432.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "6 & 16 Amp 3 in 1 S.S. Combined with Junction Box",
      "Current Rating": "6A / 16A",
      "Voltage": "240V AC",
      "Packaging": "5 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2433-double-multi-ss-box",
    name: "Aroma Plus Aeon PC Series [2433] 6A Double Multi S.S. Combined with Junction Box",
    code: "2433",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 180.00,
    originalPrice: 250,
    discountPercent: 28,
    emoji: "📦",
    spec: "6A Double multi switch socket combined unit with dual switches, dual sockets & junction box • Packaging: 5 pcs • MRP: ₹250.00",
    images: ["product-images/aroma-aeon-2433.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "6A Double Multi S.S. Combined with Junction Box",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Packaging": "5 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2434-double-ss-combined-box",
    name: "Aroma Plus Aeon PC Series [2434] 6 & 16 Amp. Double S.S. Combined with Junction Box",
    code: "2434",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 282.96,
    originalPrice: 393,
    discountPercent: 28,
    emoji: "📦",
    spec: "6 & 16 Amp. Heavy duty double switch socket combined unit with junction box • Packaging: 5 pcs • MRP: ₹393.00",
    images: ["product-images/aroma-aeon-2434.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "6 & 16 Amp Double S.S. Combined with Junction Box",
      "Current Rating": "6A / 16A",
      "Voltage": "240V AC",
      "Packaging": "5 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2435-5in1-combined",
    name: "Aroma Plus Aeon PC Series [2435] 6 & 16 Amp. 5 in 1 Combined",
    code: "2435",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 171.36,
    originalPrice: 238,
    discountPercent: 28,
    emoji: "📦",
    spec: "6 & 16 Amp. 5 in 1 combined unit with switch, socket, fuse & indicator • Packaging: 5 pcs • MRP: ₹238.00",
    images: ["product-images/aroma-aeon-2435.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "6 & 16 Amp 5 in 1 Combined",
      "Current Rating": "6A / 16A",
      "Voltage": "240V AC",
      "Packaging": "5 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2436-5in1-combined-box",
    name: "Aroma Plus Aeon PC Series [2436] 6 & 16 Amp. 5 in 1 Combined with Junction Box",
    code: "2436",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 208.80,
    originalPrice: 290,
    discountPercent: 28,
    emoji: "📦",
    spec: "6 & 16 Amp. 5 in 1 combined unit with switch, socket, fuse, indicator & junction box • Packaging: 5 pcs • MRP: ₹290.00",
    images: ["product-images/aroma-aeon-2436.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "6 & 16 Amp 5 in 1 with Junction Box",
      "Current Rating": "6A / 16A",
      "Voltage": "240V AC",
      "Packaging": "5 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2437-32a-surface-dp-switch",
    name: "Aroma Plus Aeon PC Series [2437] 32A Surface D.P. Switch (PC)",
    code: "2437",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 138.24,
    originalPrice: 192,
    discountPercent: 28,
    emoji: "⚡",
    spec: "32A Surface Double Pole (D.P.) main switch in polycarbonate with red neon indicator • Packaging: 5 pcs • MRP: ₹192.00",
    images: ["product-images/aroma-aeon-2437.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "32A Surface D.P. Switch",
      "Current Rating": "32 Amp",
      "Voltage": "240V AC",
      "Packaging": "5 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2438-32a-concealed-dp-switch",
    name: "Aroma Plus Aeon PC Series [2438] 32A Concealed D.P. Switch (PC)",
    code: "2438",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 138.24,
    originalPrice: 192,
    discountPercent: 28,
    emoji: "⚡",
    spec: "32A Concealed flush Double Pole (D.P.) switch with red neon indicator • Packaging: 5 pcs • MRP: ₹192.00",
    images: ["product-images/aroma-aeon-2438.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "32A Concealed D.P. Switch",
      "Current Rating": "32 Amp",
      "Voltage": "240V AC",
      "Packaging": "5 pcs",
      "Colors": "White / Brown"
    }
  },
  {
    id: "aroma-aeon-2439-sp-tiny-trip-mcb",
    name: "Aroma Plus Aeon PC Series [2439] Single Pole (S.P.) Tiny Tripper MCB",
    code: "2439",
    brand: "Aroma plus",
    category: "mcb",
    price: 126.72,
    originalPrice: 176,
    discountPercent: 28,
    emoji: "⚡",
    spec: "Single Pole (S.P.) Tiny Tripper mini MCB (6A / 10A / 16A / 20A / 25A / 32A) • Packaging: 10 pcs • MRP: ₹176.00",
    images: ["product-images/aroma-aeon-2439.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "S.P. Tiny Tripper MCB",
      "Current Ratings": "6A, 10A, 16A, 20A, 25A, 32A",
      "Voltage": "240V AC",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-aeon-2440-dp-tiny-trip-mcb",
    name: "Aroma Plus Aeon PC Series [2440] Double Pole (D.P.) Tiny Tripper MCB",
    code: "2440",
    brand: "Aroma plus",
    category: "mcb",
    price: 293.04,
    originalPrice: 407,
    discountPercent: 28,
    emoji: "⚡",
    spec: "Double Pole (D.P.) Tiny Tripper mini MCB (16A / 20A / 25A / 32A) • Packaging: 10 pcs • MRP: ₹407.00",
    images: ["product-images/aroma-aeon-2440.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON PC Series",
      "Type": "D.P. Tiny Tripper MCB",
      "Current Ratings": "16A, 20A, 25A, 32A",
      "Voltage": "240V AC",
      "Packaging": "10 pcs"
    }
  }
];

// Existing combo updates
const existingComboUpdates = {
  // Page 23 Combo Products
  'aroma-modular-open-surface-box-white': {
    code: 'A1262-A1270',
    discountPercent: 30
  },
  'aroma-concealed-pvc-box-orange': {
    code: 'A1271-A1278',
    discountPercent: 30
  },
  'aroma-concealed-metal-box-gi': {
    code: 'A1280-A1288',
    discountPercent: 30
  },
  // Page 25 Combo Products
  'aroma-aeon-6a-switches-indicator': {
    code: '2401-2404',
    discountPercent: 35
  },
  'aroma-aeon-sockets-fuse': {
    code: '2409-2411',
    discountPercent: 35
  },
  'aroma-aeon-dimmers-regulators': {
    code: '2415-2418',
    discountPercent: 35
  },
  'aroma-aeon-16a-switches-uni-socket': {
    code: '2425-2427',
    discountPercent: 35
  },
  'aroma-aeon-mini-3-in-one': {
    code: '2430-SET',
    discountPercent: 35
  },
  // Page 26 Combo Products
  'aroma-combined-3-in-one-6-16a': {
    code: '2431-2432',
    discountPercent: 28
  },
  'aroma-double-ss-combined-junction-box': {
    code: '2433-2434',
    discountPercent: 28
  },
  'aroma-combined-5-in-one-6-16a': {
    code: '2435-2436',
    discountPercent: 28
  },
  'aroma-dp-switch-32a': {
    code: '2437-2438',
    discountPercent: 28
  },
  'aroma-tiny-tripper-mcb': {
    code: '2439-2440',
    discountPercent: 28
  }
};

// =============================================================
// Helper to parse product code for ascending sort
// Order desired: 'A...' codes first (A1181..A1288), then numeric codes (2401..2440)
// =============================================================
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
  
  // Group 2: Pure numeric codes (e.g. 2401, 2401-2404, 2431)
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
// Updated items include: Creon (P16), Crystal (P17), Kroma (P18), Axon (P19), Wave (P20), Surface Gang Boxes (P22),
// Modular Open Surface/PVC/GI Boxes (P23), AEON PC Series (P25), AEON Combined/DP/Tripper (P26)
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
         p.id === 'aroma-tiny-tripper-mcb';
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

// Add Page 23 individual products
for (const np of p23_products) {
  const idx = updatedProducts.findIndex(p => p.id === np.id);
  if (idx === -1) updatedProducts.push(np);
  else updatedProducts[idx] = np;
}

// Add Page 25 individual products
for (const np of p25_products) {
  const idx = updatedProducts.findIndex(p => p.id === np.id);
  if (idx === -1) updatedProducts.push(np);
  else updatedProducts[idx] = np;
}

// Add Page 26 individual products
for (const np of p26_products) {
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
