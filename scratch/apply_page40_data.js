const fs = require('fs');

// 1. Backup original files
fs.copyFileSync('js/data/products.js', 'scratch/backup_products_p40.js');
fs.copyFileSync('js/data/locales.js', 'scratch/backup_locales_p40.js');
console.log('Backups created successfully.');

let productsContent = fs.readFileSync('js/data/products.js', 'utf8');

// 2. Update the 6 combo products to include code property
const comboUpdates = [
    {
        id: "aroma-surface-ac-box-mcb-socket",
        code: "2802"
    },
    {
        id: "aroma-heavy-mcb-distribution-box",
        code: "2804-2807"
    },
    {
        id: "aroma-modular-mcb-enclosure-box",
        code: "2808-2809A"
    },
    {
        id: "aroma-ac-metal-box-mcb-metal-boxes",
        code: "2810-2814"
    },
    {
        id: "aroma-spn-mcb-distribution-board-single-door",
        code: "2815-2820"
    },
    {
        id: "aroma-spn-mcb-distribution-board-double-door",
        code: "2821-2826"
    }
];

comboUpdates.forEach(u => {
    const target = `"id": "${u.id}",`;
    if (productsContent.includes(target)) {
        // check if code is already present
        const checkSnippet = productsContent.slice(productsContent.indexOf(target), productsContent.indexOf(target) + 200);
        if (!checkSnippet.includes('"code":')) {
            const replacement = `"id": "${u.id}",\n        "code": "${u.code}",`;
            productsContent = productsContent.replace(target, replacement);
            console.log(`Updated combo ${u.id} with code ${u.code}`);
        } else {
            console.log(`Combo ${u.id} already has code`);
        }
    } else {
        console.error(`ERROR: Combo ${u.id} not found!`);
        process.exit(1);
    }
});

// 3. Define the 26 new individual products
const newProducts = [
    // Section 1: MCB Protected Socket
    {
        id: "aroma-mcb-socket-2802",
        name: "Aroma Plus [2802] Surface AC Box with S.P. MCB Universal Socket & 16A 3 Pin Top",
        code: "2802",
        brand: "Aroma plus",
        category: "accesories",
        price: 432,
        originalPrice: 720,
        discountPercent: 40,
        emoji: "📦",
        spec: "AERO+ Series Surface AC Box with Single Pole (S.P.) MCB, Universal Socket & Heavy-Duty 16A 3-Pin Top Plug • Transparent Blue Protective Door • Packaging: 6 pcs • MRP: ₹720.00",
        images: ["product-images/aroma-acbox-2802.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "AERO+ Series",
            "Item": "Surface AC Box with S.P. MCB Universal Socket & 16 A. 3 Pin Top",
            "Voltage Rating": "240V AC, 50 Hz",
            "Packaging": "6 Units / Box",
            "Code": "2802"
        }
    },
    
    // Section 2: MCB Distribution Box (Heavy)
    {
        id: "aroma-db-heavy-2804",
        name: "Aroma Plus [2804] 2 X 4 Way Heavy MCB Distribution Box",
        code: "2804",
        brand: "Aroma plus",
        category: "accesories",
        price: 318,
        originalPrice: 530,
        discountPercent: 40,
        emoji: "📦",
        spec: "Heavy-Duty Modular MCB Distribution Box with Cyan-Tinted Inspection Door • Configuration: 2 X 4 Way • DIN Rail Mounting • Packaging: 1 pc • MRP: ₹530.00",
        images: ["product-images/aroma-db-heavy-2804.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "MCB Distribution Box (Heavy)",
            "Configuration": "2 X 4 Way",
            "Door": "Cyan-Tinted Protective Window Door",
            "Packaging": "1 Unit / Box",
            "Code": "2804"
        }
    },
    {
        id: "aroma-db-heavy-2805",
        name: "Aroma Plus [2805] 6 X 8 Way Heavy MCB Distribution Box",
        code: "2805",
        brand: "Aroma plus",
        category: "accesories",
        price: 432,
        originalPrice: 720,
        discountPercent: 40,
        emoji: "📦",
        spec: "Heavy-Duty Modular MCB Distribution Box with Cyan-Tinted Inspection Door • Configuration: 6 X 8 Way • DIN Rail Mounting • Packaging: 1 pc • MRP: ₹720.00",
        images: ["product-images/aroma-db-heavy-2805.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "MCB Distribution Box (Heavy)",
            "Configuration": "6 X 8 Way",
            "Door": "Cyan-Tinted Protective Window Door",
            "Packaging": "1 Unit / Box",
            "Code": "2805"
        }
    },
    {
        id: "aroma-db-heavy-2806",
        name: "Aroma Plus [2806] 10 X 12 Way Heavy MCB Distribution Box",
        code: "2806",
        brand: "Aroma plus",
        category: "accesories",
        price: 558,
        originalPrice: 930,
        discountPercent: 40,
        emoji: "📦",
        spec: "Heavy-Duty Modular MCB Distribution Box with Cyan-Tinted Inspection Door • Configuration: 10 X 12 Way • DIN Rail Mounting • Packaging: 1 pc • MRP: ₹930.00",
        images: ["product-images/aroma-db-heavy-2806.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "MCB Distribution Box (Heavy)",
            "Configuration": "10 X 12 Way",
            "Door": "Cyan-Tinted Protective Window Door",
            "Packaging": "1 Unit / Box",
            "Code": "2806"
        }
    },
    {
        id: "aroma-db-heavy-2807",
        name: "Aroma Plus [2807] 16 X 18 Way Heavy MCB Distribution Box",
        code: "2807",
        brand: "Aroma plus",
        category: "accesories",
        price: 732,
        originalPrice: 1220,
        discountPercent: 40,
        emoji: "📦",
        spec: "Heavy-Duty Modular MCB Distribution Box with Cyan-Tinted Inspection Door • Configuration: 16 X 18 Way • DIN Rail Mounting • Packaging: 1 pc • MRP: ₹1,220.00",
        images: ["product-images/aroma-db-heavy-2807.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "MCB Distribution Box (Heavy)",
            "Configuration": "16 X 18 Way",
            "Door": "Cyan-Tinted Protective Window Door",
            "Packaging": "1 Unit / Box",
            "Code": "2807"
        }
    },

    // Section 3: Distribution Box (Modular Enclosures)
    {
        id: "aroma-db-enclosure-2808",
        name: "Aroma Plus [2808] 1/2 Pole MCB with Metal Patti Distribution Box",
        code: "2808",
        brand: "Aroma plus",
        category: "accesories",
        price: 36,
        originalPrice: 60,
        discountPercent: 40,
        emoji: "📦",
        spec: "Modular Enclosure Distribution Box for 1/2 Pole MCB with Heavy Metal Patti Mounting • Transparent Window • Packaging: 10 pcs • MRP: ₹60.00",
        images: ["product-images/aroma-db-enclosure-2808.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "Distribution Box",
            "Capacity": "1/2 Pole MCB",
            "Type": "With Heavy Metal Patti",
            "Packaging": "10 Units / Box",
            "Code": "2808"
        }
    },
    {
        id: "aroma-db-enclosure-2809",
        name: "Aroma Plus [2809] 3/4 Pole MCB with Metal Patti Distribution Box",
        code: "2809",
        brand: "Aroma plus",
        category: "accesories",
        price: 54,
        originalPrice: 90,
        discountPercent: 40,
        emoji: "📦",
        spec: "Modular Enclosure Distribution Box for 3/4 Pole MCB with Heavy Metal Patti Mounting • Transparent Window • Packaging: 10 pcs • MRP: ₹90.00",
        images: ["product-images/aroma-db-enclosure-2809.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "Distribution Box",
            "Capacity": "3/4 Pole MCB",
            "Type": "With Heavy Metal Patti",
            "Packaging": "10 Units / Box",
            "Code": "2809"
        }
    },
    {
        id: "aroma-db-silverfoil-2808a",
        name: "Aroma Plus [2808A] 1/2 Pole MCB Silver Foil with Metal Box Distribution Box",
        code: "2808A",
        brand: "Aroma plus",
        category: "accesories",
        price: 36,
        originalPrice: 60,
        discountPercent: 40,
        emoji: "📦",
        spec: "Premium Modular MCB Enclosure with Silver Foil Border & Powder Coated Metal Back Box • Capacity: 1/2 Pole MCB • Packaging: 1 pc • MRP: ₹60.00",
        images: ["product-images/aroma-db-silverfoil-2808a.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "Distribution Box",
            "Capacity": "1/2 Pole MCB",
            "Type": "Silver Foil with Metal Box",
            "Packaging": "1 Unit / Box",
            "Code": "2808A"
        }
    },
    {
        id: "aroma-db-silverfoil-2809a",
        name: "Aroma Plus [2809A] 3/4 Pole MCB Silver Foil with Metal Box Distribution Box",
        code: "2809A",
        brand: "Aroma plus",
        category: "accesories",
        price: 54,
        originalPrice: 90,
        discountPercent: 40,
        emoji: "📦",
        spec: "Premium Modular MCB Enclosure with Silver Foil Border & Powder Coated Metal Back Box • Capacity: 3/4 Pole MCB • Packaging: 1 pc • MRP: ₹90.00",
        images: ["product-images/aroma-db-silverfoil-2809a.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "Distribution Box",
            "Capacity": "3/4 Pole MCB",
            "Type": "Silver Foil with Metal Box",
            "Packaging": "1 Unit / Box",
            "Code": "2809A"
        }
    },

    // Section 4: AC Metal Box / MCB Box (Metal)
    {
        id: "aroma-acmetal-2810",
        name: "Aroma Plus [2810] AC Metal Box with 3 Pin Top & Socket",
        code: "2810",
        brand: "Aroma plus",
        category: "accesories",
        price: 390,
        originalPrice: 650,
        discountPercent: 40,
        emoji: "📦",
        spec: "Industrial Heavy-Gauge Sheet Metal AC Box equipped with 3 Pin Socket & Top Plug with protective dust cap • Packaging: 1 pc • MRP: ₹650.00",
        images: ["product-images/aroma-acmetal-2810.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "AC Metal Box / MCB Box (Metal)",
            "Item": "AC Metal Box with 3 Pin Top & Socket",
            "Material": "Heavy Gauge CRCA Sheet Metal",
            "Packaging": "1 Unit / Box",
            "Code": "2810"
        }
    },
    {
        id: "aroma-mcbmetal-2811",
        name: "Aroma Plus [2811] 1 Way MCB Box (Metal)",
        code: "2811",
        brand: "Aroma plus",
        category: "accesories",
        price: 96,
        originalPrice: 160,
        discountPercent: 40,
        emoji: "📦",
        spec: "Powder Coated Sheet Metal 1 Way MCB Enclosure Box with standard DIN rail mounting • Packaging: 1 pc • MRP: ₹160.00",
        images: ["product-images/aroma-mcbmetal-2811.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "AC Metal Box / MCB Box (Metal)",
            "Item": "1 Way MCB Metal Box",
            "Material": "Heavy Gauge CRCA Sheet Metal",
            "Packaging": "1 Unit / Box",
            "Code": "2811"
        }
    },
    {
        id: "aroma-mcbmetal-2812",
        name: "Aroma Plus [2812] 2 Way MCB Box (Metal)",
        code: "2812",
        brand: "Aroma plus",
        category: "accesories",
        price: 96,
        originalPrice: 160,
        discountPercent: 40,
        emoji: "📦",
        spec: "Powder Coated Sheet Metal 2 Way MCB Enclosure Box with standard DIN rail mounting • Packaging: 1 pc • MRP: ₹160.00",
        images: ["product-images/aroma-mcbmetal-2812.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "AC Metal Box / MCB Box (Metal)",
            "Item": "2 Way MCB Metal Box",
            "Material": "Heavy Gauge CRCA Sheet Metal",
            "Packaging": "1 Unit / Box",
            "Code": "2812"
        }
    },
    {
        id: "aroma-mcbmetal-2813",
        name: "Aroma Plus [2813] 3 Way MCB Box (Metal)",
        code: "2813",
        brand: "Aroma plus",
        category: "accesories",
        price: 141,
        originalPrice: 235,
        discountPercent: 40,
        emoji: "📦",
        spec: "Powder Coated Sheet Metal 3 Way MCB Enclosure Box with standard DIN rail mounting • Packaging: 1 pc • MRP: ₹235.00",
        images: ["product-images/aroma-mcbmetal-2813.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "AC Metal Box / MCB Box (Metal)",
            "Item": "3 Way MCB Metal Box",
            "Material": "Heavy Gauge CRCA Sheet Metal",
            "Packaging": "1 Unit / Box",
            "Code": "2813"
        }
    },
    {
        id: "aroma-mcbmetal-2814",
        name: "Aroma Plus [2814] 4 Way MCB Box (Metal)",
        code: "2814",
        brand: "Aroma plus",
        category: "accesories",
        price: 141,
        originalPrice: 235,
        discountPercent: 40,
        emoji: "📦",
        spec: "Powder Coated Sheet Metal 4 Way MCB Enclosure Box with standard DIN rail mounting • Packaging: 1 pc • MRP: ₹235.00",
        images: ["product-images/aroma-mcbmetal-2814.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "AC Metal Box / MCB Box (Metal)",
            "Item": "4 Way MCB Metal Box",
            "Material": "Heavy Gauge CRCA Sheet Metal",
            "Packaging": "1 Unit / Box",
            "Code": "2814"
        }
    },

    // Section 5: SPN MCB Distribution Board (Single Door)
    {
        id: "aroma-spn-singledoor-2815",
        name: "Aroma Plus [2815] 4 Way SPN MCB Distribution Board (Single Door)",
        code: "2815",
        brand: "Aroma plus",
        category: "accesories",
        price: 207,
        originalPrice: 345,
        discountPercent: 40,
        emoji: "📦",
        spec: "Single Door SPN MCB Distribution Board manufactured from deep drawn CRCA sheet steel with epoxy powder coating • Capacity: 4 Way • Packaging: 1 pc • MRP: ₹345.00",
        images: ["product-images/aroma-spn-singledoor-2815.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "SPN MCB Distribution Board (Single Door)",
            "Way": "4 Way",
            "Material": "CRCA Sheet Steel / Epoxy Coated",
            "Packaging": "1 Unit / Box",
            "Code": "2815"
        }
    },
    {
        id: "aroma-spn-singledoor-2816",
        name: "Aroma Plus [2816] 6 Way SPN MCB Distribution Board (Single Door)",
        code: "2816",
        brand: "Aroma plus",
        category: "accesories",
        price: 240,
        originalPrice: 400,
        discountPercent: 40,
        emoji: "📦",
        spec: "Single Door SPN MCB Distribution Board manufactured from deep drawn CRCA sheet steel with epoxy powder coating • Capacity: 6 Way • Packaging: 1 pc • MRP: ₹400.00",
        images: ["product-images/aroma-spn-singledoor-2816.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "SPN MCB Distribution Board (Single Door)",
            "Way": "6 Way",
            "Material": "CRCA Sheet Steel / Epoxy Coated",
            "Packaging": "1 Unit / Box",
            "Code": "2816"
        }
    },
    {
        id: "aroma-spn-singledoor-2817",
        name: "Aroma Plus [2817] 8 Way SPN MCB Distribution Board (Single Door)",
        code: "2817",
        brand: "Aroma plus",
        category: "accesories",
        price: 285,
        originalPrice: 475,
        discountPercent: 40,
        emoji: "📦",
        spec: "Single Door SPN MCB Distribution Board manufactured from deep drawn CRCA sheet steel with epoxy powder coating • Capacity: 8 Way • Packaging: 1 pc • MRP: ₹475.00",
        images: ["product-images/aroma-spn-singledoor-2817.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "SPN MCB Distribution Board (Single Door)",
            "Way": "8 Way",
            "Material": "CRCA Sheet Steel / Epoxy Coated",
            "Packaging": "1 Unit / Box",
            "Code": "2817"
        }
    },
    {
        id: "aroma-spn-singledoor-2818",
        name: "Aroma Plus [2818] 10 Way SPN MCB Distribution Board (Single Door)",
        code: "2818",
        brand: "Aroma plus",
        category: "accesories",
        price: 324,
        originalPrice: 540,
        discountPercent: 40,
        emoji: "📦",
        spec: "Single Door SPN MCB Distribution Board manufactured from deep drawn CRCA sheet steel with epoxy powder coating • Capacity: 10 Way • Packaging: 1 pc • MRP: ₹540.00",
        images: ["product-images/aroma-spn-singledoor-2818.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "SPN MCB Distribution Board (Single Door)",
            "Way": "10 Way",
            "Material": "CRCA Sheet Steel / Epoxy Coated",
            "Packaging": "1 Unit / Box",
            "Code": "2818"
        }
    },
    {
        id: "aroma-spn-singledoor-2819",
        name: "Aroma Plus [2819] 12 Way SPN MCB Distribution Board (Single Door)",
        code: "2819",
        brand: "Aroma plus",
        category: "accesories",
        price: 366,
        originalPrice: 610,
        discountPercent: 40,
        emoji: "📦",
        spec: "Single Door SPN MCB Distribution Board manufactured from deep drawn CRCA sheet steel with epoxy powder coating • Capacity: 12 Way • Packaging: 1 pc • MRP: ₹610.00",
        images: ["product-images/aroma-spn-singledoor-2819.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "SPN MCB Distribution Board (Single Door)",
            "Way": "12 Way",
            "Material": "CRCA Sheet Steel / Epoxy Coated",
            "Packaging": "1 Unit / Box",
            "Code": "2819"
        }
    },
    {
        id: "aroma-spn-singledoor-2820",
        name: "Aroma Plus [2820] 16 Way SPN MCB Distribution Board (Single Door)",
        code: "2820",
        brand: "Aroma plus",
        category: "accesories",
        price: 432,
        originalPrice: 720,
        discountPercent: 40,
        emoji: "📦",
        spec: "Single Door SPN MCB Distribution Board manufactured from deep drawn CRCA sheet steel with epoxy powder coating • Capacity: 16 Way • Packaging: 1 pc • MRP: ₹720.00",
        images: ["product-images/aroma-spn-singledoor-2820.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "SPN MCB Distribution Board (Single Door)",
            "Way": "16 Way",
            "Material": "CRCA Sheet Steel / Epoxy Coated",
            "Packaging": "1 Unit / Box",
            "Code": "2820"
        }
    },

    // Section 6: SPN MCB Distribution Board (Double Door)
    {
        id: "aroma-spn-doubledoor-2821",
        name: "Aroma Plus [2821] 4 Way SPN Double Door MCB Distribution Board",
        code: "2821",
        brand: "Aroma plus",
        category: "accesories",
        price: 600,
        originalPrice: 1000,
        discountPercent: 40,
        emoji: "📦",
        spec: "Premium Double Door SPN MCB Distribution Board featuring IP42/IP43 dust protection, stylish charcoal side trims, and heavy CRCA steel body • Capacity: 4 Way • Packaging: 1 pc • MRP: ₹1,000.00",
        images: ["product-images/aroma-spn-doubledoor-2821.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "SPN MCB Distribution Board (Double Door)",
            "Way": "4 Way SPN Double Door",
            "Material": "Heavy CRCA Sheet Steel & Aesthetic Trim",
            "Packaging": "1 Unit / Box",
            "Code": "2821"
        }
    },
    {
        id: "aroma-spn-doubledoor-2822",
        name: "Aroma Plus [2822] 6 Way SPN Double Door MCB Distribution Board",
        code: "2822",
        brand: "Aroma plus",
        category: "accesories",
        price: 702,
        originalPrice: 1170,
        discountPercent: 40,
        emoji: "📦",
        spec: "Premium Double Door SPN MCB Distribution Board featuring IP42/IP43 dust protection, stylish charcoal side trims, and heavy CRCA steel body • Capacity: 6 Way • Packaging: 1 pc • MRP: ₹1,170.00",
        images: ["product-images/aroma-spn-doubledoor-2822.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "SPN MCB Distribution Board (Double Door)",
            "Way": "6 Way SPN Double Door",
            "Material": "Heavy CRCA Sheet Steel & Aesthetic Trim",
            "Packaging": "1 Unit / Box",
            "Code": "2822"
        }
    },
    {
        id: "aroma-spn-doubledoor-2823",
        name: "Aroma Plus [2823] 8 Way SPN Double Door MCB Distribution Board",
        code: "2823",
        brand: "Aroma plus",
        category: "accesories",
        price: 750,
        originalPrice: 1250,
        discountPercent: 40,
        emoji: "📦",
        spec: "Premium Double Door SPN MCB Distribution Board featuring IP42/IP43 dust protection, stylish charcoal side trims, and heavy CRCA steel body • Capacity: 8 Way • Packaging: 1 pc • MRP: ₹1,250.00",
        images: ["product-images/aroma-spn-doubledoor-2823.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "SPN MCB Distribution Board (Double Door)",
            "Way": "8 Way SPN Double Door",
            "Material": "Heavy CRCA Sheet Steel & Aesthetic Trim",
            "Packaging": "1 Unit / Box",
            "Code": "2823"
        }
    },
    {
        id: "aroma-spn-doubledoor-2824",
        name: "Aroma Plus [2824] 10 Way SPN Double Door MCB Distribution Board",
        code: "2824",
        brand: "Aroma plus",
        category: "accesories",
        price: 840,
        originalPrice: 1400,
        discountPercent: 40,
        emoji: "📦",
        spec: "Premium Double Door SPN MCB Distribution Board featuring IP42/IP43 dust protection, stylish charcoal side trims, and heavy CRCA steel body • Capacity: 10 Way • Packaging: 1 pc • MRP: ₹1,400.00",
        images: ["product-images/aroma-spn-doubledoor-2824.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "SPN MCB Distribution Board (Double Door)",
            "Way": "10 Way SPN Double Door",
            "Material": "Heavy CRCA Sheet Steel & Aesthetic Trim",
            "Packaging": "1 Unit / Box",
            "Code": "2824"
        }
    },
    {
        id: "aroma-spn-doubledoor-2825",
        name: "Aroma Plus [2825] 12 Way SPN Double Door MCB Distribution Board",
        code: "2825",
        brand: "Aroma plus",
        category: "accesories",
        price: 936,
        originalPrice: 1560,
        discountPercent: 40,
        emoji: "📦",
        spec: "Premium Double Door SPN MCB Distribution Board featuring IP42/IP43 dust protection, stylish charcoal side trims, and heavy CRCA steel body • Capacity: 12 Way • Packaging: 1 pc • MRP: ₹1,560.00",
        images: ["product-images/aroma-spn-doubledoor-2825.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "SPN MCB Distribution Board (Double Door)",
            "Way": "12 Way SPN Double Door",
            "Material": "Heavy CRCA Sheet Steel & Aesthetic Trim",
            "Packaging": "1 Unit / Box",
            "Code": "2825"
        }
    },
    {
        id: "aroma-spn-doubledoor-2826",
        name: "Aroma Plus [2826] 16 Way SPN Double Door MCB Distribution Board",
        code: "2826",
        brand: "Aroma plus",
        category: "accesories",
        price: 1080,
        originalPrice: 1800,
        discountPercent: 40,
        emoji: "📦",
        spec: "Premium Double Door SPN MCB Distribution Board featuring IP42/IP43 dust protection, stylish charcoal side trims, and heavy CRCA steel body • Capacity: 16 Way • Packaging: 1 pc • MRP: ₹1,800.00",
        images: ["product-images/aroma-spn-doubledoor-2826.webp"],
        specifications: {
            "Brand": "Aroma Plus",
            "Series": "SPN MCB Distribution Board (Double Door)",
            "Way": "16 Way SPN Double Door",
            "Material": "Heavy CRCA Sheet Steel & Aesthetic Trim",
            "Packaging": "1 Unit / Box",
            "Code": "2826"
        }
    }
];

// Format new products as pretty JSON string with proper indentation
const newProductsFormatted = newProducts.map(p => '    ' + JSON.stringify(p, null, 8).trim()).join(',\n');

// Find the last closing bracket `];`
const lastBracketIndex = productsContent.lastIndexOf('];');
if (lastBracketIndex === -1) {
    console.error('ERROR: Could not find closing ]; in products.js');
    process.exit(1);
}

// Ensure comma before adding new items
let beforeBracket = productsContent.slice(0, lastBracketIndex).trimEnd();
if (!beforeBracket.endsWith(',')) {
    beforeBracket += ',';
}

const updatedProductsContent = beforeBracket + '\n' + newProductsFormatted + '\n];\n';
fs.writeFileSync('js/data/products.js', updatedProductsContent, 'utf8');
console.log(`Successfully added ${newProducts.length} products to js/data/products.js!`);

// 4. Update locales.js with BN and HI translations
let localesContent = fs.readFileSync('js/data/locales.js', 'utf8');

const translationsBnEntries = [
    '            // Aroma Plus Page 40 MCB Distribution Boxes & Boards',
    '            "Aroma Plus [2802] Surface AC Box with S.P. MCB Universal Socket & 16A 3 Pin Top": "অ্যারোমা প্লাস [2802] সারফেস এসি বক্স সঙ্গে এস.পি. এমসিবি, ইউনিভার্সাল সকেট ও ১৬এ ৩ পিন টপ",',
    '            "Aroma Plus [2804] 2 X 4 Way Heavy MCB Distribution Box": "অ্যারোমা প্লাস [2804] ২ X ৪ ওয়ে হেভি এমসিবি ডিস্ট্রিবিউশন বক্স",',
    '            "Aroma Plus [2805] 6 X 8 Way Heavy MCB Distribution Box": "অ্যারোমা প্লাস [2805] ৬ X ৮ ওয়ে হেভি এমসিবি ডিস্ট্রিবিউশন বক্স",',
    '            "Aroma Plus [2806] 10 X 12 Way Heavy MCB Distribution Box": "অ্যারোমা প্লাস [2806] ১০ X ১২ ওয়ে হেভি এমসিবি ডিস্ট্রিবিউশন বক্স",',
    '            "Aroma Plus [2807] 16 X 18 Way Heavy MCB Distribution Box": "অ্যারোমা প্লাস [2807] ১৬ X ১৮ ওয়ে হেভি এমসিবি ডিস্ট্রিবিউশন বক্স",',
    '            "Aroma Plus [2808] 1/2 Pole MCB with Metal Patti Distribution Box": "অ্যারোমা প্লাস [2808] ১/২ পোল এমসিবি মেটাল পট্টি ডিস্ট্রিবিউশন বক্স",',
    '            "Aroma Plus [2809] 3/4 Pole MCB with Metal Patti Distribution Box": "অ্যারোমা প্লাস [2809] ৩/৪ পোল এমসিবি মেটাল পট্টি ডিস্ট্রিবিউশন বক্স",',
    '            "Aroma Plus [2808A] 1/2 Pole MCB Silver Foil with Metal Box Distribution Box": "অ্যারোমা প্লাস [2808A] ১/২ পোল এমসিবি সিলভার ফয়েল মেটাল বক্স ডিস্ট্রিবিউশন বক্স",',
    '            "Aroma Plus [2809A] 3/4 Pole MCB Silver Foil with Metal Box Distribution Box": "অ্যারোমা প্লাস [2809A] ৩/৪ পোল এমসিবি সিলভার ফয়েল মেটাল বক্স ডিস্ট্রিবিউশন বক্স",',
    '            "Aroma Plus [2810] AC Metal Box with 3 Pin Top & Socket": "অ্যারোমা প্লাস [2810] এসি মেটাল বক্স সঙ্গে ৩ পিন টপ ও সকেট",',
    '            "Aroma Plus [2811] 1 Way MCB Box (Metal)": "অ্যারোমা প্লাস [2811] ১ ওয়ে এমসিবি বক্স (মেটাল)",',
    '            "Aroma Plus [2812] 2 Way MCB Box (Metal)": "অ্যারোমা প্লাস [2812] ২ ওয়ে এমসিবি বক্স (মেটাল)",',
    '            "Aroma Plus [2813] 3 Way MCB Box (Metal)": "অ্যারোমা প্লাস [2813] ৩ ওয়ে এমসিবি বক্স (মেটাল)",',
    '            "Aroma Plus [2814] 4 Way MCB Box (Metal)": "অ্যারোমা প্লাস [2814] ৪ ওয়ে এমসিবি বক্স (মেটাল)",',
    '            "Aroma Plus [2815] 4 Way SPN MCB Distribution Board (Single Door)": "অ্যারোমা প্লাস [2815] ৪ ওয়ে এসপিএন এমসিবি ডিস্ট্রিবিউশন বোর্ড (সিঙ্গেল ডোর)",',
    '            "Aroma Plus [2816] 6 Way SPN MCB Distribution Board (Single Door)": "অ্যারোমা প্লাস [2816] ৬ ওয়ে এসপিএন এমসিবি ডিস্ট্রিবিউশন বোর্ড (সিঙ্গেল ডোর)",',
    '            "Aroma Plus [2817] 8 Way SPN MCB Distribution Board (Single Door)": "অ্যারোমা প্লাস [2817] ৮ ওয়ে এসপিএন এমসিবি ডিস্ট্রিবিউশন বোর্ড (সিঙ্গেল ডোর)",',
    '            "Aroma Plus [2818] 10 Way SPN MCB Distribution Board (Single Door)": "অ্যারোমা প্লাস [2818] ১০ ওয়ে এসপিএন এমসিবি ডিস্ট্রিবিউশন বোর্ড (সিঙ্গেল ডোর)",',
    '            "Aroma Plus [2819] 12 Way SPN MCB Distribution Board (Single Door)": "অ্যারোমা প্লাস [2819] ১২ ওয়ে এসপিএন এমসিবি ডিস্ট্রিবিউশন বোর্ড (সিঙ্গেল ডোর)",',
    '            "Aroma Plus [2820] 16 Way SPN MCB Distribution Board (Single Door)": "অ্যারোমা প্লাস [2820] ১৬ ওয়ে এসপিএন এমসিবি ডিস্ট্রিবিউশন বোর্ড (সিঙ্গেল ডোর)",',
    '            "Aroma Plus [2821] 4 Way SPN Double Door MCB Distribution Board": "অ্যারোমা প্লাস [2821] ৪ ওয়ে এসপিএন ডাবল ডোর এমসিবি ডিস্ট্রিবিউশন বোর্ড",',
    '            "Aroma Plus [2822] 6 Way SPN Double Door MCB Distribution Board": "অ্যারোমা প্লাস [2822] ৬ ওয়ে এসপিএন ডাবল ডোর এমসিবি ডিস্ট্রিবিউশন বোর্ড",',
    '            "Aroma Plus [2823] 8 Way SPN Double Door MCB Distribution Board": "অ্যারোমা প্লাস [2823] ৮ ওয়ে এসপিএন ডাবল ডোর এমসিবি ডিস্ট্রিবিউশন বোর্ড",',
    '            "Aroma Plus [2824] 10 Way SPN Double Door MCB Distribution Board": "অ্যারোমা প্লাস [2824] ১০ ওয়ে এসপিএন ডাবল ডোর এমসিবি ডিস্ট্রিবিউশন বোর্ড",',
    '            "Aroma Plus [2825] 12 Way SPN Double Door MCB Distribution Board": "অ্যারোমা প্লাস [2825] ১২ ওয়ে এসপিএন ডাবল ডোর এমসিবি ডিস্ট্রিবিউশন বোর্ড",',
    '            "Aroma Plus [2826] 16 Way SPN Double Door MCB Distribution Board": "অ্যারোমা প্লাস [2826] ১৬ ওয়ে এসপিএন ডাবল ডোর এমসিবি ডিস্ট্রিবিউশন বোর্ড",'
].join('\n');

const translationsHiEntries = [
    '            // Aroma Plus Page 40 MCB Distribution Boxes & Boards',
    '            "Aroma Plus [2802] Surface AC Box with S.P. MCB Universal Socket & 16A 3 Pin Top": "अरोमा प्लस [2802] सरफेस एसी बॉक्स साथ में एस.पी. एमसीबी, यूनिवर्सल सॉकेट और 16A 3 पिन टॉप",',
    '            "Aroma Plus [2804] 2 X 4 Way Heavy MCB Distribution Box": "अरोमा प्लस [2804] 2 X 4 वे हेवी एमसीबी डिस्ट्रीब्यूशन बॉक्स",',
    '            "Aroma Plus [2805] 6 X 8 Way Heavy MCB Distribution Box": "अरोमा प्लस [2805] 6 X 8 वे हेवी एमसीबी डिस्ट्रीब्यूशन बॉक्स",',
    '            "Aroma Plus [2806] 10 X 12 Way Heavy MCB Distribution Box": "अरोमा प्लस [2806] 10 X 12 वे हेवी एमसीबी डिस्ट्रीब्यूशन बॉक्स",',
    '            "Aroma Plus [2807] 16 X 18 Way Heavy MCB Distribution Box": "अरोमा प्लस [2807] 16 X 18 वे हेवी एमसीबी डिस्ट्रीब्यूशन बॉक्स",',
    '            "Aroma Plus [2808] 1/2 Pole MCB with Metal Patti Distribution Box": "अरोमा प्लस [2808] 1/2 पोल एमसीबी मेटल पट्टी डिस्ट्रीब्यूशन बॉक्स",',
    '            "Aroma Plus [2809] 3/4 Pole MCB with Metal Patti Distribution Box": "अरोमा प्लस [2809] 3/4 पोल एमसीबी मेटल पट्टी डिस्ट्रीब्यूशन बॉक्स",',
    '            "Aroma Plus [2808A] 1/2 Pole MCB Silver Foil with Metal Box Distribution Box": "अरोमा प्लस [2808A] 1/2 पोल एमसीबी सिल्वर फॉयल मेटल बॉक्स डिस्ट्रीब्यूशन बॉक्स",',
    '            "Aroma Plus [2809A] 3/4 Pole MCB Silver Foil with Metal Box Distribution Box": "अरोमा प्लस [2809A] 3/4 पोल एमसीबी सिल्वर फॉयल मेटल बॉक्स डिस्ट्रीब्यूशन बॉक्स",',
    '            "Aroma Plus [2810] AC Metal Box with 3 Pin Top & Socket": "अरोमा प्लस [2810] एसी मेटल बॉक्स साथ में 3 पिन टॉप और सॉकेट",',
    '            "Aroma Plus [2811] 1 Way MCB Box (Metal)": "अरोमा प्लस [2811] 1 वे एमसीबी बॉक्स (मेटल)",',
    '            "Aroma Plus [2812] 2 Way MCB Box (Metal)": "अरोमा प्लस [2812] 2 वे एमसीबी बॉक्स (मेटल)",',
    '            "Aroma Plus [2813] 3 Way MCB Box (Metal)": "अरोमा प्लस [2813] 3 वे एमसीबी बॉक्स (मेटल)",',
    '            "Aroma Plus [2814] 4 Way MCB Box (Metal)": "अरोमा प्लस [2814] 4 वे एमसीबी बॉक्स (मेटल)",',
    '            "Aroma Plus [2815] 4 Way SPN MCB Distribution Board (Single Door)": "अरोमा प्लस [2815] 4 वे एसपीएन एमसीबी डिस्ट्रीब्यूशन बोर्ड (सिंगल डोर)",',
    '            "Aroma Plus [2816] 6 Way SPN MCB Distribution Board (Single Door)": "अरोमा प्लस [2816] 6 वे एसपीएन एमसीबी डिस्ट्रीब्यूशन बोर्ड (सिंगल डोर)",',
    '            "Aroma Plus [2817] 8 Way SPN MCB Distribution Board (Single Door)": "अरोमा प्लस [2817] 8 वे एसपीएन एमसीबी डिस्ट्रीब्यूशन बोर्ड (सिंगल डोर)",',
    '            "Aroma Plus [2818] 10 Way SPN MCB Distribution Board (Single Door)": "अरोमा प्लस [2818] 10 वे एसपीएन एमसीबी डिस्ट्रीब्यूशन बोर्ड (सिंगल डोर)",',
    '            "Aroma Plus [2819] 12 Way SPN MCB Distribution Board (Single Door)": "अरोमा प्लस [2819] 12 वे एसपीএন एमसीबी डिस्ट्रीब्यूशन बोर्ड (सिंगल डोर)",',
    '            "Aroma Plus [2820] 16 Way SPN MCB Distribution Board (Single Door)": "अरोमा प्लस [2820] 16 वे एसपीएन एमसीबी डिस्ट्रीब्यूशन बोर्ड (सिंगल डोर)",',
    '            "Aroma Plus [2821] 4 Way SPN Double Door MCB Distribution Board": "अरोमा प्लस [2821] 4 वे एसपीएन डबल डोर एमसीबी डिस्ट्रीब्यूशन बोर्ड",',
    '            "Aroma Plus [2822] 6 Way SPN Double Door MCB Distribution Board": "अरोमा प्लस [2822] 6 वे एसपीएन डबल डोर एमसीबी डिस्ट्रीब्यूशन बोर्ड",',
    '            "Aroma Plus [2823] 8 Way SPN Double Door MCB Distribution Board": "अरोमा प्लस [2823] 8 वे एसपीएन डबल डोर एमसीबी डिस्ट्रीब्यूशन बोर्ड",',
    '            "Aroma Plus [2824] 10 Way SPN Double Door MCB Distribution Board": "अरोमा प्लस [2824] 10 वे एसपीएन डबल डोर एमसीबी डिस्ट्रीब्यूशन बोर्ड",',
    '            "Aroma Plus [2825] 12 Way SPN Double Door MCB Distribution Board": "अरोमा प्लस [2825] 12 वे एसपीएन डबल डोर एमसीबी डिस्ट्रीब्यूशन बोर्ड",',
    '            "Aroma Plus [2826] 16 Way SPN Double Door MCB Distribution Board": "अरोमा प्लस [2826] 16 वे एसपीएन डबल डोर एमसीबी डिस्ट्रीब्यूशन बोर्ड",'
].join('\n');

// Insert BN translations before `const translationsHi =`
const hiAnchor = 'const translationsHi = {';
const bnInsertPos = localesContent.indexOf(hiAnchor);
if (bnInsertPos === -1) {
    console.error('ERROR: Could not find const translationsHi = in locales.js');
    process.exit(1);
}

// Find the `};` right before `const translationsHi`
const bnClosingPos = localesContent.lastIndexOf('};', bnInsertPos);
localesContent = localesContent.slice(0, bnClosingPos) + ',\n' + translationsBnEntries + '\n        };\n\n        ' + localesContent.slice(bnInsertPos);

// Insert HI translations before closing `};` of `translationsHi`
const funcAnchor = 'function getLocalizedProductName';
const funcPos = localesContent.indexOf(funcAnchor);
if (funcPos === -1) {
    console.error('ERROR: Could not find function getLocalizedProductName in locales.js');
    process.exit(1);
}

const hiClosingPos = localesContent.lastIndexOf('};', funcPos);
localesContent = localesContent.slice(0, hiClosingPos) + ',\n' + translationsHiEntries + '\n        };\n\n' + localesContent.slice(funcPos);

fs.writeFileSync('js/data/locales.js', localesContent, 'utf8');
console.log('Successfully updated js/data/locales.js with BN & HI translations!');
