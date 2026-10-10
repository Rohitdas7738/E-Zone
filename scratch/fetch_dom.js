const { execSync } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const url = 'http://localhost:3000/product.html?id=jj-ultra-strip-lights-120-leds';

console.log('Fetching rendered DOM via Chrome headless...');
try {
    const html = execSync(`"${chromePath}" --headless=new --disable-gpu --dump-dom "${url}"`, {
        maxBuffer: 50 * 1024 * 1024,
        encoding: 'utf8'
    });
    fs.writeFileSync('scratch/rendered_dom_120.html', html, 'utf8');
    console.log('Saved rendered DOM, length:', html.length);
} catch (e) {
    console.error('Error running chrome:', e.message);
}
