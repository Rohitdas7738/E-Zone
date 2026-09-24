const fs = require('fs');

const productsFilePath = 'js/data/products.js';
let content = fs.readFileSync(productsFilePath, 'utf8');

// 1. Update combo products with code ranges
const comboUpdates = [
  { id: 'aroma-ceiling-round-plates-insulation-tape', code: '2620-2623' },
  { id: 'aroma-ding-dong-door-bells-alarm', code: '2624-2628' },
  { id: 'aroma-musical-parrot-door-bells', code: '2628A-2631' },
  { id: 'aroma-quba-axon-flex-boxes', code: '2632-2637' },
  { id: 'aroma-quanta-orio-flex-boxes', code: '2638-2643' },
  { id: 'aroma-power-strips-kolite', code: '2647-2652' }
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

// 2. Define the 31 Page 34 individual products (40% off MRP)
const newProducts = [
  {
    id: "aroma-aero-2620-35in-round-ceiling-plate",
    name: "Aroma Plus AERO+ Series [2620] 3.5\" Round Ceiling Plate",
    code: "2620",
    brand: "Aroma plus",
    category: "Ceiling Plates",
    price: 5.40,
    originalPrice: 9,
    discountPercent: 40,
    emoji: "⚪",
    spec: "3.5 Inch Round Ceiling Fan / Light Cover Plate • UV-stabilized glossy white polymer with pre-drilled fixing slots • Packaging: 50 pcs • MRP: ₹9.00",
    images: ["product-images/aroma-plate-2620.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Size: "3.5 Inch",
      Shape: "Round",
      Packaging: "50 pcs",
      Code: "2620"
    }
  },
  {
    id: "aroma-aero-2621-4in-round-ceiling-plate",
    name: "Aroma Plus AERO+ Series [2621] 4\" Round Ceiling Plate",
    code: "2621",
    brand: "Aroma plus",
    category: "Ceiling Plates",
    price: 6.00,
    originalPrice: 10,
    discountPercent: 40,
    emoji: "⚪",
    spec: "4.0 Inch Standard Round Ceiling Canopy Plate • High-impact durable polymer with multi-hole pattern for fan hooks and ceiling roses • Packaging: 50 pcs • MRP: ₹10.00",
    images: ["product-images/aroma-plate-2621.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Size: "4 Inch",
      Shape: "Round",
      Packaging: "50 pcs",
      Code: "2621"
    }
  },
  {
    id: "aroma-aero-2622-6x6in-round-ceiling-plate",
    name: "Aroma Plus AERO+ Series [2622] 6\"x 6\" Round Ceiling Plate",
    code: "2622",
    brand: "Aroma plus",
    category: "Ceiling Plates",
    price: 21.00,
    originalPrice: 35,
    discountPercent: 40,
    emoji: "⚪",
    spec: "6x6 Inch Large Round Ceiling Decorative Cover Plate • Wide diameter canopy concealing large junction box cutouts seamlessly • Packaging: 50 pcs • MRP: ₹35.00",
    images: ["product-images/aroma-plate-2622.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Size: "6x6 Inch",
      Shape: "Round",
      Packaging: "50 pcs",
      Code: "2622"
    }
  },
  {
    id: "aroma-aero-2623-pvc-insulation-tape",
    name: "Aroma Plus AERO+ Series [2623] PVC Insulation Tape",
    code: "2623",
    brand: "Aroma plus",
    category: "accesories",
    price: 10.80,
    originalPrice: 18,
    discountPercent: 40,
    emoji: "🎗️",
    spec: "Heavy-Duty PVC Electrical Insulation Tape • High dielectric strength with flame-retardant adhesive • IS:7809-Part-3 Sec-1 ISI Certified • Packaging: 30 pcs • MRP: ₹18.00",
    images: ["product-images/aroma-tape-2623.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "PVC Insulation Tape",
      Standard: "IS:7809 Certified",
      Packaging: "30 pcs",
      Code: "2623"
    }
  },
  {
    id: "aroma-aero-2624-smart-ding-dong-door-bell",
    name: "Aroma Plus AERO+ Series [2624] Smart Ding Dong Door Bell",
    code: "2624",
    brand: "Aroma plus",
    category: "Door Bells",
    price: 144.00,
    originalPrice: 240,
    discountPercent: 40,
    emoji: "🔔",
    spec: "Smart Electronic Ding Dong Door Bell • Dual-tone red and white housing with crisp acoustic chime • 240V AC, 50Hz • Packaging: 10 pcs • MRP: ₹240.00",
    images: ["product-images/aroma-bell-2624.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Model: "Smart Ding Dong",
      Voltage: "240V AC",
      Packaging: "10 pcs",
      Code: "2624"
    }
  },
  {
    id: "aroma-aero-2625-cozy-silver-ding-dong-door-bell",
    name: "Aroma Plus AERO+ Series [2625] Cozy Silver Ding Dong Door Bell",
    code: "2625",
    brand: "Aroma plus",
    category: "Door Bells",
    price: 165.00,
    originalPrice: 275,
    discountPercent: 40,
    emoji: "🔔",
    spec: "Cozy Silver Metallic Accent Ding Dong Door Bell • Premium front grille with silver metallic inserts and melodious chime • 240V AC • Packaging: 10 pcs • MRP: ₹275.00",
    images: ["product-images/aroma-bell-2625.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Model: "Cozy Silver",
      Voltage: "240V AC",
      Packaging: "10 pcs",
      Code: "2625"
    }
  },
  {
    id: "aroma-aero-2626-cozy-red-ding-dong-door-bell",
    name: "Aroma Plus AERO+ Series [2626] Cozy Red Ding Dong Door Bell",
    code: "2626",
    brand: "Aroma plus",
    category: "Door Bells",
    price: 157.80,
    originalPrice: 263,
    discountPercent: 40,
    emoji: "🔔",
    spec: "Cozy Red Dual-Tone Ding Dong Door Bell • Contemporary ribbed styling with bright red accents and rich acoustic resonance • 240V AC • Packaging: 10 pcs • MRP: ₹263.00",
    images: ["product-images/aroma-bell-2626.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Model: "Cozy Red",
      Voltage: "240V AC",
      Packaging: "10 pcs",
      Code: "2626"
    }
  },
  {
    id: "aroma-aero-2627-eco-ding-dong-door-bell",
    name: "Aroma Plus AERO+ Series [2627] Eco Ding Dong Door Bell",
    code: "2627",
    brand: "Aroma plus",
    category: "Door Bells",
    price: 120.00,
    originalPrice: 200,
    discountPercent: 40,
    emoji: "🔔",
    spec: "Eco Value Ding Dong Door Bell • Reliable electromagnetic chime with sleek white and red trimmed chassis • 240V AC • Packaging: 10 pcs • MRP: ₹200.00",
    images: ["product-images/aroma-bell-2627.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Model: "Eco Ding Dong",
      Voltage: "240V AC",
      Packaging: "10 pcs",
      Code: "2627"
    }
  },
  {
    id: "aroma-aero-2628-water-tank-over-flow-alarm",
    name: "Aroma Plus AERO+ Series [2628] Water Tank Over Flow Alarm",
    code: "2628",
    brand: "Aroma plus",
    category: "Door Bells",
    price: 270.00,
    originalPrice: 450,
    discountPercent: 40,
    emoji: "🚨",
    spec: "Automatic Water Tank Overflow Alarm with Voice/Siren Alert • High sensitivity stainless sensing lead prevents water wastage • 240V AC • Packaging: 10 pcs • MRP: ₹450.00",
    images: ["product-images/aroma-bell-2628.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Type: "Water Tank Alarm",
      Feature: "Water Overflow Alert",
      Packaging: "10 pcs",
      Code: "2628"
    }
  },
  {
    id: "aroma-aero-2628a-multi-tune-musical-door-bell",
    name: "Aroma Plus AERO+ Series [2628A] Multi Tune Musical Door Bell",
    code: "2628A",
    brand: "Aroma plus",
    category: "Door Bells",
    price: 258.00,
    originalPrice: 430,
    discountPercent: 40,
    emoji: "🎶",
    spec: "Multi-Tune Musical Door Bell with 18 Selectable Melodies • Polyphonic synthesizer speaker with melody select button • 240V AC • Packaging: 10 pcs • MRP: ₹430.00",
    images: ["product-images/aroma-bell-2628a.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Model: "Multi-Tune (18 Melodies)",
      Feature: "18 Selectable Tunes",
      Packaging: "10 pcs",
      Code: "2628A"
    }
  },
  {
    id: "aroma-aero-2629-parrot-bell",
    name: "Aroma Plus AERO+ Series [2629] Parrot Bell",
    code: "2629",
    brand: "Aroma plus",
    category: "Door Bells",
    price: 159.00,
    originalPrice: 265,
    discountPercent: 40,
    emoji: "🦜",
    spec: "Traditional Handcrafted Colorful Birds Parrot Door Bell • Realistic melodious whistling tone with dual birds nature motif • Packaging: 10 pcs • MRP: ₹265.00",
    images: ["product-images/aroma-bell-2629.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Model: "Traditional Parrot Bell",
      Sound: "Parrot Whistle",
      Packaging: "10 pcs",
      Code: "2629"
    }
  },
  {
    id: "aroma-aero-2630-neo-parrot-bell",
    name: "Aroma Plus AERO+ Series [2630] Neo Parrot Bell",
    code: "2630",
    brand: "Aroma plus",
    category: "Door Bells",
    price: 117.00,
    originalPrice: 195,
    discountPercent: 40,
    emoji: "🦜",
    spec: "Neo Modern Parrot Door Bell • Streamlined minimalist curved housing with crisp bird acoustic tone • 240V AC • Packaging: 10 pcs • MRP: ₹195.00",
    images: ["product-images/aroma-bell-2630.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Model: "Neo Parrot Bell",
      Packaging: "10 pcs",
      Code: "2630"
    }
  },
  {
    id: "aroma-aero-2631-wave-parrot-bell",
    name: "Aroma Plus AERO+ Series [2631] Wave Parrot Bell",
    code: "2631",
    brand: "Aroma plus",
    category: "Door Bells",
    price: 117.00,
    originalPrice: 195,
    discountPercent: 40,
    emoji: "🦜",
    spec: "Wave Profile Parrot Door Bell • Dual-tone red and white hourglass contour with clear whistling sound • 240V AC • Packaging: 10 pcs • MRP: ₹195.00",
    images: ["product-images/aroma-bell-2631.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AERO+ Series",
      Model: "Wave Parrot Bell",
      Packaging: "10 pcs",
      Code: "2631"
    }
  },
  {
    id: "aroma-aero-2632-quba-2pin-4m-flex-box",
    name: "Aroma Plus AERO+ Series [2632] QUBA 2 Pin X 4 Mtrs. Flex Box",
    code: "2632",
    brand: "Aroma plus",
    category: "Flex Boxes",
    price: 198.00,
    originalPrice: 330,
    discountPercent: 40,
    emoji: "📦",
    spec: "QUBA Round Retractable Extension Flex Box (2 Pin x 4 Metres) • Smooth winding knob with indicator and pure copper flexible cord • Packaging: 5 pcs • MRP: ₹330.00",
    images: ["product-images/aroma-flex-2632.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "QUBA Flex Box",
      Rating: "6A, 240V AC",
      "Cord Length": "4 Metres",
      Pin: "2 Pin",
      Packaging: "5 pcs",
      Code: "2632"
    }
  },
  {
    id: "aroma-aero-2633-quba-2pin-8m-flex-box",
    name: "Aroma Plus AERO+ Series [2633] QUBA 2 Pin X 8 Mtrs. Flex Box",
    code: "2633",
    brand: "Aroma plus",
    category: "Flex Boxes",
    price: 228.00,
    originalPrice: 380,
    discountPercent: 40,
    emoji: "📦",
    spec: "QUBA Round Retractable Extension Flex Box (2 Pin x 8 Metres) • Extended 8-meter reach with smooth retraction reel • Packaging: 5 pcs • MRP: ₹380.00",
    images: ["product-images/aroma-flex-2632.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "QUBA Flex Box",
      Rating: "6A, 240V AC",
      "Cord Length": "8 Metres",
      Pin: "2 Pin",
      Packaging: "5 pcs",
      Code: "2633"
    }
  },
  {
    id: "aroma-aero-2634-quba-3pin-4m-flex-box",
    name: "Aroma Plus AERO+ Series [2634] QUBA 3 Pin X 4 Mtrs. Flex Box",
    code: "2634",
    brand: "Aroma plus",
    category: "Flex Boxes",
    price: 228.00,
    originalPrice: 380,
    discountPercent: 40,
    emoji: "📦",
    spec: "QUBA Round Extension Flex Box with Earth Protection (3 Pin x 4 Metres) • 3-pin universal socket with earthed copper lead • Packaging: 5 pcs • MRP: ₹380.00",
    images: ["product-images/aroma-flex-2632.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "QUBA Flex Box",
      Rating: "6A, 240V AC",
      "Cord Length": "4 Metres",
      Pin: "3 Pin",
      Packaging: "5 pcs",
      Code: "2634"
    }
  },
  {
    id: "aroma-aero-2635-axon-2pin-4m-flex-box",
    name: "Aroma Plus AERO+ Series [2635] AXON 2 Pin X 4 Mtrs. Flex Box",
    code: "2635",
    brand: "Aroma plus",
    category: "Flex Boxes",
    price: 270.00,
    originalPrice: 450,
    discountPercent: 40,
    emoji: "📦",
    spec: "AXON Square Handle Extension Flex Box (2 Pin x 4 Metres - Red) • Integrated carry handle with heavy multi-plug matrix and indicator • Packaging: 5 pcs • MRP: ₹450.00",
    images: ["product-images/aroma-flex-2635.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AXON Flex Box",
      Rating: "6A, 240V AC",
      "Cord Length": "4 Metres",
      Pin: "2 Pin",
      Color: "Red",
      Packaging: "5 pcs",
      Code: "2635"
    }
  },
  {
    id: "aroma-aero-2636-axon-2pin-8m-flex-box",
    name: "Aroma Plus AERO+ Series [2636] AXON 2 Pin X 8 Mtrs. Flex Box",
    code: "2636",
    brand: "Aroma plus",
    category: "Flex Boxes",
    price: 312.00,
    originalPrice: 520,
    discountPercent: 40,
    emoji: "📦",
    spec: "AXON Square Handle Extension Flex Box (2 Pin x 8 Metres - Green) • High-capacity 8m extension with smooth rotary winder • Packaging: 5 pcs • MRP: ₹520.00",
    images: ["product-images/aroma-flex-2636.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AXON Flex Box",
      Rating: "6A, 240V AC",
      "Cord Length": "8 Metres",
      Pin: "2 Pin",
      Color: "Green",
      Packaging: "5 pcs",
      Code: "2636"
    }
  },
  {
    id: "aroma-aero-2637-axon-3pin-4m-flex-box",
    name: "Aroma Plus AERO+ Series [2637] AXON 3 Pin X 4 Mtrs. Flex Box",
    code: "2637",
    brand: "Aroma plus",
    category: "Flex Boxes",
    price: 312.00,
    originalPrice: 520,
    discountPercent: 40,
    emoji: "📦",
    spec: "AXON Square Handle Extension Flex Box with Earth Protection (3 Pin x 4 Metres) • Heavy copper 3-core cable with universal sockets • Packaging: 5 pcs • MRP: ₹520.00",
    images: ["product-images/aroma-flex-2636.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "AXON Flex Box",
      Rating: "6A, 240V AC",
      "Cord Length": "4 Metres",
      Pin: "3 Pin",
      Packaging: "5 pcs",
      Code: "2637"
    }
  },
  {
    id: "aroma-aero-2638-quanta-2pin-4m-flex-box",
    name: "Aroma Plus AERO+ Series [2638] QUANTA 2 Pin X 4 Mtrs. Flex Box",
    code: "2638",
    brand: "Aroma plus",
    category: "Flex Boxes",
    price: 219.00,
    originalPrice: 365,
    discountPercent: 40,
    emoji: "📦",
    spec: "QUANTA Upright Stand Extension Flex Box (2 Pin x 4 Metres) • Modern upright stand with integrated top grip handle and indicator • Packaging: 5 pcs • MRP: ₹365.00",
    images: ["product-images/aroma-flex-2638.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "QUANTA Flex Box",
      Rating: "6A, 240V AC",
      "Cord Length": "4 Metres",
      Pin: "2 Pin",
      Packaging: "5 pcs",
      Code: "2638"
    }
  },
  {
    id: "aroma-aero-2639-quanta-2pin-8m-flex-box",
    name: "Aroma Plus AERO+ Series [2639] QUANTA 2 Pin X 8 Mtrs. Flex Box",
    code: "2639",
    brand: "Aroma plus",
    category: "Flex Boxes",
    price: 270.00,
    originalPrice: 450,
    discountPercent: 40,
    emoji: "📦",
    spec: "QUANTA Upright Stand Extension Flex Box (2 Pin x 8 Metres) • Extra long 8-meter heavy copper cord with smooth retraction reel • Packaging: 5 pcs • MRP: ₹450.00",
    images: ["product-images/aroma-flex-2638.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "QUANTA Flex Box",
      Rating: "6A, 240V AC",
      "Cord Length": "8 Metres",
      Pin: "2 Pin",
      Packaging: "5 pcs",
      Code: "2639"
    }
  },
  {
    id: "aroma-aero-2640-quanta-3pin-4m-flex-box",
    name: "Aroma Plus AERO+ Series [2640] QUANTA 3 Pin X 4 Mtrs. Flex Box",
    code: "2640",
    brand: "Aroma plus",
    category: "Flex Boxes",
    price: 270.00,
    originalPrice: 450,
    discountPercent: 40,
    emoji: "📦",
    spec: "QUANTA Upright Stand Extension Flex Box with Earth Protection (3 Pin x 4 Metres) • 3-pin universal sockets with grounded cord • Packaging: 5 pcs • MRP: ₹450.00",
    images: ["product-images/aroma-flex-2638.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "QUANTA Flex Box",
      Rating: "6A, 240V AC",
      "Cord Length": "4 Metres",
      Pin: "3 Pin",
      Packaging: "5 pcs",
      Code: "2640"
    }
  },
  {
    id: "aroma-aero-2641-orio-2pin-4m-flex-box",
    name: "Aroma Plus AERO+ Series [2641] ORIO 2 Pin X 4 Mtrs. Flex Box",
    code: "2641",
    brand: "Aroma plus",
    category: "Flex Boxes",
    price: 219.00,
    originalPrice: 365,
    discountPercent: 40,
    emoji: "📦",
    spec: "ORIO Ergonomic Wide-Handle Extension Flex Box (2 Pin x 4 Metres) • Contoured wide carry handle with smooth rotary winder and indicator • Packaging: 5 pcs • MRP: ₹365.00",
    images: ["product-images/aroma-flex-2641.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "ORIO Flex Box",
      Rating: "6A, 240V AC",
      "Cord Length": "4 Metres",
      Pin: "2 Pin",
      Packaging: "5 pcs",
      Code: "2641"
    }
  },
  {
    id: "aroma-aero-2642-orio-2pin-8m-flex-box",
    name: "Aroma Plus AERO+ Series [2642] ORIO 2 Pin X 8 Mtrs. Flex Box",
    code: "2642",
    brand: "Aroma plus",
    category: "Flex Boxes",
    price: 270.00,
    originalPrice: 450,
    discountPercent: 40,
    emoji: "📦",
    spec: "ORIO Ergonomic Wide-Handle Extension Flex Box (2 Pin x 8 Metres) • Extended 8m reach for home, workshop, and office power needs • Packaging: 5 pcs • MRP: ₹450.00",
    images: ["product-images/aroma-flex-2641.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "ORIO Flex Box",
      Rating: "6A, 240V AC",
      "Cord Length": "8 Metres",
      Pin: "2 Pin",
      Packaging: "5 pcs",
      Code: "2642"
    }
  },
  {
    id: "aroma-aero-2643-orio-3pin-4m-flex-box",
    name: "Aroma Plus AERO+ Series [2643] ORIO 3 Pin X 4 Mtrs. Flex Box",
    code: "2643",
    brand: "Aroma plus",
    category: "Flex Boxes",
    price: 270.00,
    originalPrice: 450,
    discountPercent: 40,
    emoji: "📦",
    spec: "ORIO Wide-Handle Extension Flex Box with Earth Protection (3 Pin x 4 Metres) • Earthed 3-pin universal socket matrix with heavy cord • Packaging: 5 pcs • MRP: ₹450.00",
    images: ["product-images/aroma-flex-2641.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "ORIO Flex Box",
      Rating: "6A, 240V AC",
      "Cord Length": "4 Metres",
      Pin: "3 Pin",
      Packaging: "5 pcs",
      Code: "2643"
    }
  },
  {
    id: "aroma-aero-2647-1switch-4socket-15m-power-strip",
    name: "Aroma Plus AERO+ Series [2647] 1 Switch 4 Socket 1.5 Mtrs.",
    code: "2647",
    brand: "Aroma plus",
    category: "Power Strips",
    price: 342.00,
    originalPrice: 570,
    discountPercent: 40,
    emoji: "🔌",
    spec: "Surge Protected Power Strip (1 Switch 4 Socket - 1.5 Metres) • Heavy duty dual-tone red/white casing with master illuminated safety switch • Packaging: 5 pcs • MRP: ₹570.00",
    images: ["product-images/aroma-strip-2647.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "Power Strips",
      "Cord Length": "1.5 Metres",
      Outlets: "4 Sockets",
      Switch: "1 Master Switch",
      Packaging: "5 pcs",
      Code: "2647"
    }
  },
  {
    id: "aroma-aero-2648-1switch-4socket-3m-power-strip",
    name: "Aroma Plus AERO+ Series [2648] 1 Switch 4 Socket 3 Mtrs.",
    code: "2648",
    brand: "Aroma plus",
    category: "Power Strips",
    price: 378.00,
    originalPrice: 630,
    discountPercent: 40,
    emoji: "🔌",
    spec: "Surge Protected Power Strip (1 Switch 4 Socket - 3 Metres) • 3-meter heavy pure copper wire for home entertainment and workstations • Packaging: 5 pcs • MRP: ₹630.00",
    images: ["product-images/aroma-strip-2647.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "Power Strips",
      "Cord Length": "3 Metres",
      Outlets: "4 Sockets",
      Switch: "1 Master Switch",
      Packaging: "5 pcs",
      Code: "2648"
    }
  },
  {
    id: "aroma-aero-2649-1switch-4socket-5m-power-strip",
    name: "Aroma Plus AERO+ Series [2649] 1 Switch 4 Socket 5 Mtrs.",
    code: "2649",
    brand: "Aroma plus",
    category: "Power Strips",
    price: 417.00,
    originalPrice: 695,
    discountPercent: 40,
    emoji: "🔌",
    spec: "Surge Protected Power Strip (1 Switch 4 Socket - 5 Metres) • Extra-long 5-meter power extension with built-in spike protection • Packaging: 5 pcs • MRP: ₹695.00",
    images: ["product-images/aroma-strip-2647.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "Power Strips",
      "Cord Length": "5 Metres",
      Outlets: "4 Sockets",
      Switch: "1 Master Switch",
      Packaging: "5 pcs",
      Code: "2649"
    }
  },
  {
    id: "aroma-aero-2650-kolite-1switch-4socket-15m",
    name: "Aroma Plus AERO+ Series [2650] KOLITE 1 Switch 4 Socket 1.5 Mtrs.",
    code: "2650",
    brand: "Aroma plus",
    category: "Power Strips",
    price: 216.00,
    originalPrice: 360,
    discountPercent: 40,
    emoji: "🔌",
    spec: "KOLITE Slim Profile Power Strip (1 Switch 4 Socket - 1.5 Metres) • Clean white minimalist design with universal sockets and power indicator • Packaging: 5 pcs • MRP: ₹360.00",
    images: ["product-images/aroma-strip-2650.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "KOLITE Series",
      "Cord Length": "1.5 Metres",
      Outlets: "4 Sockets",
      Switch: "1 Master Switch",
      Packaging: "5 pcs",
      Code: "2650"
    }
  },
  {
    id: "aroma-aero-2651-kolite-1switch-4socket-3m",
    name: "Aroma Plus AERO+ Series [2651] KOLITE 1 Switch 4 Socket 3 Mtrs.",
    code: "2651",
    brand: "Aroma plus",
    category: "Power Strips",
    price: 252.00,
    originalPrice: 420,
    discountPercent: 40,
    emoji: "🔌",
    spec: "KOLITE Slim Profile Power Strip (1 Switch 4 Socket - 3 Metres) • 3m reach with durable phosphor bronze internal contact strips • Packaging: 5 pcs • MRP: ₹420.00",
    images: ["product-images/aroma-strip-2650.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "KOLITE Series",
      "Cord Length": "3 Metres",
      Outlets: "4 Sockets",
      Switch: "1 Master Switch",
      Packaging: "5 pcs",
      Code: "2651"
    }
  },
  {
    id: "aroma-aero-2652-kolite-1switch-4socket-5m",
    name: "Aroma Plus AERO+ Series [2652] KOLITE 1 Switch 4 Socket 5 Mtrs.",
    code: "2652",
    brand: "Aroma plus",
    category: "Power Strips",
    price: 294.00,
    originalPrice: 490,
    discountPercent: 40,
    emoji: "🔌",
    spec: "KOLITE Slim Profile Power Strip (1 Switch 4 Socket - 5 Metres) • Extended 5-meter power extension for computer setups and home appliances • Packaging: 5 pcs • MRP: ₹490.00",
    images: ["product-images/aroma-strip-2650.webp"],
    specifications: {
      Brand: "Aroma Plus",
      Series: "KOLITE Series",
      "Cord Length": "5 Metres",
      Outlets: "4 Sockets",
      Switch: "1 Master Switch",
      Packaging: "5 pcs",
      Code: "2652"
    }
  }
];

// Check if any product already exists
const existingArray = eval(content.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/)[1]);
const filteredNew = newProducts.filter(p => !existingArray.some(e => e.id === p.id));

if (filteredNew.length === 0) {
  console.log('All Page 34 individual products already present.');
} else {
  console.log(`Adding ${filteredNew.length} new individual products to products.js...`);
  
  const newProductsStr = filteredNew.map(p => '    ' + JSON.stringify(p, null, 8).replace(/\n/g, '\n    ')).join(',\n');
  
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
