const { execSync } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const url = 'http://localhost:3000/product.html?id=jj-strip-light-rgb-25m';

console.log('Fetching rendered DOM for RGB 25M Strip Light...');
try {
    const html = execSync(`"${chromePath}" --headless=new --disable-gpu --dump-dom "${url}"`, {
        maxBuffer: 50 * 1024 * 1024,
        encoding: 'utf8'
    });
    
    const cardMatch = html.match(/id="strip-driver-suggestion-card"[^>]*class="([^"]*)"/i);
    const isHidden = cardMatch ? cardMatch[1].split(' ').includes('hidden') : true;
    console.log('RGB 25M - Suggestion card visible?:', !isHidden ? 'YES (SUCCESS)' : 'NO (ERROR)');
    
    const titleMatch = html.match(/id="product-title"[^>]*>([^<]*)</i);
    console.log('Product title:', titleMatch ? titleMatch[1] : 'NOT FOUND');

    const cardTitleMatch = html.match(/id="strip-driver-suggestion-title"[^>]*>([^<]*)</i);
    console.log('Suggestion card title:', cardTitleMatch ? cardTitleMatch[1] : 'NOT FOUND');

    const hasRgbBtn = html.includes('btn-suggest-driver-rgb-driver');
    console.log('Suggestion card has RGB Driver button?:', hasRgbBtn ? 'YES (SUCCESS)' : 'NO (ERROR)');

    const hasAddBtn = html.includes('Add RGB Driver to Cart');
    console.log('Card Add button text:', hasAddBtn ? 'Add RGB Driver to Cart (SUCCESS)' : 'OTHER');
} catch (e) {
    console.error('Error:', e.message);
}
