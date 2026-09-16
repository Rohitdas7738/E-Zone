const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const productsPath = path.join(__dirname, 'js/data/products.js');
let fileContent = fs.readFileSync(productsPath, 'utf8');

const vm = require('vm');
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(fileContent + '; products = originalProducts;', sandbox);
let products = sandbox.products;

// All 34 individual items from Page 01 (Artica Series)
const page1Items = [
  // 1. Core Switches 1M
  {
    id: "aroma-a1001-core-1way",
    name: "Aroma Plus Artica Core 10A 1 Way Switch [A1001]",
    code: "A1001",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 55,
    emoji: "🎛️",
    spec: "Core series 10 Amp 1 Way modular switch (1M) • Packaging: 20 pcs",
    images: ["product-images/aroma-a1001.webp"]
  },
  {
    id: "aroma-a1002-core-2way",
    name: "Aroma Plus Artica Core 10A 2 Way Switch [A1002]",
    code: "A1002",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 91,
    emoji: "🎛️",
    spec: "Core series 10 Amp 2 Way modular switch (1M) with up/down arrows • Packaging: 20 pcs",
    images: ["product-images/aroma-a1002.webp"]
  },
  {
    id: "aroma-a1003-core-bell",
    name: "Aroma Plus Artica Core 10A Bell Push Switch [A1003]",
    code: "A1003",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 91,
    emoji: "🔔",
    spec: "Core series 10 Amp Bell Push modular switch (1M) with bell icon • Packaging: 20 pcs",
    images: ["product-images/aroma-a1003.webp"]
  },
  {
    id: "aroma-a1004-core-bell-ind",
    name: "Aroma Plus Artica Core 10A Bell Push Switch with Indicator [A1004]",
    code: "A1004",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 100,
    emoji: "🔔",
    spec: "Core series 10 Amp Bell Push modular switch (1M) with bell icon & indicator • Packaging: 20 pcs",
    images: ["product-images/aroma-a1004.webp"]
  },
  {
    id: "aroma-a1005-core-20a-1way",
    name: "Aroma Plus Artica Core 20A 1 Way Switch [A1005]",
    code: "A1005",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 116,
    emoji: "⚡",
    spec: "Core series 20 Amp 1 Way heavy duty modular switch (1M) • Packaging: 20 pcs",
    images: ["product-images/aroma-a1005.webp"]
  },
  {
    id: "aroma-a1006-core-20a-2way",
    name: "Aroma Plus Artica Core 20A 2 Way Switch [A1006]",
    code: "A1006",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 145,
    emoji: "⚡",
    spec: "Core series 20 Amp 2 Way heavy duty modular switch (1M) with up/down arrows • Packaging: 20 pcs",
    images: ["product-images/aroma-a1006.webp"]
  },
  {
    id: "aroma-a1007-core-20a-ind",
    name: "Aroma Plus Artica Core 20A 1 Way Switch with Indicator [A1007]",
    code: "A1007",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 140,
    emoji: "⚡",
    spec: "Core series 20 Amp 1 Way modular switch (1M) with red indicator & 20A label • Packaging: 20 pcs",
    images: ["product-images/aroma-a1007.webp"]
  },

  // 2. Trak Switches 1M
  {
    id: "aroma-t1001-trak-1way",
    name: "Aroma Plus Artica Trak 10A 1 Way Switch [T1001]",
    code: "T1001",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 55,
    emoji: "🎛️",
    spec: "Trak series 10 Amp 1 Way aerodynamic curved modular switch (1M) • Packaging: 20 pcs",
    images: ["product-images/aroma-t1001.webp"]
  },
  {
    id: "aroma-t1002-trak-2way",
    name: "Aroma Plus Artica Trak 10A 2 Way Switch [T1002]",
    code: "T1002",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 91,
    emoji: "🎛️",
    spec: "Trak series 10 Amp 2 Way aerodynamic modular switch (1M) with up/down arrows • Packaging: 20 pcs",
    images: ["product-images/aroma-t1002.webp"]
  },
  {
    id: "aroma-t1003-trak-bell",
    name: "Aroma Plus Artica Trak 10A Bell Push Switch [T1003]",
    code: "T1003",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 91,
    emoji: "🔔",
    spec: "Trak series 10 Amp Bell Push aerodynamic modular switch (1M) with bell icon • Packaging: 20 pcs",
    images: ["product-images/aroma-t1003.webp"]
  },
  {
    id: "aroma-t1004-trak-bell-ind",
    name: "Aroma Plus Artica Trak 10A Bell Push Switch with Indicator [T1004]",
    code: "T1004",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 100,
    emoji: "🔔",
    spec: "Trak series 10 Amp Bell Push switch (1M) with bell icon & indicator • Packaging: 20 pcs",
    images: ["product-images/aroma-t1004.webp"]
  },
  {
    id: "aroma-t1005-trak-20a-1way",
    name: "Aroma Plus Artica Trak 20A 1 Way Switch [T1005]",
    code: "T1005",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 116,
    emoji: "⚡",
    spec: "Trak series 20 Amp 1 Way heavy-duty power switch (1M) • Packaging: 20 pcs",
    images: ["product-images/aroma-t1005.webp"]
  },
  {
    id: "aroma-t1006-trak-20a-2way",
    name: "Aroma Plus Artica Trak 20A 2 Way Switch [T1006]",
    code: "T1006",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 145,
    emoji: "⚡",
    spec: "Trak series 20 Amp 2 Way power switch (1M) with up/down arrows & 20A label • Packaging: 20 pcs",
    images: ["product-images/aroma-t1006.webp"]
  },
  {
    id: "aroma-t1007-trak-20a-ind",
    name: "Aroma Plus Artica Trak 20A 1 Way Switch with Indicator [T1007]",
    code: "T1007",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 140,
    emoji: "⚡",
    spec: "Trak series 20 Amp 1 Way power switch (1M) with neon indicator & 20A label • Packaging: 20 pcs",
    images: ["product-images/aroma-t1007.webp"]
  },

  // 3. Flat Switches 1M
  {
    id: "aroma-b1001-flat-1way",
    name: "Aroma Plus Artica Flat 10A 1 Way Switch [B1001]",
    code: "B1001",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 55,
    emoji: "🎛️",
    spec: "Flat series 10 Amp 1 Way minimalist flat modular switch (1M) • Packaging: 20 pcs",
    images: ["product-images/aroma-b1001.webp"]
  },
  {
    id: "aroma-b1002-flat-2way",
    name: "Aroma Plus Artica Flat 10A 2 Way Switch [B1002]",
    code: "B1002",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 91,
    emoji: "🎛️",
    spec: "Flat series 10 Amp 2 Way flat modular switch (1M) with up/down arrows • Packaging: 20 pcs",
    images: ["product-images/aroma-b1002.webp"]
  },
  {
    id: "aroma-b1003-flat-bell",
    name: "Aroma Plus Artica Flat 10A Bell Push Switch [B1003]",
    code: "B1003",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 91,
    emoji: "🔔",
    spec: "Flat series 10 Amp Bell Push switch (1M) with bell icon • Packaging: 20 pcs",
    images: ["product-images/aroma-b1003.webp"]
  },
  {
    id: "aroma-b1004-flat-bell-ind",
    name: "Aroma Plus Artica Flat 10A Bell Push Switch with Indicator [B1004]",
    code: "B1004",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 100,
    emoji: "🔔",
    spec: "Flat series 10 Amp Bell Push switch (1M) with bell icon & indicator • Packaging: 20 pcs",
    images: ["product-images/aroma-b1004.webp"]
  },
  {
    id: "aroma-b1005-flat-20a-1way",
    name: "Aroma Plus Artica Flat 20A 1 Way Switch [B1005]",
    code: "B1005",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 116,
    emoji: "⚡",
    spec: "Flat series 20 Amp 1 Way power switch (1M) with 20A label • Packaging: 20 pcs",
    images: ["product-images/aroma-b1005.webp"]
  },
  {
    id: "aroma-b1006-flat-20a-2way",
    name: "Aroma Plus Artica Flat 20A 2 Way Switch [B1006]",
    code: "B1006",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 145,
    emoji: "⚡",
    spec: "Flat series 20 Amp 2 Way power switch (1M) with up/down arrows & 20A label • Packaging: 20 pcs",
    images: ["product-images/aroma-b1006.webp"]
  },
  {
    id: "aroma-b1007-flat-20a-ind",
    name: "Aroma Plus Artica Flat 20A 1 Way Switch with Indicator [B1007]",
    code: "B1007",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 140,
    emoji: "⚡",
    spec: "Flat series 20 Amp 1 Way power switch (1M) with neon indicator & 20A label • Packaging: 20 pcs",
    images: ["product-images/aroma-b1007.webp"]
  },

  // 4. Chrome Switches 1M
  {
    id: "aroma-c1001-chrome-1way",
    name: "Aroma Plus Artica Chrome 10A 1 Way Switch [C1001]",
    code: "C1001",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 65,
    emoji: "🎛️",
    spec: "Chrome series 10 Amp 1 Way switch (1M) with luxury chrome vertical stripe • Packaging: 20 pcs",
    images: ["product-images/aroma-c1001.webp"]
  },
  {
    id: "aroma-c1002-chrome-2way",
    name: "Aroma Plus Artica Chrome 10A 2 Way Switch [C1002]",
    code: "C1002",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 130,
    emoji: "🎛️",
    spec: "Chrome series 10 Amp 2 Way switch (1M) with chrome vertical stripe & up/down arrows • Packaging: 20 pcs",
    images: ["product-images/aroma-c1002.webp"]
  },
  {
    id: "aroma-c1003-chrome-bell",
    name: "Aroma Plus Artica Chrome 10A Bell Push Switch [C1003]",
    code: "C1003",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 130,
    emoji: "🔔",
    spec: "Chrome series 10 Amp Bell Push switch (1M) with chrome vertical stripe & bell icon • Packaging: 20 pcs",
    images: ["product-images/aroma-c1003.webp"]
  },
  {
    id: "aroma-c1004-chrome-20a-1way",
    name: "Aroma Plus Artica Chrome 20A 1 Way Switch [C1004]",
    code: "C1004",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 135,
    emoji: "⚡",
    spec: "Chrome series 20 Amp 1 Way power switch (1M) with chrome vertical stripe & 20A label • Packaging: 20 pcs",
    images: ["product-images/aroma-c1004.webp"]
  },
  {
    id: "aroma-c1005-chrome-20a-2way",
    name: "Aroma Plus Artica Chrome 20A 2 Way Switch [C1005]",
    code: "C1005",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 150,
    emoji: "⚡",
    spec: "Chrome series 20 Amp 2 Way power switch (1M) with chrome stripe, up/down arrows & 20A label • Packaging: 20 pcs",
    images: ["product-images/aroma-c1005.webp"]
  },

  // 5. 10 Amp Switches (2M)
  {
    id: "aroma-a1015-2m-1way",
    name: "Aroma Plus Artica 10A 1 Way Switch 2M [A-1015]",
    code: "A-1015",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 110,
    emoji: "🎛️",
    spec: "2 Module (2M) wide size 10 Amp 1 Way modular switch • Packaging: 10 pcs",
    images: ["product-images/aroma-a1015.webp"]
  },
  {
    id: "aroma-a1016-2m-2way",
    name: "Aroma Plus Artica 10A 2 Way Switch 2M [A-1016]",
    code: "A-1016",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 140,
    emoji: "🎛️",
    spec: "2 Module (2M) wide size 10 Amp 2 Way modular switch with up/down arrows • Packaging: 10 pcs",
    images: ["product-images/aroma-a1016.webp"]
  },
  {
    id: "aroma-a1017-2m-bell",
    name: "Aroma Plus Artica 10A Bell Push Switch 2M [A-1017]",
    code: "A-1017",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 130,
    emoji: "🔔",
    spec: "2 Module (2M) wide size 10 Amp Bell Push modular switch with bell icon • Packaging: 10 pcs",
    images: ["product-images/aroma-a1017.webp"]
  },
  {
    id: "aroma-a1018-2m-bell-ind",
    name: "Aroma Plus Artica 10A Bell Push Switch with Indicator 2M [A-1018]",
    code: "A-1018",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 148,
    emoji: "🔔",
    spec: "2 Module (2M) wide size 10 Amp Bell Push switch with bell icon & indicator • Packaging: 10 pcs",
    images: ["product-images/aroma-a1018.webp"]
  },

  // 6. 20/32 Amp Switches (2M)
  {
    id: "aroma-a1019-2m-20a-1way",
    name: "Aroma Plus Artica 20A 1 Way Switch 2M [A-1019]",
    code: "A-1019",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 150,
    emoji: "⚡",
    spec: "2 Module (2M) heavy-duty 20 Amp 1 Way power switch with 20A label • Packaging: 10 pcs",
    images: ["product-images/aroma-a1019.webp"]
  },
  {
    id: "aroma-a1020-2m-20a-2way",
    name: "Aroma Plus Artica 20A 2 Way Switch 2M [A-1020]",
    code: "A-1020",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 160,
    emoji: "⚡",
    spec: "2 Module (2M) heavy-duty 20 Amp 2 Way power switch with up/down arrows • Packaging: 10 pcs",
    images: ["product-images/aroma-a1020.webp"]
  },
  {
    id: "aroma-a1021-2m-20a-ind",
    name: "Aroma Plus Artica 20A 1 Way Switch with Indicator 2M [A-1021]",
    code: "A-1021",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 165,
    emoji: "⚡",
    spec: "2 Module (2M) heavy-duty 20 Amp 1 Way power switch with indicator & 20A label • Packaging: 10 pcs",
    images: ["product-images/aroma-a1021.webp"]
  },
  {
    id: "aroma-a1022-2m-32a-dp",
    name: "Aroma Plus Artica 32A DP Switch with Indicator 2M [A-1022]",
    code: "A-1022",
    brand: "Aroma plus",
    category: "switch and sockets",
    price: 270,
    emoji: "⚡",
    spec: "2 Module (2M) heavy-duty 32 Amp Double Pole (DP) power switch with red indicator & 32A.DP label • Packaging: 10 pcs",
    images: ["product-images/aroma-a1022.webp"]
  }
];

// Add items if not already present by ID
let addedCount = 0;
page1Items.forEach(item => {
  const existingIdx = products.findIndex(p => p.id === item.id);
  if (existingIdx === -1) {
    products.push(item);
    addedCount++;
  } else {
    products[existingIdx] = { ...products[existingIdx], ...item };
  }
});

console.log(`Synced ${page1Items.length} Artica individual switch products (${addedCount} newly added).`);

// Write back to js/data/products.js
const updatedJs = 'const originalProducts = ' + JSON.stringify(products, null, 4) + ';\n';
fs.writeFileSync(productsPath, updatedJs, 'utf8');
console.log('Saved updated products.js with total products:', products.length);
