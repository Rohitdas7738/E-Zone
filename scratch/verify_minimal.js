const fs = require('fs');
const html = fs.readFileSync('product.html', 'utf8');

// 1. Check thumb.onclick in setupProductGallery
const galleryStart = html.indexOf('function setupProductGallery');
const galleryEnd = html.indexOf('function getVariantColorConfig');
const galleryCode = html.slice(galleryStart, galleryEnd);

console.log('setupProductGallery contains selectVariant:', galleryCode.includes('selectVariant('));

// 2. Check thumbnail classes have no scale-105
console.log('setupProductGallery contains scale-105:', galleryCode.includes('scale-105'));

// 3. Check gallery container padding
console.log('gallery thumbnails container has py-2:', html.includes('id="product-gallery-thumbnails" class="flex items-center gap-2 overflow-x-auto py-2 px-1"'));

// 4. Check color swatch size in setupProductVariants
const variantStart = html.indexOf('function setupProductVariants');
const variantEnd = html.indexOf('function selectVariant');
const variantCode = html.slice(variantStart, variantEnd);

console.log('setupProductVariants uses minimal w-7 h-7 rounded-full:', variantCode.includes('w-7 h-7 rounded-full'));
console.log('setupProductVariants contains old w-11 h-11:', variantCode.includes('w-11 h-11'));
