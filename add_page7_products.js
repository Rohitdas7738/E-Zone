const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'js/data/products.js');
let fileContent = fs.readFileSync(filePath, 'utf8');

const arrayMatch = fileContent.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
if (!arrayMatch) {
  console.error('Could not find originalProducts array');
  process.exit(1);
}

const prods = eval(arrayMatch[1]);
console.log('Current total products:', prods.length);

const page7Products = [
  // --- SECTION 1: SUPPORT MODULES (1M) ---
  {
    id: "aroma-a1133-blank-plate-1m",
    name: "Aroma Plus [A1133] Blank Plate Module (1M)",
    code: "A1133",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 12,
    originalPrice: 16,
    discountPercent: 25,
    emoji: "⬜",
    spec: "1 Module (1M) Blank dummy plate for modular grid plates • Packaging: 50 pcs • MRP: ₹16.00",
    images: ["product-images/aroma-a1133.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Blank Plate Module",
      "Module": "1 Module (1M)",
      "Material": "Polycarbonate",
      "Packaging": "50 pcs"
    }
  },
  {
    id: "aroma-a1134-neon-indicator-rectangular-1m",
    name: "Aroma Plus [A1134] 6A Neon Indicator Rectangular (1M)",
    code: "A1134",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 42,
    originalPrice: 56,
    discountPercent: 25,
    emoji: "🔴",
    spec: "6 Amp. Rectangular Red Neon Power Indicator module (1M) • High visibility glow • Packaging: 20 pcs • MRP: ₹56.00",
    images: ["product-images/aroma-a1134.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Neon Indicator (Rectangular)",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Color": "Red",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1134a-neon-indicator-circular-1m",
    name: "Aroma Plus [A1134A] 6A Neon Indicator Circular Bullseye (1M)",
    code: "A1134A",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 45,
    originalPrice: 60,
    discountPercent: 25,
    emoji: "⭕",
    spec: "6 Amp. Circular Bullseye Red Neon Power Indicator module (1M) • Packaging: 20 pcs • MRP: ₹60.00",
    images: ["product-images/aroma-a1134a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Neon Indicator (Circular)",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Color": "Red",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1135-tv-antenna-socket-1m",
    name: "Aroma Plus [A1135] T.V. Antenna Coaxial Socket (1M)",
    code: "A1135",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 46.5,
    originalPrice: 62,
    discountPercent: 25,
    emoji: "📺",
    spec: "T. V. Coaxial antenna socket module (1M) • High frequency female connector • Packaging: 20 pcs • MRP: ₹62.00",
    images: ["product-images/aroma-a1135.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "TV Antenna Socket",
      "Module": "1 Module (1M)",
      "Impedance": "75 Ohm",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1136-2line-tel-jack-shutter-1m",
    name: "Aroma Plus [A1136] 2 Line Tel. Jack with Shutter (1M)",
    code: "A1136",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 54,
    originalPrice: 72,
    discountPercent: 25,
    emoji: "📞",
    spec: "2 Line RJ11 telephone jack module with protective dust shutter (1M) • Packaging: 20 pcs • MRP: ₹72.00",
    images: ["product-images/aroma-a1136.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "RJ11 Telephone Jack",
      "Lines": "2 Line",
      "Shutter": "Dust Protective Shutter",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1138a-usb-charger-socket-1m",
    name: "Aroma Plus [A1138A] High Speed USB Charger Socket (1M)",
    code: "A1138A",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 390,
    originalPrice: 520,
    discountPercent: 25,
    emoji: "🔋",
    spec: "Fast charging USB power socket module (1M) with LED power indicator • 5V DC output • Packaging: 10 pcs • MRP: ₹520.00",
    images: ["product-images/aroma-a1138a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Modular USB Charger Socket",
      "Input": "240V AC",
      "Output": "5V DC",
      "Module": "1 Module (1M)",
      "Indicator": "Red LED",
      "Packaging": "10 pcs"
    }
  },

  // --- SECTION 2: SUPPORT MODULES / BELL & BUZZER (2M) ---
  {
    id: "aroma-a1139-10-16a-kit-kat-fuse-1m",
    name: "Aroma Plus [A1139] 10A / 16A Kit Kat Fuse Module (1M)",
    code: "A1139",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 78.75,
    originalPrice: 105,
    discountPercent: 25,
    emoji: "⚡",
    spec: "10A / 16A Rewirable modular kit kat fuse unit (1M) • Heavy brass terminals • Packaging: 10 pcs • MRP: ₹105.00",
    images: ["product-images/aroma-a1139.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Modular Kit Kat Fuse",
      "Current Rating": "10A / 16A",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1141-6a-uni-ss-combined-shutter-indicator-2m",
    name: "Aroma Plus [A1141] 6A Universal S.S. Combined Socket with Switch, Shutter & Indicator (2M)",
    code: "A1141",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 120,
    originalPrice: 160,
    discountPercent: 25,
    emoji: "🔌",
    spec: "6 Amp Universal Switch & Socket Combined (S.S.) with safety shutter & ON/OFF indicators (2M) • Packaging: 10 pcs • MRP: ₹160.00",
    images: ["product-images/aroma-a1141.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Switch Socket Combined (2M)",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Safety Shutter": "Yes",
      "Indicator": "Green/Red Buttons",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1142-electronic-buzzer-2m",
    name: "Aroma Plus [A1142] Electronic Buzzer (2M)",
    code: "A1142",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 135,
    originalPrice: 180,
    discountPercent: 25,
    emoji: "🔊",
    spec: "Loud acoustic electronic buzzer module (2M) • Slotted acoustic grille • Packaging: 10 pcs • MRP: ₹180.00",
    images: ["product-images/aroma-a1142.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Electronic Buzzer",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Sound": "High Frequency Buzzer",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1143-bulbul-bell-2m",
    name: "Aroma Plus [A1143] Bulbul Bell (2M)",
    code: "A1143",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 135,
    originalPrice: 180,
    discountPercent: 25,
    emoji: "🔔",
    spec: "Melodious Bulbul chime door bell module (2M) • Acoustic wave grille • Packaging: 10 pcs • MRP: ₹180.00",
    images: ["product-images/aroma-a1143.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Bulbul Door Bell",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Sound": "Melodious Chime",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1144-night-lamp-high-glow-led-2m",
    name: "Aroma Plus [A1144] Night Lamp with High Glow LED (2M)",
    code: "A1144",
    brand: "Aroma plus",
    category: "lightings",
    price: 127.5,
    originalPrice: 170,
    discountPercent: 25,
    emoji: "💡",
    spec: "Soothing blue dome night lamp with high glow energy efficient LED (2M) • Packaging: 10 pcs • MRP: ₹170.00",
    images: ["product-images/aroma-a1144.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Modular Night Lamp",
      "Lighting": "High Glow Blue LED Dome",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },

  // --- SECTION 3: COMMUNICATION PRODUCT / TINY TRIP MCB ---
  {
    id: "aroma-a1145-tiny-rj45-modem-jack-1m",
    name: "Aroma Plus [A1145] Tiny RJ45 Modem / Computer Jack (1M)",
    code: "A1145",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 105,
    originalPrice: 140,
    discountPercent: 25,
    emoji: "🌐",
    spec: "High speed RJ45 Ethernet modem/LAN computer jack module (1M) with shutter • Cat6 compliant • Packaging: 20 pcs • MRP: ₹140.00",
    images: ["product-images/aroma-a1145.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "RJ45 Modem/LAN Jack",
      "Category": "Cat6",
      "Module": "1 Module (1M)",
      "Shutter": "Yes",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1147-motor-starter-switch-25-32a-2m",
    name: "Aroma Plus [A1147] Motor Starter Switch 25A / 32A (2M)",
    code: "A1147",
    brand: "Aroma plus",
    category: "switches",
    price: 262.5,
    originalPrice: 350,
    discountPercent: 25,
    emoji: "⚙️",
    spec: "25A / 32A Single Phase Motor Starter switch with push button control (2M) • For water pumps & motors • Packaging: 10 pcs • MRP: ₹350.00",
    images: ["product-images/aroma-a1147.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Single Phase Motor Starter",
      "Rating": "25A / 32A",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Controls": "Push OFF (Red) / Push ON (Green)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1148-single-pole-tiny-trip-mcb-1m",
    name: "Aroma Plus [A1148] Single Pole Tiny Trip MCB (6A - 32A) (1M)",
    code: "A1148",
    brand: "Aroma plus",
    category: "switches",
    price: 138.75,
    originalPrice: 185,
    discountPercent: 25,
    emoji: "🛡️",
    spec: "Single Pole (SP) Tiny Trip Mini MCB modular switch (1M) • Available in 6A, 10A, 16A, 20A, 25A, 32A • Packaging: 10 pcs • MRP: ₹185.00",
    images: ["product-images/aroma-a1148.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Single Pole Tiny Trip MCB",
      "Ratings": "6A / 10A / 16A / 20A / 25A / 32A",
      "Pole": "Single Pole (1P)",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1149-double-pole-tiny-trip-mcb-2m",
    name: "Aroma Plus [A1149] Double Pole Tiny Trip MCB (6A - 32A) (2M)",
    code: "A1149",
    brand: "Aroma plus",
    category: "switches",
    price: 307.5,
    originalPrice: 410,
    discountPercent: 25,
    emoji: "🛡️",
    spec: "Double Pole (DP) Tiny Trip Mini MCB modular switch (2M) • Available in 6A, 10A, 16A, 20A, 25A, 32A • Packaging: 10 pcs • MRP: ₹410.00",
    images: ["product-images/aroma-a1149.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Double Pole Tiny Trip MCB",
      "Ratings": "6A / 10A / 16A / 20A / 25A / 32A",
      "Pole": "Double Pole (2P)",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },

  // --- SECTION 4: ISOLATOR / LED FOOT LIGHT ---
  {
    id: "aroma-a1149a-40a-double-pole-isolator-2m",
    name: "Aroma Plus [A1149A] 40A Double Pole Isolator Switch (2M)",
    code: "A1149A",
    brand: "Aroma plus",
    category: "switches",
    price: 232.5,
    originalPrice: 310,
    discountPercent: 25,
    emoji: "⚡",
    spec: "40 Amp. Heavy Duty Double Pole (DP) Isolator switch (2M) • 240/415V AC • Packaging: 10 pcs • MRP: ₹310.00",
    images: ["product-images/aroma-a1149a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Double Pole Isolator",
      "Current Rating": "40 Amp",
      "Voltage": "240V / 415V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1152-2m-led-foot-light",
    name: "Aroma Plus [A1152] 2M LED Foot Light",
    code: "A1152",
    brand: "Aroma plus",
    category: "lightings",
    price: 112.5,
    originalPrice: 150,
    discountPercent: 25,
    emoji: "💡",
    spec: "2 Module (2M) Architectural warm glow 3-LED step & foot light • Packaging: 10 pcs • MRP: ₹150.00",
    images: ["product-images/aroma-a1152.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Step / Foot Light",
      "Module": "2 Module (2M)",
      "Lighting": "3 LED Downlight Array",
      "Voltage": "240V AC",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1153-3m-led-foot-light",
    name: "Aroma Plus [A1153] 3M LED Foot Light",
    code: "A1153",
    brand: "Aroma plus",
    category: "lightings",
    price: 153,
    originalPrice: 204,
    discountPercent: 25,
    emoji: "💡",
    spec: "3 Module (3M) Architectural 3-LED step & foot light • Packaging: 10 pcs • MRP: ₹204.00",
    images: ["product-images/aroma-a1153.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Step / Foot Light",
      "Module": "3 Module (3M)",
      "Lighting": "3 LED Downlight Array",
      "Voltage": "240V AC",
      "Packaging": "10 pcs"
    }
  },

  // --- SECTION 5: LED FOOT LIGHT ---
  {
    id: "aroma-a1157-4m-curved-hood-led-foot-light",
    name: "Aroma Plus [A1157] 4M Curved Hood LED Foot Light",
    code: "A1157",
    brand: "Aroma plus",
    category: "lightings",
    price: 262.5,
    originalPrice: 350,
    discountPercent: 25,
    emoji: "💡",
    spec: "4 Module (4M) Designer Curved Hood Architectural LED foot light • Glare-free downward illumination • Packaging: 10 pcs • MRP: ₹350.00",
    images: ["product-images/aroma-a1157.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Designer Curved Hood Foot Light",
      "Module": "4 Module (4M)",
      "Voltage": "240V AC",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1158-3m-designer-led-foot-light",
    name: "Aroma Plus [A1158] 3M Designer LED Foot Light",
    code: "A1158",
    brand: "Aroma plus",
    category: "lightings",
    price: 255,
    originalPrice: 340,
    discountPercent: 25,
    emoji: "💡",
    spec: "3 Module (3M) Designer Hood Architectural LED foot light • Packaging: 10 pcs • MRP: ₹340.00",
    images: ["product-images/aroma-a1158.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Designer Foot Light",
      "Module": "3 Module (3M)",
      "Voltage": "240V AC",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1159-4m-louver-grille-led-foot-light",
    name: "Aroma Plus [A1159] 4M Louver Grille LED Foot Light",
    code: "A1159",
    brand: "Aroma plus",
    category: "lightings",
    price: 264,
    originalPrice: 352,
    discountPercent: 25,
    emoji: "💡",
    spec: "4 Module (4M) Premium Louver Grille Step & Foot Light with glass reflector • Packaging: 10 pcs • MRP: ₹352.00",
    images: ["product-images/aroma-a1159.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Louver Grille Foot Light",
      "Module": "4 Module (4M)",
      "Voltage": "240V AC",
      "Packaging": "10 pcs"
    }
  },

  // --- SECTION 6: MODULAR LAMP HOLDER ---
  {
    id: "aroma-a1160-baby-angle-lamp-holder",
    name: "Aroma Plus [A1160] Baby Angle Modular Lamp Holder",
    code: "A1160",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 37.5,
    originalPrice: 50,
    discountPercent: 25,
    emoji: "💡",
    spec: "Compact modular Baby Angle lamp holder with heavy brass screw ring • Packaging: 10 pcs • MRP: ₹50.00",
    images: ["product-images/aroma-a1160.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Baby Angle Lamp Holder",
      "Cap": "B22 Brass Screw Collar",
      "Voltage": "240V AC",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1161-baby-batten-lamp-holder",
    name: "Aroma Plus [A1161] Baby Batten Modular Lamp Holder",
    code: "A1161",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 37.5,
    originalPrice: 50,
    discountPercent: 25,
    emoji: "💡",
    spec: "Compact modular Baby Batten lamp holder with heavy brass screw ring • Packaging: 10 pcs • MRP: ₹50.00",
    images: ["product-images/aroma-a1161.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Baby Batten Lamp Holder",
      "Cap": "B22 Brass Screw Collar",
      "Voltage": "240V AC",
      "Packaging": "10 pcs"
    }
  }
];

// Add standalone products
let addedCount = 0;
for (const p of page7Products) {
  const existingIdx = prods.findIndex(x => x.id === p.id || x.code === p.code);
  if (existingIdx === -1) {
    prods.unshift(p);
    addedCount++;
  } else {
    prods[existingIdx] = Object.assign({}, prods[existingIdx], p);
  }
}
console.log(`Added ${addedCount} standalone Page 07 products`);

// Update bundle cards
const bSupport1M = prods.find(x => x.id === 'aroma-support-modules');
if (bSupport1M) {
  bSupport1M.price = 12;
  bSupport1M.originalPrice = 16;
  bSupport1M.discountPercent = 25;
  bSupport1M.subVariantPrices = {
    "A1133: Blank Plate 1M": 12,
    "A1134: 6 Amp. Neon Indicator 1M": 42,
    "A1134A: 6 Amp. Neon Indicator 1M": 45,
    "A1135: T. V. Antenna Socket 1M": 46.5,
    "A1136: 2 Line Tel. Jack With Shutter 1M": 54,
    "A1138A: USB Charger Socket": 390
  };
  bSupport1M.variantImages = {
    "A1133: Blank Plate 1M": "product-images/aroma-a1133.webp",
    "A1134: 6 Amp. Neon Indicator 1M": "product-images/aroma-a1134.webp",
    "A1134A: 6 Amp. Neon Indicator 1M": "product-images/aroma-a1134a.webp",
    "A1135: T. V. Antenna Socket 1M": "product-images/aroma-a1135.webp",
    "A1136: 2 Line Tel. Jack With Shutter 1M": "product-images/aroma-a1136.webp",
    "A1138A: USB Charger Socket": "product-images/aroma-a1138a.webp"
  };
}

const bSupport2M = prods.find(x => x.id === 'aroma-support-modules-2m');
if (bSupport2M) {
  bSupport2M.price = 78.75;
  bSupport2M.originalPrice = 105;
  bSupport2M.discountPercent = 25;
  bSupport2M.subVariantPrices = {
    "A1139: 10A./16A. Kit Kat Fuse": 78.75,
    "A1141: 6 Amp. Uni. S. S. Combined With Safety Shutter & Indicator": 120,
    "A1142: Electronic Buzzer": 135,
    "A1143: Bulbul Bell": 135,
    "A1144: Night Lamp With High Glow LED": 127.5
  };
  bSupport2M.variantImages = {
    "A1139: 10A./16A. Kit Kat Fuse": "product-images/aroma-a1139.webp",
    "A1141: 6 Amp. Uni. S. S. Combined With Safety Shutter & Indicator": "product-images/aroma-a1141.webp",
    "A1142: Electronic Buzzer": "product-images/aroma-a1142.webp",
    "A1143: Bulbul Bell": "product-images/aroma-a1143.webp",
    "A1144: Night Lamp With High Glow LED": "product-images/aroma-a1144.webp"
  };
}

const bProtection = prods.find(x => x.id === 'aroma-protection-devices');
if (bProtection) {
  bProtection.price = 105;
  bProtection.originalPrice = 140;
  bProtection.discountPercent = 25;
  bProtection.subVariantPrices = {
    "A1145: Tiny RJ45 Modem Jack": 105,
    "A1147: Motor Starter Switch (25A./32A.)": 262.5,
    "A1148: Single Pole Tiny Trip MCB (6A - 32A)": 138.75,
    "A1149: Double Pole Tiny Trip MCB (6A - 32A)": 307.5
  };
  bProtection.variantImages = {
    "A1145: Tiny RJ45 Modem Jack": "product-images/aroma-a1145.webp",
    "A1147: Motor Starter Switch (25A./32A.)": "product-images/aroma-a1147.webp",
    "A1148: Single Pole Tiny Trip MCB (6A - 32A)": "product-images/aroma-a1148.webp",
    "A1149: Double Pole Tiny Trip MCB (6A - 32A)": "product-images/aroma-a1149.webp"
  };
}

const bIsolator = prods.find(x => x.id === 'aroma-isolator-foot-light');
if (bIsolator) {
  bIsolator.price = 112.5;
  bIsolator.originalPrice = 150;
  bIsolator.discountPercent = 25;
  bIsolator.subVariantPrices = {
    "A1149A: 40A. Double Pole Isolator": 232.5,
    "A1152: 2M. LED Foot Light": 112.5,
    "A1153: 3M. LED Foot Light": 153
  };
  bIsolator.variantImages = {
    "A1149A: 40A. Double Pole Isolator": "product-images/aroma-a1149a.webp",
    "A1152: 2M. LED Foot Light": "product-images/aroma-a1152.webp",
    "A1153: 3M. LED Foot Light": "product-images/aroma-a1153.webp"
  };
}

const bDesignerFoot = prods.find(x => x.id === 'aroma-designer-foot-light');
if (bDesignerFoot) {
  bDesignerFoot.price = 255;
  bDesignerFoot.originalPrice = 340;
  bDesignerFoot.discountPercent = 25;
  bDesignerFoot.subVariantPrices = {
    "A1157: 4M. LED Foot Light (Curved Hood)": 262.5,
    "A1158: 3M. LED Foot Light": 255,
    "A1159: 4M. LED Foot Light (Louver Grille)": 264
  };
  bDesignerFoot.variantImages = {
    "A1157: 4M. LED Foot Light (Curved Hood)": "product-images/aroma-a1157.webp",
    "A1158: 3M. LED Foot Light": "product-images/aroma-a1158.webp",
    "A1159: 4M. LED Foot Light (Louver Grille)": "product-images/aroma-a1159.webp"
  };
}

const bHolder = prods.find(x => x.id === 'aroma-modular-lamp-holder');
if (bHolder) {
  bHolder.price = 37.5;
  bHolder.originalPrice = 50;
  bHolder.discountPercent = 25;
  bHolder.subVariantPrices = {
    "A1160: Baby Angle Holder": 37.5,
    "A1161: Baby Batten Holder": 37.5
  };
  bHolder.variantImages = {
    "A1160: Baby Angle Holder": "product-images/aroma-a1160.webp",
    "A1161: Baby Batten Holder": "product-images/aroma-a1161.webp"
  };
}

// Write back to js/data/products.js
const newArrayString = JSON.stringify(prods, null, 4);
const newContent = fileContent.replace(
  /const\s+originalProducts\s*=\s*\[[\s\S]*?\n\s*\];/,
  `const originalProducts = ${newArrayString};`
);

fs.writeFileSync(filePath, newContent, 'utf8');
console.log('Successfully updated js/data/products.js! Total products now:', prods.length);
