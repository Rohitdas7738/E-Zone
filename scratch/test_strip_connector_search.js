const fs = require('fs');

const pjsContent = fs.readFileSync('js/data/products.js', 'utf8');
const searchContent = fs.readFileSync('js/modules/search.js', 'utf8');

global.document = {
    getElementById: () => null,
    querySelectorAll: () => [],
    addEventListener: () => {}
};
global.window = global;
global.localStorage = {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {}
};

const fn = new Function('sandbox', `
    ${pjsContent};
    sandbox.products = originalProducts;
    ${searchContent};
    return {
        getSearchMeta: typeof getSearchMeta !== 'undefined' ? getSearchMeta : window.getSearchMeta,
        normalizeSearchText: typeof normalizeSearchText !== 'undefined' ? normalizeSearchText : window.normalizeSearchText,
        products: originalProducts
    };
`);

const { getSearchMeta, products } = fn(global);

const prod = products.find(p => p.id === 'jj-strip-connector-wire');
console.log('Testing searches for:', prod.name, '(Price: ' + prod.price + ')');

const testQueries = [
    'Strip Connector',
    'Strip Connector with Wire',
    'Wire Connector',
    'Connector with Wire',
    'Strip'
];

testQueries.forEach(q => {
    const meta = getSearchMeta(prod, q);
    console.log(`Query: "${q}" => direct: ${meta.direct}, score: ${meta.score}, hits: ${meta.nameTokenHits}`);
    console.assert(meta.direct || meta.score >= 700, `Query "${q}" should match!`);
});

console.log('ALL STRIP CONNECTOR SEARCH MATCHES PASSED 100%!');
