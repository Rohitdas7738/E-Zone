const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const productsFilePath = path.join(__dirname, 'js/data/products.js');
const fileContent = fs.readFileSync(productsFilePath, 'utf8');

const arrayMatch = fileContent.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
if (!arrayMatch) {
  console.error('Could not find originalProducts array');
  process.exit(1);
}

const currentProducts = eval(arrayMatch[1]);
console.log('Current total products:', currentProducts.length);

// Base products from e05b096
const oldContent = execSync('git show e05b096:js/data/products.js', { maxBuffer: 50 * 1024 * 1024 }).toString();
const oldMatch = oldContent.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
const oldProducts = eval(oldMatch[1]);
const oldIdSet = new Set(oldProducts.map(p => p.id));

const page10GreyProducts = [
  // --- SECTION 1: SPARKLE SWITCHES 2 MODULE (2M) ---
  {
    id: "aroma-grey-a1118-sparkle-bell-ind-2m",
    name: "Aroma Plus Grey Series Sparkle [A1118] 10A Bell Push Switch with Indicator (2M)",
    code: "A1118",
    brand: "Aroma plus",
    category: "switches",
    price: 90,
    originalPrice: 120,
    discountPercent: 25,
    emoji: "🔔",
    spec: "Grey Series 10 Amp. Bell Push modular switch with indicator (2M) in matte grey finish • Packaging: 10 pcs • MRP: ₹120.00",
    images: ["product-images/aroma-grey-a1118.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Indicator": "Red Neon Glow",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-grey-a1119-sparkle-20a-1way-2m",
    name: "Aroma Plus Grey Series Sparkle [A1119] 20A 1 Way Modular Switch (2M)",
    code: "A1119",
    brand: "Aroma plus",
    category: "switches",
    price: 90,
    originalPrice: 120,
    discountPercent: 25,
    emoji: "🔘",
    spec: "Grey Series 20 Amp. 1 Way modular switch (2M) in matte grey finish • IS:3854 ISI Certified • Packaging: 10 pcs • MRP: ₹120.00",
    images: ["product-images/aroma-grey-a1119.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-grey-a1120-sparkle-20a-2way-2m",
    name: "Aroma Plus Grey Series Sparkle [A1120] 20A 2 Way Modular Switch (2M)",
    code: "A1120",
    brand: "Aroma plus",
    category: "switches",
    price: 105,
    originalPrice: 140,
    discountPercent: 25,
    emoji: "🔘",
    spec: "Grey Series 20 Amp. 2 Way modular switch (2M) in matte grey finish • Packaging: 10 pcs • MRP: ₹140.00",
    images: ["product-images/aroma-grey-a1120.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-grey-a1121-sparkle-20a-1way-ind-2m",
    name: "Aroma Plus Grey Series Sparkle [A1121] 20A 1 Way Modular Switch with Indicator (2M)",
    code: "A1121",
    brand: "Aroma plus",
    category: "switches",
    price: 97.5,
    originalPrice: 130,
    discountPercent: 25,
    emoji: "🔴",
    spec: "Grey Series 20 Amp. 1 Way modular switch with glowing indicator (2M) in matte grey finish • Packaging: 10 pcs • MRP: ₹130.00",
    images: ["product-images/aroma-grey-a1121.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Indicator": "Red Neon Glow",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-grey-a1122-sparkle-32a-dp-ind-2m",
    name: "Aroma Plus Grey Series Sparkle [A1122] 32A D.P. Modular Switch with Indicator (2M)",
    code: "A1122",
    brand: "Aroma plus",
    category: "switches",
    price: 161.25,
    originalPrice: 215,
    discountPercent: 25,
    emoji: "⚡",
    spec: "Grey Series 32 Amp. Heavy Duty Double Pole (D.P.) switch with indicator (2M) in matte grey finish • Packaging: 10 pcs • MRP: ₹215.00",
    images: ["product-images/aroma-grey-a1122.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "32 Amp",
      "Voltage": "240V AC",
      "Pole": "Double Pole (D.P.)",
      "Module": "2 Module (2M)",
      "Indicator": "Red Neon Glow",
      "Packaging": "10 pcs"
    }
  },

  // --- SECTION 2: SOCKETS (1M & 2M) ---
  {
    id: "aroma-grey-a1123-2pin-socket-fr-1m",
    name: "Aroma Plus Grey Series [A1123] 6A F/R 2 Pin Modular Socket (1M)",
    code: "A1123",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 46.5,
    originalPrice: 62,
    discountPercent: 25,
    emoji: "🔌",
    spec: "Grey Series 6 Amp. 2 Pin F/R modular socket (1M) in matte grey finish • Heavy phosphor bronze contacts • Packaging: 20 pcs • MRP: ₹62.00",
    images: ["product-images/aroma-grey-a1123.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-a1123a-2pin-socket-1m",
    name: "Aroma Plus Grey Series [A1123A] 6A 2 Pin Modular Socket (1M)",
    code: "A1123A",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 46.5,
    originalPrice: 62,
    discountPercent: 25,
    emoji: "🔌",
    spec: "Grey Series 6 Amp. 2 Pin standard modular socket (1M) in matte grey finish • Packaging: 20 pcs • MRP: ₹62.00",
    images: ["product-images/aroma-grey-a1123a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-a1124a-3pin-socket-2m",
    name: "Aroma Plus Grey Series [A1124A] 6A 3 Pin Modular Socket (2M)",
    code: "A1124A",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 47.25,
    originalPrice: 63,
    discountPercent: 25,
    emoji: "🔌",
    spec: "Grey Series 6 Amp. 3 Pin standard modular round pin socket (2M) in matte grey finish • Packaging: 10 pcs • MRP: ₹63.00",
    images: ["product-images/aroma-grey-a1124a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-grey-a1125-multi-socket-shutter-2m",
    name: "Aroma Plus Grey Series [A1125] 6A Multi Socket with Safety Shutter (2M)",
    code: "A1125",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 78.75,
    originalPrice: 105,
    discountPercent: 25,
    emoji: "🔌",
    spec: "Grey Series 6 Amp. Multi Socket with integrated safety shutter (2M) in matte grey finish • For mobile chargers and all standard pins • Packaging: 10 pcs • MRP: ₹105.00",
    images: ["product-images/aroma-grey-a1125.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Safety Shutter": "Yes",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },

  // --- SECTION 3: POWER SOCKETS & MULTI SOCKETS 2M ---
  {
    id: "aroma-grey-a1126-universal-socket-shutter-2m",
    name: "Aroma Plus Grey Series [A1126] 6 & 16A Universal Socket with Safety Shutter (2M)",
    code: "A1126",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 102,
    originalPrice: 136,
    discountPercent: 25,
    emoji: "🔌",
    spec: "Grey Series 6A & 16A Universal socket with child safety shutter (2M) in matte grey finish • IS:1293 ISI Certified • Packaging: 10 pcs • MRP: ₹136.00",
    images: ["product-images/aroma-grey-a1126.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "6A & 16A Universal",
      "Voltage": "240V AC",
      "Safety Shutter": "Yes",
      "Standard": "IS:1293 ISI Certified",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-grey-a1127-universal-socket-heavyduty-2m",
    name: "Aroma Plus Grey Series [A1127] 10 & 25A Universal Heavy-Duty Socket with Safety Shutter (2M)",
    code: "A1127",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 120,
    originalPrice: 160,
    discountPercent: 25,
    emoji: "🔌",
    spec: "Grey Series 10A & 25A Heavy-Duty Universal socket with safety shutter (2M) in matte grey finish • For AC, geysers, microwaves • Packaging: 10 pcs • MRP: ₹160.00",
    images: ["product-images/aroma-grey-a1127.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "10A & 25A Heavy Duty",
      "Voltage": "240V AC",
      "Safety Shutter": "Yes",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-grey-a1127a-universal-socket-2m",
    name: "Aroma Plus Grey Series [A1127A] 6 & 16A Universal Socket (2M)",
    code: "A1127A",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 112.5,
    originalPrice: 150,
    discountPercent: 25,
    emoji: "🔌",
    spec: "Grey Series 6A & 16A Universal power socket (2M) in matte grey finish • IS:1293 ISI Certified • Packaging: 10 pcs • MRP: ₹150.00",
    images: ["product-images/aroma-grey-a1127a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "6A & 16A Universal",
      "Voltage": "240V AC",
      "Standard": "IS:1293 ISI Certified",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-grey-a1128-international-socket-2m",
    name: "Aroma Plus Grey Series [A1128] 13A International Intel Socket with Safety Shutter (2M)",
    code: "A1128",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 142.5,
    originalPrice: 190,
    discountPercent: 25,
    emoji: "🌐",
    spec: "Grey Series 13 Amp. International multi-country Intel socket with safety shutter (2M) in matte grey finish • Fits UK, US, EU, AU plugs • Packaging: 10 pcs • MRP: ₹190.00",
    images: ["product-images/aroma-grey-a1128.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "13 Amp",
      "Voltage": "240V AC",
      "Safety Shutter": "Yes",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },

  // --- SECTION 4: DIMMERS & FAN REGULATORS ---
  {
    id: "aroma-grey-a1129-mini-dimmer-1m",
    name: "Aroma Plus Grey Series [A1129] Mini Dimmer 450 Watts (1M)",
    code: "A1129",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 131.25,
    originalPrice: 175,
    discountPercent: 25,
    emoji: "🎛️",
    spec: "Grey Series Mini Dimmer 450W smooth rotary knob light/fan controller (1M) in matte grey finish • Packaging: 10 pcs • MRP: ₹175.00",
    images: ["product-images/aroma-grey-a1129.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Capacity": "450 Watts",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-grey-a1130-4step-fan-regulator-1m",
    name: "Aroma Plus Grey Series [A1130] 4 Step Fan Regulator (1M)",
    code: "A1130",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 191.25,
    originalPrice: 255,
    discountPercent: 25,
    emoji: "🌀",
    spec: "Grey Series 4 Step full rotary 360° fan speed regulator (1M) in matte grey finish • Hum-free capacitive technology • Packaging: 10 pcs • MRP: ₹255.00",
    images: ["product-images/aroma-grey-a1130.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Steps": "4 Step 360° Rotary",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-grey-a1131-medium-dimmer-2m",
    name: "Aroma Plus Grey Series [A1131] Medium Dimmer 450 Watts (2M)",
    code: "A1131",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 153.75,
    originalPrice: 205,
    discountPercent: 25,
    emoji: "🎛️",
    spec: "Grey Series Medium Dimmer 450W rotary controller (2M) in matte grey finish • Smooth stepped control • Packaging: 10 pcs • MRP: ₹205.00",
    images: ["product-images/aroma-grey-a1131.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Capacity": "450 Watts",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-grey-a1132-5step-fan-regulator-2m",
    name: "Aroma Plus Grey Series [A1132] 5 Step Fan Regulator (2M)",
    code: "A1132",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 206.25,
    originalPrice: 275,
    discountPercent: 25,
    emoji: "🌀",
    spec: "Grey Series 5 Step full 360° rotary fan regulator with fan icon (2M) in matte grey finish • Packaging: 10 pcs • MRP: ₹275.00",
    images: ["product-images/aroma-grey-a1132.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Steps": "5 Step 360° Rotary",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },

  // --- SECTION 5: SUPPORT MODULES ---
  {
    id: "aroma-grey-a1133-blank-plate-1m",
    name: "Aroma Plus Grey Series [A1133] Blank Plate Module (1M)",
    code: "A1133",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 15,
    originalPrice: 20,
    discountPercent: 25,
    emoji: "⬜",
    spec: "Grey Series 1 Module (1M) Blank dummy plate for modular grid plates in matte grey finish • Packaging: 50 pcs • MRP: ₹20.00",
    images: ["product-images/aroma-grey-a1133.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Type": "Blank Plate Module",
      "Module": "1 Module (1M)",
      "Packaging": "50 pcs"
    }
  },
  {
    id: "aroma-grey-a1134-neon-indicator-rectangular-1m",
    name: "Aroma Plus Grey Series [A1134] 6A Neon Indicator Rectangular (1M)",
    code: "A1134",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 48,
    originalPrice: 64,
    discountPercent: 25,
    emoji: "🔴",
    spec: "Grey Series 6 Amp. Rectangular Red Neon Power Indicator module (1M) in matte grey finish • Packaging: 20 pcs • MRP: ₹64.00",
    images: ["product-images/aroma-grey-a1134.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Color": "Red",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-a1134a-neon-indicator-circular-1m",
    name: "Aroma Plus Grey Series [A1134A] 6A Neon Indicator Circular Bullseye (1M)",
    code: "A1134A",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 51,
    originalPrice: 68,
    discountPercent: 25,
    emoji: "⭕",
    spec: "Grey Series 6 Amp. Circular Bullseye Red Neon Power Indicator module (1M) in matte grey finish • Packaging: 20 pcs • MRP: ₹68.00",
    images: ["product-images/aroma-grey-a1134a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "6 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Color": "Red",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-a1135-tv-antenna-socket-1m",
    name: "Aroma Plus Grey Series [A1135] T.V. Antenna Coaxial Socket (1M)",
    code: "A1135",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 54,
    originalPrice: 72,
    discountPercent: 25,
    emoji: "📺",
    spec: "Grey Series T. V. Coaxial antenna socket module (1M) in matte grey finish • High frequency female connector • Packaging: 20 pcs • MRP: ₹72.00",
    images: ["product-images/aroma-grey-a1135.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Type": "TV Antenna Socket",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-a1136-2line-tel-jack-1m",
    name: "Aroma Plus Grey Series [A1136] 2 Line Tel. Jack with Shutter (1M)",
    code: "A1136",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 61.5,
    originalPrice: 82,
    discountPercent: 25,
    emoji: "📞",
    spec: "Grey Series 2 Line RJ11 telephone jack module with protective dust shutter (1M) in matte grey finish • Packaging: 20 pcs • MRP: ₹82.00",
    images: ["product-images/aroma-grey-a1136.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Type": "RJ11 Telephone Jack",
      "Lines": "2 Line",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-a1138a-usb-charger-socket-1m",
    name: "Aroma Plus Grey Series [A1138A] High Speed USB Charger Socket (1M)",
    code: "A1138A",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 526.5,
    originalPrice: 702,
    discountPercent: 25,
    emoji: "🔋",
    spec: "Grey Series Fast charging USB power socket module with LED power indicator (1M) in matte grey finish • 5V DC output • Packaging: 10 pcs • MRP: ₹702.00",
    images: ["product-images/aroma-grey-a1138a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Type": "Modular USB Charger Socket",
      "Input": "240V AC",
      "Output": "5V DC",
      "Module": "1 Module (1M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-grey-a1139-kit-kat-fuse-1m",
    name: "Aroma Plus Grey Series [A1139] 10A / 16A Kit Kat Fuse Module (1M)",
    code: "A1139",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 93,
    originalPrice: 124,
    discountPercent: 25,
    emoji: "⚡",
    spec: "Grey Series 10A / 16A Rewirable modular kit kat fuse unit (1M) in matte grey finish • Heavy brass terminals • Packaging: 10 pcs • MRP: ₹124.00",
    images: ["product-images/aroma-grey-a1139.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Type": "Modular Kit Kat Fuse",
      "Current Rating": "10A / 16A",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "10 pcs"
    }
  },

  // --- SECTION 6: MOTOR STARTER / TINY TRIP ---
  {
    id: "aroma-grey-a1147-motor-starter-switch-25-32a-2m",
    name: "Aroma Plus Grey Series [A1147] Motor Starter Switch 25A / 32A (2M)",
    code: "A1147",
    brand: "Aroma plus",
    category: "switches",
    price: 277.5,
    originalPrice: 370,
    discountPercent: 25,
    emoji: "⚙️",
    spec: "Grey Series 25A / 32A Single Phase Motor Starter switch with push button control (2M) in matte grey finish • Packaging: 10 pcs • MRP: ₹370.00",
    images: ["product-images/aroma-grey-a1147.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Type": "Single Phase Motor Starter",
      "Rating": "25A / 32A",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-grey-a1148-single-pole-tiny-trip-mcb-1m",
    name: "Aroma Plus Grey Series [A1148] Single Pole Tiny Trip MCB (6A - 32A) (1M)",
    code: "A1148",
    brand: "Aroma plus",
    category: "switches",
    price: 142.5,
    originalPrice: 190,
    discountPercent: 25,
    emoji: "🛡️",
    spec: "Grey Series Single Pole (SP) Tiny Trip Mini MCB modular switch (1M) in matte grey finish • Available in 6A - 32A • Packaging: 10 pcs • MRP: ₹190.00",
    images: ["product-images/aroma-grey-a1148.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Type": "Single Pole Tiny Trip MCB",
      "Ratings": "6A / 10A / 16A / 20A / 25A / 32A",
      "Pole": "Single Pole (1P)",
      "Module": "1 Module (1M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-grey-a1149-double-pole-tiny-trip-mcb-2m",
    name: "Aroma Plus Grey Series [A1149] Double Pole Tiny Trip MCB (6A - 32A) (2M)",
    code: "A1149",
    brand: "Aroma plus",
    category: "switches",
    price: 318.75,
    originalPrice: 425,
    discountPercent: 25,
    emoji: "🛡️",
    spec: "Grey Series Double Pole (DP) Tiny Trip Mini MCB modular switch (2M) in matte grey finish • Available in 6A - 32A • Packaging: 10 pcs • MRP: ₹425.00",
    images: ["product-images/aroma-grey-a1149.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Type": "Double Pole Tiny Trip MCB",
      "Ratings": "6A / 10A / 16A / 20A / 25A / 32A",
      "Pole": "Double Pole (2P)",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  }
];

console.log('Page 10 Grey Series products count:', page10GreyProducts.length);

// Helper to parse codes for ascending sorting
const parseCode = (code) => {
  if (!code) return { prefix: '', num: 0, suffix: '', raw: '' };
  const clean = String(code).trim().toUpperCase().replace(/[-\s]/g, '');
  const match = clean.match(/^([A-Z]+)(\d+)(.*)$/);
  if (match) {
    return {
      prefix: match[1],
      num: parseInt(match[2], 10),
      suffix: match[3] || '',
      raw: code
    };
  }
  return { prefix: clean, num: 0, suffix: '', raw: code };
};

function compareCodes(a, b) {
  const codeA = a.code || (a.name && a.name.match(/\[([A-Za-z0-9\-]+)\]/) ? a.name.match(/\[([A-Za-z0-9\-]+)\]/)[1] : '');
  const codeB = b.code || (b.name && b.name.match(/\[([A-Za-z0-9\-]+)\]/) ? b.name.match(/\[([A-Za-z0-9\-]+)\]/)[1] : '');
  const pa = parseCode(codeA);
  const pb = parseCode(codeB);
  if (pa.prefix !== pb.prefix) return pa.prefix.localeCompare(pb.prefix);
  if (pa.num !== pb.num) return pa.num - pb.num;
  if (pa.suffix !== pb.suffix) return pa.suffix.localeCompare(pb.suffix);
  // If same code, put White before Grey for clean pairing
  const aIsGrey = String(a.name).includes('Grey') ? 1 : 0;
  const bIsGrey = String(b.name).includes('Grey') ? 1 : 0;
  return aIsGrey - bIsGrey;
}

// Partition products: base (pre-yesterday) products vs updated products
const baseProducts = [];
const updatedProducts = [];

for (const p of currentProducts) {
  if (oldIdSet.has(p.id) || p.id === 'aroma-trak-switches-1m') {
    baseProducts.push(p);
  } else {
    updatedProducts.push(p);
  }
}

// Add the 27 new Page 10 Grey Series products into updatedProducts (ensuring no duplicate IDs)
const existingUpdatedIds = new Set(updatedProducts.map(p => p.id));
let addedCount = 0;
for (const gp of page10GreyProducts) {
  if (!existingUpdatedIds.has(gp.id)) {
    updatedProducts.push(gp);
    addedCount++;
  }
}
console.log(`Added ${addedCount} new Grey Series products from Page 10.`);

// Sort all updated products at the end in ascending code order
updatedProducts.sort(compareCodes);

// Combine final array: base products first, all updated products at the end in ascending code order
const finalProducts = [...baseProducts, ...updatedProducts];
console.log('Base products count:', baseProducts.length);
console.log('Updated products count (at the last):', updatedProducts.length);
console.log('Final total products in database:', finalProducts.length);

const outputCode = 'const originalProducts = ' + JSON.stringify(finalProducts, null, 4) + ';\n';
fs.writeFileSync(productsFilePath, outputCode, 'utf8');
console.log('Successfully written updated products to js/data/products.js!');
