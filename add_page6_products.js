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

const page6Products = [
  // --- SECTION 1: SPARKLE 10A. SWITCHES 2M ---
  {
    id: "aroma-a1117-10a-1way-2m",
    name: "Aroma Plus Sparkle [A1117] 10A 1 Way Modular Switch (2M)",
    code: "A1117",
    brand: "Aroma plus",
    category: "switches",
    price: 58.5,
    originalPrice: 78,
    discountPercent: 25,
    emoji: "🔘",
    spec: "10 Amp. 1 Way Sparkle 2M modular switch • Packaging: 10 pcs • IS:3854 ISI Certified • MRP: ₹78.00",
    images: ["product-images/aroma-a1117.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Sparkle Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1118-10a-bellpush-indicator-2m",
    name: "Aroma Plus Sparkle [A1118] 10A Bell Push Switch with Indicator (2M)",
    code: "A1118",
    brand: "Aroma plus",
    category: "switches",
    price: 71.25,
    originalPrice: 95,
    discountPercent: 25,
    emoji: "🔔",
    spec: "10 Amp. Bell Push switch with illuminated indicator (2M) • Packaging: 10 pcs • MRP: ₹95.00",
    images: ["product-images/aroma-a1118.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Sparkle Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Indicator": "Yes (Illuminated)",
      "Packaging": "10 pcs"
    }
  },

  // --- SECTION 2: SPARKLE 20A. SWITCHES 2M ---
  {
    id: "aroma-a1119-20a-1way-2m",
    name: "Aroma Plus Sparkle [A1119] 20A 1 Way Modular Switch (2M)",
    code: "A1119",
    brand: "Aroma plus",
    category: "switches",
    price: 71.25,
    originalPrice: 95,
    discountPercent: 25,
    emoji: "🔘",
    spec: "20 Amp. Heavy-duty 1 Way Sparkle 2M modular switch • Packaging: 10 pcs • IS:3854 ISI Certified • MRP: ₹95.00",
    images: ["product-images/aroma-a1119.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Sparkle Series",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1120-20a-2way-2m",
    name: "Aroma Plus Sparkle [A1120] 20A 2 Way Modular Switch (2M)",
    code: "A1120",
    brand: "Aroma plus",
    category: "switches",
    price: 86.25,
    originalPrice: 115,
    discountPercent: 25,
    emoji: "🔘",
    spec: "20 Amp. Heavy-duty 2 Way Sparkle 2M modular switch • Packaging: 10 pcs • IS:3854 ISI Certified • MRP: ₹115.00",
    images: ["product-images/aroma-a1120.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Sparkle Series",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1121-20a-1way-indicator-2m",
    name: "Aroma Plus Sparkle [A1121] 20A 1 Way Modular Switch with Indicator (2M)",
    code: "A1121",
    brand: "Aroma plus",
    category: "switches",
    price: 78.75,
    originalPrice: 105,
    discountPercent: 25,
    emoji: "🔘",
    spec: "20 Amp. 1 Way Sparkle 2M switch with luminous indicator • Packaging: 10 pcs • MRP: ₹105.00",
    images: ["product-images/aroma-a1121.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Sparkle Series",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Indicator": "Yes (Luminous)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1122-32a-dp-indicator-2m",
    name: "Aroma Plus Sparkle [A1122] 32A D.P. Modular Switch with Indicator (2M)",
    code: "A1122",
    brand: "Aroma plus",
    category: "switches",
    price: 153.75,
    originalPrice: 205,
    discountPercent: 25,
    emoji: "⚡",
    spec: "32 Amp. Heavy Duty Double Pole (D.P.) switch with indicator (2M) • Packaging: 10 pcs • MRP: ₹205.00",
    images: ["product-images/aroma-a1122.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Sparkle Series",
      "Current Rating": "32 Amp",
      "Pole Type": "Double Pole (D.P.)",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Indicator": "Yes",
      "Packaging": "10 pcs"
    }
  },

  // --- SECTION 3: 6A. SOCKETS ---
  {
    id: "aroma-a1123-fr-2pin-socket-1m",
    name: "Aroma Plus [A1123] 6A F/R 2 Pin Modular Socket (1M)",
    code: "A1123",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 39,
    originalPrice: 52,
    discountPercent: 25,
    emoji: "🔌",
    spec: "6 Amp F/R 2 Pin modular socket (1M) • Heavy brass terminals • Packaging: 20 pcs • MRP: ₹52.00",
    images: ["product-images/aroma-a1123.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "F/R 2 Pin Socket",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1123a-2pin-socket-1m",
    name: "Aroma Plus [A1123A] 6A 2 Pin Modular Socket (1M)",
    code: "A1123A",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 39,
    originalPrice: 52,
    discountPercent: 25,
    emoji: "🔌",
    spec: "6 Amp 2 Pin modular socket (1M) • Pure virgin polycarbonate • Packaging: 20 pcs • MRP: ₹52.00",
    images: ["product-images/aroma-a1123a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "2 Pin Socket",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1124a-3pin-socket-2m",
    name: "Aroma Plus [A1124A] 6A 3 Pin Modular Socket (2M)",
    code: "A1124A",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 40.5,
    originalPrice: 54,
    discountPercent: 25,
    emoji: "🔌",
    spec: "6 Amp 3 Pin round-pin modular socket (2M) • IS:1293 ISI Certified • Packaging: 10 pcs • MRP: ₹54.00",
    images: ["product-images/aroma-a1124a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "3 Pin Socket",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Standard": "IS:1293 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1125-multi-socket-safety-shutter-2m",
    name: "Aroma Plus [A1125] 6A Multi Socket with Safety Shutter (2M)",
    code: "A1125",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 75,
    originalPrice: 100,
    discountPercent: 25,
    emoji: "🔌",
    spec: "6 Amp Multi Socket with child safety shutter (2M) • Universal pin compatibility • Packaging: 10 pcs • MRP: ₹100.00",
    images: ["product-images/aroma-a1125.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Multi Socket with Shutter",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Safety Shutter": "Yes (Child Safe)",
      "Packaging": "10 pcs"
    }
  },

  // --- SECTION 4: 6&16A./25A. SOCKETS ---
  {
    id: "aroma-a1126-6-16a-uni-socket-shutter-2m",
    name: "Aroma Plus [A1126] 6 & 16A Universal Socket with Safety Shutter (2M)",
    code: "A1126",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 87,
    originalPrice: 116,
    discountPercent: 25,
    emoji: "🔌",
    spec: "6 & 16 Amp Universal Socket with child safety shutter (2M) • IS:1293 ISI Certified • Packaging: 10 pcs • MRP: ₹116.00",
    images: ["product-images/aroma-a1126.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "6A / 16A Combined Universal Socket",
      "Current Rating": "6A & 16A",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Standard": "IS:1293 ISI Certified",
      "Safety Shutter": "Yes",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1127-10-25a-heavy-duty-socket-shutter-2m",
    name: "Aroma Plus [A1127] 10 & 25A Universal Heavy-Duty Socket with Safety Shutter (2M)",
    code: "A1127",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 97.5,
    originalPrice: 130,
    discountPercent: 25,
    emoji: "🔌",
    spec: "10 & 25 Amp Heavy-Duty Universal power socket with safety shutter (2M) • For geysers, ACs & appliances • Packaging: 10 pcs • MRP: ₹130.00",
    images: ["product-images/aroma-a1127.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "10A / 25A Heavy-Duty Universal Socket",
      "Current Rating": "10A & 25A",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Safety Shutter": "Yes",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1127a-6-16a-universal-socket-2m",
    name: "Aroma Plus [A1127A] 6 & 16A Universal Socket (2M)",
    code: "A1127A",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 97.5,
    originalPrice: 130,
    discountPercent: 25,
    emoji: "🔌",
    spec: "6 & 16 Amp Universal 5-Pin socket (2M) • IS:1293 ISI Certified • Packaging: 10 pcs • MRP: ₹130.00",
    images: ["product-images/aroma-a1127a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "6A / 16A Universal Socket",
      "Current Rating": "6A & 16A",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Standard": "IS:1293 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1128-13a-intel-socket-2m",
    name: "Aroma Plus [A1128] 13A International Intel Socket (2M)",
    code: "A1128",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 105,
    originalPrice: 140,
    discountPercent: 25,
    emoji: "🔌",
    spec: "13 Amp International Intel flat 3-pin UK socket (2M) • Fits laptops & international adapters • Packaging: 10 pcs • MRP: ₹140.00",
    images: ["product-images/aroma-a1128.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "13A International Intel Socket",
      "Current Rating": "13 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },

  // --- SECTION 5: DIMMER / FAN REGULATORS ---
  {
    id: "aroma-a1129-mini-dimmer-450w-1m",
    name: "Aroma Plus [A1129] Mini Dimmer 450 Watts (1M)",
    code: "A1129",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 123.75,
    originalPrice: 165,
    discountPercent: 25,
    emoji: "🎛️",
    spec: "450 Watts Mini rotary dimmer (1M) • Smooth stepless light control • Packaging: 10 pcs • MRP: ₹165.00",
    images: ["product-images/aroma-a1129.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Mini Light Dimmer",
      "Power Rating": "450 Watts",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1130-4step-fan-regulator-1m",
    name: "Aroma Plus [A1130] 4 Step Fan Regulator (1M)",
    code: "A1130",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 183.75,
    originalPrice: 245,
    discountPercent: 25,
    emoji: "🌀",
    spec: "4 Step Hum-Free rotary fan regulator (1M) • 360° click rotation • Packaging: 10 pcs • MRP: ₹245.00",
    images: ["product-images/aroma-a1130.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "4-Step Fan Speed Controller",
      "Steps": "4 Speed Steps + OFF",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1131-medium-dimmer-650w-2m",
    name: "Aroma Plus [A1131] Medium Dimmer 650 Watts (2M)",
    code: "A1131",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 138.75,
    originalPrice: 185,
    discountPercent: 25,
    emoji: "🎛️",
    spec: "650 Watts Medium rotary dimmer (2M) • Heavy duty electronic illumination control • Packaging: 10 pcs • MRP: ₹185.00",
    images: ["product-images/aroma-a1131.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "Medium Light Dimmer",
      "Power Rating": "650 Watts",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1132-5step-fan-regulator-2m",
    name: "Aroma Plus [A1132] 5 Step Fan Regulator (2M)",
    code: "A1132",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 191.25,
    originalPrice: 255,
    discountPercent: 25,
    emoji: "🌀",
    spec: "5 Step Hum-Free luxury rotary fan regulator (2M) • Smooth step clicks • Packaging: 10 pcs • MRP: ₹255.00",
    images: ["product-images/aroma-a1132.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Type": "5-Step Fan Speed Controller",
      "Steps": "5 Speed Steps + OFF",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },

  // --- SECTION 6: GOLD DIMMER / FAN REGULATORS ---
  {
    id: "aroma-a1129a-gold-mini-dimmer-450w-1m",
    name: "Aroma Plus Gold [A1129A] Mini Dimmer 450 Watts (1M)",
    code: "A1129A",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 131.25,
    originalPrice: 175,
    discountPercent: 25,
    emoji: "🎛️",
    spec: "450 Watts Gold Series Mini dimmer with indicator knob (1M) • Designer styling • Packaging: 10 pcs • MRP: ₹175.00",
    images: ["product-images/aroma-a1129a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Gold Series",
      "Type": "Mini Light Dimmer",
      "Power Rating": "450 Watts",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1130a-gold-4step-fan-regulator-1m",
    name: "Aroma Plus Gold [A1130A] 4 Step Fan Regulator (1M)",
    code: "A1130A",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 191.25,
    originalPrice: 255,
    discountPercent: 25,
    emoji: "🌀",
    spec: "4 Step Gold Series Hum-Free rotary fan regulator (1M) • Gold series bar knob with red line marker • Packaging: 10 pcs • MRP: ₹255.00",
    images: ["product-images/aroma-a1130a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Gold Series",
      "Type": "4-Step Fan Speed Controller",
      "Steps": "4 Speed Steps + OFF",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1131a-gold-medium-dimmer-650w-2m",
    name: "Aroma Plus Gold [A1131A] Medium Dimmer 650 Watts (2M)",
    code: "A1131A",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 146.25,
    originalPrice: 195,
    discountPercent: 25,
    emoji: "🎛️",
    spec: "650 Watts Gold Series Medium rotary dimmer (2M) • Heavy duty illumination control • Packaging: 10 pcs • MRP: ₹195.00",
    images: ["product-images/aroma-a1131a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Gold Series",
      "Type": "Medium Light Dimmer",
      "Power Rating": "650 Watts",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-a1132a-gold-5step-fan-regulator-2m",
    name: "Aroma Plus Gold [A1132A] 5 Step Fan Regulator (2M)",
    code: "A1132A",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 198.75,
    originalPrice: 265,
    discountPercent: 25,
    emoji: "🌀",
    spec: "5 Step Gold Series Hum-Free luxury rotary fan regulator (2M) • Bar knob with red indicator • Packaging: 10 pcs • MRP: ₹265.00",
    images: ["product-images/aroma-a1132a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Gold Series",
      "Type": "5-Step Fan Speed Controller",
      "Steps": "5 Speed Steps + OFF",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  }
];

// Add standalone products that aren't already present by ID
let addedCount = 0;
for (const p of page6Products) {
  const existingIdx = prods.findIndex(x => x.id === p.id || x.code === p.code);
  if (existingIdx === -1) {
    prods.unshift(p); // Put them at the top like Page 05 products
    addedCount++;
  } else {
    prods[existingIdx] = Object.assign({}, prods[existingIdx], p);
  }
}
console.log(`Added ${addedCount} standalone Page 06 products`);

// Update bundle cards with 25% discount and updated images
const p6a = prods.find(x => x.id === 'aroma-6a-sockets');
if (p6a) {
  p6a.price = 39;
  p6a.originalPrice = 52;
  p6a.discountPercent = 25;
  p6a.subVariantPrices = {
    "A1123: F/R 2 Pin Socket": 39,
    "A1123A: 2 Pin Socket": 39,
    "A1124A: 3 Pin Socket": 40.5,
    "A1125: Multi Socket With Safety Shutter": 75
  };
  p6a.variantImages = {
    "A1123: F/R 2 Pin Socket": "product-images/aroma-a1123.webp",
    "A1123A: 2 Pin Socket": "product-images/aroma-a1123a.webp",
    "A1124A: 3 Pin Socket": "product-images/aroma-a1124a.webp",
    "A1125: Multi Socket With Safety Shutter": "product-images/aroma-a1125.webp"
  };
}

const pMulti = prods.find(x => x.id === 'aroma-multi-power-sockets');
if (pMulti) {
  pMulti.price = 87;
  pMulti.originalPrice = 116;
  pMulti.discountPercent = 25;
  pMulti.subVariantPrices = {
    "A1126: 6 & 16 A. Uni. Socket With Safety Shutter": 87,
    "A1127: 10 & 25 A. Universal Socket Heavy-Duty With Safety Shutter": 97.5,
    "A1127A: 6 & 16A. Universal Socket": 97.5,
    "A1128: 13 Amp. Intel Socket": 105
  };
  pMulti.variantImages = {
    "A1126: 6 & 16 A. Uni. Socket With Safety Shutter": "product-images/aroma-a1126.webp",
    "A1127: 10 & 25 A. Universal Socket Heavy-Duty With Safety Shutter": "product-images/aroma-a1127.webp",
    "A1127A: 6 & 16A. Universal Socket": "product-images/aroma-a1127a.webp",
    "A1128: 13 Amp. Intel Socket": "product-images/aroma-a1128.webp"
  };
}

const pDim = prods.find(x => x.id === 'aroma-fan-regulators-std');
if (pDim) {
  pDim.price = 123.75;
  pDim.originalPrice = 165;
  pDim.discountPercent = 25;
  pDim.subVariantPrices = {
    "A1129: Mini Dimmer 450 Watts": 123.75,
    "A1130: 4 Step Fan Regulator": 183.75,
    "A1131: Medium Dimmer 650 Watts": 138.75,
    "A1132: 5 Step Fan Regulator": 191.25
  };
  pDim.variantImages = {
    "A1129: Mini Dimmer 450 Watts": "product-images/aroma-a1129.webp",
    "A1130: 4 Step Fan Regulator": "product-images/aroma-a1130.webp",
    "A1131: Medium Dimmer 650 Watts": "product-images/aroma-a1131.webp",
    "A1132: 5 Step Fan Regulator": "product-images/aroma-a1132.webp"
  };
}

const pGold = prods.find(x => x.id === 'aroma-fan-regulators-stripe');
if (pGold) {
  pGold.name = "Aroma Plus Gold Series Modular Fan Regulators & Dimmers";
  pGold.price = 131.25;
  pGold.originalPrice = 175;
  pGold.discountPercent = 25;
  pGold.subVariantPrices = {
    "A1129A: Mini Dimmer 450 Watts": 131.25,
    "A1130A: 4 Step Fan Regulator": 191.25,
    "A1131A: Medium Dimmer 650 Watts": 146.25,
    "A1132A: 5 Step Fan Regulator": 198.75
  };
  pGold.variantImages = {
    "A1129A: Mini Dimmer 450 Watts": "product-images/aroma-a1129a.webp",
    "A1130A: 4 Step Fan Regulator": "product-images/aroma-a1130a.webp",
    "A1131A: Medium Dimmer 650 Watts": "product-images/aroma-a1131a.webp",
    "A1132A: 5 Step Fan Regulator": "product-images/aroma-a1132a.webp"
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
