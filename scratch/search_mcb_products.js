const fs = require('fs');

const content = fs.readFileSync('js/data/products.js', 'utf8');

// find all products whose title or id has 'Distribution' or 'Door' or 'MCB' or 'AC Box' or '2802' or '2804'
const regex = /id:\s*"([^"]+)",\s*title:\s*"([^"]+)"/g;
let match;
const found = [];
while ((match = regex.exec(content)) !== null) {
    const id = match[1];
    const title = match[2];
    if (/distribution|board|mcb|door|metal box|surface ac|enclosure/i.test(title) || /distribution|board|mcb|door|metal-box|surface-ac|enclosure/i.test(id)) {
        found.push({ id, title });
    }
}
console.log(`Found ${found.length} matching products:`);
found.forEach(p => console.log(`  id: "${p.id}", title: "${p.title}"`));
