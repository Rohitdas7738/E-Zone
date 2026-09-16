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

const page5Products = [
  // --- ROCKER SWITCHES 1M ---
  {
    id: "aroma-a1101-master-1way",
    name: "Aroma Plus Rocker [A1101] 10A Master 1 Way Modular Switch (1M)",
    code: "A1101",
    brand: "Aroma plus",
    category: "switches",
    price: 33.75,
    originalPrice: 45,
    discountPercent: 25,
    emoji: "🔘",
    spec: "10 Amp. 1 Way Master modular rocker switch (1M) • Packaging: 20 pcs • IS:3854 ISI Certified • MRP: ₹45.00",
    images: ["product-images/aroma-a1101.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Rocker Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1101-solo-1way",
    name: "Aroma Plus Rocker [A1101-S] 10A Solo 1 Way Modular Switch (1M)",
    code: "A1101-S",
    brand: "Aroma plus",
    category: "switches",
    price: 33.75,
    originalPrice: 45,
    discountPercent: 25,
    emoji: "🔘",
    spec: "10 Amp. 1 Way Solo modular rocker switch (1M) • Packaging: 20 pcs • IS:3854 ISI Certified • MRP: ₹45.00",
    images: ["product-images/aroma-a1101-solo.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Rocker Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1102-10a-2way",
    name: "Aroma Plus Rocker [A1102] 10A 2 Way Modular Switch (1M)",
    code: "A1102",
    brand: "Aroma plus",
    category: "switches",
    price: 46.5,
    originalPrice: 62,
    discountPercent: 25,
    emoji: "🔘",
    spec: "10 Amp. 2 Way modular rocker switch (1M) with dual circle dots • Packaging: 20 pcs • MRP: ₹62.00",
    images: ["product-images/aroma-a1102.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Rocker Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1103-10a-bell",
    name: "Aroma Plus Rocker [A1103] 10A Bell Push Modular Switch (1M)",
    code: "A1103",
    brand: "Aroma plus",
    category: "switches",
    price: 46.5,
    originalPrice: 62,
    discountPercent: 25,
    emoji: "🔔",
    spec: "10 Amp. Bell Push modular rocker switch (1M) • Packaging: 20 pcs • MRP: ₹62.00",
    images: ["product-images/aroma-a1103.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Rocker Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1104-10a-1way-ind",
    name: "Aroma Plus Rocker [A1104] 10A 1 Way Modular Switch with Indicator (1M)",
    code: "A1104",
    brand: "Aroma plus",
    category: "switches",
    price: 41.25,
    originalPrice: 55,
    discountPercent: 25,
    emoji: "🔘",
    spec: "10 Amp. 1 Way modular rocker switch with luminous indicator (1M) • Packaging: 20 pcs • MRP: ₹55.00",
    images: ["product-images/aroma-a1104.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Rocker Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1105-10a-bell-ind",
    name: "Aroma Plus Rocker [A1105] 10A Bell Push Modular Switch with Indicator (1M)",
    code: "A1105",
    brand: "Aroma plus",
    category: "switches",
    price: 50.25,
    originalPrice: 67,
    discountPercent: 25,
    emoji: "🔔",
    spec: "10 Amp. Bell Push modular rocker switch with bell icon & luminous indicator (1M) • Packaging: 20 pcs • MRP: ₹67.00",
    images: ["product-images/aroma-a1105.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Rocker Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },

  // --- ROCKER 20A./25A. SWITCHES 1M ---
  {
    id: "aroma-a1106-20a-1way",
    name: "Aroma Plus Rocker [A1106] 20A 1 Way Modular Switch (1M)",
    code: "A1106",
    brand: "Aroma plus",
    category: "switches",
    price: 46.5,
    originalPrice: 62,
    discountPercent: 25,
    emoji: "🔘",
    spec: "20 Amp. 1 Way heavy duty modular rocker switch (1M) • Packaging: 20 pcs • IS:3854 ISI Certified • MRP: ₹62.00",
    images: ["product-images/aroma-a1106.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Rocker Series",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1107-20a-2way",
    name: "Aroma Plus Rocker [A1107] 20A 2 Way Modular Switch (1M)",
    code: "A1107",
    brand: "Aroma plus",
    category: "switches",
    price: 52.5,
    originalPrice: 70,
    discountPercent: 25,
    emoji: "🔘",
    spec: "20 Amp. 2 Way heavy duty modular rocker switch (1M) with dual circle dots • Packaging: 20 pcs • MRP: ₹70.00",
    images: ["product-images/aroma-a1107.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Rocker Series",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1108-20a-1way-ind",
    name: "Aroma Plus Rocker [A1108] 20A 1 Way Modular Switch with Indicator (1M)",
    code: "A1108",
    brand: "Aroma plus",
    category: "switches",
    price: 54,
    originalPrice: 72,
    discountPercent: 25,
    emoji: "🔘",
    spec: "20 Amp. 1 Way modular rocker switch with luminous indicator (1M) • Packaging: 20 pcs • MRP: ₹72.00",
    images: ["product-images/aroma-a1108.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Rocker Series",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1109-25a-porcelain",
    name: "Aroma Plus Rocker [A1109] 25A 1 Way Modular Switch with Porcelain (1M)",
    code: "A1109",
    brand: "Aroma plus",
    category: "switches",
    price: 75,
    originalPrice: 100,
    discountPercent: 25,
    emoji: "🔘",
    spec: "25 Amp. 1 Way heavy duty switch with heat-resistant porcelain housing & heavy brass terminals (1M) • Packaging: 20 pcs • MRP: ₹100.00",
    images: ["product-images/aroma-a1109.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Rocker Heavy Duty",
      "Current Rating": "25 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Base": "Heat-Resistant Porcelain",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-a1110-25a-porcelain-ind",
    name: "Aroma Plus Rocker [A1110] 25A 1 Way Switch with Indicator & Porcelain (1M)",
    code: "A1110",
    brand: "Aroma plus",
    category: "switches",
    price: 82.5,
    originalPrice: 110,
    discountPercent: 25,
    emoji: "🔘",
    spec: "25 Amp. 1 Way heavy duty switch with luminous indicator & porcelain housing (1M) • Packaging: 20 pcs • MRP: ₹110.00",
    images: ["product-images/aroma-a1110.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Rocker Heavy Duty",
      "Current Rating": "25 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Base": "Heat-Resistant Porcelain with Indicator",
      "Packaging": "20 pcs"
    }
  },

  // --- DECENT SWITCHES 1M ---
  {
    id: "aroma-b1101-decent-1way",
    name: "Aroma Plus Decent [B1101] 10A Decent 1 Way Modular Switch (1M)",
    code: "B1101",
    brand: "Aroma plus",
    category: "switches",
    price: 33.75,
    originalPrice: 45,
    discountPercent: 25,
    emoji: "🔘",
    spec: "10 Amp. 1 Way Decent wave modular switch (1M) • Packaging: 20 pcs • IS:3854 ISI Certified • MRP: ₹45.00",
    images: ["product-images/aroma-b1101.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Decent Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-b1101-rock-1way",
    name: "Aroma Plus Decent [B1101-R] 10A Rock 1 Way Modular Switch (1M)",
    code: "B1101-R",
    brand: "Aroma plus",
    category: "switches",
    price: 33.75,
    originalPrice: 45,
    discountPercent: 25,
    emoji: "🔘",
    spec: "10 Amp. 1 Way Rock design modular switch (1M) • Packaging: 20 pcs • IS:3854 ISI Certified • MRP: ₹45.00",
    images: ["product-images/aroma-b1101-rock.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Decent Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-b1102-10a-2way",
    name: "Aroma Plus Decent [B1102] 10A 2 Way Modular Switch (1M)",
    code: "B1102",
    brand: "Aroma plus",
    category: "switches",
    price: 46.5,
    originalPrice: 62,
    discountPercent: 25,
    emoji: "🔘",
    spec: "10 Amp. 2 Way Decent modular switch with dual horizontal dash bars (1M) • Packaging: 20 pcs • MRP: ₹62.00",
    images: ["product-images/aroma-b1102.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Decent Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-b1103-10a-bell",
    name: "Aroma Plus Decent [B1103] 10A Bell Push Modular Switch (1M)",
    code: "B1103",
    brand: "Aroma plus",
    category: "switches",
    price: 46.5,
    originalPrice: 62,
    discountPercent: 25,
    emoji: "🔔",
    spec: "10 Amp. Bell Push Decent modular switch (1M) • Packaging: 20 pcs • MRP: ₹62.00",
    images: ["product-images/aroma-b1103.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Decent Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-b1104-10a-1way-ind",
    name: "Aroma Plus Decent [B1104] 10A 1 Way Modular Switch with Indicator (1M)",
    code: "B1104",
    brand: "Aroma plus",
    category: "switches",
    price: 41.25,
    originalPrice: 55,
    discountPercent: 25,
    emoji: "🔘",
    spec: "10 Amp. 1 Way Decent modular switch with luminous indicator (1M) • Packaging: 20 pcs • MRP: ₹55.00",
    images: ["product-images/aroma-b1104.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Decent Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-b1105-10a-bell-ind",
    name: "Aroma Plus Decent [B1105] 10A Bell Push Modular Switch with Indicator (1M)",
    code: "B1105",
    brand: "Aroma plus",
    category: "switches",
    price: 50.25,
    originalPrice: 67,
    discountPercent: 25,
    emoji: "🔔",
    spec: "10 Amp. Bell Push Decent modular switch with bell icon & luminous indicator (1M) • Packaging: 20 pcs • MRP: ₹67.00",
    images: ["product-images/aroma-b1105.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Decent Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },

  // --- DECENT 20A. SWITCHES 1M ---
  {
    id: "aroma-b1106-20a-1way",
    name: "Aroma Plus Decent [B1106] 20A 1 Way Modular Switch (1M)",
    code: "B1106",
    brand: "Aroma plus",
    category: "switches",
    price: 46.5,
    originalPrice: 62,
    discountPercent: 25,
    emoji: "🔘",
    spec: "20 Amp. 1 Way heavy duty Decent modular switch (1M) • Packaging: 20 pcs • IS:3854 ISI Certified • MRP: ₹62.00",
    images: ["product-images/aroma-b1106.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Decent Series",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-b1107-20a-2way",
    name: "Aroma Plus Decent [B1107] 20A 2 Way Modular Switch (1M)",
    code: "B1107",
    brand: "Aroma plus",
    category: "switches",
    price: 52.5,
    originalPrice: 70,
    discountPercent: 25,
    emoji: "🔘",
    spec: "20 Amp. 2 Way heavy duty Decent modular switch with dual dash bars (1M) • Packaging: 20 pcs • MRP: ₹70.00",
    images: ["product-images/aroma-b1107.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Decent Series",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-b1108-20a-1way-ind",
    name: "Aroma Plus Decent [B1108] 20A 1 Way Modular Switch with Indicator (1M)",
    code: "B1108",
    brand: "Aroma plus",
    category: "switches",
    price: 54,
    originalPrice: 72,
    discountPercent: 25,
    emoji: "🔘",
    spec: "20 Amp. 1 Way Decent modular switch with luminous indicator (1M) • Packaging: 20 pcs • MRP: ₹72.00",
    images: ["product-images/aroma-b1108.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Decent Series",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },

  // --- NAMO SWITCHES 1M ---
  {
    id: "aroma-n1101-namo-1way",
    name: "Aroma Plus Namo [N1101] 10A 1 Way Modular Switch (1M)",
    code: "N1101",
    brand: "Aroma plus",
    category: "switches",
    price: 45,
    originalPrice: 60,
    discountPercent: 25,
    emoji: "🔘",
    spec: "10 Amp. 1 Way Namo designer modular switch (1M) with sleek beveled profile • Packaging: 20 pcs • IS:3854 ISI Certified • MRP: ₹60.00",
    images: ["product-images/aroma-n1101.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Namo Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-n1102-namo-2way",
    name: "Aroma Plus Namo [N1102] 10A 2 Way Modular Switch (1M)",
    code: "N1102",
    brand: "Aroma plus",
    category: "switches",
    price: 52.5,
    originalPrice: 70,
    discountPercent: 25,
    emoji: "🔘",
    spec: "10 Amp. 2 Way Namo modular switch with dual circle dots (1M) • Packaging: 20 pcs • MRP: ₹70.00",
    images: ["product-images/aroma-n1102.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Namo Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-n1103-namo-bell",
    name: "Aroma Plus Namo [N1103] 10A Bell Push Modular Switch (1M)",
    code: "N1103",
    brand: "Aroma plus",
    category: "switches",
    price: 52.5,
    originalPrice: 70,
    discountPercent: 25,
    emoji: "🔔",
    spec: "10 Amp. Bell Push Namo modular switch with bell icon (1M) • Packaging: 20 pcs • MRP: ₹70.00",
    images: ["product-images/aroma-n1103.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Namo Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-n1104-namo-1way-ind",
    name: "Aroma Plus Namo [N1104] 10A 1 Way Modular Switch with Indicator (1M)",
    code: "N1104",
    brand: "Aroma plus",
    category: "switches",
    price: 48.75,
    originalPrice: 65,
    discountPercent: 25,
    emoji: "🔘",
    spec: "10 Amp. 1 Way Namo modular switch with luminous indicator (1M) • Packaging: 20 pcs • MRP: ₹65.00",
    images: ["product-images/aroma-n1104.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Namo Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-n1105-namo-bell-ind",
    name: "Aroma Plus Namo [N1105] 10A Bell Push Modular Switch with Indicator (1M)",
    code: "N1105",
    brand: "Aroma plus",
    category: "switches",
    price: 56.25,
    originalPrice: 75,
    discountPercent: 25,
    emoji: "🔔",
    spec: "10 Amp. Bell Push Namo modular switch with bell icon & indicator (1M) • Packaging: 20 pcs • MRP: ₹75.00",
    images: ["product-images/aroma-n1105.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Namo Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-n1106-namo-20a-1way",
    name: "Aroma Plus Namo [N1106] 20A 1 Way Modular Switch (1M)",
    code: "N1106",
    brand: "Aroma plus",
    category: "switches",
    price: 52.5,
    originalPrice: 70,
    discountPercent: 25,
    emoji: "🔘",
    spec: "20 Amp. 1 Way Namo heavy duty modular switch (1M) • Packaging: 20 pcs • MRP: ₹70.00",
    images: ["product-images/aroma-n1106.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Namo Series",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-n1107-namo-20a-2way",
    name: "Aroma Plus Namo [N1107] 20A 2 Way Modular Switch (1M)",
    code: "N1107",
    brand: "Aroma plus",
    category: "switches",
    price: 61.5,
    originalPrice: 82,
    discountPercent: 25,
    emoji: "🔘",
    spec: "20 Amp. 2 Way Namo heavy duty modular switch (1M) • Packaging: 20 pcs • MRP: ₹82.00",
    images: ["product-images/aroma-n1107.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Namo Series",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-n1108-namo-20a-1way-ind",
    name: "Aroma Plus Namo [N1108] 20A 1 Way Modular Switch with Indicator (1M)",
    code: "N1108",
    brand: "Aroma plus",
    category: "switches",
    price: 63,
    originalPrice: 84,
    discountPercent: 25,
    emoji: "🔘",
    spec: "20 Amp. 1 Way Namo heavy duty switch with luminous indicator (1M) • Packaging: 20 pcs • MRP: ₹84.00",
    images: ["product-images/aroma-n1108.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Namo Series",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },

  // --- CHROME SWITCHES 1M ---
  {
    id: "aroma-c1101-chrome-1way",
    name: "Aroma Plus Chrome [C1101] 10A 1 Way Modular Switch (1M)",
    code: "C1101",
    brand: "Aroma plus",
    category: "switches",
    price: 45,
    originalPrice: 60,
    discountPercent: 25,
    emoji: "🔘",
    spec: "10 Amp. 1 Way modular switch with premium chrome vertical accent stripe (1M) • Packaging: 20 pcs • IS:3854 ISI Certified • MRP: ₹60.00",
    images: ["product-images/aroma-c1101.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Chrome Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-c1102-chrome-2way",
    name: "Aroma Plus Chrome [C1102] 10A 2 Way Modular Switch (1M)",
    code: "C1102",
    brand: "Aroma plus",
    category: "switches",
    price: 54,
    originalPrice: 72,
    discountPercent: 25,
    emoji: "🔘",
    spec: "10 Amp. 2 Way modular switch with chrome accent & directional triangle markers (1M) • Packaging: 20 pcs • MRP: ₹72.00",
    images: ["product-images/aroma-c1102.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Chrome Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-c1103-chrome-bell",
    name: "Aroma Plus Chrome [C1103] 10A Bell Push Modular Switch (1M)",
    code: "C1103",
    brand: "Aroma plus",
    category: "switches",
    price: 54,
    originalPrice: 72,
    discountPercent: 25,
    emoji: "🔔",
    spec: "10 Amp. Bell Push modular switch with chrome accent & bell symbol (1M) • Packaging: 20 pcs • MRP: ₹72.00",
    images: ["product-images/aroma-c1103.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Chrome Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-c1106-chrome-20a-1way",
    name: "Aroma Plus Chrome [C1106] 20A 1 Way Modular Switch (1M)",
    code: "C1106",
    brand: "Aroma plus",
    category: "switches",
    price: 61.5,
    originalPrice: 82,
    discountPercent: 25,
    emoji: "🔘",
    spec: "20 Amp. 1 Way heavy duty modular switch with chrome accent stripe (1M) • Packaging: 20 pcs • MRP: ₹82.00",
    images: ["product-images/aroma-c1106.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Chrome Series",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-c1107-chrome-20a-2way",
    name: "Aroma Plus Chrome [C1107] 20A 2 Way Modular Switch (1M)",
    code: "C1107",
    brand: "Aroma plus",
    category: "switches",
    price: 69,
    originalPrice: 92,
    discountPercent: 25,
    emoji: "🔘",
    spec: "20 Amp. 2 Way heavy duty switch with chrome accent & directional triangles (1M) • Packaging: 20 pcs • MRP: ₹92.00",
    images: ["product-images/aroma-c1107.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Chrome Series",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },

  // --- DECENT SWITCHES 2M (Wide Modules) ---
  {
    id: "aroma-b1114-decent-2m-1way",
    name: "Aroma Plus Decent [B1114] 10A 1 Way Modular Switch (2M)",
    code: "B1114",
    brand: "Aroma plus",
    category: "switches",
    price: 56.25,
    originalPrice: 75,
    discountPercent: 25,
    emoji: "🔘",
    spec: "10 Amp. 1 Way wide modular switch (2M) • Packaging: 10 pcs • IS:3854 ISI Certified • MRP: ₹75.00",
    images: ["product-images/aroma-b1114.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Decent 2M Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-b1115-decent-2m-2way",
    name: "Aroma Plus Decent [B1115] 10A 2 Way Modular Switch (2M)",
    code: "B1115",
    brand: "Aroma plus",
    category: "switches",
    price: 63.75,
    originalPrice: 85,
    discountPercent: 25,
    emoji: "🔘",
    spec: "10 Amp. 2 Way wide modular switch (2M) • Packaging: 10 pcs • MRP: ₹85.00",
    images: ["product-images/aroma-b1115.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Decent 2M Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-b1116-decent-2m-bell",
    name: "Aroma Plus Decent [B1116] 10A Bell Push Modular Switch (2M)",
    code: "B1116",
    brand: "Aroma plus",
    category: "switches",
    price: 67.5,
    originalPrice: 90,
    discountPercent: 25,
    emoji: "🔔",
    spec: "10 Amp. Bell Push wide modular switch (2M) • Packaging: 10 pcs • MRP: ₹90.00",
    images: ["product-images/aroma-b1116.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Decent 2M Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-b1117-decent-2m-1way-ind",
    name: "Aroma Plus Decent [B1117] 10A 1 Way Modular Switch with Indicator (2M)",
    code: "B1117",
    brand: "Aroma plus",
    category: "switches",
    price: 58.5,
    originalPrice: 78,
    discountPercent: 25,
    emoji: "🔘",
    spec: "10 Amp. 1 Way wide modular switch with luminous indicator (2M) • Packaging: 10 pcs • MRP: ₹78.00",
    images: ["product-images/aroma-b1117.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Decent 2M Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-b1118-decent-2m-bell-ind",
    name: "Aroma Plus Decent [B1118] 10A Bell Push Modular Switch with Indicator (2M)",
    code: "B1118",
    brand: "Aroma plus",
    category: "switches",
    price: 71.25,
    originalPrice: 95,
    discountPercent: 25,
    emoji: "🔔",
    spec: "10 Amp. Bell Push wide modular switch with bell icon & indicator (2M) • Packaging: 10 pcs • MRP: ₹95.00",
    images: ["product-images/aroma-b1118.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Decent 2M Series",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-b1119-decent-2m-20a-1way",
    name: "Aroma Plus Decent [B1119] 20A 1 Way Modular Switch (2M)",
    code: "B1119",
    brand: "Aroma plus",
    category: "switches",
    price: 71.25,
    originalPrice: 95,
    discountPercent: 25,
    emoji: "🔘",
    spec: "20 Amp. 1 Way wide modular switch (2M) • Packaging: 10 pcs • MRP: ₹95.00",
    images: ["product-images/aroma-b1119.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Decent 2M Series",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-b1120-decent-2m-20a-2way",
    name: "Aroma Plus Decent [B1120] 20A 2 Way Modular Switch (2M)",
    code: "B1120",
    brand: "Aroma plus",
    category: "switches",
    price: 86.25,
    originalPrice: 115,
    discountPercent: 25,
    emoji: "🔘",
    spec: "20 Amp. 2 Way wide modular switch (2M) • Packaging: 10 pcs • MRP: ₹115.00",
    images: ["product-images/aroma-b1120.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Decent 2M Series",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-b1121-decent-2m-20a-1way-ind",
    name: "Aroma Plus Decent [B1121] 20A 1 Way Modular Switch with Indicator (2M)",
    code: "B1121",
    brand: "Aroma plus",
    category: "switches",
    price: 78.75,
    originalPrice: 105,
    discountPercent: 25,
    emoji: "🔘",
    spec: "20 Amp. 1 Way wide modular switch with luminous indicator (2M) • Packaging: 10 pcs • MRP: ₹105.00",
    images: ["product-images/aroma-b1121.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Decent 2M Series",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-b1122-decent-2m-32a-dp-ind",
    name: "Aroma Plus Decent [B1122] 32A D.P. Modular Switch with Indicator (2M)",
    code: "B1122",
    brand: "Aroma plus",
    category: "switches",
    price: 153.75,
    originalPrice: 205,
    discountPercent: 25,
    emoji: "🔘",
    spec: "32 Amp. Heavy Duty Double Pole (D.P.) main power switch with luminous indicator (2M) • Packaging: 10 pcs • MRP: ₹205.00",
    images: ["product-images/aroma-b1122.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Decent 2M Series",
      "Current Rating": "32 Amp DP",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  }
];

console.log('Adding', page5Products.length, 'Page 05 products...');

// Also update the existing 4 bundles to display codes and 25% discounted variant prices
const existingMap = new Map();
prods.forEach(p => existingMap.set(p.id, p));

// 1. Rocker 20/25A bundle
const r20 = existingMap.get('aroma-rocker-20-25a-switches-1m');
if (r20) {
  r20.name = "Aroma Plus Rocker [A1106-A1110] 20A / 25A Switches (1M)";
  r20.code = "A1106";
  r20.price = 46.5;
  r20.originalPrice = 62;
  r20.discountPercent = 25;
  r20.subVariantPrices = {
    "A1106: 20A. 1 Way Switch": 46.5,
    "A1107: 20A. 2 Way Switch": 52.5,
    "A1108: 20A. 1 Way Switch With Indicator": 54,
    "A1109: 25A. 1 Way Switch With Porcelain": 75,
    "A1110: 25A. 1 Way Switch With Ind. & Porcelain": 82.5
  };
}

// 2. Namo bundle
const namo = existingMap.get('aroma-namo-switches-1m');
if (namo) {
  namo.name = "Aroma Plus Namo [N1101-N1108] Designer Switches (1M)";
  namo.code = "N1101";
  namo.price = 45;
  namo.originalPrice = 60;
  namo.discountPercent = 25;
  namo.subVariantPrices = {
    "N1101: 10A. 1 Way Switch": 45,
    "N1102: 10A. 2 Way Switch": 52.5,
    "N1103: 10A. Bell Push": 52.5,
    "N1104: 10A. 1 Way Switch With Indicator": 48.75,
    "N1105: 10A. Bell Push With Indicator": 56.25,
    "N1106: 20A. 1 Way Switch": 52.5,
    "N1107: 20A. 2 Way Switch": 61.5,
    "N1108: 20A. 1 Way Switch With Indicator": 63
  };
}

// 3. Decent 20A bundle
const d20 = existingMap.get('aroma-decent-20a-switches-1m');
if (d20) {
  d20.name = "Aroma Plus Decent [B1106-B1108] 20A Switches (1M)";
  d20.code = "B1106";
  d20.price = 46.5;
  d20.originalPrice = 62;
  d20.discountPercent = 25;
  d20.subVariantPrices = {
    "B1106: 20A. 1 Way Switch": 46.5,
    "B1107: 20A. 2 Way Switch": 52.5,
    "B1108: 20A. 1 Way Switch With Indicator": 54
  };
}

// 4. Decent 2M bundle
const d2m = existingMap.get('aroma-decent-switches-2m');
if (d2m) {
  d2m.name = "Aroma Plus Decent [B1114-B1122] Switches (2M)";
  d2m.code = "B1114";
  d2m.price = 56.25;
  d2m.originalPrice = 75;
  d2m.discountPercent = 25;
  d2m.subVariantPrices = {
    "B1114: 10A. 1 Way Switch": 56.25,
    "B1115: 10A. 2 Way Switch": 63.75,
    "B1116: 10A. Bell Push": 67.5,
    "B1117: 10A. 1 Way Switch With Indicator": 58.5,
    "B1118: 10A. Bell Push With Indicator": 71.25,
    "B1119: 20A. 1 Way Switch": 71.25,
    "B1120: 20A. 2 Way Switch": 86.25,
    "B1121: 20A. 1 Way Switch With Indicator": 78.75,
    "B1122: 32A. D. P. Switch With Indicator": 153.75
  };
}

// Check if any of the new products already exist
const existingIds = new Set(prods.map(p => p.id));
const toAdd = page5Products.filter(p => !existingIds.has(p.id));
console.log('Unique products to add:', toAdd.length);

const updatedProds = [...toAdd, ...prods];

const newContent = 'const originalProducts = ' + JSON.stringify(updatedProds, null, 4) + ';\n';
fs.writeFileSync(filePath, newContent, 'utf8');
console.log('Successfully written updated products to js/data/products.js! Total products:', updatedProds.length);
