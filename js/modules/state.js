// ================================================================
// E-ZONE GLOBAL APPLICATION STATE
// ================================================================

// Purge any stale admin overrides or old cached custom prices from browser storage
try {
    localStorage.removeItem('ezone_products_data');
    localStorage.removeItem('ezone_deleted_product_ids');
    localStorage.removeItem('ezone_custom_added_products');
    localStorage.removeItem('ezone_permanent_lock');
    sessionStorage.removeItem('ezone_admin_session');
} catch(e) {}

var currentLang = 'en';
var cart = [];

var isPermanentlySaved = true;
var deleteModeActive = false;
var pendingActionType = null;
var currentAdminPricingId = null;
var selectedSubItemData = null;

var deletedProductIds = [];
var savedCustomData = {};
var savedCategoryImages = {
    "All": "images/category-all.webp",
    "lights and decoratives light": "images/category-lights.webp",
    "Fans": "images/category-fans.webp",
    "Appliances": "images/category-appliances.webp",
    "Modular Plates": "images/category-modular-plates.webp",
    "Electrical Accessories": "images/category-electrical-accessories.webp",
    "GI Boxes": "images/category-gi-boxes.webp",
    "Zip Tie": "images/category-zip-tie.webp",
    "Screw and Nuts": "images/category-screw-nuts.webp",
    "switch and sockets": "images/category-switch-sockets.webp",
    "accesories": "images/category-accessories.webp",
    "wiring items": "images/category-wiring-tapes.webp",
    "Pvc plastic items": "images/category-pvc-plastic.webp",
    "wires and cabiles": "images/category-wires-cables.webp"
};
var customAddedProducts = [];

var rawProducts = (typeof originalProducts !== 'undefined') ? originalProducts : (window.originalProducts || []);

// Direct clean mapping from product catalogue
var products = rawProducts.map(p => ({
    ...p,
    qty: 1,
    discountPercent: Number.isFinite(Number(p.discountPercent)) ? Math.min(90, Math.max(0, Number(p.discountPercent))) : 20
}));

var categoryLabels = {
    "All": { en: "All Items", bn: "সব পণ্য", hi: "सभी उत्पाद" },
    "lights and decoratives light": { en: "Decoratives & Lights", bn: "ডেকোরেটিভ ও লাইট", hi: "सजावटी लाइटें और रोशनी" },
    "Fans": { en: "Fans Section", bn: "ফ্যান সেকশন", hi: "पंखा सेक्शन" },
    "Electrical Accessories": { en: "Electrical Accessories", bn: "ইলেকট্রিক্যাল অ্যাক্সেসরিজ", hi: "इलेक्ट्रিক্যাল एक্সেसरीज" },
    "GI Boxes": { en: "GI Boxes", bn: "জিআই বক্স", hi: "जीआई बॉक्स" },
    "Zip Tie": { en: "Zip Tie", bn: "জিপ টাই", hi: "ज़िप टाई" },
    "Screw and Nuts": { en: "Screw and Nuts", bn: "স্ক্রু ও নাট", hi: "स्क्रू और नट्स" },
    "Modular Plates": { en: "Modular Plates", bn: "মডুলার প্লেট", hi: "मॉड्यूलर प्लेट्स" },
    "Appliances": { en: "Appliances", bn: "অ্যাপ্লায়েন্স", hi: "उपकरण (एप्लायंसेज)" },
    "switch and sockets": { en: "Switch & Sockets", bn: "সুইচ ও সকেট", hi: "स्विच और सॉकेट" },
    "accesories": { en: "Accessories", bn: "অ্যাক্সেসরিজ", hi: "एक्सेसरीज" },
    "wiring items": { en: "Wiring & Tapes", bn: "ওয়্যারিং ও টেপ", hi: "वायरिंग और টেপ" },
    "Pvc plastic items": { en: "PVC & Plastic Items", bn: "পিভিসি ও প্লাস্টিক পণ্য", hi: "পিভিসি व प्लास्टिक" },
    "wires and cabiles": { en: "Wires & Cables", bn: "তার ও কেবল", hi: "तार और केबल" }
};

var categoriesList = [
    { name: "All", label: "All Items", icon: "fas fa-th-large", image: "images/category-all.webp" },
    { name: "lights and decoratives light", label: "Decoratives & Lights", icon: "fas fa-lightbulb", image: "images/category-lights.webp" },
    { name: "Fans", label: "Fans Section", icon: "fas fa-fan", image: "images/category-fans.webp" },
    { name: "Appliances", label: "Appliances", icon: "fas fa-plug-circle-check", image: "images/category-appliances.webp" },
    { name: "Modular Plates", label: "Modular Plates", icon: "fas fa-border-all", image: "images/category-modular-plates.webp" },
    { name: "Electrical Accessories", label: "Electrical Accessories", icon: "fas fa-plug-circle-bolt", image: "images/category-electrical-accessories.webp" },
    { name: "GI Boxes", label: "GI Boxes", icon: "fas fa-box", image: "images/category-gi-boxes.webp" },
    { name: "Zip Tie", label: "Zip Tie", icon: "fas fa-link", image: "images/category-zip-tie.webp" },
    { name: "Screw and Nuts", label: "Screw and Nuts", icon: "fas fa-screwdriver-wrench", image: "images/category-screw-nuts.webp" },
    { name: "switch and sockets", label: "Switch & Sockets", icon: "fas fa-toggle-on", image: "images/category-switch-sockets.webp" },
    { name: "accesories", label: "Accessories", icon: "fas fa-plug", image: "images/category-accessories.webp" },
    { name: "wiring items", label: "Wiring & Tapes", icon: "fas fa-tape", image: "images/category-wiring-tapes.webp" },
    { name: "Pvc plastic items", label: "PVC & Plastic Items", icon: "fas fa-boxes", image: "images/category-pvc-plastic.webp" },
    { name: "wires and cabiles", label: "Wires & Cables", icon: "fas fa-project-diagram", image: "images/category-wires-cables.webp" }
];

var selectedCategory = "All";
var selectedBrand = "All";

if (typeof window !== "undefined") {
    window.currentLang = currentLang;
    window.cart = cart;
    window.products = products;
    window.categoriesList = categoriesList;
    window.categoryLabels = categoryLabels;
    window.selectedCategory = selectedCategory;
    window.selectedBrand = selectedBrand;
    window.isPermanentlySaved = isPermanentlySaved;
    window.savedCategoryImages = savedCategoryImages;
    window.savedCustomData = savedCustomData;
    window.deletedProductIds = deletedProductIds;
    window.customAddedProducts = customAddedProducts;
}

const ADMIN_PIN_BANK = [];
