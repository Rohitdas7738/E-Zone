const fs = require('fs');

const checkoutHtml = fs.readFileSync('checkout.html', 'utf8');
const inlineMatch = checkoutHtml.match(/<!-- Page Controller & Interactive Logic -->\s*<script>([\s\S]*?)<\/script>/);

if (inlineMatch) {
    const code = inlineMatch[1];
    const lines = code.split('\n');
    lines.forEach((l, i) => {
        const m = l.match(/^\s*(let|const|var)\s+([a-zA-Z0-9_$]+)/);
        if (m) {
            console.log(`Line ${i + 1}: ${m[1]} ${m[2]}`);
        }
    });
}
