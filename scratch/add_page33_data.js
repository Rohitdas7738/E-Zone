const fs = require('fs');

const productsFilePath = 'js/data/products.js';
let content = fs.readFileSync(productsFilePath, 'utf8');

// 1. Update combo products with code ranges and fix 2599 image
const comboUpdates = [
  { id: 'aroma-aero-international-conversion-plugs', code: '2599-2604' },
  { id: 'aroma-aero-adaptors-parallel-holders', code: '2605-2611' },
  { id: 'aroma-aero-electrical-line-testers', code: '2612-2615' },
  { id: 'aroma-aero-bed-switches', code: '2616-2617' },
  { id: 'aroma-aero-metal-clad-protected-plug-socket', code: '2618-2619' }
];

comboUpdates.forEach(update => {
  const regex = new RegExp(`("id":\\s*"${update.id}",)`);
  if (content.match(regex)) {
    if (!content.includes(`"id": "${update.id}",\n        "code": "${update.code}",`)) {
      content = content.replace(regex, `$1\n        "code": "${update.code}",`);
      console.log(`Updated combo product ${update.id} with code ${update.code}`);
    } else {
      console.log(`Combo ${update.id} already has code.`);
    }
  } else {
    console.error(`Combo product ${update.id} not found!`);
  }
});

// Update 2599 variant image in aroma-aero-international-conversion-plugs
content = content.replace(
  '"2599: 3 Pin Conversion Multi Plug": "product-images/aroma-multi-2600.webp"',
  '"2599: 3 Pin Conversion Multi Plug": "product-images/aroma-multi-2599.webp"'
);

// 2. Define the 18 Page 33 individual products (28% off MRP)
const newProducts = [
  {
    id: "aroma-aero-2599-3pin-conversion-multi-plug",
    name: "Aroma Plus AERO+ Series [2599] 3 Pin Conversion Multi Plug",
    code: "2599",
    brand: "Aroma plus",
    category: "accesories",
    price: 81.36,
    originalPrice: 113,
    discountPercent: 28,
    emoji: "🔌",
    spec: "Heavy-Duty 3 Pin Conversion Multi Plug with Indicator • Multi-pin international socket matrix with solid brass contacts • Packaging: 10 pcs • MRP: ₹113.00",
    images: ["product-images/aroma-multi-2599.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "3 Pin Conversion Multi Plug",
      Rating: "6A, 240V AC",
      Packaging: "10 pcs",
      Code: "2599"
    }
  },
  {
    id: "aroma-aero-2600-3pin-conversion-multi-plug",
    name: "Aroma Plus AERO+ Series [2600] 3 Pin Conversion Multi Plug",
    code: "2600",
    brand: "Aroma plus",
    category: "accesories",
    price: 57.60,
    originalPrice: 80,
    discountPercent: 28,
    emoji: "🔌",
    spec: "3 Pin Conversion Multi Plug • High-grade flame-retardant housing with universal socket interface and brass pins • Packaging: 20 pcs • MRP: ₹80.00",
    images: ["product-images/aroma-multi-2600.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "3 Pin Conversion Multi Plug",
      Rating: "6A, 240V AC",
      Packaging: "20 pcs",
      Code: "2600"
    }
  },
  {
    id: "aroma-aero-2601-6a-3pin-conv-multi-plug",
    name: "Aroma Plus AERO+ Series [2601] 6 Amp. 3 Pin Conv. Multi Plug",
    code: "2601",
    brand: "Aroma plus",
    category: "accesories",
    price: 50.40,
    originalPrice: 70,
    discountPercent: 28,
    emoji: "🔌",
    spec: "6A 3 Pin Conversion Multi Plug • Compact ergonomic body with red base accents and phosphor bronze spring contacts • Packaging: 20 pcs • MRP: ₹70.00",
    images: ["product-images/aroma-multi-2601.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "6A 3 Pin Multi Plug",
      Rating: "6A, 240V AC",
      Packaging: "20 pcs",
      Code: "2601"
    }
  },
  {
    id: "aroma-aero-2602-international-multi-plug-round",
    name: "Aroma Plus AERO+ Series [2602] International Multi Plug (Round)",
    code: "2602",
    brand: "Aroma plus",
    category: "accesories",
    price: 55.44,
    originalPrice: 77,
    discountPercent: 28,
    emoji: "🔌",
    spec: "International Multi Plug in Round Profile • Sleek circular design with universal socket face accepting international pin standards • Packaging: 20 pcs • MRP: ₹77.00",
    images: ["product-images/aroma-multi-2602.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "Round International Multi Plug",
      Rating: "6A, 240V AC",
      Shape: "Round",
      Packaging: "20 pcs",
      Code: "2602"
    }
  },
  {
    id: "aroma-aero-2603-6to16a-multi-plug",
    name: "Aroma Plus AERO+ Series [2603] 6 to 16 Amp. Multi Plug",
    code: "2603",
    brand: "Aroma plus",
    category: "accesories",
    price: 82.80,
    originalPrice: 115,
    discountPercent: 28,
    emoji: "🔌",
    spec: "6 to 16 Amp Heavy Duty Power Adapter Multi Plug • Dual-tone translucent amber casing with heavy copper alloy socket contacts • Packaging: 10 pcs • MRP: ₹115.00",
    images: ["product-images/aroma-multi-2603.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "6A to 16A Multi Plug",
      Rating: "6A to 16A, 240V AC",
      Packaging: "10 pcs",
      Code: "2603"
    }
  },
  {
    id: "aroma-aero-2604-16a-universal-multi-plug",
    name: "Aroma Plus AERO+ Series [2604] 16 Amp. Universal Multi Plug",
    code: "2604",
    brand: "Aroma plus",
    category: "accesories",
    price: 108.00,
    originalPrice: 150,
    discountPercent: 28,
    emoji: "🔌",
    spec: "High-Power 16A Universal Multi Plug • Heavy-duty high current rated adapter for air conditioners, geysers, and power tools • Packaging: 10 pcs • MRP: ₹150.00",
    images: ["product-images/aroma-multi-2604.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "16A Universal Multi Plug",
      Rating: "16A, 240V AC",
      Packaging: "10 pcs",
      Code: "2604"
    }
  },
  {
    id: "aroma-aero-2605-adaptor",
    name: "Aroma Plus AERO+ Series [2605] Adaptor",
    code: "2605",
    brand: "Aroma plus",
    category: "accesories",
    price: 14.40,
    originalPrice: 20,
    discountPercent: 28,
    emoji: "💡",
    spec: "B22 Bayonet Lamp Base Conversion Adaptor • Heavy brass bayonet pins with ribbed ergonomic grip shell • Packaging: 30 pcs • MRP: ₹20.00",
    images: ["product-images/aroma-adaptor-2605.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "B22 Adaptor",
      Base: "B22",
      Packaging: "30 pcs",
      Code: "2605"
    }
  },
  {
    id: "aroma-aero-2609-bc-parallel-adapter-holder",
    name: "Aroma Plus AERO+ Series [2609] BC Parallel Adapter Holder",
    code: "2609",
    brand: "Aroma plus",
    category: "accesories",
    price: 25.20,
    originalPrice: 35,
    discountPercent: 28,
    emoji: "💡",
    spec: "BC Parallel Dual Outlet Adapter Holder • Enables simultaneous lamp holding and 2-pin power tapping from one B22 lamp point • Packaging: 30 pcs • MRP: ₹35.00",
    images: ["product-images/aroma-adaptor-2609.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "BC Parallel Adapter Holder",
      Base: "B22",
      Packaging: "30 pcs",
      Code: "2609"
    }
  },
  {
    id: "aroma-aero-2610-2pin-parallel-adapter-holder",
    name: "Aroma Plus AERO+ Series [2610] 2 Pin Parallel Adapter Holder",
    code: "2610",
    brand: "Aroma plus",
    category: "accesories",
    price: 27.36,
    originalPrice: 38,
    discountPercent: 28,
    emoji: "💡",
    spec: "2 Pin Parallel Adapter Lamp Holder • 2-pin male plug input branching into B22 bayonet socket and dual side outlets • Packaging: 30 pcs • MRP: ₹38.00",
    images: ["product-images/aroma-adaptor-2610.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "2 Pin Parallel Adapter Holder",
      Base: "B22",
      Packaging: "30 pcs",
      Code: "2610"
    }
  },
  {
    id: "aroma-aero-2611-multi-pendent-holder",
    name: "Aroma Plus AERO+ Series [2611] Multi Pendent Holder",
    code: "2611",
    brand: "Aroma plus",
    category: "accesories",
    price: 25.20,
    originalPrice: 35,
    discountPercent: 28,
    emoji: "💡",
    spec: "Multi Pendent Holder with Integral Power Tapping • Heavy threaded skirt with heavy brass terminals for pendant lights • Packaging: 30 pcs • MRP: ₹35.00",
    images: ["product-images/aroma-adaptor-2611.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "Multi Pendent Holder",
      Base: "B22",
      Packaging: "30 pcs",
      Code: "2611"
    }
  },
  {
    id: "aroma-aero-2612-greeno-line-tester",
    name: "Aroma Plus AERO+ Series [2612] Greeno Line Tester",
    code: "2612",
    brand: "Aroma plus",
    category: "accesories",
    price: 21.60,
    originalPrice: 30,
    discountPercent: 28,
    emoji: "⚡",
    spec: "Greeno High-Visibility Electrical Line Tester • High-sensitivity neon indicator with transparent emerald grip and pocket clip • Voltage: 100V-500V AC • Packaging: 10 pcs • MRP: ₹30.00",
    images: ["product-images/aroma-tester-2612.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "Line Tester",
      Model: "Greeno",
      Voltage: "100V - 500V AC",
      Packaging: "10 pcs",
      Code: "2612"
    }
  },
  {
    id: "aroma-aero-2613-saathi-line-tester",
    name: "Aroma Plus AERO+ Series [2613] Saathi Line Tester",
    code: "2613",
    brand: "Aroma plus",
    category: "accesories",
    price: 24.48,
    originalPrice: 34,
    discountPercent: 28,
    emoji: "⚡",
    spec: "Saathi Professional Electrical Line Tester • Amber transparent ergonomic handle with heavy nickel-plated steel screwdriver blade • Voltage: 100V-500V AC • Packaging: 10 pcs • MRP: ₹34.00",
    images: ["product-images/aroma-tester-2613.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "Line Tester",
      Model: "Saathi",
      Voltage: "100V - 500V AC",
      Packaging: "10 pcs",
      Code: "2613"
    }
  },
  {
    id: "aroma-aero-2614-saathi-double-light-line-tester",
    name: "Aroma Plus AERO+ Series [2614] Saathi Double Light Line Tester",
    code: "2614",
    brand: "Aroma plus",
    category: "accesories",
    price: 28.80,
    originalPrice: 40,
    discountPercent: 28,
    emoji: "⚡",
    spec: "Saathi Double Light Line Tester with Dual Neon Bulb Indication • Instant phase & neutral detection with dual luminous glow indicators • Voltage: 100V-500V AC • Packaging: 10 pcs • MRP: ₹40.00",
    images: ["product-images/aroma-tester-2614.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "Double Light Line Tester",
      Model: "Saathi Double Light",
      Voltage: "100V - 500V AC",
      Packaging: "10 pcs",
      Code: "2614"
    }
  },
  {
    id: "aroma-aero-2615-pritam-line-tester",
    name: "Aroma Plus AERO+ Series [2615] Pritam Line Tester",
    code: "2615",
    brand: "Aroma plus",
    category: "accesories",
    price: 30.24,
    originalPrice: 42,
    discountPercent: 28,
    emoji: "⚡",
    spec: "Pritam Heavy-Duty Professional Voltage Tester • High impact clear resin body with durable alloy tip for electrician daily service • Voltage: 100V-500V AC • Packaging: 10 pcs • MRP: ₹42.00",
    images: ["product-images/aroma-tester-2615.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "Line Tester",
      Model: "Pritam",
      Voltage: "100V - 500V AC",
      Packaging: "10 pcs",
      Code: "2615"
    }
  },
  {
    id: "aroma-aero-2616-1way-bed-switch",
    name: "Aroma Plus AERO+ Series [2616] 1 Way Bed Switch",
    code: "2616",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 25.20,
    originalPrice: 35,
    discountPercent: 28,
    emoji: "🔘",
    spec: "1 Way Handheld In-Line Bed Switch • Smooth contoured oval housing with ergonomic rocker switch and cord clamp • Rating: 6A, 240V AC • Packaging: 20 pcs • MRP: ₹35.00",
    images: ["product-images/aroma-bedswitch-2616.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "1 Way Bed Switch",
      Rating: "6A, 240V AC",
      Packaging: "20 pcs",
      Code: "2616"
    }
  },
  {
    id: "aroma-aero-2617-bell-push-bed-switch",
    name: "Aroma Plus AERO+ Series [2617] Bell Push Bed Switch",
    code: "2617",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 27.36,
    originalPrice: 38,
    discountPercent: 28,
    emoji: "🔔",
    spec: "Bell Push Handheld In-Line Bed Switch with Bell Emblem • Momentary tactile contact action with internal cord security grip • Rating: 6A, 240V AC • Packaging: 20 pcs • MRP: ₹38.00",
    images: ["product-images/aroma-bedswitch-2617.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "Bell Push Bed Switch",
      Rating: "6A, 240V AC",
      Packaging: "20 pcs",
      Code: "2617"
    }
  },
  {
    id: "aroma-aero-2618-metal-clad-protected-plug",
    name: "Aroma Plus AERO+ Series [2618] Metal Clad Protected Plug",
    code: "2618",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 108.00,
    originalPrice: 150,
    discountPercent: 28,
    emoji: "🔌",
    spec: "Heavy Industrial Metal Clad Protected Plug • Die-cast metal alloy casing with solid brass power pins and cable relief sleeve • Rating: 20A / 32A Industrial • Packaging: 20 pcs • MRP: ₹150.00",
    images: ["product-images/aroma-metalclad-2618.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "Metal Clad Plug",
      Rating: "20A / 32A Industrial",
      Material: "Die-Cast Metal Alloy",
      Packaging: "20 pcs",
      Code: "2618"
    }
  },
  {
    id: "aroma-aero-2619-metal-clad-protected-socket",
    name: "Aroma Plus AERO+ Series [2619] Metal Clad Protected Socket",
    code: "2619",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 115.20,
    originalPrice: 160,
    discountPercent: 28,
    emoji: "🔌",
    spec: "Industrial Metal Clad Protected Socket with Spring Weather Cap • Heavy-duty wall/equipment mountable socket with spring-loaded protective flap • Rating: 20A / 32A Industrial • Packaging: 20 pcs • MRP: ₹160.00",
    images: ["product-images/aroma-metalclad-2619.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "Metal Clad Socket",
      Rating: "20A / 32A Industrial",
      Feature: "Spring Weatherproof Cap",
      Packaging: "20 pcs",
      Code: "2619"
    }
  }
];

// Check if any product already exists
const existingArray = eval(content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/)[1]);
const filteredNew = newProducts.filter(p => !existingArray.some(e => e.id === p.id));

if (filteredNew.length === 0) {
  console.log('All Page 33 individual products already present.');
} else {
  console.log(`Adding ${filteredNew.length} new individual products to products.js...`);
  
  // Format each product JSON nicely with 4 spaces indent
  const newProductsStr = filteredNew.map(p => '    ' + JSON.stringify(p, null, 8).replace(/\n/g, '\n    ')).join(',\n');
  
  // Insert before the closing `];` of originalProducts
  const lastIndex = content.lastIndexOf('];');
  if (lastIndex === -1) {
    console.error('Could not find closing ];');
    process.exit(1);
  }
  
  const beforeClosing = content.substring(0, lastIndex).trimEnd();
  const needsComma = !beforeClosing.endsWith(',');
  
  content = beforeClosing + (needsComma ? ',\n' : '\n') + newProductsStr + '\n];\n' + content.substring(lastIndex + 2);
  
  fs.writeFileSync(productsFilePath, content, 'utf8');
  console.log(`Successfully updated ${productsFilePath}!`);
}
