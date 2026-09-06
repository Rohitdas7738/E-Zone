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

const newPage40Products = [
  {
    id: "aroma-surface-ac-box-mcb-socket",
    name: "Aroma Plus Surface AC Box with S.P. MCB, Universal Socket & 16A 3-Pin Plug",
    brand: "Aroma plus",
    category: "accesories",
    price: "??",
    originalPrice: "??",
    rating: 5.0,
    reviews: 47,
    badge: "AERO+ Series",
    isBestSeller: true,
    description: "Aroma Plus Surface AC Box unit equipped with Single Pole MCB overload protection, high-grade universal power socket, protective transparent blue flip cover, and matching 16A 3-Pin Heavy Duty Top Plug.",
    features: [
      "Complete Integrated AC Power Protection Box Set",
      "Includes S.P. MCB + Universal Multi Socket + 16A 3-Pin Plug Top",
      "Transparent Blue Flip-Down Protective Weather & Dust Cover",
      "Flame retardant high-impact polycarbonate construction"
    ],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Includes: "Surface Box, S.P. MCB, Universal Socket, 16A Plug Top",
      "Voltage Rating": "240V AC, 50 Hz",
      Packaging: "6 Units / Box"
    },
    images: [
      "product-images/aroma-acbox-2802.webp"
    ],
    subVariantPrices: {
      "2802: Surface AC Box with S.P. MCB, Universal Socket & 16A 3-Pin Top (Pkg 6)": "??"
    },
    variantImages: {
      "2802: Surface AC Box with S.P. MCB, Universal Socket & 16A 3-Pin Top (Pkg 6)": "product-images/aroma-acbox-2802.webp"
    }
  },
  {
    id: "aroma-heavy-mcb-distribution-box",
    name: "Aroma Plus Heavy MCB Distribution Box with Tinted Door",
    brand: "Aroma plus",
    category: "accesories",
    price: "??",
    originalPrice: "??",
    rating: 4.9,
    reviews: 35,
    badge: "AERO+ Series",
    isBestSeller: true,
    description: "Aroma Plus Heavy-Duty Surface/Flush Modular MCB Distribution Enclosure Box with stylish blue-tinted protective door for organized, safe circuit breaker installations.",
    features: [
      "Heavy-Duty High Impact Polycarbonate / ABS Construction",
      "Aesthetic Cyan-Tinted Transparent Protection Door Window",
      "Standard DIN Rail Track for Quick Snap-In MCB Mounting",
      "Available in 2x4 Way, 6x8 Way, 10x12 Way, and 16x18 Way Configurations"
    ],
    specifications: {
      Brand: "Aroma Plus",
      Series: "Heavy DB Series",
      Mounting: "Surface / Concealed Modular Box",
      Packaging: "1 Unit / Box"
    },
    images: [
      "product-images/aroma-db-heavy-2804.webp",
      "product-images/aroma-db-heavy-2805.webp"
    ],
    subVariantPrices: {
      "2804: 2 X 4 Way Heavy MCB Distribution Box": "??",
      "2805: 6 X 8 Way Heavy MCB Distribution Box": "??",
      "2806: 10 X 12 Way Heavy MCB Distribution Box": "??",
      "2807: 16 X 18 Way Heavy MCB Distribution Box": "??"
    },
    variantImages: {
      "2804: 2 X 4 Way Heavy MCB Distribution Box": "product-images/aroma-db-heavy-2804.webp",
      "2805: 6 X 8 Way Heavy MCB Distribution Box": "product-images/aroma-db-heavy-2805.webp",
      "2806: 10 X 12 Way Heavy MCB Distribution Box": "product-images/aroma-db-heavy-2805.webp",
      "2807: 16 X 18 Way Heavy MCB Distribution Box": "product-images/aroma-db-heavy-2805.webp"
    }
  },
  {
    id: "aroma-modular-mcb-enclosure-box",
    name: "Aroma Plus Modular MCB Enclosure Distribution Box",
    brand: "Aroma plus",
    category: "accesories",
    price: "??",
    originalPrice: "??",
    rating: 4.8,
    reviews: 31,
    badge: "AERO+ Series",
    isBestSeller: true,
    description: "Aroma Plus Compact MCB Enclosure Boxes with transparent inspection windows, available with Heavy Metal Patti or Premium Silver Foil Border with Metal Box.",
    features: [
      "Compact 1/2 Pole and 3/4 Pole Modular Profile",
      "Clear View Transparent Front Inspection Window",
      "Available in Standard Metal Patti and Silver Foil with Metal Box models",
      "Shock-proof insulated housing with strong wall mounting ears"
    ],
    specifications: {
      Brand: "Aroma Plus",
      Series: "Enclosure Box Series",
      Options: "1/2 Pole & 3/4 Pole",
      Packaging: "1 - 10 Units / Box"
    },
    images: [
      "product-images/aroma-db-enclosure-2808.webp",
      "product-images/aroma-db-enclosure-2809.webp",
      "product-images/aroma-db-silverfoil-2808a.webp"
    ],
    subVariantPrices: {
      "2808: 1/2 Pole MCB Box with Metal Patti (Pkg 10)": "??",
      "2809: 3/4 Pole MCB Box with Metal Patti (Pkg 10)": "??",
      "2808A: 1/2 Pole MCB Silver Foil with Metal Box": "??",
      "2809A: 3/4 Pole MCB Silver Foil with Metal Box": "??"
    },
    variantImages: {
      "2808: 1/2 Pole MCB Box with Metal Patti (Pkg 10)": "product-images/aroma-db-enclosure-2808.webp",
      "2809: 3/4 Pole MCB Box with Metal Patti (Pkg 10)": "product-images/aroma-db-enclosure-2809.webp",
      "2808A: 1/2 Pole MCB Silver Foil with Metal Box": "product-images/aroma-db-silverfoil-2808a.webp",
      "2809A: 3/4 Pole MCB Silver Foil with Metal Box": "product-images/aroma-db-silverfoil-2808a.webp"
    }
  },
  {
    id: "aroma-ac-metal-box-mcb-metal-boxes",
    name: "Aroma Plus AC Metal Box & Sheet Metal MCB Boxes",
    brand: "Aroma plus",
    category: "accesories",
    price: "??",
    originalPrice: "??",
    rating: 5.0,
    reviews: 40,
    badge: "AERO+ Series",
    isBestSeller: true,
    description: "Aroma Plus Industrial Heavy-Gauge Metal AC Box with 3-Pin Socket & Plug, along with Powder-Coated Sheet Metal 1/2/3/4 Way MCB Boxes.",
    features: [
      "Heavy-Gauge Powder-Coated Sheet Steel Enclosure",
      "AC Metal Box equipped with heavy-duty round socket and protective cover cap",
      "Standard DIN Rail mounting inside metal MCB box",
      "Superior corrosion resistance and fireproof protection"
    ],
    specifications: {
      Brand: "Aroma Plus",
      Series: "Metal Box Series",
      Material: "Heavy-Duty Sheet Metal",
      Packaging: "1 Unit / Box"
    },
    images: [
      "product-images/aroma-acmetal-2810.webp",
      "product-images/aroma-mcbmetal-2812.webp"
    ],
    subVariantPrices: {
      "2810: AC Metal Box with 3 Pin Top & Socket": "??",
      "2811: 1 Way MCB Metal Box": "??",
      "2812: 2 Way MCB Metal Box": "??",
      "2813: 3 Way MCB Metal Box": "??",
      "2814: 4 Way MCB Metal Box": "??"
    },
    variantImages: {
      "2810: AC Metal Box with 3 Pin Top & Socket": "product-images/aroma-acmetal-2810.webp",
      "2811: 1 Way MCB Metal Box": "product-images/aroma-mcbmetal-2812.webp",
      "2812: 2 Way MCB Metal Box": "product-images/aroma-mcbmetal-2812.webp",
      "2813: 3 Way MCB Metal Box": "product-images/aroma-mcbmetal-2812.webp",
      "2814: 4 Way MCB Metal Box": "product-images/aroma-mcbmetal-2812.webp"
    }
  },
  {
    id: "aroma-spn-mcb-distribution-board-single-door",
    name: "Aroma Plus SPN MCB Distribution Board (Single Door)",
    brand: "Aroma plus",
    category: "accesories",
    price: "??",
    originalPrice: "??",
    rating: 5.0,
    reviews: 38,
    badge: "AERO+ Series",
    isBestSeller: true,
    description: "Aroma Plus Single Door SPN MCB Distribution Board manufactured from deep drawn CRCA sheet steel with epoxy powder coating for residential and light commercial circuit distribution.",
    features: [
      "Single Door Design with Transparent / Solid Inspection Opening",
      "Corrosion Resistant Gloss Powder Coating",
      "Standard Busbar with insulated neutral link & earth terminals",
      "Available from 4 Way up to 16 Way configurations"
    ],
    specifications: {
      Brand: "Aroma Plus",
      Series: "SPN DB (Single Door)",
      Material: "CRCA Sheet Steel / Epoxy Coated",
      Packaging: "1 Unit / Box"
    },
    images: [
      "product-images/aroma-spn-singledoor-2815.webp",
      "product-images/aroma-spn-singledoor-2818.webp"
    ],
    subVariantPrices: {
      "2815: 4 Way SPN Single Door DB": "??",
      "2816: 6 Way SPN Single Door DB": "??",
      "2817: 8 Way SPN Single Door DB": "??",
      "2818: 10 Way SPN Single Door DB": "??",
      "2819: 12 Way SPN Single Door DB": "??",
      "2820: 16 Way SPN Single Door DB": "??"
    },
    variantImages: {
      "2815: 4 Way SPN Single Door DB": "product-images/aroma-spn-singledoor-2815.webp",
      "2816: 6 Way SPN Single Door DB": "product-images/aroma-spn-singledoor-2815.webp",
      "2817: 8 Way SPN Single Door DB": "product-images/aroma-spn-singledoor-2818.webp",
      "2818: 10 Way SPN Single Door DB": "product-images/aroma-spn-singledoor-2818.webp",
      "2819: 12 Way SPN Single Door DB": "product-images/aroma-spn-singledoor-2818.webp",
      "2820: 16 Way SPN Single Door DB": "product-images/aroma-spn-singledoor-2818.webp"
    }
  },
  {
    id: "aroma-spn-mcb-distribution-board-double-door",
    name: "Aroma Plus SPN MCB Distribution Board (Double Door)",
    brand: "Aroma plus",
    category: "accesories",
    price: "??",
    originalPrice: "??",
    rating: 5.0,
    reviews: 43,
    badge: "AERO+ Series",
    isBestSeller: true,
    description: "Aroma Plus Premium Double Door SPN MCB Distribution Board featuring a full protective outer door with ergonomic handle latch and sleek dark grey side accents for premium interior aesthetics.",
    features: [
      "Double Door Protection for IP42 / IP43 dust and safety shielding",
      "Elegant Two-Tone Finish with Charcoal Grey Side Trims",
      "Detachable Gland Plates and Removable Chassis for easy wiring",
      "Available in 4 Way, 6 Way, 8 Way, 10 Way, 12 Way, and 16 Way models"
    ],
    specifications: {
      Brand: "Aroma Plus",
      Series: "SPN DB (Double Door)",
      Material: "Heavy CRCA Sheet Steel & Aesthetic Trim",
      Packaging: "1 Unit / Box"
    },
    images: [
      "product-images/aroma-spn-doubledoor-2821.webp",
      "product-images/aroma-spn-doubledoor-2823.webp"
    ],
    subVariantPrices: {
      "2821: 4 Way SPN Double Door DB": "??",
      "2822: 6 Way SPN Double Door DB": "??",
      "2823: 8 Way SPN Double Door DB": "??",
      "2824: 10 Way SPN Double Door DB": "??",
      "2825: 12 Way SPN Double Door DB": "??",
      "2826: 16 Way SPN Double Door DB": "??"
    },
    variantImages: {
      "2821: 4 Way SPN Double Door DB": "product-images/aroma-spn-doubledoor-2821.webp",
      "2822: 6 Way SPN Double Door DB": "product-images/aroma-spn-doubledoor-2821.webp",
      "2823: 8 Way SPN Double Door DB": "product-images/aroma-spn-doubledoor-2823.webp",
      "2824: 10 Way SPN Double Door DB": "product-images/aroma-spn-doubledoor-2823.webp",
      "2825: 12 Way SPN Double Door DB": "product-images/aroma-spn-doubledoor-2823.webp",
      "2826: 16 Way SPN Double Door DB": "product-images/aroma-spn-doubledoor-2823.webp"
    }
  }
];

const newIds = new Set(newPage40Products.map(p => p.id));
const filteredExisting = allProducts.filter(p => !newIds.has(p.id));
const updatedProducts = [...newPage40Products, ...filteredExisting];
console.log('Updated total products count:', updatedProducts.length);

const arrayStr = 'const originalProducts = ' + JSON.stringify(updatedProducts, null, 4) + ';';
const updatedContent = content.replace(arrayMatch[0], arrayStr);

fs.writeFileSync(productsJsPath, updatedContent, 'utf8');
console.log('Successfully written updated products to js/data/products.js');
