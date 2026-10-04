const fs = require('fs');
const html = fs.readFileSync('product.html', 'utf8');

console.log('--- Static Checks ---');
console.log('Includes Multiple Views / Angles:', html.includes('Multiple Views / Angles'));
console.log('Includes Click to preview angle:', html.includes('Click to preview angle'));
console.log('Has gallery-selected-title:', html.includes('gallery-selected-title'));
console.log('Has gallery-title-icon:', html.includes('gallery-title-icon'));
console.log('Has formatVariantTitle:', html.includes('function formatVariantTitle'));
console.log('Has updateGallerySelectedTitle:', html.includes('function updateGallerySelectedTitle'));

const setupGalleryIdx = html.indexOf('function setupProductGallery');
const endGalleryIdx = html.indexOf('function getVariantColorConfig');
const setupGalleryCode = html.slice(setupGalleryIdx, endGalleryIdx);
console.log('setupProductGallery has badge overlay span:', setupGalleryCode.includes('<span class="absolute bottom-0.5'));
console.log('setupProductGallery updates gallery title on click:', setupGalleryCode.includes('updateGallerySelectedTitle(badgeText)'));
console.log('selectVariant updates gallery title on select:', html.includes('updateGallerySelectedTitle(variantName)'));
