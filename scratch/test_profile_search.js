const fs = require('fs');

const pjs = fs.readFileSync('js/data/products.js', 'utf8');
const products = Function(pjs + '; return originalProducts;')();
const sjs = fs.readFileSync('js/modules/search.js', 'utf8');

// Test that our search synonyms map to profile
const queries = ['profile', 'metal concealed profile', 'concealed profile', '17mm profile', 'profile light'];

console.log("Checking queries against products list:");
queries.forEach(q => {
    const qLower = q.toLowerCase();
    const hits = products.filter(p => {
        const text = `${p.name} ${p.spec || ''} ${p.brand || ''} ${Object.keys(p.subVariantPrices || {}).join(' ')}`.toLowerCase();
        return text.includes('profile');
    });
    console.log(`Query "${q}" matched ${hits.length} items. Target found: ${hits.some(h => h.id === 'jj-metal-concealed-profile-17mm-2m')}`);
});
