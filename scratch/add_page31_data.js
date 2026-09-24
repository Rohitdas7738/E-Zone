const fs = require('fs');

const productsFilePath = 'js/data/products.js';
let content = fs.readFileSync(productsFilePath, 'utf8');

// 1. Update the 5 existing combo products with their codes
const comboUpdates = [
  { id: 'aroma-aero-2pin-tops-male-female', code: '2561-2566A' },
  { id: 'aroma-aero-pendent-lamp-holders', code: '2567-2569' },
  { id: 'aroma-aero-angle-batten-lamp-holders', code: '2570-2573' },
  { id: 'aroma-aero-designer-plate-lamp-holders', code: '2576-2579' },
  { id: 'aroma-aero-modular-lamp-holders-ceiling-rose', code: '2580-2582' },
];

comboUpdates.forEach(update => {
  const idRegex = new RegExp(`("id":\\s*"${update.id}",)`);
  if (!idRegex.test(content)) {
    console.error(`Could not find combo product ${update.id}`);
  } else {
    // Check if code is already present
    const prodBlockRegex = new RegExp(`"id":\\s*"${update.id}"[\\s\\S]*?("badge"|"brand")`);
    const blockMatch = content.match(prodBlockRegex);
    if (blockMatch && blockMatch[0].includes('"code":')) {
      console.log(`Combo ${update.id} already has code`);
    } else {
      content = content.replace(idRegex, `$1\n        "code": "${update.code}",`);
      console.log(`Updated combo product ${update.id} with code ${update.code}`);
    }
  }
});

// 2. Prepare the 22 individual products (32% discount: price = round(mrp * 0.68 * 100)/100)
const newProducts = [
  // --- 2 PIN TOP (2561 - 2564) ---
  {
    id: "aroma-aero-2561-2pin-top-pc",
    name: "Aroma Plus AERO+ Series [2561] 2 Pin Top (PC)",
    code: "2561",
    brand: "Aroma plus",
    category: "accesories",
    price: 13.6,
    originalPrice: 20,
    discountPercent: 32,
    emoji: "🔌",
    spec: "2 Pin Top in AERO+ Series • Polycarbonate (PC) body with solid brass pins & strain relief clamp • Packaging: 30 pcs • MRP: ₹20.00",
    images: ["product-images/aroma-plug-2561.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "2 Pin Top (PC)",
      "Rating": "6A, 240V AC",
      "Material": "Polycarbonate (PC) with Solid Brass Pins",
      "Packaging": "30 pcs",
      "Code": "2561"
    }
  },
  {
    id: "aroma-aero-2562-male-female-pc",
    name: "Aroma Plus AERO+ Series [2562] Male Female (PC)",
    code: "2562",
    brand: "Aroma plus",
    category: "accesories",
    price: 27.2,
    originalPrice: 40,
    discountPercent: 32,
    emoji: "🔌",
    spec: "Male Female Plug & Socket Connector set in AERO+ Series • Polycarbonate body with heavy brass pins & sockets • Packaging: 30 pcs • MRP: ₹40.00",
    images: ["product-images/aroma-plug-2562.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "Male Female Connector Set (PC)",
      "Rating": "6A, 240V AC",
      "Material": "Polycarbonate (PC) with Solid Brass Contacts",
      "Packaging": "30 pcs",
      "Code": "2562"
    }
  },
  {
    id: "aroma-aero-2563-fancy-2pin-top",
    name: "Aroma Plus AERO+ Series [2563] Fancy 2 Pin Top",
    code: "2563",
    brand: "Aroma plus",
    category: "accesories",
    price: 14.28,
    originalPrice: 21,
    discountPercent: 32,
    emoji: "🔌",
    spec: "Fancy Amber 2 Pin Top in AERO+ Series • Translucent amber design with heavy solid brass pins • Packaging: 30 pcs • MRP: ₹21.00",
    images: ["product-images/aroma-plug-2563.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "Fancy 2 Pin Top",
      "Rating": "6A, 240V AC",
      "Color": "Translucent Amber",
      "Material": "Engineering Polymer with Solid Brass Pins",
      "Packaging": "30 pcs",
      "Code": "2563"
    }
  },
  {
    id: "aroma-aero-2564-fancy-male-female",
    name: "Aroma Plus AERO+ Series [2564] Fancy Male Female",
    code: "2564",
    brand: "Aroma plus",
    category: "accesories",
    price: 28.56,
    originalPrice: 42,
    discountPercent: 32,
    emoji: "🔌",
    spec: "Fancy Cylindrical Male Female Connector set in AERO+ Series • Gloss white enclosure with solid brass terminals • Packaging: 30 pcs • MRP: ₹42.00",
    images: ["product-images/aroma-plug-2564.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "Fancy Male Female Connector Set",
      "Rating": "6A, 240V AC",
      "Color": "Gloss White",
      "Packaging": "30 pcs",
      "Code": "2564"
    }
  },

  // --- MALE FEMALE / PENDENT HOLDERS (2565 - 2568) ---
  {
    id: "aroma-aero-2565-2pin-top",
    name: "Aroma Plus AERO+ Series [2565] 2 Pin Top",
    code: "2565",
    brand: "Aroma plus",
    category: "accesories",
    price: 12.92,
    originalPrice: 19,
    discountPercent: 32,
    emoji: "🔌",
    spec: "Classic White 2 Pin Top in AERO+ Series • High grade virgin polymer with solid brass contact pins • Packaging: 30 pcs • MRP: ₹19.00",
    images: ["product-images/aroma-plug-2565.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "2 Pin Top",
      "Rating": "6A, 240V AC",
      "Color": "Classic White",
      "Packaging": "30 pcs",
      "Code": "2565"
    }
  },
  {
    id: "aroma-aero-2566-male-female",
    name: "Aroma Plus AERO+ Series [2566] Male Female",
    code: "2566",
    brand: "Aroma plus",
    category: "accesories",
    price: 25.84,
    originalPrice: 38,
    discountPercent: 32,
    emoji: "🔌",
    spec: "Classic White Male Female Connector set in AERO+ Series • Streamlined body with high conductivity brass terminals • Packaging: 30 pcs • MRP: ₹38.00",
    images: ["product-images/aroma-plug-2566.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "Male Female Connector Set",
      "Rating": "6A, 240V AC",
      "Color": "Classic White",
      "Packaging": "30 pcs",
      "Code": "2566"
    }
  },
  {
    id: "aroma-aero-2565a-2pin-top-heavy",
    name: "Aroma Plus AERO+ Series [2565A] 2 Pin Top (Heavy)",
    code: "2565A",
    brand: "Aroma plus",
    category: "accesories",
    price: 20.4,
    originalPrice: 30,
    discountPercent: 32,
    emoji: "🔌",
    spec: "Heavy Duty Orange 2 Pin Top in AERO+ Series • High heat-resistant polymer with reinforced brass pins • Packaging: 30 pcs • MRP: ₹30.00",
    images: ["product-images/aroma-plug-2565a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "2 Pin Top (Heavy)",
      "Rating": "6A, 240V AC",
      "Color": "Industrial Orange",
      "Packaging": "30 pcs",
      "Code": "2565A"
    }
  },
  {
    id: "aroma-aero-2566a-male-female-heavy",
    name: "Aroma Plus AERO+ Series [2566A] Male Female (Heavy)",
    code: "2566A",
    brand: "Aroma plus",
    category: "accesories",
    price: 40.8,
    originalPrice: 60,
    discountPercent: 32,
    emoji: "🔌",
    spec: "Heavy Duty Orange Male Female Connector set in AERO+ Series • Extra heavy brass contacts with cord grip • Packaging: 30 pcs • MRP: ₹60.00",
    images: ["product-images/aroma-plug-2566a.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "Male Female Connector Set (Heavy)",
      "Rating": "6A, 240V AC",
      "Color": "Industrial Orange",
      "Packaging": "30 pcs",
      "Code": "2566A"
    }
  },
  {
    id: "aroma-aero-2567-pc-white-pendent-holder",
    name: "Aroma Plus AERO+ Series [2567] PC White Pendent Holder (Ring)",
    code: "2567",
    brand: "Aroma plus",
    category: "accesories",
    price: 17,
    originalPrice: 25,
    discountPercent: 32,
    emoji: "💡",
    spec: "PC White Pendent Lamp Holder with Ring in AERO+ Series • B22 cap with heavy brass spring plungers • Packaging: 30 pcs • MRP: ₹25.00",
    images: ["product-images/aroma-holder-2567.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "PC White Pendent Holder (Ring)",
      "Cap Type": "B22",
      "Material": "Polycarbonate (PC) with Brass Terminals",
      "Color": "White with Red Accent Ring",
      "Packaging": "30 pcs",
      "Code": "2567"
    }
  },
  {
    id: "aroma-aero-2568-pc-black-pendent-holder",
    name: "Aroma Plus AERO+ Series [2568] PC Black Pendent Holder (Ring)",
    code: "2568",
    brand: "Aroma plus",
    category: "accesories",
    price: 17,
    originalPrice: 25,
    discountPercent: 32,
    emoji: "💡",
    spec: "PC Black Pendent Lamp Holder with Ring in AERO+ Series • B22 cap with heavy brass spring plungers • Packaging: 30 pcs • MRP: ₹25.00",
    images: ["product-images/aroma-holder-2568.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "PC Black Pendent Holder (Ring)",
      "Cap Type": "B22",
      "Material": "Polycarbonate (PC) with Brass Terminals",
      "Color": "Black with Orange Accent Ring",
      "Packaging": "30 pcs",
      "Code": "2568"
    }
  },

  // --- PENDENT HOLDERS (2569) ---
  {
    id: "aroma-aero-2569-skirt-pendent-holder",
    name: "Aroma Plus AERO+ Series [2569] Skirt Pendent Holder (White)",
    code: "2569",
    brand: "Aroma plus",
    category: "accesories",
    price: 20.4,
    originalPrice: 30,
    discountPercent: 32,
    emoji: "💡",
    spec: "Skirt Pendent Lamp Holder in AERO+ Series • Available in decorative white & amber skirt designs with heavy brass contacts • Packaging: 20 pcs • MRP: ₹30.00",
    images: ["product-images/aroma-holder-2569.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "Skirt Pendent Holder",
      "Cap Type": "B22",
      "Material": "High Grade Polymer with Brass Terminals",
      "Color": "White & Amber Skirt",
      "Packaging": "20 pcs",
      "Code": "2569"
    }
  },

  // --- LAMP HOLDER (RING & AEXO) (2570 - 2573) ---
  {
    id: "aroma-aero-2570-angle-holder-ring",
    name: "Aroma Plus AERO+ Series [2570] Angle Holder (Ring)",
    code: "2570",
    brand: "Aroma plus",
    category: "accesories",
    price: 23.8,
    originalPrice: 35,
    discountPercent: 32,
    emoji: "💡",
    spec: "Angle Lamp Holder with Ring in AERO+ Series • Heavy brass threaded ring liner and phosphor bronze plungers • Packaging: 20 pcs • MRP: ₹35.00",
    images: ["product-images/aroma-holder-2570.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "Angle Holder (Ring)",
      "Cap Type": "B22",
      "Material": "Polycarbonate with Brass Threaded Ring",
      "Color": "Gloss White",
      "Packaging": "20 pcs",
      "Code": "2570"
    }
  },
  {
    id: "aroma-aero-2571-batten-holder-ring",
    name: "Aroma Plus AERO+ Series [2571] Batten Holder (Ring)",
    code: "2571",
    brand: "Aroma plus",
    category: "accesories",
    price: 23.8,
    originalPrice: 35,
    discountPercent: 32,
    emoji: "💡",
    spec: "Straight Batten Lamp Holder with Ring in AERO+ Series • Precision heavy brass threaded core and durable base housing • Packaging: 20 pcs • MRP: ₹35.00",
    images: ["product-images/aroma-holder-2571.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "Batten Holder (Ring)",
      "Cap Type": "B22",
      "Material": "Polycarbonate with Brass Threaded Ring",
      "Color": "Gloss White",
      "Packaging": "20 pcs",
      "Code": "2571"
    }
  },
  {
    id: "aroma-aero-2572-aexo-angle-holder",
    name: "Aroma Plus AERO+ Series [2572] Aexo Angle Holder (Ring)",
    code: "2572",
    brand: "Aroma plus",
    category: "accesories",
    price: 23.8,
    originalPrice: 35,
    discountPercent: 32,
    emoji: "💡",
    spec: "Aexo Contemporary Angle Lamp Holder in AERO+ Series • Sleek aerodynamic profile with heavy brass threaded ring • Packaging: 20 pcs • MRP: ₹35.00",
    images: ["product-images/aroma-holder-2572.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "Aexo Angle Holder (Ring)",
      "Cap Type": "B22",
      "Material": "Polycarbonate with Brass Threaded Ring",
      "Color": "Gloss White",
      "Packaging": "20 pcs",
      "Code": "2572"
    }
  },
  {
    id: "aroma-aero-2573-aexo-batten-holder",
    name: "Aroma Plus AERO+ Series [2573] Aexo Batten Holder (Ring)",
    code: "2573",
    brand: "Aroma plus",
    category: "accesories",
    price: 23.8,
    originalPrice: 35,
    discountPercent: 32,
    emoji: "💡",
    spec: "Aexo Contemporary Straight Batten Lamp Holder in AERO+ Series • Wide base profile with heavy brass threaded ring • Packaging: 20 pcs • MRP: ₹35.00",
    images: ["product-images/aroma-holder-2573.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "Aexo Batten Holder (Ring)",
      "Cap Type": "B22",
      "Material": "Polycarbonate with Brass Threaded Ring",
      "Color": "Gloss White",
      "Packaging": "20 pcs",
      "Code": "2573"
    }
  },

  // --- LAMP HOLDER (ORANGE & 4.5\"x4.5\") (2576 - 2579) ---
  {
    id: "aroma-aero-2576-orange-angle-holder",
    name: "Aroma Plus AERO+ Series [2576] Orange Angle Holder",
    code: "2576",
    brand: "Aroma plus",
    category: "accesories",
    price: 30.6,
    originalPrice: 45,
    discountPercent: 32,
    emoji: "💡",
    spec: "Designer Orange Angle Lamp Holder in AERO+ Series • Eye-catching vibrant orange internal collar with brass contacts • Packaging: 20 pcs • MRP: ₹45.00",
    images: ["product-images/aroma-holder-2576.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "Orange Angle Holder",
      "Cap Type": "B22",
      "Color": "White with Designer Orange Collar",
      "Packaging": "20 pcs",
      "Code": "2576"
    }
  },
  {
    id: "aroma-aero-2577-orange-batten-holder",
    name: "Aroma Plus AERO+ Series [2577] Orange Batten Holder",
    code: "2577",
    brand: "Aroma plus",
    category: "accesories",
    price: 30.6,
    originalPrice: 45,
    discountPercent: 32,
    emoji: "💡",
    spec: "Designer Orange Straight Batten Lamp Holder in AERO+ Series • Vibrant orange collar with heavy brass spring contacts • Packaging: 20 pcs • MRP: ₹45.00",
    images: ["product-images/aroma-holder-2577.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "Orange Batten Holder",
      "Cap Type": "B22",
      "Color": "White with Designer Orange Collar",
      "Packaging": "20 pcs",
      "Code": "2577"
    }
  },
  {
    id: "aroma-aero-2578-45x45-angle-holder",
    name: 'Aroma Plus AERO+ Series [2578] 4.5"x 4.5" Angle Holder',
    code: "2578",
    brand: "Aroma plus",
    category: "accesories",
    price: 54.4,
    originalPrice: 80,
    discountPercent: 32,
    emoji: "💡",
    spec: '4.5"x 4.5" Square Plate Angle Lamp Holder in AERO+ Series • Integrated flush mounting plate for concealed round/square boxes • Packaging: 12 pcs • MRP: ₹80.00',
    images: ["product-images/aroma-holder-2578.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": '4.5"x 4.5" Angle Holder Plate',
      "Cap Type": "B22",
      "Size": "4.5 x 4.5 Inch",
      "Packaging": "12 pcs",
      "Code": "2578"
    }
  },
  {
    id: "aroma-aero-2579-45x45-batten-holder",
    name: 'Aroma Plus AERO+ Series [2579] 4.5"x 4.5" Batten Holder',
    code: "2579",
    brand: "Aroma plus",
    category: "accesories",
    price: 54.4,
    originalPrice: 80,
    discountPercent: 32,
    emoji: "💡",
    spec: '4.5"x 4.5" Square Plate Straight Batten Lamp Holder in AERO+ Series • Integrated flush mounting plate for round/square wall boxes • Packaging: 12 pcs • MRP: ₹80.00',
    images: ["product-images/aroma-holder-2579.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": '4.5"x 4.5" Batten Holder Plate',
      "Cap Type": "B22",
      "Size": "4.5 x 4.5 Inch",
      "Packaging": "12 pcs",
      "Code": "2579"
    }
  },

  // --- MODULAR LAMP HOLDER (2580 - 2582) ---
  {
    id: "aroma-aero-2580-modular-angle-holder",
    name: "Aroma Plus AERO+ Series [2580] Modular Angle Holder",
    code: "2580",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 54.4,
    originalPrice: 80,
    discountPercent: 32,
    emoji: "💡",
    spec: "Modular Grid Angle Lamp Holder in AERO+ Series • Designed for seamless fit on 2M modular plate grids with heavy brass terminals • Packaging: 12 pcs • MRP: ₹80.00",
    images: ["product-images/aroma-holder-2580.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "Modular Angle Holder",
      "Cap Type": "B22",
      "Packaging": "12 pcs",
      "Code": "2580"
    }
  },
  {
    id: "aroma-aero-2581-modular-batten-holder",
    name: "Aroma Plus AERO+ Series [2581] Modular Batten Holder",
    code: "2581",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 54.4,
    originalPrice: 80,
    discountPercent: 32,
    emoji: "💡",
    spec: "Modular Grid Straight Batten Lamp Holder in AERO+ Series • Fits standard modular switchboard plate cutouts with brass terminals • Packaging: 12 pcs • MRP: ₹80.00",
    images: ["product-images/aroma-holder-2581.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "Modular Batten Holder",
      "Cap Type": "B22",
      "Packaging": "12 pcs",
      "Code": "2581"
    }
  },
  {
    id: "aroma-aero-2582-modular-ceiling-rose",
    name: "Aroma Plus AERO+ Series [2582] Modular Ceiling Rose",
    code: "2582",
    brand: "Aroma plus",
    category: "Modular Plates",
    price: 47.6,
    originalPrice: 70,
    discountPercent: 32,
    emoji: "🌸",
    spec: "Modular Ceiling Rose in AERO+ Series • Sleek aerodynamic modular canopy with heavy brass terminals for pendant and fan wiring • Packaging: 12 pcs • MRP: ₹70.00",
    images: ["product-images/aroma-holder-2582.webp"],
    specifications: {
      "Brand": "Aroma Plus",
      "Series": "AERO+ Series",
      "Type": "Modular Ceiling Rose",
      "Packaging": "12 pcs",
      "Code": "2582"
    }
  }
];

// Append new products before "];"
const lastBracketIndex = content.lastIndexOf('];');
if (lastBracketIndex === -1) {
  console.error("Could not find closing bracket in products.js");
  process.exit(1);
}

const formattedNewProducts = newProducts.map(p => {
  const jsonStr = JSON.stringify(p, null, 4);
  return jsonStr.split('\n').map(line => '    ' + line).join('\n');
}).join(',\n');

const updatedContent = content.slice(0, lastBracketIndex).trimEnd() + ',\n' + formattedNewProducts + '\n];\n' + content.slice(lastBracketIndex + 2);

fs.writeFileSync(productsFilePath, updatedContent, 'utf8');
console.log(`Successfully added ${newProducts.length} Page 31 products to products.js!`);
