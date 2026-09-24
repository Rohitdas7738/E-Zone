const fs = require('fs');

const productsFilePath = 'js/data/products.js';
let content = fs.readFileSync(productsFilePath, 'utf8');

// 1. Update combo products with code ranges
const comboUpdates = [
  { id: 'aroma-single-pole-c-series-mcb', code: '2701-2708' },
  { id: 'aroma-single-pole-neutral-spn-mcb', code: '2709-2716' },
  { id: 'aroma-double-pole-dp-c-series-mcb', code: '2717-2724' },
  { id: 'aroma-three-pole-tp-c-series-mcb', code: '2725-2732' }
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

// 2. Define the 32 Page 37 individual MCB products (33% off MRP)
const newProducts = [
  // --- SINGLE POLE "C" SERIES 240 / 415V 50 Hz ---
  {
    id: "aroma-mcb-2701-single-pole-6a",
    name: "Aroma Plus C Series [2701] Single Pole 6 Amp MCB 240/415V",
    code: "2701",
    brand: "Aroma plus",
    category: "accesories",
    price: 110.55,
    originalPrice: 165,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Single Pole (1P) C-Curve Miniature Circuit Breaker • Rating: 6 Amp • 240/415V AC 50Hz • 10kA High Breaking Capacity • Packaging: 12 pcs • MRP: ₹165.00",
    images: ["product-images/aroma-mcb-2703.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Single Pole (1P)",
      "Current Rating": "6 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "12 Units / Box",
      "Code": "2701"
    }
  },
  {
    id: "aroma-mcb-2702-single-pole-10a",
    name: "Aroma Plus C Series [2702] Single Pole 10 Amp MCB 240/415V",
    code: "2702",
    brand: "Aroma plus",
    category: "accesories",
    price: 110.55,
    originalPrice: 165,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Single Pole (1P) C-Curve Miniature Circuit Breaker • Rating: 10 Amp • 240/415V AC 50Hz • 10kA High Breaking Capacity • Packaging: 12 pcs • MRP: ₹165.00",
    images: ["product-images/aroma-mcb-2703.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Single Pole (1P)",
      "Current Rating": "10 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "12 Units / Box",
      "Code": "2702"
    }
  },
  {
    id: "aroma-mcb-2703-single-pole-16a",
    name: "Aroma Plus C Series [2703] Single Pole 16 Amp MCB 240/415V",
    code: "2703",
    brand: "Aroma plus",
    category: "accesories",
    price: 110.55,
    originalPrice: 165,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Single Pole (1P) C-Curve Miniature Circuit Breaker • Rating: 16 Amp • 240/415V AC 50Hz • 10kA High Breaking Capacity • Packaging: 12 pcs • MRP: ₹165.00",
    images: ["product-images/aroma-mcb-2703.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Single Pole (1P)",
      "Current Rating": "16 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "12 Units / Box",
      "Code": "2703"
    }
  },
  {
    id: "aroma-mcb-2704-single-pole-20a",
    name: "Aroma Plus C Series [2704] Single Pole 20 Amp MCB 240/415V",
    code: "2704",
    brand: "Aroma plus",
    category: "accesories",
    price: 110.55,
    originalPrice: 165,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Single Pole (1P) C-Curve Miniature Circuit Breaker • Rating: 20 Amp • 240/415V AC 50Hz • 10kA High Breaking Capacity • Packaging: 12 pcs • MRP: ₹165.00",
    images: ["product-images/aroma-mcb-2703.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Single Pole (1P)",
      "Current Rating": "20 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "12 Units / Box",
      "Code": "2704"
    }
  },
  {
    id: "aroma-mcb-2705-single-pole-25a",
    name: "Aroma Plus C Series [2705] Single Pole 25 Amp MCB 240/415V",
    code: "2705",
    brand: "Aroma plus",
    category: "accesories",
    price: 110.55,
    originalPrice: 165,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Single Pole (1P) C-Curve Miniature Circuit Breaker • Rating: 25 Amp • 240/415V AC 50Hz • 10kA High Breaking Capacity • Packaging: 12 pcs • MRP: ₹165.00",
    images: ["product-images/aroma-mcb-2703.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Single Pole (1P)",
      "Current Rating": "25 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "12 Units / Box",
      "Code": "2705"
    }
  },
  {
    id: "aroma-mcb-2706-single-pole-32a",
    name: "Aroma Plus C Series [2706] Single Pole 32 Amp MCB 240/415V",
    code: "2706",
    brand: "Aroma plus",
    category: "accesories",
    price: 110.55,
    originalPrice: 165,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Single Pole (1P) C-Curve Miniature Circuit Breaker • Rating: 32 Amp • 240/415V AC 50Hz • 10kA High Breaking Capacity • Packaging: 12 pcs • MRP: ₹165.00",
    images: ["product-images/aroma-mcb-2703.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Single Pole (1P)",
      "Current Rating": "32 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "12 Units / Box",
      "Code": "2706"
    }
  },
  {
    id: "aroma-mcb-2707-single-pole-40a",
    name: "Aroma Plus C Series [2707] Single Pole 40 Amp MCB 240/415V",
    code: "2707",
    brand: "Aroma plus",
    category: "accesories",
    price: 134.00,
    originalPrice: 200,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Single Pole (1P) C-Curve Miniature Circuit Breaker • Rating: 40 Amp • 240/415V AC 50Hz • 10kA High Breaking Capacity • Packaging: 12 pcs • MRP: ₹200.00",
    images: ["product-images/aroma-mcb-2703.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Single Pole (1P)",
      "Current Rating": "40 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "12 Units / Box",
      "Code": "2707"
    }
  },
  {
    id: "aroma-mcb-2708-single-pole-63a",
    name: "Aroma Plus C Series [2708] Single Pole 63 Amp MCB 240/415V",
    code: "2708",
    brand: "Aroma plus",
    category: "accesories",
    price: 140.70,
    originalPrice: 210,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Single Pole (1P) C-Curve Miniature Circuit Breaker • Rating: 63 Amp • 240/415V AC 50Hz • 10kA High Breaking Capacity • Packaging: 12 pcs • MRP: ₹210.00",
    images: ["product-images/aroma-mcb-2703.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Single Pole (1P)",
      "Current Rating": "63 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "12 Units / Box",
      "Code": "2708"
    }
  },

  // --- SINGLE POLE WITH NEUTRAL (SPN) ---
  {
    id: "aroma-mcb-2709-spn-6a",
    name: "Aroma Plus C Series [2709] Single Pole with Neutral (SPN) 6 Amp MCB",
    code: "2709",
    brand: "Aroma plus",
    category: "accesories",
    price: 241.20,
    originalPrice: 360,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Single Pole + Neutral (SPN / 1P+N) 2-Module C-Curve MCB • Rating: 6 Amp • 240/415V AC 50Hz • Simultaneous phase & neutral disconnect • Packaging: 6 pcs • MRP: ₹360.00",
    images: ["product-images/aroma-mcb-2709.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Single Pole + Neutral (SPN)",
      "Current Rating": "6 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "6 Units / Box",
      "Code": "2709"
    }
  },
  {
    id: "aroma-mcb-2710-spn-10a",
    name: "Aroma Plus C Series [2710] Single Pole with Neutral (SPN) 10 Amp MCB",
    code: "2710",
    brand: "Aroma plus",
    category: "accesories",
    price: 241.20,
    originalPrice: 360,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Single Pole + Neutral (SPN / 1P+N) 2-Module C-Curve MCB • Rating: 10 Amp • 240/415V AC 50Hz • Simultaneous phase & neutral disconnect • Packaging: 6 pcs • MRP: ₹360.00",
    images: ["product-images/aroma-mcb-2709.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Single Pole + Neutral (SPN)",
      "Current Rating": "10 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "6 Units / Box",
      "Code": "2710"
    }
  },
  {
    id: "aroma-mcb-2711-spn-16a",
    name: "Aroma Plus C Series [2711] Single Pole with Neutral (SPN) 16 Amp MCB",
    code: "2711",
    brand: "Aroma plus",
    category: "accesories",
    price: 241.20,
    originalPrice: 360,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Single Pole + Neutral (SPN / 1P+N) 2-Module C-Curve MCB • Rating: 16 Amp • 240/415V AC 50Hz • Simultaneous phase & neutral disconnect • Packaging: 6 pcs • MRP: ₹360.00",
    images: ["product-images/aroma-mcb-2709.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Single Pole + Neutral (SPN)",
      "Current Rating": "16 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "6 Units / Box",
      "Code": "2711"
    }
  },
  {
    id: "aroma-mcb-2712-spn-20a",
    name: "Aroma Plus C Series [2712] Single Pole with Neutral (SPN) 20 Amp MCB",
    code: "2712",
    brand: "Aroma plus",
    category: "accesories",
    price: 241.20,
    originalPrice: 360,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Single Pole + Neutral (SPN / 1P+N) 2-Module C-Curve MCB • Rating: 20 Amp • 240/415V AC 50Hz • Simultaneous phase & neutral disconnect • Packaging: 6 pcs • MRP: ₹360.00",
    images: ["product-images/aroma-mcb-2709.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Single Pole + Neutral (SPN)",
      "Current Rating": "20 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "6 Units / Box",
      "Code": "2712"
    }
  },
  {
    id: "aroma-mcb-2713-spn-25a",
    name: "Aroma Plus C Series [2713] Single Pole with Neutral (SPN) 25 Amp MCB",
    code: "2713",
    brand: "Aroma plus",
    category: "accesories",
    price: 241.20,
    originalPrice: 360,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Single Pole + Neutral (SPN / 1P+N) 2-Module C-Curve MCB • Rating: 25 Amp • 240/415V AC 50Hz • Simultaneous phase & neutral disconnect • Packaging: 6 pcs • MRP: ₹360.00",
    images: ["product-images/aroma-mcb-2709.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Single Pole + Neutral (SPN)",
      "Current Rating": "25 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "6 Units / Box",
      "Code": "2713"
    }
  },
  {
    id: "aroma-mcb-2714-spn-32a",
    name: "Aroma Plus C Series [2714] Single Pole with Neutral (SPN) 32 Amp MCB",
    code: "2714",
    brand: "Aroma plus",
    category: "accesories",
    price: 241.20,
    originalPrice: 360,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Single Pole + Neutral (SPN / 1P+N) 2-Module C-Curve MCB • Rating: 32 Amp • 240/415V AC 50Hz • Simultaneous phase & neutral disconnect • Packaging: 6 pcs • MRP: ₹360.00",
    images: ["product-images/aroma-mcb-2709.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Single Pole + Neutral (SPN)",
      "Current Rating": "32 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "6 Units / Box",
      "Code": "2714"
    }
  },
  {
    id: "aroma-mcb-2715-spn-40a",
    name: "Aroma Plus C Series [2715] Single Pole with Neutral (SPN) 40 Amp MCB",
    code: "2715",
    brand: "Aroma plus",
    category: "accesories",
    price: 284.75,
    originalPrice: 425,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Single Pole + Neutral (SPN / 1P+N) 2-Module C-Curve MCB • Rating: 40 Amp • 240/415V AC 50Hz • Simultaneous phase & neutral disconnect • Packaging: 6 pcs • MRP: ₹425.00",
    images: ["product-images/aroma-mcb-2709.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Single Pole + Neutral (SPN)",
      "Current Rating": "40 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "6 Units / Box",
      "Code": "2715"
    }
  },
  {
    id: "aroma-mcb-2716-spn-63a",
    name: "Aroma Plus C Series [2716] Single Pole with Neutral (SPN) 63 Amp MCB",
    code: "2716",
    brand: "Aroma plus",
    category: "accesories",
    price: 462.30,
    originalPrice: 690,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Single Pole + Neutral (SPN / 1P+N) 2-Module C-Curve MCB • Rating: 63 Amp • 240/415V AC 50Hz • Simultaneous phase & neutral disconnect • Packaging: 6 pcs • MRP: ₹690.00",
    images: ["product-images/aroma-mcb-2709.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Single Pole + Neutral (SPN)",
      "Current Rating": "63 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "6 Units / Box",
      "Code": "2716"
    }
  },

  // --- DOUBLE POLE "C" SERIES 240 / 415V 50 Hz ---
  {
    id: "aroma-mcb-2717-double-pole-6a",
    name: "Aroma Plus C Series [2717] Double Pole (DP) 6 Amp MCB 240/415V",
    code: "2717",
    brand: "Aroma plus",
    category: "accesories",
    price: 257.95,
    originalPrice: 385,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Double Pole (DP / 2P) C-Curve Miniature Circuit Breaker • Rating: 6 Amp • 240/415V AC 50Hz • Dual synchronized trip poles • Packaging: 6 pcs • MRP: ₹385.00",
    images: ["product-images/aroma-mcb-2717.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Double Pole (DP)",
      "Current Rating": "6 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "6 Units / Box",
      "Code": "2717"
    }
  },
  {
    id: "aroma-mcb-2718-double-pole-10a",
    name: "Aroma Plus C Series [2718] Double Pole (DP) 10 Amp MCB 240/415V",
    code: "2718",
    brand: "Aroma plus",
    category: "accesories",
    price: 257.95,
    originalPrice: 385,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Double Pole (DP / 2P) C-Curve Miniature Circuit Breaker • Rating: 10 Amp • 240/415V AC 50Hz • Dual synchronized trip poles • Packaging: 6 pcs • MRP: ₹385.00",
    images: ["product-images/aroma-mcb-2717.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Double Pole (DP)",
      "Current Rating": "10 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "6 Units / Box",
      "Code": "2718"
    }
  },
  {
    id: "aroma-mcb-2719-double-pole-16a",
    name: "Aroma Plus C Series [2719] Double Pole (DP) 16 Amp MCB 240/415V",
    code: "2719",
    brand: "Aroma plus",
    category: "accesories",
    price: 257.95,
    originalPrice: 385,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Double Pole (DP / 2P) C-Curve Miniature Circuit Breaker • Rating: 16 Amp • 240/415V AC 50Hz • Dual synchronized trip poles • Packaging: 6 pcs • MRP: ₹385.00",
    images: ["product-images/aroma-mcb-2717.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Double Pole (DP)",
      "Current Rating": "16 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "6 Units / Box",
      "Code": "2719"
    }
  },
  {
    id: "aroma-mcb-2720-double-pole-20a",
    name: "Aroma Plus C Series [2720] Double Pole (DP) 20 Amp MCB 240/415V",
    code: "2720",
    brand: "Aroma plus",
    category: "accesories",
    price: 257.95,
    originalPrice: 385,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Double Pole (DP / 2P) C-Curve Miniature Circuit Breaker • Rating: 20 Amp • 240/415V AC 50Hz • Dual synchronized trip poles • Packaging: 6 pcs • MRP: ₹385.00",
    images: ["product-images/aroma-mcb-2717.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Double Pole (DP)",
      "Current Rating": "20 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "6 Units / Box",
      "Code": "2720"
    }
  },
  {
    id: "aroma-mcb-2721-double-pole-25a",
    name: "Aroma Plus C Series [2721] Double Pole (DP) 25 Amp MCB 240/415V",
    code: "2721",
    brand: "Aroma plus",
    category: "accesories",
    price: 257.95,
    originalPrice: 385,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Double Pole (DP / 2P) C-Curve Miniature Circuit Breaker • Rating: 25 Amp • 240/415V AC 50Hz • Dual synchronized trip poles • Packaging: 6 pcs • MRP: ₹385.00",
    images: ["product-images/aroma-mcb-2717.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Double Pole (DP)",
      "Current Rating": "25 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "6 Units / Box",
      "Code": "2721"
    }
  },
  {
    id: "aroma-mcb-2722-double-pole-32a",
    name: "Aroma Plus C Series [2722] Double Pole (DP) 32 Amp MCB 240/415V",
    code: "2722",
    brand: "Aroma plus",
    category: "accesories",
    price: 257.95,
    originalPrice: 385,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Double Pole (DP / 2P) C-Curve Miniature Circuit Breaker • Rating: 32 Amp • 240/415V AC 50Hz • Dual synchronized trip poles • Packaging: 6 pcs • MRP: ₹385.00",
    images: ["product-images/aroma-mcb-2717.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Double Pole (DP)",
      "Current Rating": "32 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "6 Units / Box",
      "Code": "2722"
    }
  },
  {
    id: "aroma-mcb-2723-double-pole-40a",
    name: "Aroma Plus C Series [2723] Double Pole (DP) 40 Amp MCB 240/415V",
    code: "2723",
    brand: "Aroma plus",
    category: "accesories",
    price: 338.35,
    originalPrice: 505,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Double Pole (DP / 2P) C-Curve Miniature Circuit Breaker • Rating: 40 Amp • 240/415V AC 50Hz • Dual synchronized trip poles • Packaging: 6 pcs • MRP: ₹505.00",
    images: ["product-images/aroma-mcb-2717.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Double Pole (DP)",
      "Current Rating": "40 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "6 Units / Box",
      "Code": "2723"
    }
  },
  {
    id: "aroma-mcb-2724-double-pole-63a",
    name: "Aroma Plus C Series [2724] Double Pole (DP) 63 Amp MCB 240/415V",
    code: "2724",
    brand: "Aroma plus",
    category: "accesories",
    price: 402.00,
    originalPrice: 600,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Double Pole (DP / 2P) C-Curve Miniature Circuit Breaker • Rating: 63 Amp • 240/415V AC 50Hz • Dual synchronized trip poles • Packaging: 6 pcs • MRP: ₹600.00",
    images: ["product-images/aroma-mcb-2717.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Double Pole (DP)",
      "Current Rating": "63 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Packaging": "6 Units / Box",
      "Code": "2724"
    }
  },

  // --- THREE POLE "C" SERIES 240 / 415V 50 Hz ---
  {
    id: "aroma-mcb-2725-three-pole-6a",
    name: "Aroma Plus C Series [2725] Three Pole (TP) 6 Amp MCB 415V",
    code: "2725",
    brand: "Aroma plus",
    category: "accesories",
    price: 415.40,
    originalPrice: 620,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Three Pole (TP / 3P) C-Curve Miniature Circuit Breaker • Rating: 6 Amp • 415V AC 50Hz • 3-Phase commercial & industrial motor protection • Packaging: 4 pcs • MRP: ₹620.00",
    images: ["product-images/aroma-mcb-2725.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Three Pole (TP)",
      "Current Rating": "6 Amp",
      "Voltage Rating": "415V AC, 50 Hz",
      "Packaging": "4 Units / Box",
      "Code": "2725"
    }
  },
  {
    id: "aroma-mcb-2726-three-pole-10a",
    name: "Aroma Plus C Series [2726] Three Pole (TP) 10 Amp MCB 415V",
    code: "2726",
    brand: "Aroma plus",
    category: "accesories",
    price: 415.40,
    originalPrice: 620,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Three Pole (TP / 3P) C-Curve Miniature Circuit Breaker • Rating: 10 Amp • 415V AC 50Hz • 3-Phase commercial & industrial motor protection • Packaging: 4 pcs • MRP: ₹620.00",
    images: ["product-images/aroma-mcb-2725.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Three Pole (TP)",
      "Current Rating": "10 Amp",
      "Voltage Rating": "415V AC, 50 Hz",
      "Packaging": "4 Units / Box",
      "Code": "2726"
    }
  },
  {
    id: "aroma-mcb-2727-three-pole-16a",
    name: "Aroma Plus C Series [2727] Three Pole (TP) 16 Amp MCB 415V",
    code: "2727",
    brand: "Aroma plus",
    category: "accesories",
    price: 415.40,
    originalPrice: 620,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Three Pole (TP / 3P) C-Curve Miniature Circuit Breaker • Rating: 16 Amp • 415V AC 50Hz • 3-Phase commercial & industrial motor protection • Packaging: 4 pcs • MRP: ₹620.00",
    images: ["product-images/aroma-mcb-2725.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Three Pole (TP)",
      "Current Rating": "16 Amp",
      "Voltage Rating": "415V AC, 50 Hz",
      "Packaging": "4 Units / Box",
      "Code": "2727"
    }
  },
  {
    id: "aroma-mcb-2728-three-pole-20a",
    name: "Aroma Plus C Series [2728] Three Pole (TP) 20 Amp MCB 415V",
    code: "2728",
    brand: "Aroma plus",
    category: "accesories",
    price: 415.40,
    originalPrice: 620,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Three Pole (TP / 3P) C-Curve Miniature Circuit Breaker • Rating: 20 Amp • 415V AC 50Hz • 3-Phase commercial & industrial motor protection • Packaging: 4 pcs • MRP: ₹620.00",
    images: ["product-images/aroma-mcb-2725.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Three Pole (TP)",
      "Current Rating": "20 Amp",
      "Voltage Rating": "415V AC, 50 Hz",
      "Packaging": "4 Units / Box",
      "Code": "2728"
    }
  },
  {
    id: "aroma-mcb-2729-three-pole-25a",
    name: "Aroma Plus C Series [2729] Three Pole (TP) 25 Amp MCB 415V",
    code: "2729",
    brand: "Aroma plus",
    category: "accesories",
    price: 415.40,
    originalPrice: 620,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Three Pole (TP / 3P) C-Curve Miniature Circuit Breaker • Rating: 25 Amp • 415V AC 50Hz • 3-Phase commercial & industrial motor protection • Packaging: 4 pcs • MRP: ₹620.00",
    images: ["product-images/aroma-mcb-2725.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Three Pole (TP)",
      "Current Rating": "25 Amp",
      "Voltage Rating": "415V AC, 50 Hz",
      "Packaging": "4 Units / Box",
      "Code": "2729"
    }
  },
  {
    id: "aroma-mcb-2730-three-pole-32a",
    name: "Aroma Plus C Series [2730] Three Pole (TP) 32 Amp MCB 415V",
    code: "2730",
    brand: "Aroma plus",
    category: "accesories",
    price: 415.40,
    originalPrice: 620,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Three Pole (TP / 3P) C-Curve Miniature Circuit Breaker • Rating: 32 Amp • 415V AC 50Hz • 3-Phase commercial & industrial motor protection • Packaging: 4 pcs • MRP: ₹620.00",
    images: ["product-images/aroma-mcb-2725.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Three Pole (TP)",
      "Current Rating": "32 Amp",
      "Voltage Rating": "415V AC, 50 Hz",
      "Packaging": "4 Units / Box",
      "Code": "2730"
    }
  },
  {
    id: "aroma-mcb-2731-three-pole-40a",
    name: "Aroma Plus C Series [2731] Three Pole (TP) 40 Amp MCB 415V",
    code: "2731",
    brand: "Aroma plus",
    category: "accesories",
    price: 540.02,
    originalPrice: 806,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Three Pole (TP / 3P) C-Curve Miniature Circuit Breaker • Rating: 40 Amp • 415V AC 50Hz • 3-Phase commercial & industrial motor protection • Packaging: 4 pcs • MRP: ₹806.00",
    images: ["product-images/aroma-mcb-2725.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Three Pole (TP)",
      "Current Rating": "40 Amp",
      "Voltage Rating": "415V AC, 50 Hz",
      "Packaging": "4 Units / Box",
      "Code": "2731"
    }
  },
  {
    id: "aroma-mcb-2732-three-pole-63a",
    name: "Aroma Plus C Series [2732] Three Pole (TP) 63 Amp MCB 415V",
    code: "2732",
    brand: "Aroma plus",
    category: "accesories",
    price: 713.55,
    originalPrice: 1065,
    discountPercent: 33,
    emoji: "⚡",
    spec: "Three Pole (TP / 3P) C-Curve Miniature Circuit Breaker • Rating: 63 Amp • 415V AC 50Hz • 3-Phase commercial & industrial motor protection • Packaging: 4 pcs • MRP: ₹1065.00",
    images: ["product-images/aroma-mcb-2725.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "C Series",
      "Poles": "Three Pole (TP)",
      "Current Rating": "63 Amp",
      "Voltage Rating": "415V AC, 50 Hz",
      "Packaging": "4 Units / Box",
      "Code": "2732"
    }
  }
];

// Check if any product already exists
const existingArray = eval(content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/)[1]);
const filteredNew = newProducts.filter(p => !existingArray.some(e => e.id === p.id));

if (filteredNew.length === 0) {
  console.log('All Page 37 individual MCB products already present.');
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
