// ================================================================
// E-ZONE ROX AI, PRODUCT IMAGES & APP CONFIGURATION
// ================================================================

const EZONE_CONFIG = {
    // Note: GROQ_API_KEY is securely handled on the backend (process.env.GROQ_API_KEY) and proxy endpoint /api/rox-chat
    GROQ_MODEL: "openai/gpt-oss-120b",
    FIREBASE_CONFIG: {
        apiKey: "AIzaSyDSwbyi1B57KEIZt89yBtXfri4cLYO_6AU",
        authDomain: "e-zone-3a762.firebaseapp.com",
        projectId: "e-zone-3a762",
        storageBucket: "e-zone-3a762.firebasestorage.app",
        messagingSenderId: "230385239674",
        appId: "1:230385239674:web:01dfe7d7e90e3b68c6ddc3",
        measurementId: "G-4EDWW3SFGJ"
    },
    STORE_INFO: {
        name: "E-ZONE ELECTRIC",
        tagline: "Electric Zone Shop - Complete Electrical Solutions",
        address: "Kataganj, Bedibhawan, Kalyani, Nadia, PIN - 741250",
        phone1: "8276969741",
        phone2: "9330507738",
        whatsapp: "919330507738",
        facebook: "https://www.facebook.com/share/1DbrrcyMT8/",
        instagram: "https://www.instagram.com/kajaldas6969741?utm_source=qr&igsi=Z2FhbXNvd2Y4YjNw",
        youtube: "https://youtube.com/@e-zone.electric?si=mjbRofHO1H4zHrmx",
        hours: "Mon-Sat: 9:00 AM - 10:00 PM, Sun: 10:00 AM - 2:00 PM & 4:00 PM - 10:00 PM",
        brands: "Finolex, Philips, GM, VMG, Tejas, Havells, Polycab, Pritam, Anchor, Crompton, Atomberg",
        services: "Electrical Wiring Calculation, House Wiring Solutions, Inverter/Battery, Light Fittings, AC Wiring, Genuine Wholesale and Retail Sales"
    }
};

const PRODUCT_IMAGES = {
    "pritam-pc-series-1way-switch": "pritam-pc-1way-switch",
    "pritam-alfa-series-1way-switch": "pritam-alfa-1way-switch",
    "pritam-pataya-series-1way-switch": "pritam-pataya-1way-switch",
    "pritam-color-series-1way-switch": "pritam-color-series-1way-switch",
    "aroma-plus-extension-cord-5m": "aroma-flex-2632",
    "aroma-plus-computer-extension-board": "aroma-strip-2647",
    "jj-rope-light-25m": "jj-rope-light-green",
    "jj-rope-light-50m": "jj-rope-light-50m-warm-white",
    "jj-ultra-strip-lights-120-leds": "jj-strip-light-pink",
    "jj-ultra-strips-240-leds": "jj-strip-light-ice-blue",
    "jj-strip-light-rgb-25m": "jj-strip-light-rgb-25m",
    "jj-rgb-controller": "jj-rgb-controller",
    "jj-heavy-rgb-controller": "jj-heavy-rgb-controller",
    "jj-connector-plus-50m": "jj-connector-plus-50m",
    "jj-joint-clip": "jj-joint-clip",
    "jj-strip-connector-wire": "jj-strip-connector-wire",
    "jj-metal-concealed-profile-17mm-2m": "jj-metal-concealed-profile-17mm-2m",
    "jj-2in1-strip-light-25m": "jj-2in1-strip-light-10m-warm-white",
    "jj-rgb-controller-rope-light-25m": "jj-rgb-controller-rope-light-25m",
    "jj-2in1-strip-light-10m": "jj-2in1-strip-light-10m-warm-white",
    "jj-led-driver-strip-lights": "jj-led-driver-strip",
    "jj-led-driver-rope-light": "jj-rope-controller-25m",
    "jj-rope-60leds-50m": "jj-rope-60leds-50m",
    "moving-rgb-rainbow-tube": "moving-rgb-rainbow-tube",
    "rgb-tube-light": "rgb-tube-light",
    "philips-smart-led-bulb": "philips-smart-bulb-9w",
    "new-cob-light": "new-cob-light",
    "new-3d-creative-light": "new-3d-creative-light",
    "new-modern-glob-wall-lamp": "new-modern-glob-wall-lamp",
    "new-modern-chandalier-light": "new-modern-chandalier-light",
    "new-modern-pendant-light": "new-modern-pendant-light",
    "new-modern-gold-wall-light": "new-modern-gold-wall-light",
    "new-12w-sconce-lamp": "new-12w-sconce-lamp",
    "new-modern-mesh-wall-lamp": "new-modern-mesh-wall-lamp",
    "new-oval-crystal-light": "new-oval-crystal-light",
    "new-crystal-led-panel": "new-crystal-led-panel",
    "new-golden-deer-wall-light": "new-golden-deer-wall-light",
    "new-tree-design-wall-light": "new-tree-design-wall-light",
    "new-techpride-leaf-curtain": "new-techpride-leaf-curtain",
    "new-lexton-star-curtain": "new-lexton-star-curtain",
    "new-led-33-shadow-light": "new-led-33-shadow-light",
    "new-led-quad-shadow-light": "new-led-quad-shadow-light",
    "new-bedroom-shadow-light": "new-bedroom-shadow-light",
    "new-outdoor-gate-lamp": "new-outdoor-gate-lamp",
    "new-modern-table-lamp": "new-modern-table-lamp",
    "new-touch-table-lamp": "new-touch-table-lamp",
    "new-dec-glass-pendant": "new-dec-glass-pendant",
    "fn-1": "fn-1",
    "fn-2": "fn-2",
    "fn-3": "fn-3",
    "fn-4": "fn-4",
    "fn-5": "fn-5",
    "fn-6": "fn-6",
    "fn-7": "fn-7",
    "fn-8": "fn-8",
    "fn-9": "fn-9",
    "fn-10": "fn-10",
    "fn-11": "fn-11",
    "fn-12": "fn-12",
    "fn-13": "fn-13",
    "new-prod-mcb-db": "new-prod-mcb-db",
    "new-prod-duracell": "new-prod-duracell",
    "new-prod-solor-light": "new-prod-solor-light",
    "new-prod-fan-36": "new-prod-fan-36",
    "new-prod-fan-24": "new-prod-fan-24",
    "new-prod-cooler": "new-prod-cooler",
    "new-prod-heater": "new-prod-heater",
    "new-prod-tower-fan": "new-prod-tower-fan",
    "new-prod-cooler-fan": "new-prod-cooler-fan",
    "new-prod-table-fan-12": "new-prod-table-fan-12",
    "new-prod-geyser": "new-prod-geyser",
    "finolex-wire-075": "finolex-wire-075",
    "finolex-wire-series": "finolex-wire-series",
    "new-modular-mcb": "new-modular-mcb",
    "new-switch-mcb": "new-switch-mcb",
    "smps-pritam": "smps-pritam",
    "taparia-tester": "taparia-tester",
    "gi-box-sec": "gi-box-sec",
    "zip-tie-sec": "zip-tie-sec",
    "shuttle-clips-sec": "shuttle-clips-sec",
    "needles-sec": "needles-sec",
    "capwasher-sec": "capwasher-sec",
    "ac-starter": "ac-starter",
    "dp-switch": "dp-switch",
    "sub-meter": "sub-meter",
    "6a-3pin-top": "6a-3pin-top",
    "16a-3pin-top": "16a-3pin-top",
    "6a-3pin-top-zubbix": "6a-3pin-top-zubbix",
    "16a-3pin-top-zubbix": "16a-3pin-top-zubbix",
    "sw-2pin-top": "sw-2pin-top",
    "lt-capsule": "lt-capsule",
    "bl-10w-sf": "bl-10w-sf",
    "bl-10w-pr": "bl-10w-pr",
    "bl-10w-jj": "bl-10w-jj",
    "bl-12w-sf": "bl-12w-sf",
    "bl-12w-pr": "bl-12w-pr",
    "bl-12w-jj": "bl-12w-jj",
    "bl-14w-sf": "bl-14w-sf",
    "bl-14w-pr": "bl-14w-pr",
    "bl-14w-jj": "bl-14w-jj",
    "bl-15w-sf": "bl-15w-sf",
    "bl-15w-pr": "bl-15w-pr",
    "bl-15w-jj": "bl-15w-jj",
    "bl-16w-sf": "bl-16w-sf",
    "bl-16w-pr": "bl-16w-pr",
    "bl-16w-jj": "bl-16w-jj",
    "bl-18w-sf": "bl-18w-sf",
    "bl-18w-jj": "bl-18w-jj",
    "bl-20w-sf": "bl-20w-sf",
    "bl-20w-pr": "bl-20w-pr",
    "bl-20w-jj": "bl-20w-jj",
    "bl-22w-sf": "bl-22w-sf",
    "bl-22w-pr": "bl-22w-pr",
    "bl-22w-jj": "bl-22w-jj",
    "bl-30w-sf": "bl-30w-sf",
    "bl-30w-pr": "bl-30w-pr",
    "bl-42w-sf": "bl-42w-sf",
    "bl-42w-jj": "bl-42w-jj",
    "bl-50w-sf": "bl-50w-sf",
    "bl-50w-pr": "bl-50w-pr",
    "bl-50w-jj": "bl-50w-jj",
    "bl-52w-sf": "bl-52w-sf",
    "bl-52w-pr": "bl-52w-pr",
    "tl-20w-ph": "tl-20w-ph",
    "tl-20w-jj": "tl-20w-jj",
    "tl-20w-pr": "tl-20w-pr",
    "tl-22w-ph": "tl-22w-ph",
    "tl-22w-jj": "tl-22w-jj",
    "tl-22w-pr": "tl-22w-pr",
    "tl-24w-ph": "tl-24w-ph",
    "tl-24w-jj": "tl-24w-jj",
    "tl-24w-pr": "tl-24w-pr",
    "tl-25w-ph": "tl-25w-ph",
    "tl-25w-jj": "tl-25w-jj",
    "tl-25w-pr": "tl-25w-pr",
    "tl-26w-ph": "tl-26w-ph",
    "tl-26w-jj": "tl-26w-jj",
    "tl-26w-pr": "tl-26w-pr",
    "tl-30w-ph": "tl-30w-ph",
    "tl-30w-jj": "tl-30w-jj",
    "tl-30w-pr": "tl-30w-pr",
    "tl-32w-ph": "tl-32w-ph",
    "tl-32w-jj": "tl-32w-jj",
    "tl-32w-pr": "tl-32w-pr",
    "tl-35w-ph": "tl-35w-ph",
    "tl-35w-jj": "tl-35w-jj",
    "tl-35w-pr": "tl-35w-pr",
    "tl-40w-ph": "tl-40w-ph",
    "tl-40w-jj": "tl-40w-jj",
    "tl-40w-pr": "tl-40w-pr",
    "acdc-9w-ph": "acdc-9w-ph",
    "acdc-9w-el": "acdc-9w-el",
    "acdc-12w-ph": "acdc-12w-ph",
    "acdc-12w-el": "acdc-12w-el",
    "acdc-14w-ph": "acdc-14w-ph",
    "acdc-14w-el": "acdc-14w-el",
    "st-rgb-800": "st-rgb-800",
    "st-5m-single": "st-5m-single",
    "st-neon-sc1": "st-neon-sc1",
    "st-neon-sc2": "st-neon-sc2",
    "st-neon-sc3": "st-neon-sc3",
    "st-neon-sc4": "st-neon-sc4",
    "rc-single-80": "rc-single-80",
    "rc-flex-350": "rc-flex-350",
    "wr-bt-08": "wr-bt-08",
    "wr-bt-10": "wr-bt-10",
    "wr-bt-1": "wr-bt-1",
    "wr-bt-2": "wr-bt-2",
    "wr-cn": "wr-cn",
    "wr-jc": "wr-jc",
    "wr-fl": "wr-fl",
    "wr-fx-2340": "wr-fx-2340",
    "wr-fx-4076": "wr-fx-4076",
    "wr-fx-4040": "wr-fx-4040",
    "wr-fx1": "wr-fx1",
    "wr-fx2": "wr-fx2",
    "sw-ms16": "sw-ms16",
    "sw-ms32": "sw-ms32",
    "sw-1": "sw-1",
    "sw-2": "sw-2",
    "sw-3": "sw-3",
    "sw-4": "sw-4",
    "sw-so1": "sw-so1",
    "sw-so2": "sw-so2",
    "sw-bs": "sw-bs",
    "sw-5": "sw-5",
    "sw-6": "sw-6",
    "sw-7": "sw-7",
    "sw-9": "sw-9",
    "sw-10": "sw-10",
    "sw-11": "sw-11",
    "sw-12": "sw-12",
    "in-mcb1": "in-mcb1",
    "in-mcb2": "in-mcb2",
    "in-mcb3": "in-mcb3",
    "in-mcb4": "in-mcb4",
    "in-ldr": "in-ldr",
    "pv-cp-jj": "pv-cp-jj",
    "pv-pp-6ft": "pv-pp-6ft",
    "pv-pp-10ft": "pv-pp-10ft",
    "gb-1": "gb-1",
    "gb-2": "gb-2",
    "gb-3": "gb-3",
    "gb-4": "gb-4",
    "gb-5": "gb-5",
    "gb-6": "gb-6",
    "gb-8": "gb-8",
    "gb-12": "gb-12",
    "sb-2": "sb-2",
    "sb-3": "sb-3",
    "sb-4": "sb-4",
    "sb-6": "sb-6",
    "sb-8": "sb-8",
    "sb-12": "sb-12",
    "pv-cp": "pv-cp",
    "pv-pp": "pv-pp",
    "pv-db": "pv-db",
    "pv-j4": "pv-j4",
    "pv-j6": "pv-j6",
    "pv-el": "pv-el",
    "pv-te": "pv-te",
    "lt-t20": "lt-t20",
    "lt-t40": "lt-t40",
    "lt-tk": "lt-tk",
    "lt-ts": "lt-ts",
    "lt-l3": "lt-l3",
    "lt-l9": "lt-l9",
    "lt-l30": "lt-l30",
    "lt-p3": "lt-p3",
    "lt-p6": "lt-p6",
    "lt-3d": "lt-3d",
    "pr-ty": "pr-ty",
    "pr-mn": "pr-mn",
    "pr-at": "pr-at",
    "pr-dl": "pr-dl",
    "pr-tw": "pr-tw",
    "pr-rp": "pr-rp",
    "pr-es": "pr-es",
    "lt-fs": "lt-fs",
    "lt-sd": "lt-sd",
    "lt-fc": "lt-fc",
    "lt-nl": "lt-nl",
    "lt-ft": "lt-ft",
    "ac-bh": "ac-bh",
    "ac-ah": "ac-ah",
    "ac-ah-sf": "ac-ah",
    "ac-ah-pp": "ac-ah",
    "ac-oh": "ac-oh",
    "ac-ph": "ac-ph",
    "ac-ja": "ac-ja",
    "ac-cr": "ac-cr",
    "ac-m5": "ac-m5",
    "ac-mr": "ac-mr",
    "ac-cb": "ac-cb",
    "ac-t1": "ac-t1",
    "ac-t2": "ac-t2",
    "ac-br": "ac-br",
    "wr-p075": "wr-p075",
    "wr-p10": "wr-p10",
    "wr-p15": "wr-p15",
    "wr-p25": "wr-p25",
    "wr-f25": "wr-f25",
    "wr-h15": "wr-h15",
    "fireflex-wire-100": "fireflex-wire-100",
    "fireflex-wire-150": "fireflex-wire-150",
    "fireflex-wire-250": "fireflex-wire-250"
};

const PRODUCT_IMAGE_FOLDER = "product-images/";
const PRODUCT_IMAGE_EXTENSIONS = [".webp", ".jpg", ".jpeg", ".png", ".avif"];

function isBrandingAssetPath(rawPath) {
    if (!rawPath || typeof rawPath !== 'string') return false;
    const clean = rawPath.trim().toLowerCase().split('?')[0].split('#')[0];
    return /(?:^|\/)(?:logo|favicon)\.(?:png|webp|ico|jpe?g|svg|avif)$/i.test(clean);
}

/**
 * Normalize relative and absolute product image paths (prevents double prefixes and rejects branding assets)
 */
function normalizeProductImagePath(rawPath) {
    if (!rawPath || typeof rawPath !== 'string') return "";
    let p = rawPath.trim().replace(/\\/g, '/');
    if (!p || isBrandingAssetPath(p)) return "";
    if (/^(data:|https?:|blob:|\.\.\/|\/)/i.test(p)) return p;
    // Collapse accidental duplicate prefixes
    p = p.replace(/^(?:product-images\/)+/i, 'product-images/')
         .replace(/^(?:images\/)+/i, 'images/');
    return p;
}

/**
 * Universal Image Resolver for all products
 */
function getEmbeddedProductImage(product) {
    if (!product || !product.id) return "";

    // 1. Direct image string on product (priority: image -> image_url -> images[0])
    if (product.image && typeof product.image === 'string' && product.image.trim()) {
        const norm = normalizeProductImagePath(product.image);
        if (norm) return norm;
    }
    if (product.image_url && typeof product.image_url === 'string' && product.image_url.trim()) {
        const norm = normalizeProductImagePath(product.image_url);
        if (norm) return norm;
    }
    if (Array.isArray(product.images) && product.images.length > 0 && product.images[0]) {
        const norm = normalizeProductImagePath(product.images[0]);
        if (norm) return norm;
    }
    if (product.customImage && typeof product.customImage === 'string' && product.customImage.trim()) {
        const norm = normalizeProductImagePath(product.customImage);
        if (norm) return norm;
    }
    // 3. Variant images
    if (product.variantImages && typeof product.variantImages === 'object') {
        const firstVal = Object.values(product.variantImages)[0];
        if (firstVal && typeof firstVal === 'string' && firstVal.trim()) return normalizeProductImagePath(firstVal);
    }
    if (product.subVariantImages && typeof product.subVariantImages === 'object') {
        const firstVal = Object.values(product.subVariantImages)[0];
        if (firstVal && typeof firstVal === 'string' && firstVal.trim()) return normalizeProductImagePath(firstVal);
    }
    // 4. Configured in PRODUCT_IMAGES dictionary
    const imgMap = (typeof PRODUCT_IMAGES !== 'undefined') ? PRODUCT_IMAGES : (typeof window !== 'undefined' && window.PRODUCT_IMAGES ? window.PRODUCT_IMAGES : {});
    const configured = imgMap[product.id];
    if (typeof configured === "string" && configured.trim()) {
        const fileName = normalizeProductImagePath(configured);
        if (/^(data:|https?:|blob:|\.\.\/|\/|product-images\/|images\/)/i.test(fileName)) return fileName;
        if (/\.(jpe?g|png|webp|avif|svg)$/i.test(fileName)) return PRODUCT_IMAGE_FOLDER + fileName;
        return PRODUCT_IMAGE_FOLDER + fileName + ".webp";
    }

    return "";
}

/**
 * Minimalistic Coming Soon Product Image Placeholder
 */
function getComingSoonPlaceholderHtml(customClass = '') {
    return `<div class="prod-placeholder-inner ${customClass}">
        <div class="prod-placeholder-icon-wrap">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
        </div>
        <span class="prod-coming-soon-badge">
            <span class="pulse-dot"></span>
            <span>Coming Soon</span>
        </span>
    </div>`;
}

/**
 * Image Error Fallback Handler
 */
function tryNextProductImage(img) {
    if (!img) return;
    const base = img.dataset.imageBase || "";
    let index = parseInt(img.dataset.extIndex || "0", 10);
    if (!base || index >= PRODUCT_IMAGE_EXTENSIONS.length) {
        img.style.display = "none";
        const parent = img.parentElement;
        if (parent && !parent.querySelector('.prod-placeholder-inner')) {
            parent.innerHTML = getComingSoonPlaceholderHtml();
        }
        return;
    }
    img.dataset.extIndex = String(index + 1);
    img.src = PRODUCT_IMAGE_FOLDER + base + PRODUCT_IMAGE_EXTENSIONS[index];
}

// Global browser window bindings
if (typeof window !== 'undefined') {
    window.EZONE_CONFIG = EZONE_CONFIG;
    window.PRODUCT_IMAGES = PRODUCT_IMAGES;
    window.PRODUCT_IMAGE_FOLDER = PRODUCT_IMAGE_FOLDER;
    window.PRODUCT_IMAGE_EXTENSIONS = PRODUCT_IMAGE_EXTENSIONS;
    window.getEmbeddedProductImage = getEmbeddedProductImage;
    window.normalizeProductImagePath = normalizeProductImagePath;
    window.isBrandingAssetPath = isBrandingAssetPath;
    window.getComingSoonPlaceholderHtml = getComingSoonPlaceholderHtml;
    window.tryNextProductImage = tryNextProductImage;
}

// Node.js module exports
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        EZONE_CONFIG,
        PRODUCT_IMAGES,
        PRODUCT_IMAGE_FOLDER,
        PRODUCT_IMAGE_EXTENSIONS,
        getEmbeddedProductImage,
        getComingSoonPlaceholderHtml,
        tryNextProductImage
    };
}
