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

const page9GreyProducts = [
  // --- SECTION 1: MASTER SWITCHES 1 MODULE (1M) ---
  {
    id: "aroma-grey-a1101-master-1way",
    name: "Aroma Plus Grey Series Rocker [A1101] 10A Master 1 Way Modular Switch (1M)",
    code: "A1101",
    brand: "Aroma plus",
    category: "switches",
    price: 41.25,
    originalPrice: 55,
    discountPercent: 25,
    emoji: "🔘",
    spec: "Grey Series 10 Amp. 1 Way Master modular rocker switch (1M) in matte grey finish • Packaging: 20 pcs • IS:3854 ISI Certified • MRP: ₹55.00",
    images: ["product-images/aroma-grey-a1101.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-a1101-solo-1way",
    name: "Aroma Plus Grey Series Rocker [A1101-S] 10A Solo 1 Way Modular Switch (1M)",
    code: "A1101-S",
    brand: "Aroma plus",
    category: "switches",
    price: 41.25,
    originalPrice: 55,
    discountPercent: 25,
    emoji: "🔘",
    spec: "Grey Series 10 Amp. 1 Way Solo modular rocker switch (1M) in matte grey finish • Packaging: 20 pcs • IS:3854 ISI Certified • MRP: ₹55.00",
    images: ["product-images/aroma-grey-a1101-solo.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-a1102-10a-2way",
    name: "Aroma Plus Grey Series Rocker [A1102] 10A 2 Way Modular Switch (1M)",
    code: "A1102",
    brand: "Aroma plus",
    category: "switches",
    price: 54,
    originalPrice: 72,
    discountPercent: 25,
    emoji: "🔘",
    spec: "Grey Series 10 Amp. 2 Way modular rocker switch (1M) with dual dot indicator • Packaging: 20 pcs • MRP: ₹72.00",
    images: ["product-images/aroma-grey-a1102.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-a1103-10a-bell",
    name: "Aroma Plus Grey Series Rocker [A1103] 10A Bell Push Modular Switch (1M)",
    code: "A1103",
    brand: "Aroma plus",
    category: "switches",
    price: 54,
    originalPrice: 72,
    discountPercent: 25,
    emoji: "🔔",
    spec: "Grey Series 10 Amp. Bell Push modular rocker switch (1M) with bell icon • Packaging: 20 pcs • MRP: ₹72.00",
    images: ["product-images/aroma-grey-a1103.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-a1104-10a-1way-ind",
    name: "Aroma Plus Grey Series Rocker [A1104] 10A 1 Way Modular Switch with Indicator (1M)",
    code: "A1104",
    brand: "Aroma plus",
    category: "switches",
    price: 48.75,
    originalPrice: 65,
    discountPercent: 25,
    emoji: "🔴",
    spec: "Grey Series 10 Amp. 1 Way modular rocker switch with glowing red indicator (1M) • Packaging: 20 pcs • MRP: ₹65.00",
    images: ["product-images/aroma-grey-a1104.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Indicator": "Red Neon Glow",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-a1105-10a-bell-ind",
    name: "Aroma Plus Grey Series Rocker [A1105] 10A Bell Push Modular Switch with Indicator (1M)",
    code: "A1105",
    brand: "Aroma plus",
    category: "switches",
    price: 57.75,
    originalPrice: 77,
    discountPercent: 25,
    emoji: "🔔",
    spec: "Grey Series 10 Amp. Bell Push modular rocker switch with indicator (1M) • Packaging: 20 pcs • MRP: ₹77.00",
    images: ["product-images/aroma-grey-a1105.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Indicator": "Red Neon Glow",
      "Packaging": "20 pcs"
    }
  },

  // --- SECTION 2: MASTER 20A. SWITCHES 1 MODULE (1M) ---
  {
    id: "aroma-grey-a1106-20a-1way",
    name: "Aroma Plus Grey Series Rocker [A1106] 20A 1 Way Modular Switch (1M)",
    code: "A1106",
    brand: "Aroma plus",
    category: "switches",
    price: 54,
    originalPrice: 72,
    discountPercent: 25,
    emoji: "🔘",
    spec: "Grey Series 20 Amp. 1 Way modular rocker power switch (1M) • Heavy duty silver contacts • IS:3854 ISI Certified • Packaging: 20 pcs • MRP: ₹72.00",
    images: ["product-images/aroma-grey-a1106.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-a1107-20a-2way",
    name: "Aroma Plus Grey Series Rocker [A1107] 20A 2 Way Modular Switch (1M)",
    code: "A1107",
    brand: "Aroma plus",
    category: "switches",
    price: 60,
    originalPrice: 80,
    discountPercent: 25,
    emoji: "🔘",
    spec: "Grey Series 20 Amp. 2 Way modular rocker power switch (1M) with dual dot indicator • Packaging: 20 pcs • MRP: ₹80.00",
    images: ["product-images/aroma-grey-a1107.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-a1108-20a-1way-ind",
    name: "Aroma Plus Grey Series Rocker [A1108] 20A 1 Way Modular Switch with Indicator (1M)",
    code: "A1108",
    brand: "Aroma plus",
    category: "switches",
    price: 61.5,
    originalPrice: 82,
    discountPercent: 25,
    emoji: "🔴",
    spec: "Grey Series 20 Amp. 1 Way modular rocker power switch with indicator (1M) • Packaging: 20 pcs • MRP: ₹82.00",
    images: ["product-images/aroma-grey-a1108.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Indicator": "Red Neon Glow",
      "Packaging": "20 pcs"
    }
  },

  // --- SECTION 3: DECENT SWITCHES 1 MODULE (1M) ---
  {
    id: "aroma-grey-b1101-decent-1way",
    name: "Aroma Plus Grey Series Decent [B1101] 10A Decent 1 Way Modular Switch (1M)",
    code: "B1101",
    brand: "Aroma plus",
    category: "switches",
    price: 41.25,
    originalPrice: 55,
    discountPercent: 25,
    emoji: "🔘",
    spec: "Grey Series 10 Amp. 1 Way Decent modular flat switch (1M) in matte grey finish • Packaging: 20 pcs • IS:3854 ISI Certified • MRP: ₹55.00",
    images: ["product-images/aroma-grey-b1101.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-b1101-rock-1way",
    name: "Aroma Plus Grey Series Decent [B1101-R] 10A Rock 1 Way Modular Switch (1M)",
    code: "B1101-R",
    brand: "Aroma plus",
    category: "switches",
    price: 41.25,
    originalPrice: 55,
    discountPercent: 25,
    emoji: "🔘",
    spec: "Grey Series 10 Amp. 1 Way Rock modular flat switch (1M) in matte grey finish • Packaging: 20 pcs • IS:3854 ISI Certified • MRP: ₹55.00",
    images: ["product-images/aroma-grey-b1101-rock.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-b1102-10a-2way",
    name: "Aroma Plus Grey Series Decent [B1102] 10A 2 Way Modular Switch (1M)",
    code: "B1102",
    brand: "Aroma plus",
    category: "switches",
    price: 54,
    originalPrice: 72,
    discountPercent: 25,
    emoji: "🔘",
    spec: "Grey Series 10 Amp. 2 Way Decent modular flat switch (1M) with dual horizontal bar indicator • Packaging: 20 pcs • MRP: ₹72.00",
    images: ["product-images/aroma-grey-b1102.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-b1103-10a-bell",
    name: "Aroma Plus Grey Series Decent [B1103] 10A Bell Push Modular Switch (1M)",
    code: "B1103",
    brand: "Aroma plus",
    category: "switches",
    price: 54,
    originalPrice: 72,
    discountPercent: 25,
    emoji: "🔔",
    spec: "Grey Series 10 Amp. Bell Push Decent modular flat switch (1M) with bell icon • Packaging: 20 pcs • MRP: ₹72.00",
    images: ["product-images/aroma-grey-b1103.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-b1104-10a-1way-ind",
    name: "Aroma Plus Grey Series Decent [B1104] 10A 1 Way Modular Switch with Indicator (1M)",
    code: "B1104",
    brand: "Aroma plus",
    category: "switches",
    price: 48.75,
    originalPrice: 65,
    discountPercent: 25,
    emoji: "🔴",
    spec: "Grey Series 10 Amp. 1 Way Decent modular switch with red indicator (1M) • Packaging: 20 pcs • MRP: ₹65.00",
    images: ["product-images/aroma-grey-b1104.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Indicator": "Red Neon Glow",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-b1105-10a-bell-ind",
    name: "Aroma Plus Grey Series Decent [B1105] 10A Bell Push Modular Switch with Indicator (1M)",
    code: "B1105",
    brand: "Aroma plus",
    category: "switches",
    price: 57.75,
    originalPrice: 77,
    discountPercent: 25,
    emoji: "🔔",
    spec: "Grey Series 10 Amp. Bell Push Decent modular switch with indicator (1M) • Packaging: 20 pcs • MRP: ₹77.00",
    images: ["product-images/aroma-grey-b1105.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Indicator": "Red Neon Glow",
      "Packaging": "20 pcs"
    }
  },

  // --- SECTION 4: DECENT 20A. SWITCHES 1 MODULE (1M) ---
  {
    id: "aroma-grey-b1106-20a-1way",
    name: "Aroma Plus Grey Series Decent [B1106] 20A 1 Way Modular Switch (1M)",
    code: "B1106",
    brand: "Aroma plus",
    category: "switches",
    price: 54,
    originalPrice: 72,
    discountPercent: 25,
    emoji: "🔘",
    spec: "Grey Series 20 Amp. 1 Way Decent modular power switch (1M) • Heavy duty silver contacts • IS:3854 ISI Certified • Packaging: 20 pcs • MRP: ₹72.00",
    images: ["product-images/aroma-grey-b1106.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-b1107-20a-2way",
    name: "Aroma Plus Grey Series Decent [B1107] 20A 2 Way Modular Switch (1M)",
    code: "B1107",
    brand: "Aroma plus",
    category: "switches",
    price: 60,
    originalPrice: 80,
    discountPercent: 25,
    emoji: "🔘",
    spec: "Grey Series 20 Amp. 2 Way Decent modular power switch (1M) with dual horizontal bar indicator • Packaging: 20 pcs • MRP: ₹80.00",
    images: ["product-images/aroma-grey-b1107.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-b1108-20a-1way-ind",
    name: "Aroma Plus Grey Series Decent [B1108] 20A 1 Way Modular Switch with Indicator (1M)",
    code: "B1108",
    brand: "Aroma plus",
    category: "switches",
    price: 61.5,
    originalPrice: 82,
    discountPercent: 25,
    emoji: "🔴",
    spec: "Grey Series 20 Amp. 1 Way Decent modular power switch with indicator (1M) • Packaging: 20 pcs • MRP: ₹82.00",
    images: ["product-images/aroma-grey-b1108.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Indicator": "Red Neon Glow",
      "Packaging": "20 pcs"
    }
  },

  // --- SECTION 5: CHROME SWITCHES 1 MODULE (1M) ---
  {
    id: "aroma-grey-c1101-chrome-1way",
    name: "Aroma Plus Grey Series Chrome [C1101] 10A 1 Way Modular Switch (1M)",
    code: "C1101",
    brand: "Aroma plus",
    category: "switches",
    price: 52.5,
    originalPrice: 70,
    discountPercent: 25,
    emoji: "✨",
    spec: "Grey Series 10 Amp. 1 Way modular switch with premium vertical chrome insert (1M) in matte grey finish • Packaging: 20 pcs • IS:3854 ISI Certified • MRP: ₹70.00",
    images: ["product-images/aroma-grey-c1101.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series Chrome (ELEVE11+)",
      "Finish": "Matte Grey with Chrome Strip",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-c1102-chrome-2way",
    name: "Aroma Plus Grey Series Chrome [C1102] 10A 2 Way Modular Switch (1M)",
    code: "C1102",
    brand: "Aroma plus",
    category: "switches",
    price: 61.5,
    originalPrice: 82,
    discountPercent: 25,
    emoji: "✨",
    spec: "Grey Series 10 Amp. 2 Way modular switch with premium chrome insert and directional markings (1M) • Packaging: 20 pcs • MRP: ₹82.00",
    images: ["product-images/aroma-grey-c1102.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series Chrome (ELEVE11+)",
      "Finish": "Matte Grey with Chrome Strip",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-c1103-chrome-bell",
    name: "Aroma Plus Grey Series Chrome [C1103] 10A Bell Push Modular Switch (1M)",
    code: "C1103",
    brand: "Aroma plus",
    category: "switches",
    price: 61.5,
    originalPrice: 82,
    discountPercent: 25,
    emoji: "🔔",
    spec: "Grey Series 10 Amp. Bell Push modular switch with chrome insert and bell icon (1M) • Packaging: 20 pcs • MRP: ₹82.00",
    images: ["product-images/aroma-grey-c1103.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series Chrome (ELEVE11+)",
      "Finish": "Matte Grey with Chrome Strip",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-c1106-chrome-20a-1way",
    name: "Aroma Plus Grey Series Chrome [C1106] 20A 1 Way Modular Switch (1M)",
    code: "C1106",
    brand: "Aroma plus",
    category: "switches",
    price: 69,
    originalPrice: 92,
    discountPercent: 25,
    emoji: "✨",
    spec: "Grey Series 20 Amp. 1 Way modular switch with premium chrome insert and '20A.' marking (1M) • Packaging: 20 pcs • MRP: ₹92.00",
    images: ["product-images/aroma-grey-c1106.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series Chrome (ELEVE11+)",
      "Finish": "Matte Grey with Chrome Strip",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-grey-c1107-chrome-20a-2way",
    name: "Aroma Plus Grey Series Chrome [C1107] 20A 2 Way Modular Switch (1M)",
    code: "C1107",
    brand: "Aroma plus",
    category: "switches",
    price: 76.5,
    originalPrice: 102,
    discountPercent: 25,
    emoji: "✨",
    spec: "Grey Series 20 Amp. 2 Way modular switch with chrome insert and '20A.' marking (1M) • Packaging: 20 pcs • MRP: ₹102.00",
    images: ["product-images/aroma-grey-c1107.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series Chrome (ELEVE11+)",
      "Finish": "Matte Grey with Chrome Strip",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },

  // --- SECTION 6: DECENT 10A. SWITCHES 2 MODULE (2M) ---
  {
    id: "aroma-grey-b1114-decent-2m-1way",
    name: "Aroma Plus Grey Series Decent [B1114] 10A 1 Way Modular Switch (2M)",
    code: "B1114",
    brand: "Aroma plus",
    category: "switches",
    price: 81,
    originalPrice: 108,
    discountPercent: 25,
    emoji: "🔘",
    spec: "Grey Series 10 Amp. 1 Way Decent large modular rocker switch (2M) in matte grey finish • Packaging: 10 pcs • IS:3854 ISI Certified • MRP: ₹108.00",
    images: ["product-images/aroma-grey-b1114.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Grey Series (ELEVE11+)",
      "Finish": "Matte Grey",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-grey-b1118-decent-2m-bell-ind",
    name: "Aroma Plus Grey Series Decent [B1118] 10A Bell Push Modular Switch with Indicator (2M)",
    code: "B1118",
    brand: "Aroma plus",
    category: "switches",
    price: 90,
    originalPrice: 120,
    discountPercent: 25,
    emoji: "🔔",
    spec: "Grey Series 10 Amp. Bell Push Decent large modular switch with indicator (2M) • Packaging: 10 pcs • MRP: ₹120.00",
    images: ["product-images/aroma-grey-b1118.webp"],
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

  // --- SECTION 7: DECENT SWITCHES 2 MODULE (2M) ---
  {
    id: "aroma-grey-b1119-decent-2m-20a-1way",
    name: "Aroma Plus Grey Series Decent [B1119] 20A 1 Way Modular Switch (2M)",
    code: "B1119",
    brand: "Aroma plus",
    category: "switches",
    price: 90,
    originalPrice: 120,
    discountPercent: 25,
    emoji: "🔘",
    spec: "Grey Series 20 Amp. 1 Way Decent large modular power switch (2M) • Packaging: 10 pcs • IS:3854 ISI Certified • MRP: ₹120.00",
    images: ["product-images/aroma-grey-b1119.webp"],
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
    id: "aroma-grey-b1120-decent-2m-20a-2way",
    name: "Aroma Plus Grey Series Decent [B1120] 20A 2 Way Modular Switch (2M)",
    code: "B1120",
    brand: "Aroma plus",
    category: "switches",
    price: 105,
    originalPrice: 140,
    discountPercent: 25,
    emoji: "🔘",
    spec: "Grey Series 20 Amp. 2 Way Decent large modular power switch (2M) with dual bar markings • Packaging: 10 pcs • MRP: ₹140.00",
    images: ["product-images/aroma-grey-b1120.webp"],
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
    id: "aroma-grey-b1121-decent-2m-20a-1way-ind",
    name: "Aroma Plus Grey Series Decent [B1121] 20A 1 Way Modular Switch with Indicator (2M)",
    code: "B1121",
    brand: "Aroma plus",
    category: "switches",
    price: 97.5,
    originalPrice: 130,
    discountPercent: 25,
    emoji: "🔴",
    spec: "Grey Series 20 Amp. 1 Way Decent large modular power switch with indicator (2M) • Packaging: 10 pcs • MRP: ₹130.00",
    images: ["product-images/aroma-grey-b1121.webp"],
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
    id: "aroma-grey-b1122-decent-2m-32a-dp-ind",
    name: "Aroma Plus Grey Series Decent [B1122] 32A D.P. Modular Switch with Indicator (2M)",
    code: "B1122",
    brand: "Aroma plus",
    category: "switches",
    price: 161.25,
    originalPrice: 215,
    discountPercent: 25,
    emoji: "⚡",
    spec: "Grey Series 32 Amp. Heavy Duty Double Pole (D.P.) modular switch with indicator (2M) • For AC, Geysers & heavy loads • Packaging: 10 pcs • MRP: ₹215.00",
    images: ["product-images/aroma-grey-b1122.webp"],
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
  }
];

console.log('Page 9 Grey Series products count:', page9GreyProducts.length);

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

// Add the 29 new Page 9 Grey Series products into updatedProducts (ensuring no duplicate IDs)
const existingUpdatedIds = new Set(updatedProducts.map(p => p.id));
let addedCount = 0;
for (const gp of page9GreyProducts) {
  if (!existingUpdatedIds.has(gp.id)) {
    updatedProducts.push(gp);
    addedCount++;
  }
}
console.log(`Added ${addedCount} new Grey Series products.`);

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
