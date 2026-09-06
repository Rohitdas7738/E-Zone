const fs = require('fs');
const path = require('path');

const productsJsPath = path.join(__dirname, 'js/data/products.js');
let content = fs.readFileSync(productsJsPath, 'utf8');

const arrayMatch = content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
if (!arrayMatch) {
  console.error('Could not extract originalProducts');
  process.exit(1);
}

const allProducts = eval(arrayMatch[1]);
console.log('Current total products:', allProducts.length);

const newPage39Products = [
  {
    id: "aroma-double-pole-dp-changeover-switch",
    name: "Aroma Plus Double Pole (DP) Changeover Switch 240/415V",
    brand: "Aroma plus",
    category: "accesories",
    price: "??",
    originalPrice: "??",
    rating: 5.0,
    reviews: 32,
    badge: "AROMA PLUS CHANGEOVER",
    isBestSeller: true,
    description: "Aroma Plus Double Pole (DP) 2-Pole Manual Changeover Switch with center-off position designed for seamless manual switching between mains utility power and generator/inverter backup power supplies.",
    features: [
      "IS/IEC-60898-PART-1 ISI Certified (CM/L-2657770)",
      "Center-Off (I-O-II) position for safe dual power source transition",
      "Heavy-duty copper contact terminals with robust black toggle mechanism",
      "Available in 40A and 63A ratings"
    ],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AEON MAX / Changeover Series",
      Poles: "Double Pole (DP / 2P)",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      Standard: "IS/IEC-60898-PART-1 (ISI Marked)",
      Packaging: "6 Units / Box"
    },
    images: [
      "product-images/aroma-changeover-2755.webp"
    ],
    subVariantPrices: {
      "2755: 40 Amp Double Pole (DP) Changeover (Pkg 6)": "??",
      "2756: 63 Amp Double Pole (DP) Changeover (Pkg 6)": "??"
    },
    variantImages: {
      "2755: 40 Amp Double Pole (DP) Changeover (Pkg 6)": "product-images/aroma-changeover-2755.webp",
      "2756: 63 Amp Double Pole (DP) Changeover (Pkg 6)": "product-images/aroma-changeover-2755.webp"
    }
  },
  {
    id: "aroma-four-pole-fp-changeover-switch",
    name: "Aroma Plus Four Pole (FP) Changeover Switch 240/415V",
    brand: "Aroma plus",
    category: "accesories",
    price: "??",
    originalPrice: "??",
    rating: 5.0,
    reviews: 29,
    badge: "AROMA PLUS CHANGEOVER",
    isBestSeller: true,
    description: "Aroma Plus Four Pole (FP) 4-Pole Manual Changeover Switch designed for commercial and industrial 3-phase and neutral mains/generator changeover transfer.",
    features: [
      "IS/IEC-60898-PART-1 ISI Certified (CM/L-2657770)",
      "Synchronized 4-Pole (3-Phase + Neutral) Dual Power Transfer",
      "Center-Off (I-O-II) position preventing power overlap",
      "Available in 40A and 63A ratings"
    ],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AEON MAX / Changeover Series",
      Poles: "Four Pole (FP / 4P)",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      Standard: "IS/IEC-60898-PART-1 (ISI Marked)",
      Packaging: "3 Units / Box"
    },
    images: [
      "product-images/aroma-changeover-2757.webp"
    ],
    subVariantPrices: {
      "2757: 40 Amp Four Pole (FP) Changeover (Pkg 3)": "??",
      "2758: 63 Amp Four Pole (FP) Changeover (Pkg 3)": "??"
    },
    variantImages: {
      "2757: 40 Amp Four Pole (FP) Changeover (Pkg 3)": "product-images/aroma-changeover-2757.webp",
      "2758: 63 Amp Four Pole (FP) Changeover (Pkg 3)": "product-images/aroma-changeover-2757.webp"
    }
  },
  {
    id: "aroma-double-pole-dp-rccb",
    name: "Aroma Plus Double Pole (DP) Residual Current Circuit Breaker (RCCB)",
    brand: "Aroma plus",
    category: "accesories",
    price: "??",
    originalPrice: "??",
    rating: 5.0,
    reviews: 44,
    badge: "AROMA PLUS RCCB",
    isBestSeller: true,
    description: "Aroma Plus Double Pole (DP) 2-Pole Residual Current Circuit Breaker (RCCB / ELCB) designed for superior protection against electric shock and earth leakage currents in domestic and commercial circuits.",
    features: [
      "IS/IEC-12640-PART-1-2016 ISI Certified (CM/L-8530017114)",
      "High sensitivity residual current detection (30mA, 100mA, 300mA)",
      "Integrated test 'T' button for routine operational verification",
      "Available in 25A, 40A, and 63A current ratings"
    ],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AEON MAX / RCCB Series",
      Poles: "Double Pole (DP / 2P)",
      "Voltage Rating": "240V AC, 50 Hz",
      Sensitivities: "30mA / 100mA / 300mA",
      Standard: "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      Packaging: "6 Units / Box"
    },
    images: [
      "product-images/aroma-rccb-2759.webp"
    ],
    subVariantPrices: {
      "2759: 25 Amp 30mA DP RCCB (Pkg 6)": "??",
      "2760: 40 Amp 30mA DP RCCB (Pkg 6)": "??",
      "2761: 63 Amp 30mA DP RCCB (Pkg 6)": "??",
      "2762: 25 Amp 100mA DP RCCB (Pkg 6)": "??",
      "2763: 40 Amp 100mA DP RCCB (Pkg 6)": "??",
      "2764: 63 Amp 100mA DP RCCB (Pkg 6)": "??",
      "2765: 25 Amp 300mA DP RCCB (Pkg 6)": "??",
      "2766: 40 Amp 300mA DP RCCB (Pkg 6)": "??",
      "2767: 63 Amp 300mA DP RCCB (Pkg 6)": "??"
    },
    variantImages: {
      "2759: 25 Amp 30mA DP RCCB (Pkg 6)": "product-images/aroma-rccb-2759.webp",
      "2760: 40 Amp 30mA DP RCCB (Pkg 6)": "product-images/aroma-rccb-2759.webp",
      "2761: 63 Amp 30mA DP RCCB (Pkg 6)": "product-images/aroma-rccb-2759.webp",
      "2762: 25 Amp 100mA DP RCCB (Pkg 6)": "product-images/aroma-rccb-2759.webp",
      "2763: 40 Amp 100mA DP RCCB (Pkg 6)": "product-images/aroma-rccb-2759.webp",
      "2764: 63 Amp 100mA DP RCCB (Pkg 6)": "product-images/aroma-rccb-2759.webp",
      "2765: 25 Amp 300mA DP RCCB (Pkg 6)": "product-images/aroma-rccb-2759.webp",
      "2766: 40 Amp 300mA DP RCCB (Pkg 6)": "product-images/aroma-rccb-2759.webp",
      "2767: 63 Amp 300mA DP RCCB (Pkg 6)": "product-images/aroma-rccb-2759.webp"
    }
  },
  {
    id: "aroma-four-pole-fp-rccb",
    name: "Aroma Plus Four Pole (FP) Residual Current Circuit Breaker (RCCB)",
    brand: "Aroma plus",
    category: "accesories",
    price: "??",
    originalPrice: "??",
    rating: 5.0,
    reviews: 36,
    badge: "AROMA PLUS RCCB",
    isBestSeller: true,
    description: "Aroma Plus Four Pole (FP) 4-Pole Residual Current Circuit Breaker (RCCB) engineered for 3-Phase + Neutral earth fault and shock hazard protection in modern industrial and commercial panels.",
    features: [
      "IS/IEC-12640-PART-1-2016 ISI Certified (CM/L-8530017114)",
      "Simultaneous 4-Pole Earth Leakage Detection across all 3 Phases + Neutral",
      "High reliability core balance current transformer (CBCT) mechanism",
      "Available in 25A, 40A, and 63A with 30mA, 100mA, and 300mA sensitivities"
    ],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AEON MAX / RCCB Series",
      Poles: "Four Pole (FP / 4P)",
      "Voltage Rating": "415V AC, 50 Hz",
      Sensitivities: "30mA / 100mA / 300mA",
      Standard: "IS/IEC-12640-PART-1-2016 (ISI Marked)",
      Packaging: "3 Units / Box"
    },
    images: [
      "product-images/aroma-rccb-2768.webp"
    ],
    subVariantPrices: {
      "2768: 25 Amp 30mA FP RCCB (Pkg 3)": "??",
      "2769: 40 Amp 30mA FP RCCB (Pkg 3)": "??",
      "2770: 63 Amp 30mA FP RCCB (Pkg 3)": "??",
      "2771: 25 Amp 100mA FP RCCB (Pkg 3)": "??",
      "2772: 40 Amp 100mA FP RCCB (Pkg 3)": "??",
      "2773: 63 Amp 100mA FP RCCB (Pkg 3)": "??",
      "2774: 25 Amp 300mA FP RCCB (Pkg 3)": "??",
      "2775: 40 Amp 300mA FP RCCB (Pkg 3)": "??",
      "2776: 63 Amp 300mA FP RCCB (Pkg 3)": "??"
    },
    variantImages: {
      "2768: 25 Amp 30mA FP RCCB (Pkg 3)": "product-images/aroma-rccb-2768.webp",
      "2769: 40 Amp 30mA FP RCCB (Pkg 3)": "product-images/aroma-rccb-2768.webp",
      "2770: 63 Amp 30mA FP RCCB (Pkg 3)": "product-images/aroma-rccb-2768.webp",
      "2771: 25 Amp 100mA FP RCCB (Pkg 3)": "product-images/aroma-rccb-2768.webp",
      "2772: 40 Amp 100mA FP RCCB (Pkg 3)": "product-images/aroma-rccb-2768.webp",
      "2773: 63 Amp 100mA FP RCCB (Pkg 3)": "product-images/aroma-rccb-2768.webp",
      "2774: 25 Amp 300mA FP RCCB (Pkg 3)": "product-images/aroma-rccb-2768.webp",
      "2775: 40 Amp 300mA FP RCCB (Pkg 3)": "product-images/aroma-rccb-2768.webp",
      "2776: 63 Amp 300mA FP RCCB (Pkg 3)": "product-images/aroma-rccb-2768.webp"
    }
  }
];

const newIds = new Set(newPage39Products.map(p => p.id));
const filteredExisting = allProducts.filter(p => !newIds.has(p.id));
const updatedProducts = [...newPage39Products, ...filteredExisting];
console.log('Updated total products count:', updatedProducts.length);

const arrayStr = 'const originalProducts = ' + JSON.stringify(updatedProducts, null, 4) + ';';
const updatedContent = content.replace(arrayMatch[0], arrayStr);

fs.writeFileSync(productsJsPath, updatedContent, 'utf8');
console.log('Successfully written updated products to js/data/products.js');
