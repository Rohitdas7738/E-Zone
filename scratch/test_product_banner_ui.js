const fs = require('fs');
const html = fs.readFileSync('product.html', 'utf8');
const css = fs.readFileSync('css/roxx-ai.css', 'utf8');

const hasBannerImg = html.includes('id="roxx-banner-product-img"');
const hasBannerName = html.includes('id="roxx-banner-product-name"');
const hasBannerSpec = html.includes('id="roxx-banner-product-spec"');
const hasBannerPrice = html.includes('id="roxx-banner-product-price"');

// Check that old AI badge in the active product banner is gone
const bannerIdx = html.indexOf('roxx-active-product-banner');
const bannerChunk = html.substring(bannerIdx, bannerIdx + 600);
const hasOldAIBadge = bannerChunk.includes('>AI</span>');

const hasBannerCSS = css.includes('.roxx-active-product-banner') 
  && css.includes('.roxx-active-product-thumb') 
  && css.includes('.roxx-active-product-price-wrap')
  && css.includes('.roxx-active-product-price');

console.log('Banner Image ID present:', hasBannerImg);
console.log('Banner Name ID present:', hasBannerName);
console.log('Banner Spec ID present:', hasBannerSpec);
console.log('Banner Price ID present:', hasBannerPrice);
console.log('Old AI badge in banner:', hasOldAIBadge);
console.log('New Banner CSS rules present:', hasBannerCSS);

if (hasBannerImg && hasBannerName && hasBannerSpec && hasBannerPrice && !hasOldAIBadge && hasBannerCSS) {
  console.log('ALL VERIFICATIONS PASSED SUCCESSFULLY!');
} else {
  console.error('VERIFICATION FAILED!');
  process.exit(1);
}
