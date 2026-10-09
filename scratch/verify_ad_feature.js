const fs = require('fs');

const prodHtml = fs.readFileSync('product.html', 'utf8');
const indexHtml = fs.readFileSync('index.html', 'utf8');
const modernCss = fs.readFileSync('css/modern-ui.css', 'utf8');
const darkCss = fs.readFileSync('css/dark-theme.css', 'utf8');

console.log('=== VERIFYING ROX AI AD FEATURE (ONLY INSIDE CHATBOT ON PRODUCT PAGE) ===');

// 1. product.html page body does NOT have product-card-rox-ad-section
const noCardAdSection = !prodHtml.includes('id="product-card-rox-ad-section"');
console.log('1. Page body does NOT show ad card on product card itself:', noCardAdSection);

// 2. product.html has renderRoxChatAdCards
const hasRenderChatAd = prodHtml.includes('function renderRoxChatAdCards(');
console.log('2. product.html has renderRoxChatAdCards:', hasRenderChatAd);

// 3. initProductRoxMessages calls renderRoxChatAdCards (when accessing chatbot inside product card)
const hasChatAdCall = prodHtml.includes('renderRoxChatAdCards(container, p);');
console.log('3. initProductRoxMessages calls renderRoxChatAdCards inside chatbot:', hasChatAdCall);

// 4. index.html does NOT show product ad cards in chatbot
const indexNoAdCards = !indexHtml.includes('renderRoxChatAdCards');
console.log('4. index.html chatbot does NOT show product ad card:', indexNoAdCards);

// 5. Ad card inside chatbot has exact reference elements
const hasRefElements = prodHtml.includes('Rox AI Recommended Deals') &&
                       prodHtml.includes('Sponsored • Frequently Bought Together') &&
                       prodHtml.includes('roxx-ad-badge-promoted">AD</span>') &&
                       prodHtml.includes('roxx-ad-pill-tag">AD</span>') &&
                       prodHtml.includes('roxx-ad-cart-btn');
console.log('5. Chatbot ad card matches reference design elements:', hasRefElements);

// 6. modern-ui.css has styles for chatbot ad card
const hasModernStyles = modernCss.includes('.roxx-ad-chat-msg') && 
                        modernCss.includes('.roxx-ad-product-card') &&
                        modernCss.includes('.roxx-ad-cart-btn');
console.log('6. modern-ui.css has chatbot ad card styles:', hasModernStyles);

// 7. dark-theme.css has styles for chatbot ad card
const hasDarkStyles = darkCss.includes('html.dark .roxx-ad-chat-msg') &&
                      darkCss.includes('html.dark .roxx-ad-product-card') &&
                      darkCss.includes('html.dark .roxx-ad-cart-btn');
console.log('7. dark-theme.css has chatbot ad card styles:', hasDarkStyles);

const allOk = noCardAdSection && hasRenderChatAd && hasChatAdCall && indexNoAdCards &&
              hasRefElements && hasModernStyles && hasDarkStyles;

if (allOk) {
  console.log('\n>>> ALL VERIFICATION CHECKS PASSED PERFECTLY! <<<');
} else {
  console.error('\n>>> SOME CHECKS FAILED! <<<');
  process.exit(1);
}
