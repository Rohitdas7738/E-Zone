const fs = require('fs');

['index.html', 'product.html'].forEach(fn => {
  const html = fs.readFileSync(fn, 'utf8');
  console.log('=== ' + fn + ' ===');
  const matches = [...html.matchAll(/<button[^>]*>([\s\S]*?)<\/button>/gi)];
  matches.forEach(m => {
    if (m[0].toLowerCase().includes('rox')) {
      const idMatch = m[0].match(/id=["']([^"']+)["']/);
      const classMatch = m[0].match(/class=["']([^"']+)["']/);
      console.log('  BUTTON:', idMatch ? idMatch[1] : '(no id)', '| class:', classMatch ? classMatch[1] : '(no class)');
      console.log('    Text preview:', m[1].replace(/<[^>]+>/g, '').trim().replace(/\s+/g, ' ').slice(0, 80));
    }
  });
});
