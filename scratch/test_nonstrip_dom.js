const { execSync } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const url = 'http://localhost:3000/product.html?id=new-cob-light';

try {
    const html = execSync(`"${chromePath}" --headless=new --disable-gpu --dump-dom "${url}"`, {
        maxBuffer: 50 * 1024 * 1024,
        encoding: 'utf8'
    });
    
    const cardMatch = html.match(/id="strip-driver-suggestion-card"[^>]*class="([^"]*)"/i);
    const isHidden = cardMatch ? cardMatch[1].split(' ').includes('hidden') : true;
    console.log('new-cob-light - Suggestion card hidden?:', isHidden ? 'YES (CORRECT)' : 'NO (ERROR: should be hidden)');
} catch (e) {
    console.error('Error:', e.message);
}
