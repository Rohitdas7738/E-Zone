const fs = require('fs');
const txt = fs.readFileSync('scratch/rendered_dom_120.html', 'utf8');
console.log('Rendered DOM total length:', txt.length);

const cardRegex = /id="strip-driver-suggestion-card"[^>]*class="([^"]*)"/i;
const match = txt.match(cardRegex);
if (match) {
    console.log('Suggestion card found! Classes:', match[1]);
    const isHidden = match[1].split(' ').includes('hidden');
    console.log('Is card hidden?:', isHidden ? 'YES (ERROR)' : 'NO (VISIBLE - SUCCESS!)');
} else {
    console.log('Suggestion card NOT found in rendered DOM');
}

const productTitleRegex = /id="product-title"[^>]*>([^<]*)</i;
const titleMatch = txt.match(productTitleRegex);
console.log('Rendered product title:', titleMatch ? titleMatch[1] : 'NOT FOUND');

// Check modal presence
const modalRegex = /id="strip-driver-buynow-modal"/i;
console.log('Modal element present in DOM:', modalRegex.test(txt) ? 'YES' : 'NO');

// Check variants buttons in suggestion card
const has2A = txt.includes('btn-suggest-driver-2a');
const has5A = txt.includes('btn-suggest-driver-5a');
const has10A = txt.includes('btn-suggest-driver-10a');
console.log('Suggestion buttons (2A, 5A, 10A):', { has2A, has5A, has10A });

// Check modal buttons
const modal2A = txt.includes('modal-btn-driver-2a');
const modal5A = txt.includes('modal-btn-driver-5a');
const modal10A = txt.includes('modal-btn-driver-10a');
console.log('Modal buttons (2A, 5A, 10A):', { modal2A, modal5A, modal10A });

// Check modal options: Skip and Add and buy now
const hasSkip = txt.includes('skipDriverAndBuyNow()');
const hasAddBuyNow = txt.includes('addDriverAndBuyNow()');
console.log('Modal action buttons:', { hasSkip, hasAddBuyNow });
