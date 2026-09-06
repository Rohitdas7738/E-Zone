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

const newPage38Products = [
  {
    id: "aroma-three-pole-neutral-tpn-mcb",
    name: "Aroma Plus Three Pole with Neutral (TPN) 'C' Series MCB",
    brand: "Aroma plus",
    category: "accesories",
    price: "??",
    originalPrice: "??",
    rating: 5.0,
    reviews: 26,
    badge: "AROMA PLUS MCB",
    isBestSeller: true,
    description: "Aroma Plus Three Pole with Neutral (TPN) 4-Pole Miniature Circuit Breaker designed for 3-Phase + Neutral power networks, providing simultaneous multi-pole trip protection for balanced and unbalanced loads.",
    features: [
      "Simultaneous 3-Phase and Neutral Line Disconnection (3P+N)",
      "IS/IEC-60898-PART-1 ISI Certified (CM/L-2657770)",
      "Heavy-duty arc splitters with quick-make quick-break mechanism",
      "Available in current ratings from 6A to 63A"
    ],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AEON MAX / C Series",
      Poles: "Three Pole + Neutral (TPN / 3P+N)",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      Standard: "IS/IEC-60898-PART-1 (ISI Marked)",
      Packaging: "3 Units / Box"
    },
    images: [
      "product-images/aroma-mcb-2733.webp"
    ],
    subVariantPrices: {
      "2733: 6 Amp Three Pole with Neutral (TPN) MCB (Pkg 3)": "??",
      "2734: 10 Amp Three Pole with Neutral (TPN) MCB (Pkg 3)": "??",
      "2735: 16 Amp Three Pole with Neutral (TPN) MCB (Pkg 3)": "??",
      "2736: 20 Amp Three Pole with Neutral (TPN) MCB (Pkg 3)": "??",
      "2737: 25 Amp Three Pole with Neutral (TPN) MCB (Pkg 3)": "??",
      "2738: 32 Amp Three Pole with Neutral (TPN) MCB (Pkg 3)": "??",
      "2739: 40 Amp Three Pole with Neutral (TPN) MCB (Pkg 3)": "??",
      "2740: 63 Amp Three Pole with Neutral (TPN) MCB (Pkg 3)": "??"
    },
    variantImages: {
      "2733: 6 Amp Three Pole with Neutral (TPN) MCB (Pkg 3)": "product-images/aroma-mcb-2733.webp",
      "2734: 10 Amp Three Pole with Neutral (TPN) MCB (Pkg 3)": "product-images/aroma-mcb-2733.webp",
      "2735: 16 Amp Three Pole with Neutral (TPN) MCB (Pkg 3)": "product-images/aroma-mcb-2733.webp",
      "2736: 20 Amp Three Pole with Neutral (TPN) MCB (Pkg 3)": "product-images/aroma-mcb-2733.webp",
      "2737: 25 Amp Three Pole with Neutral (TPN) MCB (Pkg 3)": "product-images/aroma-mcb-2733.webp",
      "2738: 32 Amp Three Pole with Neutral (TPN) MCB (Pkg 3)": "product-images/aroma-mcb-2733.webp",
      "2739: 40 Amp Three Pole with Neutral (TPN) MCB (Pkg 3)": "product-images/aroma-mcb-2733.webp",
      "2740: 63 Amp Three Pole with Neutral (TPN) MCB (Pkg 3)": "product-images/aroma-mcb-2733.webp"
    }
  },
  {
    id: "aroma-four-pole-fp-c-series-mcb",
    name: "Aroma Plus Four Pole (FP) 'C' Series MCB 240/415V",
    brand: "Aroma plus",
    category: "accesories",
    price: "??",
    originalPrice: "??",
    rating: 5.0,
    reviews: 34,
    badge: "AROMA PLUS MCB",
    isBestSeller: true,
    description: "Aroma Plus Four Pole (FP) 4-Pole Miniature Circuit Breaker engineered for full protection on 4 active conductors in commercial and industrial 3-phase power distribution setups.",
    features: [
      "Complete 4-Pole Protected Circuit Interruption (4P)",
      "IS/IEC-60898-PART-1 ISI Certified (CM/L-2657770)",
      "High breaking capacity and bi-connect terminal arrangement",
      "Available in current ratings from 6A to 63A"
    ],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AEON MAX / C Series",
      Poles: "Four Pole (FP / 4P)",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      Standard: "IS/IEC-60898-PART-1 (ISI Marked)",
      Packaging: "3 Units / Box"
    },
    images: [
      "product-images/aroma-mcb-2741.webp"
    ],
    subVariantPrices: {
      "2741: 6 Amp Four Pole (FP) MCB (Pkg 3)": "??",
      "2742: 10 Amp Four Pole (FP) MCB (Pkg 3)": "??",
      "2743: 16 Amp Four Pole (FP) MCB (Pkg 3)": "??",
      "2744: 20 Amp Four Pole (FP) MCB (Pkg 3)": "??",
      "2745: 25 Amp Four Pole (FP) MCB (Pkg 3)": "??",
      "2746: 32 Amp Four Pole (FP) MCB (Pkg 3)": "??",
      "2747: 40 Amp Four Pole (FP) MCB (Pkg 3)": "??",
      "2748: 63 Amp Four Pole (FP) MCB (Pkg 3)": "??"
    },
    variantImages: {
      "2741: 6 Amp Four Pole (FP) MCB (Pkg 3)": "product-images/aroma-mcb-2741.webp",
      "2742: 10 Amp Four Pole (FP) MCB (Pkg 3)": "product-images/aroma-mcb-2741.webp",
      "2743: 16 Amp Four Pole (FP) MCB (Pkg 3)": "product-images/aroma-mcb-2741.webp",
      "2744: 20 Amp Four Pole (FP) MCB (Pkg 3)": "product-images/aroma-mcb-2741.webp",
      "2745: 25 Amp Four Pole (FP) MCB (Pkg 3)": "product-images/aroma-mcb-2741.webp",
      "2746: 32 Amp Four Pole (FP) MCB (Pkg 3)": "product-images/aroma-mcb-2741.webp",
      "2747: 40 Amp Four Pole (FP) MCB (Pkg 3)": "product-images/aroma-mcb-2741.webp",
      "2748: 63 Amp Four Pole (FP) MCB (Pkg 3)": "product-images/aroma-mcb-2741.webp"
    }
  },
  {
    id: "aroma-double-pole-dp-isolator",
    name: "Aroma Plus Double Pole (DP) Isolator Switch 240/415V",
    brand: "Aroma plus",
    category: "accesories",
    price: "??",
    originalPrice: "??",
    rating: 4.9,
    reviews: 28,
    badge: "AROMA PLUS ISOLATOR",
    isBestSeller: true,
    description: "Aroma Plus Heavy-Duty Double Pole (DP) Main Switch Isolator with prominent red toggle handles designed for reliable manual power disconnection and isolation of domestic single-phase installations.",
    features: [
      "Positive Contact Indication with Red Isolation Levers",
      "High current carrying capacity with silver alloy contacts",
      "Standard 2-Module DIN-Rail switchboard profile",
      "Available in 40A, 63A, and 100A heavy-duty ratings"
    ],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AEON MAX / Isolator Series",
      Poles: "Double Pole (DP / 2P)",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      Packaging: "6 Units / Box"
    },
    images: [
      "product-images/aroma-isolator-2749.webp"
    ],
    subVariantPrices: {
      "2749: 40 Amp Double Pole (DP) Isolator (Pkg 6)": "??",
      "2750: 63 Amp Double Pole (DP) Isolator (Pkg 6)": "??",
      "2751: 100 Amp Double Pole (DP) Isolator (Pkg 6)": "??"
    },
    variantImages: {
      "2749: 40 Amp Double Pole (DP) Isolator (Pkg 6)": "product-images/aroma-isolator-2749.webp",
      "2750: 63 Amp Double Pole (DP) Isolator (Pkg 6)": "product-images/aroma-isolator-2749.webp",
      "2751: 100 Amp Double Pole (DP) Isolator (Pkg 6)": "product-images/aroma-isolator-2749.webp"
    }
  },
  {
    id: "aroma-four-pole-fp-isolator",
    name: "Aroma Plus Four Pole (FP) Isolator Switch 240/415V",
    brand: "Aroma plus",
    category: "accesories",
    price: "??",
    originalPrice: "??",
    rating: 5.0,
    reviews: 32,
    badge: "AROMA PLUS ISOLATOR",
    isBestSeller: true,
    description: "Aroma Plus Four Pole (FP) Main Switch Isolator with red toggles for complete manual isolation of 3-phase and 4-wire commercial and industrial distribution networks.",
    features: [
      "Synchronized 4-Pole Manual Disconnection with Red Levers",
      "Robust flame-retardant casing with low power loss design",
      "Heavy duty load break isolation for main distribution panels",
      "Available in 40A, 63A, and 100A heavy-duty ratings"
    ],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AEON MAX / Isolator Series",
      Poles: "Four Pole (FP / 4P)",
      "Voltage Rating": "240 / 415V AC, 50 Hz",
      Packaging: "3 Units / Box"
    },
    images: [
      "product-images/aroma-isolator-2752.webp"
    ],
    subVariantPrices: {
      "2752: 40 Amp Four Pole (FP) Isolator (Pkg 3)": "??",
      "2753: 63 Amp Four Pole (FP) Isolator (Pkg 3)": "??",
      "2754: 100 Amp Four Pole (FP) Isolator (Pkg 3)": "??"
    },
    variantImages: {
      "2752: 40 Amp Four Pole (FP) Isolator (Pkg 3)": "product-images/aroma-isolator-2752.webp",
      "2753: 63 Amp Four Pole (FP) Isolator (Pkg 3)": "product-images/aroma-isolator-2752.webp",
      "2754: 100 Amp Four Pole (FP) Isolator (Pkg 3)": "product-images/aroma-isolator-2752.webp"
    }
  }
];

const newIds = new Set(newPage38Products.map(p => p.id));
const filteredExisting = allProducts.filter(p => !newIds.has(p.id));
const updatedProducts = [...newPage38Products, ...filteredExisting];
console.log('Updated total products count:', updatedProducts.length);

const arrayStr = 'const originalProducts = ' + JSON.stringify(updatedProducts, null, 4) + ';';
const updatedContent = content.replace(arrayMatch[0], arrayStr);

fs.writeFileSync(productsJsPath, updatedContent, 'utf8');
console.log('Successfully written updated products to js/data/products.js');
