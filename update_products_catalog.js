const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'js/data/products.js');
let fileContent = fs.readFileSync(filePath, 'utf8');

// Load originalProducts
const vm = require('vm');
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(fileContent + '; products = originalProducts;', sandbox);
let products = sandbox.products;

// 1. Core Switches 1M
const coreIndex = products.findIndex(p => p.id === 'aroma-rocker-switches-1m');
if (coreIndex !== -1) {
  products[coreIndex] = {
    ...products[coreIndex],
    name: "Aroma Plus Core Switches (1M)",
    price: 55,
    spec: "1M Artica Core modular switches with ISI certification (A1001 - A1007)",
    images: [
      "product-images/aroma-core-switches-1m.webp",
      "product-images/aroma-a1001.webp",
      "product-images/aroma-a1002.webp",
      "product-images/aroma-a1003.webp",
      "product-images/aroma-a1004.webp",
      "product-images/aroma-a1005.webp",
      "product-images/aroma-a1006.webp",
      "product-images/aroma-a1007.webp"
    ],
    subVariantPrices: {
      "A1001: 10 Amp. 1 Way Switch (Pkg 20)": 55,
      "A1002: 10 Amp. 2 Way Switch (Pkg 20)": 91,
      "A1003: 10 Amp. Bell Push (Pkg 20)": 91,
      "A1004: 10 Amp. Bell Push With Indicator (Pkg 20)": 100,
      "A1005: 20 Amp. 1 Way Switch (Pkg 20)": 116,
      "A1006: 20 Amp. 2 Way Switch (Pkg 20)": 145,
      "A1007: 20 Amp. 1 Way Switch With Indicator (Pkg 20)": 140
    },
    variantImages: {
      "A1001: 10 Amp. 1 Way Switch (Pkg 20)": "product-images/aroma-a1001.webp",
      "A1002: 10 Amp. 2 Way Switch (Pkg 20)": "product-images/aroma-a1002.webp",
      "A1003: 10 Amp. Bell Push (Pkg 20)": "product-images/aroma-a1003.webp",
      "A1004: 10 Amp. Bell Push With Indicator (Pkg 20)": "product-images/aroma-a1004.webp",
      "A1005: 20 Amp. 1 Way Switch (Pkg 20)": "product-images/aroma-a1005.webp",
      "A1006: 20 Amp. 2 Way Switch (Pkg 20)": "product-images/aroma-a1006.webp",
      "A1007: 20 Amp. 1 Way Switch With Indicator (Pkg 20)": "product-images/aroma-a1007.webp"
    }
  };
}

// 2. Trak Switches 1M
const trakProd = {
  id: "aroma-trak-switches-1m",
  name: "Aroma Plus Trak Switches (1M)",
  category: "switch and sockets",
  brand: "Aroma plus",
  price: 55,
  emoji: "🎛️",
  spec: "1M Artica Trak aerodynamic modular switches with ISI certification (T1001 - T1007)",
  images: [
    "product-images/aroma-trak-switches-1m.webp",
    "product-images/aroma-t1001.webp",
    "product-images/aroma-t1002.webp",
    "product-images/aroma-t1003.webp",
    "product-images/aroma-t1004.webp",
    "product-images/aroma-t1005.webp",
    "product-images/aroma-t1006.webp",
    "product-images/aroma-t1007.webp"
  ],
  subVariantPrices: {
    "T1001: 10 Amp. 1 Way Switch (Pkg 20)": 55,
    "T1002: 10 Amp. 2 Way Switch (Pkg 20)": 91,
    "T1003: 10 Amp. Bell Push (Pkg 20)": 91,
    "T1004: 10 Amp. Bell Push With Indicator (Pkg 20)": 100,
    "T1005: 20 Amp. 1 Way Switch (Pkg 20)": 116,
    "T1006: 20 Amp. 2 Way Switch (Pkg 20)": 145,
    "T1007: 20 Amp. 1 Way Switch With Indicator (Pkg 20)": 140
  },
  variantImages: {
    "T1001: 10 Amp. 1 Way Switch (Pkg 20)": "product-images/aroma-t1001.webp",
    "T1002: 10 Amp. 2 Way Switch (Pkg 20)": "product-images/aroma-t1002.webp",
    "T1003: 10 Amp. Bell Push (Pkg 20)": "product-images/aroma-t1003.webp",
    "T1004: 10 Amp. Bell Push With Indicator (Pkg 20)": "product-images/aroma-t1004.webp",
    "T1005: 20 Amp. 1 Way Switch (Pkg 20)": "product-images/aroma-t1005.webp",
    "T1006: 20 Amp. 2 Way Switch (Pkg 20)": "product-images/aroma-t1006.webp",
    "T1007: 20 Amp. 1 Way Switch With Indicator (Pkg 20)": "product-images/aroma-t1007.webp"
  }
};

const trakIndex = products.findIndex(p => p.id === 'aroma-trak-switches-1m');
if (trakIndex === -1) {
  // insert right after core switches
  const cIdx = products.findIndex(p => p.id === 'aroma-rocker-switches-1m');
  products.splice(cIdx + 1, 0, trakProd);
} else {
  products[trakIndex] = trakProd;
}

// 3. Flat Switches 1M (Decent)
const flatIndex = products.findIndex(p => p.id === 'aroma-decent-switches-1m');
if (flatIndex !== -1) {
  products[flatIndex] = {
    ...products[flatIndex],
    name: "Aroma Plus Flat Switches (1M)",
    price: 55,
    spec: "1M Artica Flat minimalist modular switches with ISI certification (B1001 - B1007)",
    images: [
      "product-images/aroma-flat-switches-1m.webp",
      "product-images/aroma-b1001.webp",
      "product-images/aroma-b1002.webp",
      "product-images/aroma-b1003.webp",
      "product-images/aroma-b1004.webp",
      "product-images/aroma-b1005.webp",
      "product-images/aroma-b1006.webp",
      "product-images/aroma-b1007.webp"
    ],
    subVariantPrices: {
      "B1001: 10 Amp. 1 Way Switch (Pkg 20)": 55,
      "B1002: 10 Amp. 2 Way Switch (Pkg 20)": 91,
      "B1003: 10 Amp. Bell Push (Pkg 20)": 91,
      "B1004: 10 Amp. Bell Push With Indicator (Pkg 20)": 100,
      "B1005: 20 Amp. 1 Way Switch (Pkg 20)": 116,
      "B1006: 20 Amp. 2 Way Switch (Pkg 20)": 145,
      "B1007: 20 Amp. 1 Way Switch With Indicator (Pkg 20)": 140
    },
    variantImages: {
      "B1001: 10 Amp. 1 Way Switch (Pkg 20)": "product-images/aroma-b1001.webp",
      "B1002: 10 Amp. 2 Way Switch (Pkg 20)": "product-images/aroma-b1002.webp",
      "B1003: 10 Amp. Bell Push (Pkg 20)": "product-images/aroma-b1003.webp",
      "B1004: 10 Amp. Bell Push With Indicator (Pkg 20)": "product-images/aroma-b1004.webp",
      "B1005: 20 Amp. 1 Way Switch (Pkg 20)": "product-images/aroma-b1005.webp",
      "B1006: 20 Amp. 2 Way Switch (Pkg 20)": "product-images/aroma-b1006.webp",
      "B1007: 20 Amp. 1 Way Switch With Indicator (Pkg 20)": "product-images/aroma-b1007.webp"
    }
  };
}

// 4. Chrome Switches 1M
const chromeIndex = products.findIndex(p => p.id === 'aroma-chrome-switches-1m');
if (chromeIndex !== -1) {
  products[chromeIndex] = {
    ...products[chromeIndex],
    name: "Aroma Plus Chrome Switches (1M)",
    price: 65,
    spec: "1M Artica Chrome vertical stripe luxury modular switches (C1001 - C1005)",
    images: [
      "product-images/aroma-chrome-switches-1m.webp",
      "product-images/aroma-c1001.webp",
      "product-images/aroma-c1002.webp",
      "product-images/aroma-c1003.webp",
      "product-images/aroma-c1004.webp",
      "product-images/aroma-c1005.webp"
    ],
    subVariantPrices: {
      "C1001: 10 Amp. 1 Way Switch (Pkg 20)": 65,
      "C1002: 10 Amp. 2 Way Switch (Pkg 20)": 130,
      "C1003: 10 Amp. Bell Push (Pkg 20)": 130,
      "C1004: 20 Amp. 1 Way Switch (Pkg 20)": 135,
      "C1005: 20 Amp. 2 Way Switch (Pkg 20)": 150
    },
    variantImages: {
      "C1001: 10 Amp. 1 Way Switch (Pkg 20)": "product-images/aroma-c1001.webp",
      "C1002: 10 Amp. 2 Way Switch (Pkg 20)": "product-images/aroma-c1002.webp",
      "C1003: 10 Amp. Bell Push (Pkg 20)": "product-images/aroma-c1003.webp",
      "C1004: 20 Amp. 1 Way Switch (Pkg 20)": "product-images/aroma-c1004.webp",
      "C1005: 20 Amp. 2 Way Switch (Pkg 20)": "product-images/aroma-c1005.webp"
    }
  };
}

// 5. 10 Amp Switches (2M)
const sparkle10Index = products.findIndex(p => p.id === 'aroma-sparkle-10a-switches-2m');
if (sparkle10Index !== -1) {
  products[sparkle10Index] = {
    ...products[sparkle10Index],
    name: "Aroma Plus 10 Amp. Modular Switches (2M)",
    price: 110,
    spec: "2M Wide size 10 Amp. Artica switches & bell push with indicator (A-1015 - A-1018)",
    images: [
      "product-images/aroma-sparkle-10a-switches-2m.webp",
      "product-images/aroma-a1015.webp",
      "product-images/aroma-a1016.webp",
      "product-images/aroma-a1017.webp",
      "product-images/aroma-a1018.webp"
    ],
    subVariantPrices: {
      "A-1015: 10 Amp. 1 Way Switch (Pkg 10)": 110,
      "A-1016: 10 Amp. 2 Way Switch (Pkg 10)": 140,
      "A-1017: 10 Amp. Bell Push (Pkg 10)": 130,
      "A-1018: 10 Amp. Bell Push With Indicator (Pkg 10)": 148
    },
    variantImages: {
      "A-1015: 10 Amp. 1 Way Switch (Pkg 10)": "product-images/aroma-a1015.webp",
      "A-1016: 10 Amp. 2 Way Switch (Pkg 10)": "product-images/aroma-a1016.webp",
      "A-1017: 10 Amp. Bell Push (Pkg 10)": "product-images/aroma-a1017.webp",
      "A-1018: 10 Amp. Bell Push With Indicator (Pkg 10)": "product-images/aroma-a1018.webp"
    }
  };
}

// 6. 20/32 Amp Switches (2M)
const sparkle20Index = products.findIndex(p => p.id === 'aroma-sparkle-20a-switches-2m');
if (sparkle20Index !== -1) {
  products[sparkle20Index] = {
    ...products[sparkle20Index],
    name: "Aroma Plus 20A / 32A DP Modular Switches (2M)",
    price: 150,
    spec: "2M Heavy load 20A & 32A DP Artica switches with indicator (A-1019 - A-1022)",
    images: [
      "product-images/aroma-sparkle-20a-switches-2m.webp",
      "product-images/aroma-a1019.webp",
      "product-images/aroma-a1020.webp",
      "product-images/aroma-a1021.webp",
      "product-images/aroma-a1022.webp"
    ],
    subVariantPrices: {
      "A-1019: 20 Amp. 1 Way Switch (Pkg 10)": 150,
      "A-1020: 20 Amp. 2 Way Switch (Pkg 10)": 160,
      "A-1021: 20 Amp. 1 Way Switch With Indicator (Pkg 10)": 165,
      "A-1022: 32 Amp. D. P. Switch With Indicator (Pkg 10)": 270
    },
    variantImages: {
      "A-1019: 20 Amp. 1 Way Switch (Pkg 10)": "product-images/aroma-a1019.webp",
      "A-1020: 20 Amp. 2 Way Switch (Pkg 10)": "product-images/aroma-a1020.webp",
      "A-1021: 20 Amp. 1 Way Switch With Indicator (Pkg 10)": "product-images/aroma-a1021.webp",
      "A-1022: 32 Amp. D. P. Switch With Indicator (Pkg 10)": "product-images/aroma-a1022.webp"
    }
  };
}

// Write back to products.js cleanly
const newCode = 'const originalProducts = ' + JSON.stringify(products, null, 4) + ';\n';
fs.writeFileSync(filePath, newCode, 'utf8');
console.log('Successfully updated js/data/products.js with Artica switches and product images mapping!');
