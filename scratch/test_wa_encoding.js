const https = require('https');

async function testUrl(url) {
    return new Promise((resolve) => {
        const u = new URL(url);
        https.get({
            hostname: u.hostname,
            path: u.pathname + u.search,
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
                'Accept-Language': 'en-US,en;q=0.9'
            }
        }, (res) => {
            let data = '';
            res.on('data', c => data += c);
            res.on('end', () => {
                resolve({
                    status: res.statusCode,
                    location: res.headers.location,
                    hasEmoji: data.includes('👤'),
                    hasUfffd: data.includes('\uFFFD')
                });
            });
        });
    });
}

async function run() {
    const text = encodeURIComponent('Hi 👤 🚚 📍');
    console.log('Testing wa.me:');
    const r1 = await testUrl('https://wa.me/918276969741?text=' + text);
    console.log('r1:', r1);

    console.log('Testing api.whatsapp.com:');
    const r2 = await testUrl('https://api.whatsapp.com/send?phone=918276969741&text=' + text);
    console.log('r2:', r2);
}
run();
