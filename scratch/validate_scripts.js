const fs = require('fs');
const html = fs.readFileSync('product.html', 'utf8');
const scriptRegex = /<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/gi;
let match;
let i = 0;
let errors = 0;
while ((match = scriptRegex.exec(html)) !== null) {
  i++;
  if (match[0].includes('src=')) continue;
  const code = match[1];
  try {
    new Function(code);
    console.log(`Script ${i}: Syntax OK`);
  } catch (e) {
    console.error(`Script ${i} ERROR:`, e.message);
    errors++;
  }
}
if (errors === 0) {
  console.log('ALL SCRIPTS VALIDATED SUCCESSFULLY!');
} else {
  process.exit(1);
}
