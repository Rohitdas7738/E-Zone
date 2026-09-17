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

// -------------------------------------------------------------
// PAGE 11: ELEVE11+ MODULAR SERIES - BLACK SERIES / MATT BLACK
// 35% discount: price = Math.round(mrp * 0.65 * 100) / 100
// -------------------------------------------------------------
const page11BlackProducts = [
  // SECTION 1: MASTER SWITCHES 1 MODULE
  {
    id: "aroma-black-a1101-master-1way",
    name: "Aroma Plus Black Series Master [A1101] 10A 1 Way Modular Switch (1M)",
    code: "A1101",
    brand: "Aroma plus",
    category: "switches",
    price: 35.75,
    originalPrice: 55,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 10 Amp. 1 Way Master modular switch (1M) in premium matt black finish • IS:3854 ISI Certified • Packaging: 20 pcs • MRP: ₹55.00",
    images: ["product-images/aroma-black-a1101.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-a1101-solo-1way",
    name: "Aroma Plus Black Series Solo [A1101] 10A 1 Way Modular Switch (1M)",
    code: "A1101-Solo",
    brand: "Aroma plus",
    category: "switches",
    price: 35.75,
    originalPrice: 55,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 10 Amp. 1 Way Solo switch (1M) in sleek matt black finish • IS:3854 ISI Certified • Packaging: 20 pcs • MRP: ₹55.00",
    images: ["product-images/aroma-black-a1101-solo.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-a1102-master-2way",
    name: "Aroma Plus Black Series Master [A1102] 10A 2 Way Modular Switch (1M)",
    code: "A1102",
    brand: "Aroma plus",
    category: "switches",
    price: 46.8,
    originalPrice: 72,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 10 Amp. 2 Way Master switch (1M) with dual white indicator dots in matt black • Packaging: 20 pcs • MRP: ₹72.00",
    images: ["product-images/aroma-black-a1102.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-a1103-master-bell",
    name: "Aroma Plus Black Series Master [A1103] 10A Bell Push Switch (1M)",
    code: "A1103",
    brand: "Aroma plus",
    category: "switches",
    price: 46.8,
    originalPrice: 72,
    discountPercent: 35,
    emoji: "🔔",
    spec: "Black Series 10 Amp. Bell Push switch (1M) with bell symbol in matt black • Packaging: 20 pcs • MRP: ₹72.00",
    images: ["product-images/aroma-black-a1103.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-a1104-master-1way-ind",
    name: "Aroma Plus Black Series Master [A1104] 10A 1 Way Switch with Indicator (1M)",
    code: "A1104",
    brand: "Aroma plus",
    category: "switches",
    price: 42.25,
    originalPrice: 65,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 10 Amp. 1 Way Master switch (1M) with luminous indicator in matt black • Packaging: 20 pcs • MRP: ₹65.00",
    images: ["product-images/aroma-black-a1104.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-a1105-master-bell-ind",
    name: "Aroma Plus Black Series Master [A1105] 10A Bell Push Switch with Indicator (1M)",
    code: "A1105",
    brand: "Aroma plus",
    category: "switches",
    price: 50.05,
    originalPrice: 77,
    discountPercent: 35,
    emoji: "🔔",
    spec: "Black Series 10 Amp. Bell Push switch (1M) with bell icon and luminous indicator in matt black • Packaging: 20 pcs • MRP: ₹77.00",
    images: ["product-images/aroma-black-a1105.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  // SECTION 2: MASTER 20A SWITCHES 1 MODULE
  {
    id: "aroma-black-a1106-master-20a-1way",
    name: "Aroma Plus Black Series Master [A1106] 20A 1 Way Modular Switch (1M)",
    code: "A1106",
    brand: "Aroma plus",
    category: "switches",
    price: 46.8,
    originalPrice: 72,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 20 Amp. 1 Way Master heavy duty switch (1M) in matt black finish • IS:3854 ISI Certified • Packaging: 20 pcs • MRP: ₹72.00",
    images: ["product-images/aroma-black-a1106.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-a1107-master-20a-2way",
    name: "Aroma Plus Black Series Master [A1107] 20A 2 Way Modular Switch (1M)",
    code: "A1107",
    brand: "Aroma plus",
    category: "switches",
    price: 52,
    originalPrice: 80,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 20 Amp. 2 Way Master heavy duty switch (1M) with dual dots in matt black • Packaging: 20 pcs • MRP: ₹80.00",
    images: ["product-images/aroma-black-a1107.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-a1108-master-20a-1way-ind",
    name: "Aroma Plus Black Series Master [A1108] 20A 1 Way Switch with Indicator (1M)",
    code: "A1108",
    brand: "Aroma plus",
    category: "switches",
    price: 53.3,
    originalPrice: 82,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 20 Amp. 1 Way Master power switch (1M) with luminous indicator in matt black • Packaging: 20 pcs • MRP: ₹82.00",
    images: ["product-images/aroma-black-a1108.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  // SECTION 3: DECENT SWITCHES 1 MODULE
  {
    id: "aroma-black-b1101-decent-1way",
    name: "Aroma Plus Black Series Decent [B1101] 10A 1 Way Modular Switch (1M)",
    code: "B1101",
    brand: "Aroma plus",
    category: "switches",
    price: 35.75,
    originalPrice: 55,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 10 Amp. 1 Way Decent modular switch (1M) with textured rocker base in matt black • IS:3854 ISI Certified • Packaging: 20 pcs • MRP: ₹55.00",
    images: ["product-images/aroma-black-b1101.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-b1101-rock-1way",
    name: "Aroma Plus Black Series Rock [B1101] 10A 1 Way Modular Switch (1M)",
    code: "B1101-Rock",
    brand: "Aroma plus",
    category: "switches",
    price: 35.75,
    originalPrice: 55,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 10 Amp. 1 Way Rock modular switch (1M) in matt black finish • IS:3854 ISI Certified • Packaging: 20 pcs • MRP: ₹55.00",
    images: ["product-images/aroma-black-b1101-rock.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-b1102-decent-2way",
    name: "Aroma Plus Black Series Decent [B1102] 10A 2 Way Modular Switch (1M)",
    code: "B1102",
    brand: "Aroma plus",
    category: "switches",
    price: 46.8,
    originalPrice: 72,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 10 Amp. 2 Way Decent switch (1M) with dual bar markings in matt black • Packaging: 20 pcs • MRP: ₹72.00",
    images: ["product-images/aroma-black-b1102.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-b1103-decent-bell",
    name: "Aroma Plus Black Series Decent [B1103] 10A Bell Push Switch (1M)",
    code: "B1103",
    brand: "Aroma plus",
    category: "switches",
    price: 46.8,
    originalPrice: 72,
    discountPercent: 35,
    emoji: "🔔",
    spec: "Black Series 10 Amp. Bell Push switch (1M) with bell icon in matt black • Packaging: 20 pcs • MRP: ₹72.00",
    images: ["product-images/aroma-black-b1103.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-b1104-decent-1way-ind",
    name: "Aroma Plus Black Series Decent [B1104] 10A 1 Way Switch with Indicator (1M)",
    code: "B1104",
    brand: "Aroma plus",
    category: "switches",
    price: 42.25,
    originalPrice: 65,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 10 Amp. 1 Way Decent switch (1M) with luminous indicator in matt black • Packaging: 20 pcs • MRP: ₹65.00",
    images: ["product-images/aroma-black-b1104.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-b1105-decent-bell-ind",
    name: "Aroma Plus Black Series Decent [B1105] 10A Bell Push Switch with Indicator (1M)",
    code: "B1105",
    brand: "Aroma plus",
    category: "switches",
    price: 50.05,
    originalPrice: 77,
    discountPercent: 35,
    emoji: "🔔",
    spec: "Black Series 10 Amp. Bell Push switch (1M) with bell icon and luminous indicator in matt black • Packaging: 20 pcs • MRP: ₹77.00",
    images: ["product-images/aroma-black-b1105.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  // SECTION 4: DECENT 20A SWITCHES 1 MODULE
  {
    id: "aroma-black-b1106-decent-20a-1way",
    name: "Aroma Plus Black Series Decent [B1106] 20A 1 Way Modular Switch (1M)",
    code: "B1106",
    brand: "Aroma plus",
    category: "switches",
    price: 46.8,
    originalPrice: 72,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 20 Amp. 1 Way Decent heavy duty switch (1M) in matt black finish • IS:3854 ISI Certified • Packaging: 20 pcs • MRP: ₹72.00",
    images: ["product-images/aroma-black-b1106.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-b1107-decent-20a-2way",
    name: "Aroma Plus Black Series Decent [B1107] 20A 2 Way Modular Switch (1M)",
    code: "B1107",
    brand: "Aroma plus",
    category: "switches",
    price: 52,
    originalPrice: 80,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 20 Amp. 2 Way Decent heavy duty switch (1M) with dual bars in matt black • Packaging: 20 pcs • MRP: ₹80.00",
    images: ["product-images/aroma-black-b1107.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-b1108-decent-20a-1way-ind",
    name: "Aroma Plus Black Series Decent [B1108] 20A 1 Way Switch with Indicator (1M)",
    code: "B1108",
    brand: "Aroma plus",
    category: "switches",
    price: 53.3,
    originalPrice: 82,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 20 Amp. 1 Way Decent power switch (1M) with luminous indicator in matt black • Packaging: 20 pcs • MRP: ₹82.00",
    images: ["product-images/aroma-black-b1108.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  // SECTION 5: CHROME SWITCHES 1 MODULE
  {
    id: "aroma-black-c1101-chrome-10a-1way",
    name: "Aroma Plus Black Series Chrome [C1101] 10A 1 Way Modular Switch (1M)",
    code: "C1101",
    brand: "Aroma plus",
    category: "switches",
    price: 45.5,
    originalPrice: 70,
    discountPercent: 35,
    emoji: "✨",
    spec: "Black Series 10 Amp. 1 Way Chrome accent switch (1M) in matt black with sleek metallic mirror strip • IS:3854 ISI Certified • Packaging: 20 pcs • MRP: ₹70.00",
    images: ["product-images/aroma-black-c1101.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black with Chrome Insert",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-c1102-chrome-10a-2way",
    name: "Aroma Plus Black Series Chrome [C1102] 10A 2 Way Modular Switch (1M)",
    code: "C1102",
    brand: "Aroma plus",
    category: "switches",
    price: 53.3,
    originalPrice: 82,
    discountPercent: 35,
    emoji: "✨",
    spec: "Black Series 10 Amp. 2 Way Chrome accent switch (1M) with directional arrows in matt black • Packaging: 20 pcs • MRP: ₹82.00",
    images: ["product-images/aroma-black-c1102.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black with Chrome Insert",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-c1103-chrome-10a-bell",
    name: "Aroma Plus Black Series Chrome [C1103] 10A Bell Push Modular Switch (1M)",
    code: "C1103",
    brand: "Aroma plus",
    category: "switches",
    price: 53.3,
    originalPrice: 82,
    discountPercent: 35,
    emoji: "🔔",
    spec: "Black Series 10 Amp. Bell Push Chrome switch (1M) with bell symbol in matt black • Packaging: 20 pcs • MRP: ₹82.00",
    images: ["product-images/aroma-black-c1103.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black with Chrome Insert",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-c1106-chrome-20a-1way",
    name: "Aroma Plus Black Series Chrome [C1106] 20A 1 Way Modular Switch (1M)",
    code: "C1106",
    brand: "Aroma plus",
    category: "switches",
    price: 59.8,
    originalPrice: 92,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Black Series 20 Amp. 1 Way Chrome heavy-duty power switch (1M) in matt black finish • Packaging: 20 pcs • MRP: ₹92.00",
    images: ["product-images/aroma-black-c1106.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black with Chrome Insert",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-c1107-chrome-20a-2way",
    name: "Aroma Plus Black Series Chrome [C1107] 20A 2 Way Modular Switch (1M)",
    code: "C1107",
    brand: "Aroma plus",
    category: "switches",
    price: 66.3,
    originalPrice: 102,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Black Series 20 Amp. 2 Way Chrome heavy-duty switch (1M) with directional markings in matt black • Packaging: 20 pcs • MRP: ₹102.00",
    images: ["product-images/aroma-black-c1107.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black with Chrome Insert",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  // SECTION 6: DECENT 10A SWITCHES 2 MODULE
  {
    id: "aroma-black-b1114-decent-10a-1way-2m",
    name: "Aroma Plus Black Series Decent [B1114] 10A 1 Way Modular Switch (2M)",
    code: "B1114",
    brand: "Aroma plus",
    category: "switches",
    price: 70.2,
    originalPrice: 108,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 10 Amp. 1 Way Decent wide modular switch (2M) in matt black finish • IS:3854 ISI Certified • Packaging: 10 pcs • MRP: ₹108.00",
    images: ["product-images/aroma-black-b1114.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-black-b1118-decent-10a-bell-ind-2m",
    name: "Aroma Plus Black Series Decent [B1118] 10A Bell Push Switch with Indicator (2M)",
    code: "B1118",
    brand: "Aroma plus",
    category: "switches",
    price: 78,
    originalPrice: 120,
    discountPercent: 35,
    emoji: "🔔",
    spec: "Black Series 10 Amp. Bell Push switch (2M) with indicator and bell symbol in matt black • Packaging: 10 pcs • MRP: ₹120.00",
    images: ["product-images/aroma-black-b1118.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  // SECTION 7: DECENT SWITCHES 2 MODULE
  {
    id: "aroma-black-b1119-decent-20a-1way-2m",
    name: "Aroma Plus Black Series Decent [B1119] 20A 1 Way Modular Switch (2M)",
    code: "B1119",
    brand: "Aroma plus",
    category: "switches",
    price: 78,
    originalPrice: 120,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 20 Amp. 1 Way Decent wide modular switch (2M) in matt black finish • IS:3854 ISI Certified • Packaging: 10 pcs • MRP: ₹120.00",
    images: ["product-images/aroma-black-b1119.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-black-b1120-decent-20a-2way-2m",
    name: "Aroma Plus Black Series Decent [B1120] 20A 2 Way Modular Switch (2M)",
    code: "B1120",
    brand: "Aroma plus",
    category: "switches",
    price: 91,
    originalPrice: 140,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 20 Amp. 2 Way Decent wide switch (2M) with dual bar markings in matt black • Packaging: 10 pcs • MRP: ₹140.00",
    images: ["product-images/aroma-black-b1120.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-black-b1121-decent-20a-1way-ind-2m",
    name: "Aroma Plus Black Series Decent [B1121] 20A 1 Way Switch with Indicator (2M)",
    code: "B1121",
    brand: "Aroma plus",
    category: "switches",
    price: 84.5,
    originalPrice: 130,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 20 Amp. 1 Way Decent wide switch (2M) with luminous indicator in matt black • Packaging: 10 pcs • MRP: ₹130.00",
    images: ["product-images/aroma-black-b1121.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-black-b1122-decent-32a-dp-ind-2m",
    name: "Aroma Plus Black Series Decent [B1122] 32A D.P. Switch with Indicator (2M)",
    code: "B1122",
    brand: "Aroma plus",
    category: "switches",
    price: 139.75,
    originalPrice: 215,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Black Series 32 Amp. Double Pole heavy duty switch (2M) with indicator in matt black • Packaging: 10 pcs • MRP: ₹215.00",
    images: ["product-images/aroma-black-b1122.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "32 Amp",
      "Pole": "Double Pole (2P)",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  }
];

// -------------------------------------------------------------
// PAGE 12: ELECTRIC SOLUTION - MATT BLACK
// 35% discount: price = Math.round(mrp * 0.65 * 100) / 100
// -------------------------------------------------------------
const page12BlackProducts = [
  // SECTION 1: SPARKLE SWITCHES 2 MODULE
  {
    id: "aroma-black-a1118-sparkle-bell-ind-2m",
    name: "Aroma Plus Black Series Sparkle [A1118] 10A Bell Push Switch with Indicator (2M)",
    code: "A1118",
    brand: "Aroma plus",
    category: "switches",
    price: 78,
    originalPrice: 120,
    discountPercent: 35,
    emoji: "🔔",
    spec: "Black Series 10 Amp. Bell Push modular switch with indicator (2M) in matt black finish • Packaging: 10 pcs • MRP: ₹120.00",
    images: ["product-images/aroma-black-a1118.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "10 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Indicator": "Red Neon Glow",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-black-a1119-sparkle-20a-1way-2m",
    name: "Aroma Plus Black Series Sparkle [A1119] 20A 1 Way Modular Switch (2M)",
    code: "A1119",
    brand: "Aroma plus",
    category: "switches",
    price: 78,
    originalPrice: 120,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 20 Amp. 1 Way modular switch (2M) in matt black finish • IS:3854 ISI Certified • Packaging: 10 pcs • MRP: ₹120.00",
    images: ["product-images/aroma-black-a1119.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-black-a1120-sparkle-20a-2way-2m",
    name: "Aroma Plus Black Series Sparkle [A1120] 20A 2 Way Modular Switch (2M)",
    code: "A1120",
    brand: "Aroma plus",
    category: "switches",
    price: 91,
    originalPrice: 140,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 20 Amp. 2 Way modular switch (2M) in matt black finish • Packaging: 10 pcs • MRP: ₹140.00",
    images: ["product-images/aroma-black-a1120.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-black-a1121-sparkle-20a-1way-ind-2m",
    name: "Aroma Plus Black Series Sparkle [A1121] 20A 1 Way Modular Switch with Indicator (2M)",
    code: "A1121",
    brand: "Aroma plus",
    category: "switches",
    price: 84.5,
    originalPrice: 130,
    discountPercent: 35,
    emoji: "🔘",
    spec: "Black Series 20 Amp. 1 Way power switch with red neon indicator (2M) in matt black • Packaging: 10 pcs • MRP: ₹130.00",
    images: ["product-images/aroma-black-a1121.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "20 Amp",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Indicator": "Red Neon Glow",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-black-a1122-sparkle-32a-dp-ind-2m",
    name: "Aroma Plus Black Series Sparkle [A1122] 32A D.P. Switch with Indicator (2M)",
    code: "A1122",
    brand: "Aroma plus",
    category: "switches",
    price: 139.75,
    originalPrice: 215,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Black Series 32 Amp. Double Pole main power switch with indicator (2M) in matt black • Packaging: 10 pcs • MRP: ₹215.00",
    images: ["product-images/aroma-black-a1122.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "32 Amp",
      "Pole": "Double Pole (2P)",
      "Voltage": "240V AC",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  // SECTION 2: SOCKETS
  {
    id: "aroma-black-a1123-2pin-socket-fr",
    name: "Aroma Plus Black Series [A1123] 6A 2 Pin Socket F/R (1M)",
    code: "A1123",
    brand: "Aroma plus",
    category: "sockets",
    price: 40.3,
    originalPrice: 62,
    discountPercent: 35,
    emoji: "🔌",
    spec: "Black Series 6 Amp. 2 Pin Socket Flat/Round (1M) in matt black finish • Packaging: 20 pcs • MRP: ₹62.00",
    images: ["product-images/aroma-black-a1123.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "6 Amp",
      "Type": "2 Pin Socket (F/R)",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-a1123a-2pin-socket",
    name: "Aroma Plus Black Series [A1123A] 6A 2 Pin Socket (1M)",
    code: "A1123A",
    brand: "Aroma plus",
    category: "sockets",
    price: 40.3,
    originalPrice: 62,
    discountPercent: 35,
    emoji: "🔌",
    spec: "Black Series 6 Amp. 2 Pin Socket (1M) in matt black finish • Packaging: 20 pcs • MRP: ₹62.00",
    images: ["product-images/aroma-black-a1123a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "6 Amp",
      "Type": "2 Pin Socket",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-a1124a-3pin-socket",
    name: "Aroma Plus Black Series [A1124A] 6A 3 Pin Socket (2M)",
    code: "A1124A",
    brand: "Aroma plus",
    category: "sockets",
    price: 40.95,
    originalPrice: 63,
    discountPercent: 35,
    emoji: "🔌",
    spec: "Black Series 6 Amp. 3 Pin Socket (2M) in matt black finish • Packaging: 10 pcs • MRP: ₹63.00",
    images: ["product-images/aroma-black-a1124a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "6 Amp",
      "Type": "3 Pin Socket",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-black-a1125-multi-socket",
    name: "Aroma Plus Black Series [A1125] 6A Multi Socket with Safety Shutter (2M)",
    code: "A1125",
    brand: "Aroma plus",
    category: "sockets",
    price: 68.25,
    originalPrice: 105,
    discountPercent: 35,
    emoji: "🔌",
    spec: "Black Series 6 Amp. Multi Socket with integrated child safety shutter (2M) in matt black • Packaging: 10 pcs • MRP: ₹105.00",
    images: ["product-images/aroma-black-a1125.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "6 Amp",
      "Safety Shutter": "Yes",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  // SECTION 3: DECENT SWITCHES 1 MODULE (Universal & International Sockets)
  {
    id: "aroma-black-a1126-universal-socket",
    name: "Aroma Plus Black Series [A1126] 6&16A Universal Socket with Safety Shutter (2M)",
    code: "A1126",
    brand: "Aroma plus",
    category: "sockets",
    price: 88.4,
    originalPrice: 136,
    discountPercent: 35,
    emoji: "🔌",
    spec: "Black Series 6 & 16 Amp. Combined Universal power socket with safety shutter (2M) in matt black • IS:1293 ISI Certified • Packaging: 10 pcs • MRP: ₹136.00",
    images: ["product-images/aroma-black-a1126.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "6A & 16A Universal",
      "Safety Shutter": "Yes",
      "Module": "2 Module (2M)",
      "Standard": "IS:1293 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-black-a1127-universal-socket-hd",
    name: "Aroma Plus Black Series [A1127] 10&25A Universal Socket with Safety Shutter Heavy Duty (2M)",
    code: "A1127",
    brand: "Aroma plus",
    category: "sockets",
    price: 104,
    originalPrice: 160,
    discountPercent: 35,
    emoji: "🔌",
    spec: "Black Series 10 & 25 Amp. Heavy Duty Universal power socket with safety shutter (2M) in matt black • Packaging: 10 pcs • MRP: ₹160.00",
    images: ["product-images/aroma-black-a1127.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "10A & 25A Heavy Duty",
      "Safety Shutter": "Yes",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-black-a1127a-universal-socket",
    name: "Aroma Plus Black Series [A1127A] 6&16A Universal Socket (2M)",
    code: "A1127A",
    brand: "Aroma plus",
    category: "sockets",
    price: 97.5,
    originalPrice: 150,
    discountPercent: 35,
    emoji: "🔌",
    spec: "Black Series 6 & 16 Amp. Universal power socket (2M) in matt black finish • IS:1293 ISI Certified • Packaging: 10 pcs • MRP: ₹150.00",
    images: ["product-images/aroma-black-a1127a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "6A & 16A Universal",
      "Module": "2 Module (2M)",
      "Standard": "IS:1293 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-black-a1128-international-socket",
    name: "Aroma Plus Black Series [A1128] 13A International Socket with Safety Shutter (2M)",
    code: "A1128",
    brand: "Aroma plus",
    category: "sockets",
    price: 123.5,
    originalPrice: 190,
    discountPercent: 35,
    emoji: "🔌",
    spec: "Black Series 13 Amp. All-Pin International socket with safety shutter (2M) in matt black • Packaging: 10 pcs • MRP: ₹190.00",
    images: ["product-images/aroma-black-a1128.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "13 Amp International",
      "Safety Shutter": "Yes",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  // SECTION 4: DIMMERS & FAN REGULATORS
  {
    id: "aroma-black-a1129-mini-dimmer",
    name: "Aroma Plus Black Series [A1129] Mini Dimmer 450 Watts (1M)",
    code: "A1129",
    brand: "Aroma plus",
    category: "dimmers and regulators",
    price: 113.75,
    originalPrice: 175,
    discountPercent: 35,
    emoji: "🎛️",
    spec: "Black Series 450W Mini rotary light dimmer (1M) in matt black finish • Packaging: 10 pcs • MRP: ₹175.00",
    images: ["product-images/aroma-black-a1129.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Power Rating": "450 Watts",
      "Module": "1 Module (1M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-black-a1130-fan-regulator-4step",
    name: "Aroma Plus Black Series [A1130] 4 Step Fan Regulator (1M)",
    code: "A1130",
    brand: "Aroma plus",
    category: "dimmers and regulators",
    price: 165.75,
    originalPrice: 255,
    discountPercent: 35,
    emoji: "🌀",
    spec: "Black Series 4 Step step-type rotary fan speed controller (1M) in matt black • Packaging: 10 pcs • MRP: ₹255.00",
    images: ["product-images/aroma-black-a1130.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Steps": "4 Step Rotary",
      "Module": "1 Module (1M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-black-a1131-medium-dimmer",
    name: "Aroma Plus Black Series [A1131] Medium Dimmer 450 Watts (2M)",
    code: "A1131",
    brand: "Aroma plus",
    category: "dimmers and regulators",
    price: 133.25,
    originalPrice: 205,
    discountPercent: 35,
    emoji: "🎛️",
    spec: "Black Series 450W Medium rotary light dimmer (2M) in matt black finish • Packaging: 10 pcs • MRP: ₹205.00",
    images: ["product-images/aroma-black-a1131.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Power Rating": "450 Watts",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-black-a1132-fan-regulator-5step",
    name: "Aroma Plus Black Series [A1132] 5 Step Fan Regulator (2M)",
    code: "A1132",
    brand: "Aroma plus",
    category: "dimmers and regulators",
    price: 178.75,
    originalPrice: 275,
    discountPercent: 35,
    emoji: "🌀",
    spec: "Black Series 5 Step step-type rotary fan speed controller (2M) in matt black • Packaging: 10 pcs • MRP: ₹275.00",
    images: ["product-images/aroma-black-a1132.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Steps": "5 Step Rotary",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  // SECTION 5: SUPPORT MODULES
  {
    id: "aroma-black-a1133-blank-plate",
    name: "Aroma Plus Black Series [A1133] Blank Plate Module (1M)",
    code: "A1133",
    brand: "Aroma plus",
    category: "accessories",
    price: 13,
    originalPrice: 20,
    discountPercent: 35,
    emoji: "⬛",
    spec: "Black Series 1M Blanking dummy plate module in matt black finish • Packaging: 50 pcs • MRP: ₹20.00",
    images: ["product-images/aroma-black-a1133.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Type": "Blank Dummy Module",
      "Module": "1 Module (1M)",
      "Packaging": "50 pcs"
    }
  },
  {
    id: "aroma-black-a1134-neon-indicator",
    name: "Aroma Plus Black Series [A1134] 6 Amp Neon Indicator (1M)",
    code: "A1134",
    brand: "Aroma plus",
    category: "accessories",
    price: 41.6,
    originalPrice: 64,
    discountPercent: 35,
    emoji: "🔴",
    spec: "Black Series 6 Amp. Red neon lamp indicator module (1M) in matt black finish • Packaging: 20 pcs • MRP: ₹64.00",
    images: ["product-images/aroma-black-a1134.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "6 Amp",
      "Indicator Type": "Neon Glow (Rectangular)",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-a1134a-neon-indicator-round",
    name: "Aroma Plus Black Series [A1134A] 6 Amp Neon Indicator Round Ring (1M)",
    code: "A1134A",
    brand: "Aroma plus",
    category: "accessories",
    price: 44.2,
    originalPrice: 68,
    discountPercent: 35,
    emoji: "🔴",
    spec: "Black Series 6 Amp. Round ring design red neon indicator (1M) in matt black finish • Packaging: 20 pcs • MRP: ₹68.00",
    images: ["product-images/aroma-black-a1134a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "6 Amp",
      "Indicator Type": "Round Ring Neon Glow",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-a1135-tv-antenna",
    name: "Aroma Plus Black Series [A1135] T.V. Antenna Socket (1M)",
    code: "A1135",
    brand: "Aroma plus",
    category: "accessories",
    price: 46.8,
    originalPrice: 72,
    discountPercent: 35,
    emoji: "📺",
    spec: "Black Series Coaxial TV / DTH antenna socket module (1M) in matt black finish • Packaging: 20 pcs • MRP: ₹72.00",
    images: ["product-images/aroma-black-a1135.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Type": "Coaxial TV Antenna Socket",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-a1136-tel-jack",
    name: "Aroma Plus Black Series [A1136] 2 Line Telephone Jack with Shutter (1M)",
    code: "A1136",
    brand: "Aroma plus",
    category: "accessories",
    price: 53.3,
    originalPrice: 82,
    discountPercent: 35,
    emoji: "📞",
    spec: "Black Series 2 Line RJ11 telephone jack module with protective dust shutter (1M) in matt black • Packaging: 20 pcs • MRP: ₹82.00",
    images: ["product-images/aroma-black-a1136.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Type": "RJ11 2-Line Telephone Jack with Shutter",
      "Module": "1 Module (1M)",
      "Packaging": "20 pcs"
    }
  },
  {
    id: "aroma-black-a1138a-usb-charger",
    name: "Aroma Plus Black Series [A1138A] USB Fast Charger Socket (1M)",
    code: "A1138A",
    brand: "Aroma plus",
    category: "accessories",
    price: 456.3,
    originalPrice: 702,
    discountPercent: 35,
    emoji: "🔋",
    spec: "Black Series High-efficiency USB charging port module with power LED indicator (1M) in matt black • Packaging: 10 pcs • MRP: ₹702.00",
    images: ["product-images/aroma-black-a1138a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Type": "USB Charging Port Module",
      "Module": "1 Module (1M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-black-a1139-kit-kat-fuse",
    name: "Aroma Plus Black Series [A1139] 10A / 16A Kit Kat Fuse (1M)",
    code: "A1139",
    brand: "Aroma plus",
    category: "accessories",
    price: 80.6,
    originalPrice: 124,
    discountPercent: 35,
    emoji: "🛡️",
    spec: "Black Series 10A / 16A Kit Kat porcelain/polycarbonate fuse module (1M) in matt black • Packaging: 10 pcs • MRP: ₹124.00",
    images: ["product-images/aroma-black-a1139.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "10A / 16A",
      "Type": "Kit Kat Fuse Module",
      "Module": "1 Module (1M)",
      "Packaging": "10 pcs"
    }
  },
  // SECTION 6: MOTOR STARTER / TINY TRIP
  {
    id: "aroma-black-a1147-motor-starter",
    name: "Aroma Plus Black Series [A1147] Motor Starter (25A/32A) (2M)",
    code: "A1147",
    brand: "Aroma plus",
    category: "switches",
    price: 240.5,
    originalPrice: 370,
    discountPercent: 35,
    emoji: "⚙️",
    spec: "Black Series Single Phase Motor Starter 25A/32A with start/stop push buttons (2M) in matt black • Packaging: 10 pcs • MRP: ₹370.00",
    images: ["product-images/aroma-black-a1147.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Rating": "25A / 32A Single Phase",
      "Type": "Modular Motor Starter with Push Buttons",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-black-a1148-sp-tiny-trip",
    name: "Aroma Plus Black Series [A1148] 6 to 32A S.P. Tiny Trip MCB Switch (1M)",
    code: "A1148",
    brand: "Aroma plus",
    category: "switches",
    price: 123.5,
    originalPrice: 190,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Black Series 6A to 32A Single Pole Tiny Trip modular MCB breaker switch (1M) in matt black • Packaging: 10 pcs • MRP: ₹190.00",
    images: ["product-images/aroma-black-a1148.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "6A to 32A",
      "Pole": "Single Pole (1P)",
      "Module": "1 Module (1M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-black-a1149-dp-tiny-trip",
    name: "Aroma Plus Black Series [A1149] 6 to 32A D.P. Tiny Trip MCB Switch (2M)",
    code: "A1149",
    brand: "Aroma plus",
    category: "switches",
    price: 276.25,
    originalPrice: 425,
    discountPercent: 35,
    emoji: "⚡",
    spec: "Black Series 6A to 32A Double Pole Tiny Trip modular MCB breaker switch (2M) in matt black • Packaging: 10 pcs • MRP: ₹425.00",
    images: ["product-images/aroma-black-a1149.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "Black Series (ELEVE11+)",
      "Finish": "Matt Black",
      "Current Rating": "6A to 32A",
      "Pole": "Double Pole (2P)",
      "Module": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  }
];

const allNewBlackProducts = [...page11BlackProducts, ...page12BlackProducts];
console.log(`Total new Black Series products to add: ${allNewBlackProducts.length} (Page 11: ${page11BlackProducts.length}, Page 12: ${page12BlackProducts.length})`);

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
  // If same code, sort by color series: White (0) -> Grey (1) -> Black (2)
  const aColor = String(a.name).includes('Black') ? 2 : (String(a.name).includes('Grey') ? 1 : 0);
  const bColor = String(b.name).includes('Black') ? 2 : (String(b.name).includes('Grey') ? 1 : 0);
  return aColor - bColor;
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

// Add the new Black Series products into updatedProducts (ensuring no duplicate IDs)
const existingUpdatedIds = new Set(updatedProducts.map(p => p.id));
let addedCount = 0;
for (const bp of allNewBlackProducts) {
  if (!existingUpdatedIds.has(bp.id)) {
    updatedProducts.push(bp);
    addedCount++;
  } else {
    // If it already existed, replace it to ensure latest values
    const idx = updatedProducts.findIndex(p => p.id === bp.id);
    if (idx !== -1) {
      updatedProducts[idx] = bp;
    }
  }
}
console.log(`Successfully incorporated ${addedCount} new Black Series products into updatedProducts.`);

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
