const http = require('http');

http.get('http://localhost:3000/product.html?id=jj-ultra-strip-lights-120-leds', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        console.log('HTTP Status:', res.statusCode);
        console.log('Includes suggestion card:', data.includes('id="strip-driver-suggestion-card"'));
        console.log('Includes minimal slate card:', data.includes('bg-slate-50/80 dark:bg-slate-900/60'));
        console.log('Includes minimal badge:', data.includes('bg-slate-900 text-white dark:bg-slate-100'));
        console.log('Includes preview price element:', data.includes('id="suggestion-driver-preview-price"'));
        console.log('Includes modal price element:', data.includes('id="modal-driver-preview-price"'));
        console.log('Amber stripped from suggestion card:', !data.includes('border-amber-300'));
    });
}).on('error', (e) => console.error(e));
