const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../js/data/products.js');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Update combo products with code ranges
const combosToUpdate = [
  { id: 'aroma-double-pole-dp-changeover-switch', code: '2755-2756' },
  { id: 'aroma-four-pole-fp-changeover-switch', code: '2757-2758' },
  { id: 'aroma-double-pole-dp-rccb', code: '2759-2767' },
  { id: 'aroma-four-pole-fp-rccb', code: '2768-2776' }
];

combosToUpdate.forEach(({ id, code }) => {
  const regex = new RegExp(`("id":\\s*"${id}",[\\r\\n]+)(\\s*)("name":)`, 'g');
  if (regex.test(content)) {
    content = content.replace(regex, `$1$2"code": "${code}",\n$2$3`);
    console.log(`Updated combo ${id} with code: ${code}`);
  } else {
    console.warn(`Could not find placement for combo ${id}`);
  }
});

// 2. Define the 22 new products
const newProducts = [
  // --- DOUBLE POLE CHANGEOVER ---
  {
    id: "aroma-changeover-2755-dp-40a",
    name: "Aroma Plus [2755] Double Pole (DP) 40 Amp Changeover Switch 240/415V",
    code: "2755",
    brand: "Aroma plus",
    category: "accesories",
    price: 341.60,
    originalPrice: 560,
    discountPercent: 39,
    emoji: "⚡",
    spec: "Double Pole (DP / 2P) Manual Changeover Switch with Center-Off Position • Rating: 40 Amp • 240/415V AC 50Hz • Mains / Generator Transfer • Packaging: 6 pcs • MRP: ₹560.00",
    images: ["product-images/aroma-changeover-2755.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / Changeover Series",
      "Poles": "Double Pole (DP / 2P)",
      "Current Rating": "40 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Standard": "IS/IEC-60898-PART-1 (ISI Marked)",
      "Packaging": "6 Units / Box",
      "Code": "2755"
    }
  },
  {
    id: "aroma-changeover-2756-dp-63a",
    name: "Aroma Plus [2756] Double Pole (DP) 63 Amp Changeover Switch 240/415V",
    code: "2756",
    brand: "Aroma plus",
    category: "accesories",
    price: 610.00,
    originalPrice: 1000,
    discountPercent: 39,
    emoji: "⚡",
    spec: "Double Pole (DP / 2P) Manual Changeover Switch with Center-Off Position • Rating: 63 Amp Heavy-Duty • 240/415V AC 50Hz • Mains / Generator Transfer • Packaging: 6 pcs • MRP: ₹1,000.00",
    images: ["product-images/aroma-changeover-2755.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / Changeover Series",
      "Poles": "Double Pole (DP / 2P)",
      "Current Rating": "63 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Standard": "IS/IEC-60898-PART-1 (ISI Marked)",
      "Packaging": "6 Units / Box",
      "Code": "2756"
    }
  },

  // --- FOUR POLE CHANGEOVER ---
  {
    id: "aroma-changeover-2757-fp-40a",
    name: "Aroma Plus [2757] Four Pole (FP) 40 Amp Changeover Switch 240/415V",
    code: "2757",
    brand: "Aroma plus",
    category: "accesories",
    price: 793.00,
    originalPrice: 1300,
    discountPercent: 39,
    emoji: "⚡",
    spec: "Four Pole (FP / 4P) Manual Changeover Switch with Center-Off Position • Rating: 40 Amp • 240/415V AC 50Hz • 3-Phase + Neutral Dual Power Transfer • Packaging: 3 pcs • MRP: ₹1,300.00",
    images: ["product-images/aroma-changeover-2757.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / Changeover Series",
      "Poles": "Four Pole (FP / 4P)",
      "Current Rating": "40 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Standard": "IS/IEC-60898-PART-1 (ISI Marked)",
      "Packaging": "3 Units / Box",
      "Code": "2757"
    }
  },
  {
    id: "aroma-changeover-2758-fp-63a",
    name: "Aroma Plus [2758] Four Pole (FP) 63 Amp Changeover Switch 240/415V",
    code: "2758",
    brand: "Aroma plus",
    category: "accesories",
    price: 1189.50,
    originalPrice: 1950,
    discountPercent: 39,
    emoji: "⚡",
    spec: "Four Pole (FP / 4P) Manual Changeover Switch with Center-Off Position • Rating: 63 Amp Heavy-Duty • 240/415V AC 50Hz • 3-Phase + Neutral Dual Power Transfer • Packaging: 3 pcs • MRP: ₹1,950.00",
    images: ["product-images/aroma-changeover-2757.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / Changeover Series",
      "Poles": "Four Pole (FP / 4P)",
      "Current Rating": "63 Amp",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      "Standard": "IS/IEC-60898-PART-1 (ISI Marked)",
      "Packaging": "3 Units / Box",
      "Code": "2758"
    }
  },

  // --- RESIDUAL CURRENT CIRCUIT BREAKER (RCCB) DOUBLE POLE (DP) ---
  {
    id: "aroma-rccb-2759-dp-25a-30ma",
    name: "Aroma Plus [2759] Double Pole (DP) 25 Amp 30mA RCCB Earth Leakage Circuit Breaker",
    code: "2759",
    brand: "Aroma plus",
    category: "accesories",
    price: 1027.85,
    originalPrice: 1685,
    discountPercent: 39,
    emoji: "🛡️",
    spec: "Double Pole (DP / 2P) RCCB Residual Current Circuit Breaker • Rating: 25 Amp • Sensitivity: 30mA (Human Shock Protection) • 240V AC 50Hz • Integrated Test Button • Packaging: 6 pcs • MRP: ₹1,685.00",
    images: ["product-images/aroma-rccb-2759.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / RCCB Series",
      "Poles": "Double Pole (DP / 2P)",
      "Current Rating": "25 Amp",
      "Sensitivity": "30 mA",
      "Voltage Rating": "240V AC, 50 Hz",
      "Standard": "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      "Packaging": "6 Units / Box",
      "Code": "2759"
    }
  },
  {
    id: "aroma-rccb-2760-dp-40a-30ma",
    name: "Aroma Plus [2760] Double Pole (DP) 40 Amp 30mA RCCB Earth Leakage Circuit Breaker",
    code: "2760",
    brand: "Aroma plus",
    category: "accesories",
    price: 1027.85,
    originalPrice: 1685,
    discountPercent: 39,
    emoji: "🛡️",
    spec: "Double Pole (DP / 2P) RCCB Residual Current Circuit Breaker • Rating: 40 Amp • Sensitivity: 30mA (Human Shock Protection) • 240V AC 50Hz • Integrated Test Button • Packaging: 6 pcs • MRP: ₹1,685.00",
    images: ["product-images/aroma-rccb-2759.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / RCCB Series",
      "Poles": "Double Pole (DP / 2P)",
      "Current Rating": "40 Amp",
      "Sensitivity": "30 mA",
      "Voltage Rating": "240V AC, 50 Hz",
      "Standard": "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      "Packaging": "6 Units / Box",
      "Code": "2760"
    }
  },
  {
    id: "aroma-rccb-2761-dp-63a-30ma",
    name: "Aroma Plus [2761] Double Pole (DP) 63 Amp 30mA RCCB Earth Leakage Circuit Breaker",
    code: "2761",
    brand: "Aroma plus",
    category: "accesories",
    price: 1079.70,
    originalPrice: 1770,
    discountPercent: 39,
    emoji: "🛡️",
    spec: "Double Pole (DP / 2P) RCCB Residual Current Circuit Breaker • Rating: 63 Amp • Sensitivity: 30mA (Human Shock Protection) • 240V AC 50Hz • Integrated Test Button • Packaging: 6 pcs • MRP: ₹1,770.00",
    images: ["product-images/aroma-rccb-2759.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / RCCB Series",
      "Poles": "Double Pole (DP / 2P)",
      "Current Rating": "63 Amp",
      "Sensitivity": "30 mA",
      "Voltage Rating": "240V AC, 50 Hz",
      "Standard": "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      "Packaging": "6 Units / Box",
      "Code": "2761"
    }
  },
  {
    id: "aroma-rccb-2762-dp-25a-100ma",
    name: "Aroma Plus [2762] Double Pole (DP) 25 Amp 100mA RCCB Earth Leakage Circuit Breaker",
    code: "2762",
    brand: "Aroma plus",
    category: "accesories",
    price: 1027.85,
    originalPrice: 1685,
    discountPercent: 39,
    emoji: "🛡️",
    spec: "Double Pole (DP / 2P) RCCB Residual Current Circuit Breaker • Rating: 25 Amp • Sensitivity: 100mA (Leakage Protection) • 240V AC 50Hz • Integrated Test Button • Packaging: 6 pcs • MRP: ₹1,685.00",
    images: ["product-images/aroma-rccb-2759.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / RCCB Series",
      "Poles": "Double Pole (DP / 2P)",
      "Current Rating": "25 Amp",
      "Sensitivity": "100 mA",
      "Voltage Rating": "240V AC, 50 Hz",
      "Standard": "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      "Packaging": "6 Units / Box",
      "Code": "2762"
    }
  },
  {
    id: "aroma-rccb-2763-dp-40a-100ma",
    name: "Aroma Plus [2763] Double Pole (DP) 40 Amp 100mA RCCB Earth Leakage Circuit Breaker",
    code: "2763",
    brand: "Aroma plus",
    category: "accesories",
    price: 1027.85,
    originalPrice: 1685,
    discountPercent: 39,
    emoji: "🛡️",
    spec: "Double Pole (DP / 2P) RCCB Residual Current Circuit Breaker • Rating: 40 Amp • Sensitivity: 100mA (Leakage Protection) • 240V AC 50Hz • Integrated Test Button • Packaging: 6 pcs • MRP: ₹1,685.00",
    images: ["product-images/aroma-rccb-2759.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / RCCB Series",
      "Poles": "Double Pole (DP / 2P)",
      "Current Rating": "40 Amp",
      "Sensitivity": "100 mA",
      "Voltage Rating": "240V AC, 50 Hz",
      "Standard": "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      "Packaging": "6 Units / Box",
      "Code": "2763"
    }
  },
  {
    id: "aroma-rccb-2764-dp-63a-100ma",
    name: "Aroma Plus [2764] Double Pole (DP) 63 Amp 100mA RCCB Earth Leakage Circuit Breaker",
    code: "2764",
    brand: "Aroma plus",
    category: "accesories",
    price: 1079.70,
    originalPrice: 1770,
    discountPercent: 39,
    emoji: "🛡️",
    spec: "Double Pole (DP / 2P) RCCB Residual Current Circuit Breaker • Rating: 63 Amp • Sensitivity: 100mA (Leakage Protection) • 240V AC 50Hz • Integrated Test Button • Packaging: 6 pcs • MRP: ₹1,770.00",
    images: ["product-images/aroma-rccb-2759.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / RCCB Series",
      "Poles": "Double Pole (DP / 2P)",
      "Current Rating": "63 Amp",
      "Sensitivity": "100 mA",
      "Voltage Rating": "240V AC, 50 Hz",
      "Standard": "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      "Packaging": "6 Units / Box",
      "Code": "2764"
    }
  },
  {
    id: "aroma-rccb-2765-dp-25a-300ma",
    name: "Aroma Plus [2765] Double Pole (DP) 25 Amp 300mA RCCB Earth Leakage Circuit Breaker",
    code: "2765",
    brand: "Aroma plus",
    category: "accesories",
    price: 1027.85,
    originalPrice: 1685,
    discountPercent: 39,
    emoji: "🛡️",
    spec: "Double Pole (DP / 2P) RCCB Residual Current Circuit Breaker • Rating: 25 Amp • Sensitivity: 300mA (Fire Protection) • 240V AC 50Hz • Integrated Test Button • Packaging: 6 pcs • MRP: ₹1,685.00",
    images: ["product-images/aroma-rccb-2759.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / RCCB Series",
      "Poles": "Double Pole (DP / 2P)",
      "Current Rating": "25 Amp",
      "Sensitivity": "300 mA",
      "Voltage Rating": "240V AC, 50 Hz",
      "Standard": "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      "Packaging": "6 Units / Box",
      "Code": "2765"
    }
  },
  {
    id: "aroma-rccb-2766-dp-40a-300ma",
    name: "Aroma Plus [2766] Double Pole (DP) 40 Amp 300mA RCCB Earth Leakage Circuit Breaker",
    code: "2766",
    brand: "Aroma plus",
    category: "accesories",
    price: 1027.85,
    originalPrice: 1685,
    discountPercent: 39,
    emoji: "🛡️",
    spec: "Double Pole (DP / 2P) RCCB Residual Current Circuit Breaker • Rating: 40 Amp • Sensitivity: 300mA (Fire Protection) • 240V AC 50Hz • Integrated Test Button • Packaging: 6 pcs • MRP: ₹1,685.00",
    images: ["product-images/aroma-rccb-2759.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / RCCB Series",
      "Poles": "Double Pole (DP / 2P)",
      "Current Rating": "40 Amp",
      "Sensitivity": "300 mA",
      "Voltage Rating": "240V AC, 50 Hz",
      "Standard": "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      "Packaging": "6 Units / Box",
      "Code": "2766"
    }
  },
  {
    id: "aroma-rccb-2767-dp-63a-300ma",
    name: "Aroma Plus [2767] Double Pole (DP) 63 Amp 300mA RCCB Earth Leakage Circuit Breaker",
    code: "2767",
    brand: "Aroma plus",
    category: "accesories",
    price: 1079.70,
    originalPrice: 1770,
    discountPercent: 39,
    emoji: "🛡️",
    spec: "Double Pole (DP / 2P) RCCB Residual Current Circuit Breaker • Rating: 63 Amp • Sensitivity: 300mA (Fire Protection) • 240V AC 50Hz • Integrated Test Button • Packaging: 6 pcs • MRP: ₹1,770.00",
    images: ["product-images/aroma-rccb-2759.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / RCCB Series",
      "Poles": "Double Pole (DP / 2P)",
      "Current Rating": "63 Amp",
      "Sensitivity": "300 mA",
      "Voltage Rating": "240V AC, 50 Hz",
      "Standard": "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      "Packaging": "6 Units / Box",
      "Code": "2767"
    }
  },

  // --- RESIDUAL CURRENT CIRCUIT BREAKER (RCCB) FOUR POLE (FP) ---
  {
    id: "aroma-rccb-2768-fp-25a-30ma",
    name: "Aroma Plus [2768] Four Pole (FP) 25 Amp 30mA RCCB Earth Leakage Circuit Breaker",
    code: "2768",
    brand: "Aroma plus",
    category: "accesories",
    price: 1509.75,
    originalPrice: 2475,
    discountPercent: 39,
    emoji: "🛡️",
    spec: "Four Pole (FP / 4P) RCCB Residual Current Circuit Breaker • Rating: 25 Amp • Sensitivity: 30mA (Human Shock Protection) • 415V AC 50Hz • 3-Phase + Neutral Protection • Packaging: 3 pcs • MRP: ₹2,475.00",
    images: ["product-images/aroma-rccb-2768.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / RCCB Series",
      "Poles": "Four Pole (FP / 4P)",
      "Current Rating": "25 Amp",
      "Sensitivity": "30 mA",
      "Voltage Rating": "415V AC, 50 Hz",
      "Standard": "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      "Packaging": "3 Units / Box",
      "Code": "2768"
    }
  },
  {
    id: "aroma-rccb-2769-fp-40a-30ma",
    name: "Aroma Plus [2769] Four Pole (FP) 40 Amp 30mA RCCB Earth Leakage Circuit Breaker",
    code: "2769",
    brand: "Aroma plus",
    category: "accesories",
    price: 1509.75,
    originalPrice: 2475,
    discountPercent: 39,
    emoji: "🛡️",
    spec: "Four Pole (FP / 4P) RCCB Residual Current Circuit Breaker • Rating: 40 Amp • Sensitivity: 30mA (Human Shock Protection) • 415V AC 50Hz • 3-Phase + Neutral Protection • Packaging: 3 pcs • MRP: ₹2,475.00",
    images: ["product-images/aroma-rccb-2768.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / RCCB Series",
      "Poles": "Four Pole (FP / 4P)",
      "Current Rating": "40 Amp",
      "Sensitivity": "30 mA",
      "Voltage Rating": "415V AC, 50 Hz",
      "Standard": "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      "Packaging": "3 Units / Box",
      "Code": "2769"
    }
  },
  {
    id: "aroma-rccb-2770-fp-63a-30ma",
    name: "Aroma Plus [2770] Four Pole (FP) 63 Amp 30mA RCCB Earth Leakage Circuit Breaker",
    code: "2770",
    brand: "Aroma plus",
    category: "accesories",
    price: 1555.50,
    originalPrice: 2550,
    discountPercent: 39,
    emoji: "🛡️",
    spec: "Four Pole (FP / 4P) RCCB Residual Current Circuit Breaker • Rating: 63 Amp • Sensitivity: 30mA (Human Shock Protection) • 415V AC 50Hz • 3-Phase + Neutral Protection • Packaging: 3 pcs • MRP: ₹2,550.00",
    images: ["product-images/aroma-rccb-2768.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / RCCB Series",
      "Poles": "Four Pole (FP / 4P)",
      "Current Rating": "63 Amp",
      "Sensitivity": "30 mA",
      "Voltage Rating": "415V AC, 50 Hz",
      "Standard": "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      "Packaging": "3 Units / Box",
      "Code": "2770"
    }
  },
  {
    id: "aroma-rccb-2771-fp-25a-100ma",
    name: "Aroma Plus [2771] Four Pole (FP) 25 Amp 100mA RCCB Earth Leakage Circuit Breaker",
    code: "2771",
    brand: "Aroma plus",
    category: "accesories",
    price: 1509.75,
    originalPrice: 2475,
    discountPercent: 39,
    emoji: "🛡️",
    spec: "Four Pole (FP / 4P) RCCB Residual Current Circuit Breaker • Rating: 25 Amp • Sensitivity: 100mA (Leakage Protection) • 415V AC 50Hz • 3-Phase + Neutral Protection • Packaging: 3 pcs • MRP: ₹2,475.00",
    images: ["product-images/aroma-rccb-2768.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / RCCB Series",
      "Poles": "Four Pole (FP / 4P)",
      "Current Rating": "25 Amp",
      "Sensitivity": "100 mA",
      "Voltage Rating": "415V AC, 50 Hz",
      "Standard": "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      "Packaging": "3 Units / Box",
      "Code": "2771"
    }
  },
  {
    id: "aroma-rccb-2772-fp-40a-100ma",
    name: "Aroma Plus [2772] Four Pole (FP) 40 Amp 100mA RCCB Earth Leakage Circuit Breaker",
    code: "2772",
    brand: "Aroma plus",
    category: "accesories",
    price: 1509.75,
    originalPrice: 2475,
    discountPercent: 39,
    emoji: "🛡️",
    spec: "Four Pole (FP / 4P) RCCB Residual Current Circuit Breaker • Rating: 40 Amp • Sensitivity: 100mA (Leakage Protection) • 415V AC 50Hz • 3-Phase + Neutral Protection • Packaging: 3 pcs • MRP: ₹2,475.00",
    images: ["product-images/aroma-rccb-2768.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / RCCB Series",
      "Poles": "Four Pole (FP / 4P)",
      "Current Rating": "40 Amp",
      "Sensitivity": "100 mA",
      "Voltage Rating": "415V AC, 50 Hz",
      "Standard": "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      "Packaging": "3 Units / Box",
      "Code": "2772"
    }
  },
  {
    id: "aroma-rccb-2773-fp-63a-100ma",
    name: "Aroma Plus [2773] Four Pole (FP) 63 Amp 100mA RCCB Earth Leakage Circuit Breaker",
    code: "2773",
    brand: "Aroma plus",
    category: "accesories",
    price: 1555.50,
    originalPrice: 2550,
    discountPercent: 39,
    emoji: "🛡️",
    spec: "Four Pole (FP / 4P) RCCB Residual Current Circuit Breaker • Rating: 63 Amp • Sensitivity: 100mA (Leakage Protection) • 415V AC 50Hz • 3-Phase + Neutral Protection • Packaging: 3 pcs • MRP: ₹2,550.00",
    images: ["product-images/aroma-rccb-2768.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / RCCB Series",
      "Poles": "Four Pole (FP / 4P)",
      "Current Rating": "63 Amp",
      "Sensitivity": "100 mA",
      "Voltage Rating": "415V AC, 50 Hz",
      "Standard": "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      "Packaging": "3 Units / Box",
      "Code": "2773"
    }
  },
  {
    id: "aroma-rccb-2774-fp-25a-300ma",
    name: "Aroma Plus [2774] Four Pole (FP) 25 Amp 300mA RCCB Earth Leakage Circuit Breaker",
    code: "2774",
    brand: "Aroma plus",
    category: "accesories",
    price: 1509.75,
    originalPrice: 2475,
    discountPercent: 39,
    emoji: "🛡️",
    spec: "Four Pole (FP / 4P) RCCB Residual Current Circuit Breaker • Rating: 25 Amp • Sensitivity: 300mA (Fire Protection) • 415V AC 50Hz • 3-Phase + Neutral Protection • Packaging: 3 pcs • MRP: ₹2,475.00",
    images: ["product-images/aroma-rccb-2768.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / RCCB Series",
      "Poles": "Four Pole (FP / 4P)",
      "Current Rating": "25 Amp",
      "Sensitivity": "300 mA",
      "Voltage Rating": "415V AC, 50 Hz",
      "Standard": "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      "Packaging": "3 Units / Box",
      "Code": "2774"
    }
  },
  {
    id: "aroma-rccb-2775-fp-40a-300ma",
    name: "Aroma Plus [2775] Four Pole (FP) 40 Amp 300mA RCCB Earth Leakage Circuit Breaker",
    code: "2775",
    brand: "Aroma plus",
    category: "accesories",
    price: 1509.75,
    originalPrice: 2475,
    discountPercent: 39,
    emoji: "🛡️",
    spec: "Four Pole (FP / 4P) RCCB Residual Current Circuit Breaker • Rating: 40 Amp • Sensitivity: 300mA (Fire Protection) • 415V AC 50Hz • 3-Phase + Neutral Protection • Packaging: 3 pcs • MRP: ₹2,475.00",
    images: ["product-images/aroma-rccb-2768.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / RCCB Series",
      "Poles": "Four Pole (FP / 4P)",
      "Current Rating": "40 Amp",
      "Sensitivity": "300 mA",
      "Voltage Rating": "415V AC, 50 Hz",
      "Standard": "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      "Packaging": "3 Units / Box",
      "Code": "2775"
    }
  },
  {
    id: "aroma-rccb-2776-fp-63a-300ma",
    name: "Aroma Plus [2776] Four Pole (FP) 63 Amp 300mA RCCB Earth Leakage Circuit Breaker",
    code: "2776",
    brand: "Aroma plus",
    category: "accesories",
    price: 1555.50,
    originalPrice: 2550,
    discountPercent: 39,
    emoji: "🛡️",
    spec: "Four Pole (FP / 4P) RCCB Residual Current Circuit Breaker • Rating: 63 Amp • Sensitivity: 300mA (Fire Protection) • 415V AC 50Hz • 3-Phase + Neutral Protection • Packaging: 3 pcs • MRP: ₹2,550.00",
    images: ["product-images/aroma-rccb-2768.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AEON MAX / RCCB Series",
      "Poles": "Four Pole (FP / 4P)",
      "Current Rating": "63 Amp",
      "Sensitivity": "300 mA",
      "Voltage Rating": "415V AC, 50 Hz",
      "Standard": "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      "Packaging": "3 Units / Box",
      "Code": "2776"
    }
  }
];

// Append new products before the final `];`
const lastCloseIndex = content.lastIndexOf('];');
if (lastCloseIndex === -1) {
  console.error('Could not find ending `];` in products.js');
  process.exit(1);
}

const formattedProducts = newProducts.map(p => {
  return '    ' + JSON.stringify(p, null, 8).replace(/\n/g, '\n    ');
}).join(',\n');

content = content.slice(0, lastCloseIndex) + ',\n' + formattedProducts + '\n];\n' + content.slice(lastCloseIndex + 2).replace(/^\s+/, '');

fs.writeFileSync(filePath, content, 'utf8');
console.log(`Successfully added ${newProducts.length} new products to products.js!`);
