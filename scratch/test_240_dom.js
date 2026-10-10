const { execSync } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const url = 'http://localhost:3000/product.html?id=jj-ultra-strips-240-leds';

console.log('Fetching rendered DOM for 240 LEDs...');
try {
    const html = execSync(`"${chromePath}" --headless=new --disable-gpu --dump-dom "${url}"`, {
        maxBuffer: 50 * 1024 * 1024,
        encoding: 'utf8'
    });
    
    const cardMatch = html.match(/id="strip-driver-suggestion-card"[^>]*class="([^"]*)"/i);
    const isHidden = cardMatch ? cardMatch[1].split(' ').includes('hidden') : true;
    console.log('240 LEDs - Suggestion card visible?:', !isHidden ? 'YES (SUCCESS)' : 'NO (ERROR)');
    
    const titleMatch = html.match(/id="product-title"[^>]*>([^<]*)</i);
    console.log('Product title:', titleMatch ? titleMatch[1] : 'NOT FOUND');
} catch (e) {
    console.error('Error:', e.message);
}
