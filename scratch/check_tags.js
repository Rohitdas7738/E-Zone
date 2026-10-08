const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const lines = html.split('\n');
const tagStack = [];
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (line.includes('id="roxx-ai-widget"')) {
    console.log('Open tags at line ' + (i+1) + ' (#roxx-ai-widget):');
    tagStack.forEach(t => console.log('Line ' + t.line + ': <' + t.tag + '> ' + t.snippet));
  }
  const tagMatches = line.matchAll(/<\/?([a-zA-Z0-9\-]+)(?:\s+[^>]*)?>/g);
  for (const m of tagMatches) {
    const full = m[0];
    const tag = m[1].toLowerCase();
    if (full.endsWith('/>') || ['meta','link','img','input','br','hr','source'].includes(tag)) continue;
    if (full.startsWith('</')) {
      const idx = tagStack.map(x => x.tag).lastIndexOf(tag);
      if (idx !== -1) {
        tagStack.splice(idx, 1);
      }
    } else {
      tagStack.push({ tag, line: i + 1, snippet: full.slice(0, 50) });
    }
  }
}
