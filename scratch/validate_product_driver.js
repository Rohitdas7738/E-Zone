const fs = require('fs');
const content = fs.readFileSync('product.html', 'utf8');

console.log('product.html total length:', content.length);

// Extract all <script>...</script> blocks and validate syntax
const scriptRegex = /<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/gi;
let match;
let scriptIndex = 0;
while ((match = scriptRegex.exec(content)) !== null) {
    const scriptCode = match[1];
    if (scriptCode.trim()) {
        scriptIndex++;
        try {
            new Function(scriptCode);
            console.log(`Script block #${scriptIndex} syntax: OK (${scriptCode.length} chars)`);
        } catch (err) {
            console.error(`Script block #${scriptIndex} syntax ERROR:`, err.message);
            process.exit(1);
        }
    }
}

// Check for IDs and elements
const checks = [
    'strip-driver-suggestion-card',
    'suggestion-driver-variant-label',
    'suggestion-driver-buttons-grid',
    'strip-driver-buynow-modal',
    'modal-driver-buttons-grid',
    'skipDriverAndBuyNow',
    'addDriverAndBuyNow',
    'setupStripDriverSuggestion',
    'isStripLightProduct',
    'isRgbStripLightProduct',
    'isStandardStripLightProduct',
    'getAvailableDriverVariants'
];

checks.forEach(c => {
    if (content.includes(c)) {
        console.log(`Check [${c}]: PRESENT`);
    } else {
        console.error(`Check [${c}]: MISSING!`);
        process.exit(1);
    }
});

console.log('All validation checks passed successfully!');
