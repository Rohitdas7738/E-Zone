const fs = require('fs');

const productsFilePath = 'js/data/products.js';
let content = fs.readFileSync(productsFilePath, 'utf8');

// 1. Update combo products with code ranges
const comboUpdates = [
  { id: 'aroma-ceiling-rose-pilot-jumbo', code: '2583-2584' },
  { id: 'aroma-3pin-tops-urea-orange', code: '2585-2588' },
  { id: 'aroma-multi-conversion-plugs', code: '2591-2596' },
  { id: 'aroma-universal-travel-multi-plugs', code: '2597-2598' }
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

// 2. Define the 14 Page 32 individual products (28% off MRP)
const newProducts = [
  {
    id: "aroma-aero-2583-pilot-ceiling-rose",
    name: "Aroma Plus AERO+ Series [2583] Pilot Ceiling Rose",
    code: "2583",
    brand: "Aroma plus",
    category: "accesories",
    price: 21.60,
    originalPrice: 30,
    discountPercent: 28,
    emoji: "🌸",
    spec: "Compact Pilot domed Ceiling Rose fixture • Heavy solid brass terminals with durable flame-retardant housing • Packaging: 20 pcs • MRP: ₹30.00",
    images: ["product-images/aroma-rose-2583.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "Pilot Ceiling Rose",
      Rating: "6A, 240V AC",
      Packaging: "20 pcs",
      Code: "2583"
    }
  },
  {
    id: "aroma-aero-2584-jumbo-ceiling-rose",
    name: "Aroma Plus AERO+ Series [2584] Jumbo Ceiling Rose",
    code: "2584",
    brand: "Aroma plus",
    category: "accesories",
    price: 28.80,
    originalPrice: 40,
    discountPercent: 28,
    emoji: "🌸",
    spec: "High-Capacity Jumbo domed Ceiling Rose fixture • Heavy solid brass terminals with durable flame-retardant housing • Packaging: 20 pcs • MRP: ₹40.00",
    images: ["product-images/aroma-rose-2584.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "Jumbo Ceiling Rose",
      Rating: "6A, 240V AC",
      Packaging: "20 pcs",
      Code: "2584"
    }
  },
  {
    id: "aroma-aero-2585-urea-6a-3pin-top",
    name: "Aroma Plus AERO+ Series [2585] Urea 6 Amp. 3 Pin Top",
    code: "2585",
    brand: "Aroma plus",
    category: "accesories",
    price: 43.20,
    originalPrice: 60,
    discountPercent: 28,
    emoji: "🔌",
    spec: "Urea 6A 3 Pin Power Top • High-grade heat-proof urea body with solid nickel-plated brass pins and firm cord grip • IS:1293 ISI Certified • Packaging: 20 pcs • MRP: ₹60.00",
    images: ["product-images/aroma-plug-2585.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "Urea 3 Pin Top",
      Rating: "6A, 240V AC",
      Standard: "IS:1293 ISI Certified",
      Packaging: "20 pcs",
      Code: "2585"
    }
  },
  {
    id: "aroma-aero-2586-urea-16a-3pin-top",
    name: "Aroma Plus AERO+ Series [2586] Urea 16 Amp. 3 Pin Top",
    code: "2586",
    brand: "Aroma plus",
    category: "accesories",
    price: 72.00,
    originalPrice: 100,
    discountPercent: 28,
    emoji: "🔌",
    spec: "Heavy Power Urea 16A 3 Pin Top • Heavy-duty heat-resistant urea housing with solid brass pins for heavy domestic and industrial appliances • IS:1293 ISI Certified • Packaging: 20 pcs • MRP: ₹100.00",
    images: ["product-images/aroma-plug-2586.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "Urea 3 Pin Top",
      Rating: "16A, 240V AC",
      Standard: "IS:1293 ISI Certified",
      Packaging: "20 pcs",
      Code: "2586"
    }
  },
  {
    id: "aroma-aero-2587-orange-6a-3pin-top",
    name: "Aroma Plus AERO+ Series [2587] Orange 6 Amp. 3 Pin Top",
    code: "2587",
    brand: "Aroma plus",
    category: "accesories",
    price: 43.20,
    originalPrice: 60,
    discountPercent: 28,
    emoji: "🔌",
    spec: "Designer Orange Dual-Tone 6A 3 Pin Top • Premium polycarbonate shell with brass pins and internal cord grip • IS:1293 ISI Certified • Packaging: 20 pcs • MRP: ₹60.00",
    images: ["product-images/aroma-plug-2587.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "Designer Orange 3 Pin Top",
      Rating: "6A, 240V AC",
      Standard: "IS:1293 ISI Certified",
      Packaging: "20 pcs",
      Code: "2587"
    }
  },
  {
    id: "aroma-aero-2588-orange-16a-3pin-top",
    name: "Aroma Plus AERO+ Series [2588] Orange 16 Amp. 3 Pin Top",
    code: "2588",
    brand: "Aroma plus",
    category: "accesories",
    price: 72.00,
    originalPrice: 100,
    discountPercent: 28,
    emoji: "🔌",
    spec: "Heavy Power Designer Orange Dual-Tone 16A 3 Pin Top • Heavy-duty polycarbonate shell with solid brass pins for high wattage loads • IS:1293 ISI Certified • Packaging: 20 pcs • MRP: ₹100.00",
    images: ["product-images/aroma-plug-2588.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "Designer Orange 3 Pin Top",
      Rating: "16A, 240V AC",
      Standard: "IS:1293 ISI Certified",
      Packaging: "20 pcs",
      Code: "2588"
    }
  },
  {
    id: "aroma-aero-2591-6a-mini-conversion-plug",
    name: "Aroma Plus AERO+ Series [2591] 6 Amp. Mini Conversion Plug",
    code: "2591",
    brand: "Aroma plus",
    category: "accesories",
    price: 37.44,
    originalPrice: 52,
    discountPercent: 28,
    emoji: "🔌",
    spec: "6A Mini Multi-Pin Conversion Plug • Compact triangular form factor with phosphor bronze contacts and dual-tone housing • Packaging: 20 pcs • MRP: ₹52.00",
    images: ["product-images/aroma-multi-2591.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "Mini Conversion Plug",
      Rating: "6A, 240V AC",
      Packaging: "20 pcs",
      Code: "2591"
    }
  },
  {
    id: "aroma-aero-2592-6to16a-3pin-multi-plug",
    name: "Aroma Plus AERO+ Series [2592] 6 to 16 Amp. 3 Pin Multi Plug",
    code: "2592",
    brand: "Aroma plus",
    category: "accesories",
    price: 56.16,
    originalPrice: 78,
    discountPercent: 28,
    emoji: "🔌",
    spec: "Step-Up 6A to 16A Heavy 3 Pin Multi Plug Adapter • Converts 6A outlet to accept heavy 16A and international multi-plugs safely • Packaging: 20 pcs • MRP: ₹78.00",
    images: ["product-images/aroma-multi-2592.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "6A to 16A Multi Plug",
      Rating: "6A to 16A, 240V AC",
      Packaging: "20 pcs",
      Code: "2592"
    }
  },
  {
    id: "aroma-aero-2593-6a-3pin-multi-plug",
    name: "Aroma Plus AERO+ Series [2593] 6 Amp. 3 Pin Multi Plug",
    code: "2593",
    brand: "Aroma plus",
    category: "accesories",
    price: 48.24,
    originalPrice: 67,
    discountPercent: 28,
    emoji: "🔌",
    spec: "Square Face 6A 3 Pin Multi Plug Adapter • Heavy phosphor bronze socket matrix for simultaneous multi-point connections • Packaging: 20 pcs • MRP: ₹67.00",
    images: ["product-images/aroma-multi-2593.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "3 Pin Multi Plug",
      Rating: "6A, 240V AC",
      Packaging: "20 pcs",
      Code: "2593"
    }
  },
  {
    id: "aroma-aero-2594-6a-3pin-conv-multi-plug-5way",
    name: "Aroma Plus AERO+ Series [2594] 6 Amp. 3 Pin Conv. Multi Plug with 5 Way",
    code: "2594",
    brand: "Aroma plus",
    category: "accesories",
    price: 50.40,
    originalPrice: 70,
    discountPercent: 28,
    emoji: "🔌",
    spec: "6A 3 Pin Conversion Multi Plug with 5-Way Socket Matrix • Expands one outlet into 5 multi-point plug entries with heavy brass contacts • Packaging: 20 pcs • MRP: ₹70.00",
    images: ["product-images/aroma-multi-2594.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "5-Way Multi Plug",
      Rating: "6A, 240V AC",
      Packaging: "20 pcs",
      Code: "2594"
    }
  },
  {
    id: "aroma-aero-2595-2pin-conversion-multi-plug",
    name: "Aroma Plus AERO+ Series [2595] 2 Pin Conversion Multi Plug",
    code: "2595",
    brand: "Aroma plus",
    category: "accesories",
    price: 32.40,
    originalPrice: 45,
    discountPercent: 28,
    emoji: "🔌",
    spec: "Cylindrical Dual-Tone 2 Pin Conversion Multi Plug • Translucent amber casing with multi-entry 2-pin sockets and solid brass pins • Packaging: 20 pcs • MRP: ₹45.00",
    images: ["product-images/aroma-multi-2595.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "2 Pin Conversion Plug",
      Rating: "6A, 240V AC",
      Packaging: "20 pcs",
      Code: "2595"
    }
  },
  {
    id: "aroma-aero-2596-6a-3pin-multi-plug",
    name: "Aroma Plus AERO+ Series [2596] 6 Amp. 3 Pin Multi Plug",
    code: "2596",
    brand: "Aroma plus",
    category: "accesories",
    price: 50.40,
    originalPrice: 70,
    discountPercent: 28,
    emoji: "🔌",
    spec: "Heavy-Duty 6A 3 Pin Multi Plug with Lateral Socket Access • Compact cube design with side and front multi-pin receptacles • Packaging: 20 pcs • MRP: ₹70.00",
    images: ["product-images/aroma-multi-2596.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "3 Pin Multi Plug",
      Rating: "6A, 240V AC",
      Packaging: "20 pcs",
      Code: "2596"
    }
  },
  {
    id: "aroma-aero-2597-3pin-travel-uni-multi-plug",
    name: "Aroma Plus AERO+ Series [2597] 3 Pin Travel Uni. Multi Plug",
    code: "2597",
    brand: "Aroma plus",
    category: "accesories",
    price: 57.60,
    originalPrice: 80,
    discountPercent: 28,
    emoji: "✈️",
    spec: "Universal Travel 3 Pin Multi Plug Adapter • Dual-tone amber & white casing accepting US, UK, EU, and international pin configurations • Packaging: 20 pcs • MRP: ₹80.00",
    images: ["product-images/aroma-multi-2597.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "Travel Universal Multi Plug",
      Rating: "6A, 240V AC",
      Packaging: "20 pcs",
      Code: "2597"
    }
  },
  {
    id: "aroma-aero-2598-3pin-travel-uni-multi-plug-indicator",
    name: "Aroma Plus AERO+ Series [2598] 3 Pin Travel Uni. Multi Plug with Indicator",
    code: "2598",
    brand: "Aroma plus",
    category: "accesories",
    price: 64.08,
    originalPrice: 89,
    discountPercent: 28,
    emoji: "✈️",
    spec: "Universal Travel 3 Pin Multi Plug Adapter with Neon Power Indicator • Red power indicator lamp with universal multi-country socket matrix • Packaging: 20 pcs • MRP: ₹89.00",
    images: ["product-images/aroma-multi-2598.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "Travel Universal Multi Plug with Indicator",
      Rating: "6A, 240V AC",
      Feature: "Neon Power Indicator",
      Packaging: "20 pcs",
      Code: "2598"
    }
  }
];

// Check if any product already exists
const existingArray = eval(content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/)[1]);
const filteredNew = newProducts.filter(p => !existingArray.some(e => e.id === p.id));

if (filteredNew.length === 0) {
  console.log('All Page 32 individual products already present.');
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
  
  // Check if there is a comma before the closing bracket
  const beforeClosing = content.substring(0, lastIndex).trimEnd();
  const needsComma = !beforeClosing.endsWith(',');
  
  content = beforeClosing + (needsComma ? ',\n' : '\n') + newProductsStr + '\n];\n' + content.substring(lastIndex + 2);
  
  fs.writeFileSync(productsFilePath, content, 'utf8');
  console.log(`Successfully updated ${productsFilePath}!`);
}
