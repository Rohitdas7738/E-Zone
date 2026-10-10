const { execSync } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const url = 'http://localhost:3000/product.html?id=jj-ultra-strip-lights-120-leds';

try {
    const html = execSync(`"${chromePath}" --headless=new --disable-gpu --dump-dom "${url}"`, {
        maxBuffer: 50 * 1024 * 1024,
        encoding: 'utf8'
    });
    
    const cardMatch = html.match(/id="strip-driver-suggestion-card"[^>]*class="([^"]*)"/i);
    const isHidden = cardMatch ? cardMatch[1].split(' ').includes('hidden') : true;
    console.log('120 LEDs - Suggestion card visible?:', !isHidden ? 'YES (SUCCESS)' : 'NO (ERROR)');
    
    const cardTitleMatch = html.match(/id="strip-driver-suggestion-title"[^>]*>([^<]*)</i);
    console.log('Suggestion card title:', cardTitleMatch ? cardTitleMatch[1] : 'NOT FOUND');

    const has5ABtn = html.includes('btn-suggest-driver-5-amp-driver');
    console.log('Suggestion card has 5 AMP Driver button?:', has5ABtn ? 'YES (SUCCESS)' : 'NO (ERROR)');

    const hasAddBtn = html.includes('Add 5 AMP Driver to Cart');
    console.log('Card Add button text:', hasAddBtn ? 'Add 5 AMP Driver to Cart (SUCCESS)' : 'OTHER');
} catch (e) {
    console.error('Error:', e.message);
}
