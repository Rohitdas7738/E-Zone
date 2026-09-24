const fs = require('fs');

const productsFilePath = 'js/data/products.js';
let content = fs.readFileSync(productsFilePath, 'utf8');

// 1. Update the 4 existing combo products with their codes
const comboUpdates = [
  { id: 'aroma-aero-16a-switches-socket-fuse', code: '2515-2518' },
  { id: 'aroma-aero-combined-units', code: '2519-2525' },
  { id: 'aroma-aero-dp-switches', code: '2527-2528' },
  { id: 'aroma-aero-tiny-tripper', code: '2529-2530' },
];

comboUpdates.forEach(update => {
  // Regex to find "id": "update.id", and insert "code": "update.code",
  const idRegex = new RegExp(`("id":\\s*"${update.id}",)`);
  if (!idRegex.test(content)) {
    console.error(`Could not find combo product ${update.id}`);
  } else {
    // Check if code already exists
    const codeCheck = new RegExp(`"id":\\s*"${update.id}"[\\s\\S]*?"code":`);
    // Or check if immediately followed by code
    content = content.replace(idRegex, `$1\n        "code": "${update.code}",`);
    console.log(`Updated combo product ${update.id} with code ${update.code}`);
  }
});

// 2. Prepare the 15 individual products
const newProducts = [
  {
    id: "aroma-aero-2515-16a-1way",
    name: "Aroma Plus AERO+ Series [2515] 16 Amp. 1 Way Switch",
    code: "2515",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 68.4,
    originalPrice: 95,
    discountPercent: 28,
    emoji: "🔘",
    spec: "16 Amp. 1 Way heavy power switch in AERO+ Series • Heavy silver contacts • ISI Certified (IS:3854) • Packaging: 10 pcs • MRP: ₹95.00",
    images: ["product-images/aroma-aero-2515.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "16 Amp. 1 Way Switch",
      "Current Rating": "16 Amp",
      "Voltage": "240V AC",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-aero-2516-16a-2way",
    name: "Aroma Plus AERO+ Series [2516] 16 Amp. 2 Way Switch",
    code: "2516",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 72,
    originalPrice: 100,
    discountPercent: 28,
    emoji: "🔘",
    spec: "16 Amp. 2 Way heavy power switch in AERO+ Series • Dual-control switching • ISI Certified (IS:3854) • Packaging: 10 pcs • MRP: ₹100.00",
    images: ["product-images/aroma-aero-2516.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "16 Amp. 2 Way Switch",
      "Current Rating": "16 Amp",
      "Voltage": "240V AC",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-aero-2517-universal-socket",
    name: "Aroma Plus AERO+ Series [2517] 6 & 16 Amp. Universal Socket",
    code: "2517",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 72,
    originalPrice: 100,
    discountPercent: 28,
    emoji: "🔌",
    spec: "6 & 16 Amp. Universal multi-pin socket in AERO+ Series • Heavy spring bronze grip • ISI Certified (IS:1293) • Packaging: 10 pcs • MRP: ₹100.00",
    images: ["product-images/aroma-aero-2517.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "6 & 16 Amp. Universal Socket",
      "Current Rating": "6A & 16 Amp",
      "Voltage": "240V AC",
      "Standard": "IS:1293 ISI Certified",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-aero-2518-kit-kat-fuse",
    name: "Aroma Plus AERO+ Series [2518] 10 Amp. Kit Kat Fuse (PC)",
    code: "2518",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 46.8,
    originalPrice: 65,
    discountPercent: 28,
    emoji: "⚡",
    spec: "10 Amp. Kit Kat safety fuse module in polycarbonate construction • Reliable circuit protection • Packaging: 10 pcs • MRP: ₹65.00",
    images: ["product-images/aroma-aero-2518.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "10 Amp. Kit Kat Fuse",
      "Current Rating": "10 Amp",
      "Material": "Polycarbonate (PC)",
      "Voltage": "240V AC",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-aero-2519-double-combined-box",
    name: "Aroma Plus AERO+ Series [2519] Double 6 & 16A. 3 In 1 with J. Box",
    code: "2519",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 324,
    originalPrice: 450,
    discountPercent: 28,
    emoji: "🎛️",
    spec: "Double 6 & 16 Amp. 3 In 1 combined power unit with surface junction box • Dual switches, sockets & indicators • Packaging: 05 pcs • MRP: ₹450.00",
    images: ["product-images/aroma-aero-2519.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Combined",
      "Type": "Double 6 & 16A 3 In 1 with Junction Box",
      "Rating": "6A & 16A Dual",
      "Includes": "Surface Junction Box, Dual Switches, Sockets & Indicators",
      "Packaging": "05 pcs"
    }
  },
  {
    id: "aroma-aero-2520-3in1-combined",
    name: "Aroma Plus AERO+ Series [2520] 6 & 16 Amp. 3 In 1 Combined",
    code: "2520",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 115.2,
    originalPrice: 160,
    discountPercent: 28,
    emoji: "🎛️",
    spec: "6 & 16 Amp. 3 In 1 combined switch & socket unit in flush mounting format • Heavy duty polycarbonate • Packaging: 05 pcs • MRP: ₹160.00",
    images: ["product-images/aroma-aero-2520.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Combined",
      "Type": "6 & 16 Amp. 3 In 1 (Flush)",
      "Rating": "6A & 16A, 240V AC",
      "Packaging": "05 pcs"
    }
  },
  {
    id: "aroma-aero-2521-3in1-mcb",
    name: "Aroma Plus AERO+ Series [2521] 6 & 16 Amp. 3 In 1 with MCB",
    code: "2521",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 216,
    originalPrice: 300,
    discountPercent: 28,
    emoji: "🛡️",
    spec: "6 & 16 Amp. 3 In 1 combined unit with integrated mini MCB breaker protection • Overload & short circuit safety • Packaging: 05 pcs • MRP: ₹300.00",
    images: ["product-images/aroma-aero-2521.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Combined",
      "Type": "6 & 16 Amp. 3 In 1 with MCB",
      "Protection": "Integrated Mini MCB Breaker",
      "Rating": "6A & 16A, 240V AC",
      "Packaging": "05 pcs"
    }
  },
  {
    id: "aroma-aero-2522-5in1-combined",
    name: "Aroma Plus AERO+ Series [2522] 6 & 16 Amp. 5 In 1 Combined",
    code: "2522",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 169.2,
    originalPrice: 235,
    discountPercent: 28,
    emoji: "🎛️",
    spec: "6 & 16 Amp. 5 In 1 all-in-one power unit (switch, universal socket, fuse, indicator) • Flush mounting • Packaging: 05 pcs • MRP: ₹235.00",
    images: ["product-images/aroma-aero-2522.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Combined",
      "Type": "6 & 16 Amp. 5 In 1 Unit",
      "Components": "Switch, Universal Socket, Fuse, Neon Indicator",
      "Rating": "6A & 16A, 240V AC",
      "Packaging": "05 pcs"
    }
  },
  {
    id: "aroma-aero-2523-3in1-box",
    name: "Aroma Plus AERO+ Series [2523] 6 & 16 Amp. 3 In 1 with J. Box",
    code: "2523",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 136.8,
    originalPrice: 190,
    discountPercent: 28,
    emoji: "🎛️",
    spec: "6 & 16 Amp. 3 In 1 combined switch & socket complete with heavy surface junction box • Packaging: 05 pcs • MRP: ₹190.00",
    images: ["product-images/aroma-aero-2523.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Combined with J. Box",
      "Type": "6 & 16 Amp. 3 In 1 with Junction Box",
      "Enclosure": "Heavy Surface Junction Box",
      "Rating": "6A & 16A, 240V AC",
      "Packaging": "05 pcs"
    }
  },
  {
    id: "aroma-aero-2524-3in1-mcb-box",
    name: "Aroma Plus AERO+ Series [2524] 6 & 16A. 3 In 1 with MCB with J. Box",
    code: "2524",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 230.4,
    originalPrice: 320,
    discountPercent: 28,
    emoji: "🛡️",
    spec: "6 & 16 Amp. 3 In 1 unit with integrated mini MCB breaker and heavy surface junction box • Complete safety unit • Packaging: 05 pcs • MRP: ₹320.00",
    images: ["product-images/aroma-aero-2524.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Combined with J. Box",
      "Type": "6 & 16A 3 In 1 with MCB & Junction Box",
      "Protection": "Integrated Mini MCB Breaker",
      "Enclosure": "Heavy Surface Junction Box",
      "Packaging": "05 pcs"
    }
  },
  {
    id: "aroma-aero-2525-5in1-box",
    name: "Aroma Plus AERO+ Series [2525] 6 & 16 Amp. 5 In 1 with J. Box",
    code: "2525",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 205.2,
    originalPrice: 285,
    discountPercent: 28,
    emoji: "🎛️",
    spec: "6 & 16 Amp. 5 In 1 combined power unit with heavy surface junction box (switch, socket, fuse, indicator) • Packaging: 05 pcs • MRP: ₹285.00",
    images: ["product-images/aroma-aero-2525.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Combined with J. Box",
      "Type": "6 & 16 Amp. 5 In 1 with Junction Box",
      "Components": "Switch, Universal Socket, Fuse, Neon Indicator, J. Box",
      "Rating": "6A & 16A, 240V AC",
      "Packaging": "05 pcs"
    }
  },
  {
    id: "aroma-aero-2527-32a-surface-dp",
    name: "Aroma Plus AERO+ Series [2527] 32 A. Surface D. P. Switch (PC)",
    code: "2527",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 136.8,
    originalPrice: 190,
    discountPercent: 28,
    emoji: "🔴",
    spec: "32A Double Pole (D.P.) Surface mounting main switch with neon indicator in polycarbonate enclosure • Packaging: 05 pcs • MRP: ₹190.00",
    images: ["product-images/aroma-aero-2527.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ DP Switch",
      "Type": "32A Surface D.P. Switch",
      "Mounting": "Surface PC Box",
      "Current Rating": "32 Amp Double Pole",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "05 pcs"
    }
  },
  {
    id: "aroma-aero-2528-32a-concealed-dp",
    name: "Aroma Plus AERO+ Series [2528] 32 A. Concealed D. P. Switch (PC)",
    code: "2528",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 136.8,
    originalPrice: 190,
    discountPercent: 28,
    emoji: "🔴",
    spec: "32A Double Pole (D.P.) Concealed flush plate mounting main switch with neon indicator • Packaging: 05 pcs • MRP: ₹190.00",
    images: ["product-images/aroma-aero-2528.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ DP Switch",
      "Type": "32A Concealed D.P. Switch",
      "Mounting": "Concealed Flush Plate",
      "Current Rating": "32 Amp Double Pole",
      "Standard": "IS:3854 ISI Certified",
      "Packaging": "05 pcs"
    }
  },
  {
    id: "aroma-aero-2529-sp-tiny-trip",
    name: "Aroma Plus AERO+ Series [2529] S. P. Tiny Trip (6A - 32A)",
    code: "2529",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 126,
    originalPrice: 175,
    discountPercent: 28,
    emoji: "⚡",
    spec: "Single Pole (S.P.) Tiny Tripper mini MCB (6A, 10A, 16A, 20A, 25A, 32A) • 1 Module modular mounting • Overload & short circuit line trip protection • Packaging: 10 pcs • MRP: ₹175.00",
    images: ["product-images/aroma-aero-2529.webp"],
    subVariantPrices: {
      "6A": 126,
      "10A": 126,
      "16A": 126,
      "20A": 126,
      "25A": 126,
      "32A": 126
    },
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Tiny Tripper",
      "Type": "Single Pole (S.P.) Tiny Trip MCB",
      "Current Ratings": "6A, 10A, 16A, 20A, 25A, 32A",
      "Voltage": "240V AC, 50Hz",
      "Module Size": "1 Module (1M)",
      "Packaging": "10 pcs"
    }
  },
  {
    id: "aroma-aero-2530-dp-tiny-trip",
    name: "Aroma Plus AERO+ Series [2530] D. P. Tiny Trip (16A - 32A)",
    code: "2530",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 291.6,
    originalPrice: 405,
    discountPercent: 28,
    emoji: "⚡",
    spec: "Double Pole (D.P.) Tiny Tripper mini MCB (16A, 20A, 25A, 32A) • 2 Module modular mounting • Overload & short circuit phase/neutral trip protection • Packaging: 10 pcs • MRP: ₹405.00",
    images: ["product-images/aroma-aero-2530.webp"],
    subVariantPrices: {
      "16A": 291.6,
      "20A": 291.6,
      "25A": 291.6,
      "32A": 291.6
    },
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Tiny Tripper",
      "Type": "Double Pole (D.P.) Tiny Trip MCB",
      "Current Ratings": "16A, 20A, 25A, 32A",
      "Voltage": "240V / 415V AC, 50Hz",
      "Module Size": "2 Module (2M)",
      "Packaging": "10 pcs"
    }
  }
];

// Append new products before "];"
const lastBracketIndex = content.lastIndexOf('];');
if (lastBracketIndex === -1) {
  console.error("Could not find closing bracket in products.js");
  process.exit(1);
}

// Format the new products JSON with 4-space indent
const formattedNewProducts = newProducts.map(p => {
  const jsonStr = JSON.stringify(p, null, 4);
  // Indent every line by 4 spaces
  return jsonStr.split('\n').map(line => '    ' + line).join('\n');
}).join(',\n');

const updatedContent = content.slice(0, lastBracketIndex).trimEnd() + ',\n' + formattedNewProducts + '\n];\n' + content.slice(lastBracketIndex + 2);

fs.writeFileSync(productsFilePath, updatedContent, 'utf8');
console.log(`Successfully added ${newProducts.length} Page 28 products to products.js!`);
