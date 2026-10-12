const https = require('https');
const text = encodeURIComponent('Hi 👤 🚚 📍');
const url = 'https://api.whatsapp.com/send?phone=918276969741&text=' + text;

https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36' } }, (res) => {
    let html = '';
    res.on('data', c => html += c);
    res.on('end', () => {
        const re = /(whatsapp:\/\/send[^"'\s]*|https:\/\/web\.whatsapp\.com\/send[^"'\s]*)/g;
        let m;
        let count = 0;
        while ((m = re.exec(html)) !== null) {
            count++;
            console.log('Match', count, ':', m[1]);
        }
        if (count === 0) console.log('No matches found. HTML sample:', html.slice(0, 500));
    });
});
