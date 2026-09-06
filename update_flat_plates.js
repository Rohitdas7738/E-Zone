const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'js/data/products.js');
let code = fs.readFileSync(filePath, 'utf8');

const updatedFlatPlates = [
  {
    id: 'aroma-flat-modular-plates',
    name: 'Aroma Plus Flat Modular Cover Plates with Base (1M - 18M)',
    category: 'Modular Plates',
    brand: 'Aroma plus',
    price: '??',
    emoji: '🔲',
    spec: 'Ultra-flat modular cover plates with base. Available in Pure White, Metallic (Gold / Red), and Wooden Textures (Grey Wood, Dark Walnut, Light Oak) (A-1061 to A-1070)',
    images: [
      'product-images/aroma-flat-plates-showcase.webp',
      'product-images/aroma-flat-white.webp',
      'product-images/aroma-flat-metallic-gold.webp',
      'product-images/aroma-flat-metallic-red.webp',
      'product-images/aroma-flat-texture-grey-wood.webp',
      'product-images/aroma-flat-texture-dark-walnut.webp',
      'product-images/aroma-flat-texture-light-oak.webp'
    ],
    subVariantPrices: {
      'A-1061: 1 Module (1M) - White / Metallic / Texture': '??',
      'A-1062: 2 Module (2M) - White / Metallic / Texture': '??',
      'A-1063: 3 Module (3M) - White / Metallic / Texture': '??',
      'A-1064: 4 Module (4M) - White / Metallic / Texture': '??',
      'A-1065: 6 Module (6M) - White / Metallic / Texture': '??',
      'A-1066: 8 Module Horizontal (8M Hz) - White / Metallic / Texture': '??',
      'A-1067: 8 Module Square (8M Sq) - White / Metallic / Texture': '??',
      'A-1068: 12 Module (12M) - White / Metallic / Texture': '??',
      'A-1069: 16 Module (16M) - White / Metallic / Texture': '??',
      'A-1070: 18 Module (18M) - White / Metallic / Texture': '??'
    }
  },
  {
    id: 'aroma-flat-white-plate',
    name: 'Aroma Plus Flat Modular Cover Plate - Pure White (1M - 18M)',
    category: 'Modular Plates',
    brand: 'Aroma plus',
    price: '??',
    emoji: '🔲',
    spec: 'Flat modular cover plate with inner base in Pure Glossy White finish. Slim profile aesthetic (Code: A-1061 to A-1070)',
    images: ['product-images/aroma-flat-white.webp'],
    subVariantPrices: {
      'A-1061: 1 Module (1M) - White Plate': '??',
      'A-1062: 2 Module (2M) - White Plate': '??',
      'A-1063: 3 Module (3M) - White Plate': '??',
      'A-1064: 4 Module (4M) - White Plate': '??',
      'A-1065: 6 Module (6M) - White Plate': '??',
      'A-1066: 8 Module Horizontal (8M Hz) - White Plate': '??',
      'A-1067: 8 Module Square (8M Sq) - White Plate': '??',
      'A-1068: 12 Module (12M) - White Plate': '??',
      'A-1069: 16 Module (16M) - White Plate': '??',
      'A-1070: 18 Module (18M) - White Plate': '??'
    }
  },
  {
    id: 'aroma-flat-metallic-gold-plate',
    name: 'Aroma Plus Flat Modular Cover Plate - Metallic Gold (1M - 18M)',
    category: 'Modular Plates',
    brand: 'Aroma plus',
    price: '??',
    emoji: '🔲',
    spec: 'Flat modular cover plate with inner base in Royal Metallic Gold finish. Modern premium styling (Code: A-1061 to A-1070)',
    images: ['product-images/aroma-flat-metallic-gold.webp'],
    subVariantPrices: {
      'A-1061: 1 Module (1M) - Metallic Gold Plate': '??',
      'A-1062: 2 Module (2M) - Metallic Gold Plate': '??',
      'A-1063: 3 Module (3M) - Metallic Gold Plate': '??',
      'A-1064: 4 Module (4M) - Metallic Gold Plate': '??',
      'A-1065: 6 Module (6M) - Metallic Gold Plate': '??',
      'A-1066: 8 Module Horizontal (8M Hz) - Metallic Gold Plate': '??',
      'A-1067: 8 Module Square (8M Sq) - Metallic Gold Plate': '??',
      'A-1068: 12 Module (12M) - Metallic Gold Plate': '??',
      'A-1069: 16 Module (16M) - Metallic Gold Plate': '??',
      'A-1070: 18 Module (18M) - Metallic Gold Plate': '??'
    }
  },
  {
    id: 'aroma-flat-metallic-red-plate',
    name: 'Aroma Plus Flat Modular Cover Plate - Metallic Red (1M - 18M)',
    category: 'Modular Plates',
    brand: 'Aroma plus',
    price: '??',
    emoji: '🔲',
    spec: 'Flat modular cover plate with inner base in Crimson Metallic Red finish. Distinctive luxury accent (Code: A-1061 to A-1070)',
    images: ['product-images/aroma-flat-metallic-red.webp'],
    subVariantPrices: {
      'A-1061: 1 Module (1M) - Metallic Red Plate': '??',
      'A-1062: 2 Module (2M) - Metallic Red Plate': '??',
      'A-1063: 3 Module (3M) - Metallic Red Plate': '??',
      'A-1064: 4 Module (4M) - Metallic Red Plate': '??',
      'A-1065: 6 Module (6M) - Metallic Red Plate': '??',
      'A-1066: 8 Module Horizontal (8M Hz) - Metallic Red Plate': '??',
      'A-1067: 8 Module Square (8M Sq) - Metallic Red Plate': '??',
      'A-1068: 12 Module (12M) - Metallic Red Plate': '??',
      'A-1069: 16 Module (16M) - Metallic Red Plate': '??',
      'A-1070: 18 Module (18M) - Metallic Red Plate': '??'
    }
  },
  {
    id: 'aroma-flat-texture-grey-wood-plate',
    name: 'Aroma Plus Flat Modular Cover Plate - Textured Grey Wood (1M - 18M)',
    category: 'Modular Plates',
    brand: 'Aroma plus',
    price: '??',
    emoji: '🔲',
    spec: 'Flat modular cover plate with inner base in Natural Textured Grey Slate Wood grain finish (Code: A-1061 to A-1070)',
    images: ['product-images/aroma-flat-texture-grey-wood.webp'],
    subVariantPrices: {
      'A-1061: 1 Module (1M) - Grey Wood Plate': '??',
      'A-1062: 2 Module (2M) - Grey Wood Plate': '??',
      'A-1063: 3 Module (3M) - Grey Wood Plate': '??',
      'A-1064: 4 Module (4M) - Grey Wood Plate': '??',
      'A-1065: 6 Module (6M) - Grey Wood Plate': '??',
      'A-1066: 8 Module Horizontal (8M Hz) - Grey Wood Plate': '??',
      'A-1067: 8 Module Square (8M Sq) - Grey Wood Plate': '??',
      'A-1068: 12 Module (12M) - Grey Wood Plate': '??',
      'A-1069: 16 Module (16M) - Grey Wood Plate': '??',
      'A-1070: 18 Module (18M) - Grey Wood Plate': '??'
    }
  },
  {
    id: 'aroma-flat-texture-dark-walnut-plate',
    name: 'Aroma Plus Flat Modular Cover Plate - Textured Dark Walnut (1M - 18M)',
    category: 'Modular Plates',
    brand: 'Aroma plus',
    price: '??',
    emoji: '🔲',
    spec: 'Flat modular cover plate with inner base in Rich Textured Dark Walnut / Wenge Wood grain finish (Code: A-1061 to A-1070)',
    images: ['product-images/aroma-flat-texture-dark-walnut.webp'],
    subVariantPrices: {
      'A-1061: 1 Module (1M) - Dark Walnut Plate': '??',
      'A-1062: 2 Module (2M) - Dark Walnut Plate': '??',
      'A-1063: 3 Module (3M) - Dark Walnut Plate': '??',
      'A-1064: 4 Module (4M) - Dark Walnut Plate': '??',
      'A-1065: 6 Module (6M) - Dark Walnut Plate': '??',
      'A-1066: 8 Module Horizontal (8M Hz) - Dark Walnut Plate': '??',
      'A-1067: 8 Module Square (8M Sq) - Dark Walnut Plate': '??',
      'A-1068: 12 Module (12M) - Dark Walnut Plate': '??',
      'A-1069: 16 Module (16M) - Dark Walnut Plate': '??',
      'A-1070: 18 Module (18M) - Dark Walnut Plate': '??'
    }
  },
  {
    id: 'aroma-flat-texture-light-oak-plate',
    name: 'Aroma Plus Flat Modular Cover Plate - Textured Light Oak (1M - 18M)',
    category: 'Modular Plates',
    brand: 'Aroma plus',
    price: '??',
    emoji: '🔲',
    spec: 'Flat modular cover plate with inner base in Warm Textured Light Oak / Natural Teak Wood grain finish (Code: A-1061 to A-1070)',
    images: ['product-images/aroma-flat-texture-light-oak.webp'],
    subVariantPrices: {
      'A-1061: 1 Module (1M) - Light Oak Plate': '??',
      'A-1062: 2 Module (2M) - Light Oak Plate': '??',
      'A-1063: 3 Module (3M) - Light Oak Plate': '??',
      'A-1064: 4 Module (4M) - Light Oak Plate': '??',
      'A-1065: 6 Module (6M) - Light Oak Plate': '??',
      'A-1066: 8 Module Horizontal (8M Hz) - Light Oak Plate': '??',
      'A-1067: 8 Module Square (8M Sq) - Light Oak Plate': '??',
      'A-1068: 12 Module (12M) - Light Oak Plate': '??',
      'A-1069: 16 Module (16M) - Light Oak Plate': '??',
      'A-1070: 18 Module (18M) - Light Oak Plate': '??'
    }
  }
];

// Extract originalProducts
const arrayMatch = code.match(/const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)/);
let prods = eval(arrayMatch[1]);

// Remove old aroma-flat-modular-plates and any flat sub-plates
prods = prods.filter(p => !p.id.startsWith('aroma-flat-'));

// Find index of aroma-enzo-modular-plates
const enzoIndex = prods.findIndex(p => p.id === 'aroma-enzo-modular-plates');
if (enzoIndex !== -1) {
  prods.splice(enzoIndex + 1, 0, ...updatedFlatPlates);
} else {
  prods.push(...updatedFlatPlates);
}

// Generate new originalProducts code
const newProdsJson = 'const originalProducts = ' + JSON.stringify(prods, null, 4) + ';';
code = code.replace(/const\s+originalProducts\s*=\s*\[[\s\S]*?\n\s*\];/, newProdsJson);

// Update PRODUCT_IMAGES
const productImagesExtra = `            "aroma-flat-modular-plates": "aroma-flat-plates-showcase",
            "aroma-flat-white-plate": "aroma-flat-white",
            "aroma-flat-metallic-gold-plate": "aroma-flat-metallic-gold",
            "aroma-flat-metallic-red-plate": "aroma-flat-metallic-red",
            "aroma-flat-texture-grey-wood-plate": "aroma-flat-texture-grey-wood",
            "aroma-flat-texture-dark-walnut-plate": "aroma-flat-texture-dark-walnut",
            "aroma-flat-texture-light-oak-plate": "aroma-flat-texture-light-oak",`;

if (code.includes('"aroma-flat-modular-plates":')) {
  code = code.replace(/"aroma-flat-modular-plates":\s*"[^"]+",?/g, productImagesExtra);
}

fs.writeFileSync(filePath, code, 'utf8');
console.log('Successfully updated js/data/products.js! Total products:', prods.length);
