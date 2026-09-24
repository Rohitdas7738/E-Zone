const fs = require('fs');

const productsFilePath = 'js/data/products.js';
let content = fs.readFileSync(productsFilePath, 'utf8');

// 1. Update the 4 existing combo products with their codes
const comboUpdates = [
  { id: 'aroma-aero-mini-surface-gang-box', code: '2531-2538' },
  { id: 'aroma-aero-square-block-camera-box', code: '2539-2541' },
  { id: 'aroma-aero-cutting-switch-board', code: '2542-2546' },
  { id: 'aroma-aero-abs-plates-wooden-boxes', code: '2551-2553' },
];

comboUpdates.forEach(update => {
  const idRegex = new RegExp(`("id":\\s*"${update.id}",)`);
  if (!idRegex.test(content)) {
    console.error(`Could not find combo product ${update.id}`);
  } else {
    // Check if code is already present for this product
    const prodBlockRegex = new RegExp(`"id":\\s*"${update.id}"[\\s\\S]*?("badge"|"brand")`);
    const blockMatch = content.match(prodBlockRegex);
    if (blockMatch && blockMatch[0].includes('"code":')) {
      console.log(`Combo ${update.id} already has code`);
    } else {
      content = content.replace(idRegex, `$1\n        "code": "${update.code}",`);
      console.log(`Updated combo product ${update.id} with code ${update.code}`);
    }
  }
});

// Update variantImages in aroma-aero-abs-plates-wooden-boxes for 2552 to point to aroma-absplate-2552.webp
content = content.replace(
  '"2552: 4.5 x 6.5 Inch ABS Plate": "product-images/aroma-absplate-2553.webp"',
  '"2552: 4.5 x 6.5 Inch ABS Plate": "product-images/aroma-absplate-2552.webp"'
);

// 2. Prepare the 19 individual products (35% discount: price = round(mrp * 0.65 * 100)/100)
const newProducts = [
  // --- MINI SURFACE GANG BOX (2531 - 2538) ---
  {
    id: "aroma-aero-2531-1way-gangbox",
    name: "Aroma Plus AERO+ Series [2531] 1 Way Surface Gang Box",
    code: "2531",
    brand: "Aroma plus",
    category: "accesories",
    price: 18.2,
    originalPrice: 28,
    discountPercent: 35,
    emoji: "📦",
    spec: "1 Way Mini Surface Gang Box enclosure in AERO+ Series • Virgin engineering polymer body with brass screw inserts • Packaging: 10 pcs • MRP: ₹28.00",
    images: ["product-images/aroma-gangbox-2531.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "1 Way Surface Gang Box",
      "Material": "High Grade Thermoplastic with Brass Parts",
      "Color": "Gloss White",
      "Packaging": "10 pcs",
      "Code": "2531"
    }
  },
  {
    id: "aroma-aero-2532-2way-gangbox",
    name: "Aroma Plus AERO+ Series [2532] 2 Way Surface Gang Box",
    code: "2532",
    brand: "Aroma plus",
    category: "accesories",
    price: 22.1,
    originalPrice: 34,
    discountPercent: 35,
    emoji: "📦",
    spec: "2 Way Mini Surface Gang Box enclosure in AERO+ Series • Virgin engineering polymer body with brass screw inserts • Packaging: 10 pcs • MRP: ₹34.00",
    images: ["product-images/aroma-gangbox-2532.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "2 Way Surface Gang Box",
      "Material": "High Grade Thermoplastic with Brass Parts",
      "Color": "Gloss White",
      "Packaging": "10 pcs",
      "Code": "2532"
    }
  },
  {
    id: "aroma-aero-2533-3way-gangbox",
    name: "Aroma Plus AERO+ Series [2533] 3 Way Surface Gang Box",
    code: "2533",
    brand: "Aroma plus",
    category: "accesories",
    price: 26,
    originalPrice: 40,
    discountPercent: 35,
    emoji: "📦",
    spec: "3 Way Mini Surface Gang Box enclosure in AERO+ Series • Virgin engineering polymer body with brass screw inserts • Packaging: 10 pcs • MRP: ₹40.00",
    images: ["product-images/aroma-gangbox-2533.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "3 Way Surface Gang Box",
      "Material": "High Grade Thermoplastic with Brass Parts",
      "Color": "Gloss White",
      "Packaging": "10 pcs",
      "Code": "2533"
    }
  },
  {
    id: "aroma-aero-2534-4way-gangbox",
    name: "Aroma Plus AERO+ Series [2534] 4 Way Surface Gang Box",
    code: "2534",
    brand: "Aroma plus",
    category: "accesories",
    price: 29.25,
    originalPrice: 45,
    discountPercent: 35,
    emoji: "📦",
    spec: "4 Way Mini Surface Gang Box enclosure in AERO+ Series • Virgin engineering polymer body with brass screw inserts • Packaging: 10 pcs • MRP: ₹45.00",
    images: ["product-images/aroma-gangbox-2534.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "4 Way Surface Gang Box",
      "Material": "High Grade Thermoplastic with Brass Parts",
      "Color": "Gloss White",
      "Packaging": "10 pcs",
      "Code": "2534"
    }
  },
  {
    id: "aroma-aero-2535-5way-gangbox",
    name: "Aroma Plus AERO+ Series [2535] 5 Way Surface Gang Box",
    code: "2535",
    brand: "Aroma plus",
    category: "accesories",
    price: 35.75,
    originalPrice: 55,
    discountPercent: 35,
    emoji: "📦",
    spec: "5 Way Mini Surface Gang Box enclosure in AERO+ Series • Virgin engineering polymer body with brass screw inserts • Packaging: 10 pcs • MRP: ₹55.00",
    images: ["product-images/aroma-gangbox-2535.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "5 Way Surface Gang Box",
      "Material": "High Grade Thermoplastic with Brass Parts",
      "Color": "Gloss White",
      "Packaging": "10 pcs",
      "Code": "2535"
    }
  },
  {
    id: "aroma-aero-2536-6way-gangbox",
    name: "Aroma Plus AERO+ Series [2536] 6 Way Surface Gang Box",
    code: "2536",
    brand: "Aroma plus",
    category: "accesories",
    price: 45.5,
    originalPrice: 70,
    discountPercent: 35,
    emoji: "📦",
    spec: "6 Way Mini Surface Gang Box enclosure in AERO+ Series • Virgin engineering polymer body with brass screw inserts • Packaging: 10 pcs • MRP: ₹70.00",
    images: ["product-images/aroma-gangbox-2536.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "6 Way Surface Gang Box",
      "Material": "High Grade Thermoplastic with Brass Parts",
      "Color": "Gloss White",
      "Packaging": "10 pcs",
      "Code": "2536"
    }
  },
  {
    id: "aroma-aero-2537-7way-gangbox",
    name: "Aroma Plus AERO+ Series [2537] 7 Way Surface Gang Box",
    code: "2537",
    brand: "Aroma plus",
    category: "accesories",
    price: 52,
    originalPrice: 80,
    discountPercent: 35,
    emoji: "📦",
    spec: "7 Way Mini Surface Gang Box enclosure in AERO+ Series • Virgin engineering polymer body with brass screw inserts • Packaging: 10 pcs • MRP: ₹80.00",
    images: ["product-images/aroma-gangbox-2537.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "7 Way Surface Gang Box",
      "Material": "High Grade Thermoplastic with Brass Parts",
      "Color": "Gloss White",
      "Packaging": "10 pcs",
      "Code": "2537"
    }
  },
  {
    id: "aroma-aero-2538-8way-gangbox",
    name: "Aroma Plus AERO+ Series [2538] 8 Way Surface Gang Box",
    code: "2538",
    brand: "Aroma plus",
    category: "accesories",
    price: 58.5,
    originalPrice: 90,
    discountPercent: 35,
    emoji: "📦",
    spec: "8 Way Mini Surface Gang Box enclosure in AERO+ Series • Virgin engineering polymer body with brass screw inserts • Packaging: 10 pcs • MRP: ₹90.00",
    images: ["product-images/aroma-gangbox-2538.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "8 Way Surface Gang Box",
      "Material": "High Grade Thermoplastic with Brass Parts",
      "Color": "Gloss White",
      "Packaging": "10 pcs",
      "Code": "2538"
    }
  },

  // --- SQUARE BLOCK & CAMERA BOX (2539 - 2541) ---
  {
    id: "aroma-aero-2539-square-block-brass",
    name: 'Aroma Plus AERO+ Series [2539] 4"x 4" Square Block with Brass Part',
    code: "2539",
    brand: "Aroma plus",
    category: "accesories",
    price: 7.15,
    originalPrice: 11,
    discountPercent: 35,
    emoji: "🔲",
    spec: '4"x 4" Square Block equipped with solid brass parts and threaded bush inserts in AERO+ Series • Packaging: 50 pcs • MRP: ₹11.00',
    images: ["product-images/aroma-block-2539.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": '4"x 4" Square Block with Brass Part',
      "Material": "High Grade Polymer with Brass Part",
      "Packaging": "50 pcs",
      "Code": "2539"
    }
  },
  {
    id: "aroma-aero-2540-square-block",
    name: 'Aroma Plus AERO+ Series [2540] 4"x 4" Square Block',
    code: "2540",
    brand: "Aroma plus",
    category: "accesories",
    price: 5.85,
    originalPrice: 9,
    discountPercent: 35,
    emoji: "🔲",
    spec: '4"x 4" Square Block in AERO+ Series • Unbreakable polymer construction for ceiling roses & batten holders • Packaging: 50 pcs • MRP: ₹9.00',
    images: ["product-images/aroma-block-2540.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": '4"x 4" Square Block',
      "Material": "High Grade Polymer",
      "Packaging": "50 pcs",
      "Code": "2540"
    }
  },
  {
    id: "aroma-aero-2541-camera-box",
    name: 'Aroma Plus AERO+ Series [2541] 4"x 4" Camera Box',
    code: "2541",
    brand: "Aroma plus",
    category: "accesories",
    price: 22.75,
    originalPrice: 35,
    discountPercent: 35,
    emoji: "📹",
    spec: '4"x 4" Camera Junction Box in AERO+ Series • Weatherproof CCTV junction enclosure with cable knockouts • Packaging: 10 pcs • MRP: ₹35.00',
    images: ["product-images/aroma-block-2541.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": '4"x 4" Camera Box',
      "Material": "UV Stabilized Engineering Polymer",
      "Packaging": "10 pcs",
      "Code": "2541"
    }
  },

  // --- CUTTING SWITCH BOARD (WHITE) (2542 - 2546) ---
  {
    id: "aroma-aero-2542-cutting-board-45x45",
    name: 'Aroma Plus AERO+ Series [2542] 4.5"x 4.5" Cutting Switch Board (White)',
    code: "2542",
    brand: "Aroma plus",
    category: "accesories",
    price: 40.95,
    originalPrice: 63,
    discountPercent: 35,
    emoji: "📋",
    spec: '4.5"x 4.5" Cutting Switch Board in AERO+ Series • High impact sheet with reinforced base box • Packaging: 10 pcs • MRP: ₹63.00',
    images: ["product-images/aroma-board-2542.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": '4.5"x 4.5" Cutting Switch Board',
      "Color": "Pure White",
      "Packaging": "10 pcs",
      "Code": "2542"
    }
  },
  {
    id: "aroma-aero-2543-cutting-board-45x75",
    name: 'Aroma Plus AERO+ Series [2543] 4.5"x 7.5" Cutting Switch Board (White)',
    code: "2543",
    brand: "Aroma plus",
    category: "accesories",
    price: 59.8,
    originalPrice: 92,
    discountPercent: 35,
    emoji: "📋",
    spec: '4.5"x 7.5" Cutting Switch Board in AERO+ Series • High impact sheet with reinforced base box • Packaging: 10 pcs • MRP: ₹92.00',
    images: ["product-images/aroma-board-2543.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": '4.5"x 7.5" Cutting Switch Board',
      "Color": "Pure White",
      "Packaging": "10 pcs",
      "Code": "2543"
    }
  },
  {
    id: "aroma-aero-2544-cutting-board-65x85",
    name: 'Aroma Plus AERO+ Series [2544] 6.5"x 8.5" Cutting Switch Board (White)',
    code: "2544",
    brand: "Aroma plus",
    category: "accesories",
    price: 84.5,
    originalPrice: 130,
    discountPercent: 35,
    emoji: "📋",
    spec: '6.5"x 8.5" Cutting Switch Board in AERO+ Series • High impact sheet with reinforced base box • Packaging: 05 pcs • MRP: ₹130.00',
    images: ["product-images/aroma-board-2544.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": '6.5"x 8.5" Cutting Switch Board',
      "Color": "Pure White",
      "Packaging": "05 pcs",
      "Code": "2544"
    }
  },
  {
    id: "aroma-aero-2545-cutting-board-85x105",
    name: 'Aroma Plus AERO+ Series [2545] 8.5"x 10.5" Cutting Switch Board (White)',
    code: "2545",
    brand: "Aroma plus",
    category: "accesories",
    price: 110.5,
    originalPrice: 170,
    discountPercent: 35,
    emoji: "📋",
    spec: '8.5"x 10.5" Cutting Switch Board in AERO+ Series • High impact sheet with reinforced base box • Packaging: 05 pcs • MRP: ₹170.00',
    images: ["product-images/aroma-board-2545.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": '8.5"x 10.5" Cutting Switch Board',
      "Color": "Pure White",
      "Packaging": "05 pcs",
      "Code": "2545"
    }
  },
  {
    id: "aroma-aero-2546-cutting-board-105x125",
    name: 'Aroma Plus AERO+ Series [2546] 10.5"x 12.5" Cutting Switch Board (White)',
    code: "2546",
    brand: "Aroma plus",
    category: "accesories",
    price: 162.5,
    originalPrice: 250,
    discountPercent: 35,
    emoji: "📋",
    spec: '10.5"x 12.5" Cutting Switch Board in AERO+ Series • High impact sheet with reinforced base box • Packaging: 05 pcs • MRP: ₹250.00',
    images: ["product-images/aroma-board-2546.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": '10.5"x 12.5" Cutting Switch Board',
      "Color": "Pure White",
      "Packaging": "05 pcs",
      "Code": "2546"
    }
  },

  // --- ABS PLATE SUITABLE FOR WOODEN BOXES (2551 - 2553) ---
  {
    id: "aroma-aero-2551-abs-plate-45x45",
    name: 'Aroma Plus AERO+ Series [2551] 4.5"x 4.5" ABS Plate Suitable for Wooden Boxes',
    code: "2551",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 31.2,
    originalPrice: 48,
    discountPercent: 35,
    emoji: "🛡️",
    spec: '4.5"x 4.5" ABS Plate Suitable for Wooden Boxes in AERO+ Series • Chamfered contour edge with glossy white finish • Packaging: 20 pcs • MRP: ₹48.00',
    images: ["product-images/aroma-absplate-2551.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": '4.5"x 4.5" ABS Plate for Wooden Boxes',
      "Material": "High-Impact ABS Plastic",
      "Color": "Gloss White",
      "Packaging": "20 pcs",
      "Code": "2551"
    }
  },
  {
    id: "aroma-aero-2552-abs-plate-45x65",
    name: 'Aroma Plus AERO+ Series [2552] 4.5"x 6.5" ABS Plate Suitable for Wooden Boxes',
    code: "2552",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 39,
    originalPrice: 60,
    discountPercent: 35,
    emoji: "🛡️",
    spec: '4.5"x 6.5" ABS Plate Suitable for Wooden Boxes in AERO+ Series • Chamfered contour edge with glossy white finish • Packaging: 20 pcs • MRP: ₹60.00',
    images: ["product-images/aroma-absplate-2552.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": '4.5"x 6.5" ABS Plate for Wooden Boxes',
      "Material": "High-Impact ABS Plastic",
      "Color": "Gloss White",
      "Packaging": "20 pcs",
      "Code": "2552"
    }
  },
  {
    id: "aroma-aero-2553-abs-plate-45x75",
    name: 'Aroma Plus AERO+ Series [2553] 4.5"x 7.5" ABS Plate Suitable for Wooden Boxes',
    code: "2553",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 42.25,
    originalPrice: 65,
    discountPercent: 35,
    emoji: "🛡️",
    spec: '4.5"x 7.5" ABS Plate Suitable for Wooden Boxes in AERO+ Series • Chamfered contour edge with glossy white finish • Packaging: 20 pcs • MRP: ₹65.00',
    images: ["product-images/aroma-absplate-2553.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": '4.5"x 7.5" ABS Plate for Wooden Boxes',
      "Material": "High-Impact ABS Plastic",
      "Color": "Gloss White",
      "Packaging": "20 pcs",
      "Code": "2553"
    }
  }
];

// Append new products before "];"
const lastBracketIndex = content.lastIndexOf('];');
if (lastBracketIndex === -1) {
  console.error("Could not find closing bracket in products.js");
  process.exit(1);
}

// Format new products with 4-space indentation
const formattedNewProducts = newProducts.map(p => {
  const jsonStr = JSON.stringify(p, null, 4);
  return jsonStr.split('\n').map(line => '    ' + line).join('\n');
}).join(',\n');

const updatedContent = content.slice(0, lastBracketIndex).trimEnd() + ',\n' + formattedNewProducts + '\n];\n' + content.slice(lastBracketIndex + 2);

fs.writeFileSync(productsFilePath, updatedContent, 'utf8');
console.log(`Successfully added ${newProducts.length} Page 29 products to products.js!`);
