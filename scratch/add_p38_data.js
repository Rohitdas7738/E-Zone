const fs = require('fs');

const productsFilePath = 'js/data/products.js';
let content = fs.readFileSync(productsFilePath, 'utf8');

// 1. Update combo products with code ranges
const comboUpdates = [
  { id: 'aroma-three-pole-neutral-tpn-mcb', code: '2733-2740' },
  { id: 'aroma-four-pole-fp-c-series-mcb', code: '2741-2748' },
  { id: 'aroma-double-pole-dp-isolator', code: '2749-2751' },
  { id: 'aroma-four-pole-fp-isolator', code: '2752-2754' }
];

comboUpdates.forEach(update => {
  const regex = new RegExp(`("id":\\s*"${update.id}",)`);
  if (content.match(regex)) {
    if (!content.includes(`"id": "${update.id}",\n        "code": "${update.code}",`)) {
      content = content.replace(regex, `$1\n        "code": "${update.code}",`);
      console.log(`Updated combo product ${update.id} with code ${update.code}`);
    } else {
      console.log(`Combo ${update.id} already has code.`);
    }
  } else {
    console.error(`Combo product ${update.id} not found!`);
  }
});

// 2. Define the 22 Page 38 individual MCB & Isolator products (35% off MRP)
const newProducts = [
  // --- THREE POLE WITH NEUTRAL (TPN) ---
  {
    id: "aroma-mcb-2733-tpn-6a",
    name: "Aroma Plus C Series [2733] Three Pole with Neutral (TPN) 6 Amp MCB",
    code: "2733",
    brand: "Aroma plus",
    category: "accesories",
    price: 552.50,
    originalPrice: 850,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Three Pole with Neutral (TPN / 3P+N) 4-Module C-Curve MCB • Rating: 6 Amp • 240/415V AC 50Hz • Simultaneous 3-Phase & Neutral Disconnect • Packaging: 3 pcs • MRP: ₹850.00",
    images: ["product-images/aroma-mcb-2733.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Three Pole + Neutral (TPN)",
      "Current Rating": "6 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "3 Units / Box",
      "Code": "2733"
    }
  },
  {
    id: "aroma-mcb-2734-tpn-10a",
    name: "Aroma Plus C Series [2734] Three Pole with Neutral (TPN) 10 Amp MCB",
    code: "2734",
    brand: "Aroma plus",
    category: "accesories",
    price: 552.50,
    originalPrice: 850,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Three Pole with Neutral (TPN / 3P+N) 4-Module C-Curve MCB • Rating: 10 Amp • 240/415V AC 50Hz • Simultaneous 3-Phase & Neutral Disconnect • Packaging: 3 pcs • MRP: ₹850.00",
    images: ["product-images/aroma-mcb-2733.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Three Pole + Neutral (TPN)",
      "Current Rating": "10 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "3 Units / Box",
      "Code": "2734"
    }
  },
  {
    id: "aroma-mcb-2735-tpn-16a",
    name: "Aroma Plus C Series [2735] Three Pole with Neutral (TPN) 16 Amp MCB",
    code: "2735",
    brand: "Aroma plus",
    category: "accesories",
    price: 552.50,
    originalPrice: 850,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Three Pole with Neutral (TPN / 3P+N) 4-Module C-Curve MCB • Rating: 16 Amp • 240/415V AC 50Hz • Simultaneous 3-Phase & Neutral Disconnect • Packaging: 3 pcs • MRP: ₹850.00",
    images: ["product-images/aroma-mcb-2733.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Three Pole + Neutral (TPN)",
      "Current Rating": "16 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "3 Units / Box",
      "Code": "2735"
    }
  },
  {
    id: "aroma-mcb-2736-tpn-20a",
    name: "Aroma Plus C Series [2736] Three Pole with Neutral (TPN) 20 Amp MCB",
    code: "2736",
    brand: "Aroma plus",
    category: "accesories",
    price: 552.50,
    originalPrice: 850,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Three Pole with Neutral (TPN / 3P+N) 4-Module C-Curve MCB • Rating: 20 Amp • 240/415V AC 50Hz • Simultaneous 3-Phase & Neutral Disconnect • Packaging: 3 pcs • MRP: ₹850.00",
    images: ["product-images/aroma-mcb-2733.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Three Pole + Neutral (TPN)",
      "Current Rating": "20 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "3 Units / Box",
      "Code": "2736"
    }
  },
  {
    id: "aroma-mcb-2737-tpn-25a",
    name: "Aroma Plus C Series [2737] Three Pole with Neutral (TPN) 25 Amp MCB",
    code: "2737",
    brand: "Aroma plus",
    category: "accesories",
    price: 552.50,
    originalPrice: 850,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Three Pole with Neutral (TPN / 3P+N) 4-Module C-Curve MCB • Rating: 25 Amp • 240/415V AC 50Hz • Simultaneous 3-Phase & Neutral Disconnect • Packaging: 3 pcs • MRP: ₹850.00",
    images: ["product-images/aroma-mcb-2733.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Three Pole + Neutral (TPN)",
      "Current Rating": "25 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "3 Units / Box",
      "Code": "2737"
    }
  },
  {
    id: "aroma-mcb-2738-tpn-32a",
    name: "Aroma Plus C Series [2738] Three Pole with Neutral (TPN) 32 Amp MCB",
    code: "2738",
    brand: "Aroma plus",
    category: "accesories",
    price: 552.50,
    originalPrice: 850,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Three Pole with Neutral (TPN / 3P+N) 4-Module C-Curve MCB • Rating: 32 Amp • 240/415V AC 50Hz • Simultaneous 3-Phase & Neutral Disconnect • Packaging: 3 pcs • MRP: ₹850.00",
    images: ["product-images/aroma-mcb-2733.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Three Pole + Neutral (TPN)",
      "Current Rating": "32 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "3 Units / Box",
      "Code": "2738"
    }
  },
  {
    id: "aroma-mcb-2739-tpn-40a",
    name: "Aroma Plus C Series [2739] Three Pole with Neutral (TPN) 40 Amp MCB",
    code: "2739",
    brand: "Aroma plus",
    category: "accesories",
    price: 692.25,
    originalPrice: 1065,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Three Pole with Neutral (TPN / 3P+N) 4-Module C-Curve MCB • Rating: 40 Amp • 240/415V AC 50Hz • Simultaneous 3-Phase & Neutral Disconnect • Packaging: 3 pcs • MRP: ₹1065.00",
    images: ["product-images/aroma-mcb-2733.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Three Pole + Neutral (TPN)",
      "Current Rating": "40 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "3 Units / Box",
      "Code": "2739"
    }
  },
  {
    id: "aroma-mcb-2740-tpn-63a",
    name: "Aroma Plus C Series [2740] Three Pole with Neutral (TPN) 63 Amp MCB",
    code: "2740",
    brand: "Aroma plus",
    category: "accesories",
    price: 897.00,
    originalPrice: 1380,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Three Pole with Neutral (TPN / 3P+N) 4-Module C-Curve MCB • Rating: 63 Amp • 240/415V AC 50Hz • Simultaneous 3-Phase & Neutral Disconnect • Packaging: 3 pcs • MRP: ₹1380.00",
    images: ["product-images/aroma-mcb-2733.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Three Pole + Neutral (TPN)",
      "Current Rating": "63 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "3 Units / Box",
      "Code": "2740"
    }
  },

  // --- FOUR POLE "C" SERIES 240 / 415V 50 Hz ---
  {
    id: "aroma-mcb-2741-four-pole-6a",
    name: "Aroma Plus C Series [2741] Four Pole (FP) 6 Amp MCB 240/415V",
    code: "2741",
    brand: "Aroma plus",
    category: "accesories",
    price: 568.75,
    originalPrice: 875,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Four Pole (FP / 4P) C-Curve Miniature Circuit Breaker • Rating: 6 Amp • 240/415V AC 50Hz • Full 4-Pole Protected Circuit Interruption • Packaging: 3 pcs • MRP: ₹875.00",
    images: ["product-images/aroma-mcb-2741.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Four Pole (FP)",
      "Current Rating": "6 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "3 Units / Box",
      "Code": "2741"
    }
  },
  {
    id: "aroma-mcb-2742-four-pole-10a",
    name: "Aroma Plus C Series [2742] Four Pole (FP) 10 Amp MCB 240/415V",
    code: "2742",
    brand: "Aroma plus",
    category: "accesories",
    price: 568.75,
    originalPrice: 875,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Four Pole (FP / 4P) C-Curve Miniature Circuit Breaker • Rating: 10 Amp • 240/415V AC 50Hz • Full 4-Pole Protected Circuit Interruption • Packaging: 3 pcs • MRP: ₹875.00",
    images: ["product-images/aroma-mcb-2741.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Four Pole (FP)",
      "Current Rating": "10 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "3 Units / Box",
      "Code": "2742"
    }
  },
  {
    id: "aroma-mcb-2743-four-pole-16a",
    name: "Aroma Plus C Series [2743] Four Pole (FP) 16 Amp MCB 240/415V",
    code: "2743",
    brand: "Aroma plus",
    category: "accesories",
    price: 568.75,
    originalPrice: 875,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Four Pole (FP / 4P) C-Curve Miniature Circuit Breaker • Rating: 16 Amp • 240/415V AC 50Hz • Full 4-Pole Protected Circuit Interruption • Packaging: 3 pcs • MRP: ₹875.00",
    images: ["product-images/aroma-mcb-2741.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Four Pole (FP)",
      "Current Rating": "16 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "3 Units / Box",
      "Code": "2743"
    }
  },
  {
    id: "aroma-mcb-2744-four-pole-20a",
    name: "Aroma Plus C Series [2744] Four Pole (FP) 20 Amp MCB 240/415V",
    code: "2744",
    brand: "Aroma plus",
    category: "accesories",
    price: 568.75,
    originalPrice: 875,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Four Pole (FP / 4P) C-Curve Miniature Circuit Breaker • Rating: 20 Amp • 240/415V AC 50Hz • Full 4-Pole Protected Circuit Interruption • Packaging: 3 pcs • MRP: ₹875.00",
    images: ["product-images/aroma-mcb-2741.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Four Pole (FP)",
      "Current Rating": "20 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "3 Units / Box",
      "Code": "2744"
    }
  },
  {
    id: "aroma-mcb-2745-four-pole-25a",
    name: "Aroma Plus C Series [2745] Four Pole (FP) 25 Amp MCB 240/415V",
    code: "2745",
    brand: "Aroma plus",
    category: "accesories",
    price: 568.75,
    originalPrice: 875,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Four Pole (FP / 4P) C-Curve Miniature Circuit Breaker • Rating: 25 Amp • 240/415V AC 50Hz • Full 4-Pole Protected Circuit Interruption • Packaging: 3 pcs • MRP: ₹875.00",
    images: ["product-images/aroma-mcb-2741.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Four Pole (FP)",
      "Current Rating": "25 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "3 Units / Box",
      "Code": "2745"
    }
  },
  {
    id: "aroma-mcb-2746-four-pole-32a",
    name: "Aroma Plus C Series [2746] Four Pole (FP) 32 Amp MCB 240/415V",
    code: "2746",
    brand: "Aroma plus",
    category: "accesories",
    price: 568.75,
    originalPrice: 875,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Four Pole (FP / 4P) C-Curve Miniature Circuit Breaker • Rating: 32 Amp • 240/415V AC 50Hz • Full 4-Pole Protected Circuit Interruption • Packaging: 3 pcs • MRP: ₹875.00",
    images: ["product-images/aroma-mcb-2741.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Four Pole (FP)",
      "Current Rating": "32 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "3 Units / Box",
      "Code": "2746"
    }
  },
  {
    id: "aroma-mcb-2747-four-pole-40a",
    name: "Aroma Plus C Series [2747] Four Pole (FP) 40 Amp MCB 240/415V",
    code: "2747",
    brand: "Aroma plus",
    category: "accesories",
    price: 708.50,
    originalPrice: 1090,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Four Pole (FP / 4P) C-Curve Miniature Circuit Breaker • Rating: 40 Amp • 240/415V AC 50Hz • Full 4-Pole Protected Circuit Interruption • Packaging: 3 pcs • MRP: ₹1090.00",
    images: ["product-images/aroma-mcb-2741.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Four Pole (FP)",
      "Current Rating": "40 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "3 Units / Box",
      "Code": "2747"
    }
  },
  {
    id: "aroma-mcb-2748-four-pole-63a",
    name: "Aroma Plus C Series [2748] Four Pole (FP) 63 Amp MCB 240/415V",
    code: "2748",
    brand: "Aroma plus",
    category: "accesories",
    price: 929.50,
    originalPrice: 1430,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Four Pole (FP / 4P) C-Curve Miniature Circuit Breaker • Rating: 63 Amp • 240/415V AC 50Hz • Full 4-Pole Protected Circuit Interruption • Packaging: 3 pcs • MRP: ₹1430.00",
    images: ["product-images/aroma-mcb-2741.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Four Pole (FP)",
      "Current Rating": "63 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "3 Units / Box",
      "Code": "2748"
    }
  },

  // --- DOUBLE POLE ISOLATOR 240 / 415V 50 Hz ---
  {
    id: "aroma-isolator-2749-dp-40a",
    name: "Aroma Plus [2749] Double Pole (DP) 40 Amp Isolator Switch 240/415V",
    code: "2749",
    brand: "Aroma plus",
    category: "accesories",
    price: 195.00,
    originalPrice: 300,
    discountPercent: 35,
    emoji: "🔌",
    spec: "Double Pole (DP / 2P) Main Switch Isolator with Red Toggle Handles • Rating: 40 Amp • 240/415V AC 50Hz • Positive Contact Indication • Packaging: 6 pcs • MRP: ₹300.00",
    images: ["product-images/aroma-isolator-2749.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Isolator Series",
      "Poles": "Double Pole (DP)",
      "Current Rating": "40 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "6 Units / Box",
      "Code": "2749"
    }
  },
  {
    id: "aroma-isolator-2750-dp-63a",
    name: "Aroma Plus [2750] Double Pole (DP) 63 Amp Isolator Switch 240/415V",
    code: "2750",
    brand: "Aroma plus",
    category: "accesories",
    price: 204.75,
    originalPrice: 315,
    discountPercent: 35,
    emoji: "🔌",
    spec: "Double Pole (DP / 2P) Main Switch Isolator with Red Toggle Handles • Rating: 63 Amp • 240/415V AC 50Hz • Positive Contact Indication • Packaging: 6 pcs • MRP: ₹315.00",
    images: ["product-images/aroma-isolator-2749.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Isolator Series",
      "Poles": "Double Pole (DP)",
      "Current Rating": "63 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "6 Units / Box",
      "Code": "2750"
    }
  },
  {
    id: "aroma-isolator-2751-dp-100a",
    name: "Aroma Plus [2751] Double Pole (DP) 100 Amp Isolator Switch 240/415V",
    code: "2751",
    brand: "Aroma plus",
    category: "accesories",
    price: 302.25,
    originalPrice: 465,
    discountPercent: 35,
    emoji: "🔌",
    spec: "Double Pole (DP / 2P) Main Switch Isolator with Red Toggle Handles • Rating: 100 Amp Heavy-Duty • 240/415V AC 50Hz • Positive Contact Indication • Packaging: 6 pcs • MRP: ₹465.00",
    images: ["product-images/aroma-isolator-2749.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Isolator Series",
      "Poles": "Double Pole (DP)",
      "Current Rating": "100 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "6 Units / Box",
      "Code": "2751"
    }
  },

  // --- FOUR POLE ISOLATOR 240 / 415V 50 Hz ---
  {
    id: "aroma-isolator-2752-fp-40a",
    name: "Aroma Plus [2752] Four Pole (FP) 40 Amp Isolator Switch 240/415V",
    code: "2752",
    brand: "Aroma plus",
    category: "accesories",
    price: 406.25,
    originalPrice: 625,
    discountPercent: 35,
    emoji: "🔌",
    spec: "Four Pole (FP / 4P) Main Switch Isolator with Red Synchronized Toggles • Rating: 40 Amp • 240/415V AC 50Hz • Full 3-Phase + Neutral Disconnect • Packaging: 3 pcs • MRP: ₹625.00",
    images: ["product-images/aroma-isolator-2752.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Isolator Series",
      "Poles": "Four Pole (FP)",
      "Current Rating": "40 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "3 Units / Box",
      "Code": "2752"
    }
  },
  {
    id: "aroma-isolator-2753-fp-63a",
    name: "Aroma Plus [2753] Four Pole (FP) 63 Amp Isolator Switch 240/415V",
    code: "2753",
    brand: "Aroma plus",
    category: "accesories",
    price: 429.00,
    originalPrice: 660,
    discountPercent: 35,
    emoji: "🔌",
    spec: "Four Pole (FP / 4P) Main Switch Isolator with Red Synchronized Toggles • Rating: 63 Amp • 240/415V AC 50Hz • Full 3-Phase + Neutral Disconnect • Packaging: 3 pcs • MRP: ₹660.00",
    images: ["product-images/aroma-isolator-2752.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Isolator Series",
      "Poles": "Four Pole (FP)",
      "Current Rating": "63 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "3 Units / Box",
      "Code": "2753"
    }
  },
  {
    id: "aroma-isolator-2754-fp-100a",
    name: "Aroma Plus [2754] Four Pole (FP) 100 Amp Isolator Switch 240/415V",
    code: "2754",
    brand: "Aroma plus",
    category: "accesories",
    price: 552.50,
    originalPrice: 850,
    discountPercent: 35,
    emoji: "🔌",
    spec: "Four Pole (FP / 4P) Main Switch Isolator with Red Synchronized Toggles • Rating: 100 Amp Heavy-Duty • 240/415V AC 50Hz • Full 3-Phase + Neutral Disconnect • Packaging: 3 pcs • MRP: ₹850.00",
    images: ["product-images/aroma-isolator-2752.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Isolator Series",
      "Poles": "Four Pole (FP)",
      "Current Rating": "100 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "3 Units / Box",
      "Code": "2754"
    }
  }
];

// Check if any product already exists
const existingArray = eval(content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/)[1]);
const filteredNew = newProducts.filter(p => !existingArray.some(e => e.id === p.id));

if (filteredNew.length === 0) {
  console.log('All Page 38 individual MCB & Isolator products already present.');
} else {
  console.log(`Adding ${filteredNew.length} new individual products to products.js...`);
  
  const newProductsStr = filteredNew.map(p => '    ' + JSON.stringify(p, null, 8).replace(/\n/g, '\n    ')).join(',\n');
  
  const lastIndex = content.lastIndexOf('];');
  if (lastIndex === -1) {
    console.error('Could not find closing ];');
    process.exit(1);
  }
  
  const beforeClosing = content.substring(0, lastIndex).trimEnd();
  const needsComma = !beforeClosing.endsWith(',');
  
  content = beforeClosing + (needsComma ? ',\n' : '\n') + newProductsStr + '\n];\n' + content.substring(lastIndex + 2);
  
  fs.writeFileSync(productsFilePath, content, 'utf8');
  console.log(`Successfully updated ${productsFilePath}!`);
}
