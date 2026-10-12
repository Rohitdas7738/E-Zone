// Test markdown to HTML formatter

function formatMarkdownToHtml(md) {
  if (!md) return '';
  let html = md;

  // 1. Code blocks and inline code
  html = html.replace(/```([\s\S]*?)```/g, '<pre style="background:#0f172a;color:#38bdf8;padding:8px;border-radius:8px;font-size:11px;overflow-x:auto;"><code>$1</code></pre>');
  html = html.replace(/`([^`]+)`/g, '<code style="background:#e2e8f0;color:#0f766e;padding:1px 4px;border-radius:4px;font-size:11px;">$1</code>');

  // 2. Headers
  html = html.replace(/^### (.*$)/gim, '<h4 style="font-weight:800;color:#0f766e;margin-top:8px;margin-bottom:4px;font-size:13px;">$1</h4>');
  html = html.replace(/^## (.*$)/gim, '<h3 style="font-weight:800;color:#042f2e;margin-top:10px;margin-bottom:5px;font-size:13.5px;">$1</h3>');
  html = html.replace(/^# (.*$)/gim, '<h2 style="font-weight:900;color:#042f2e;margin-top:12px;margin-bottom:6px;font-size:14px;">$1</h2>');

  // 3. Horizontal rules (---, ***, ___)
  html = html.replace(/^\s*[-*_]{3,}\s*$/gim, '<hr style="border:none;border-top:1px solid #cbd5e1;margin:8px 0;">');

  // 4. Bold & Italic (including triple asterisks)
  html = html.replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>');
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  html = html.replace(/___(.*?)___/g, '<strong><em>$1</em></strong>');
  html = html.replace(/__(.*?)__/g, '<strong>$1</strong>');
  html = html.replace(/_([^_\n]+)_/g, '<em>$1</em>');

  // 5. Responsive Markdown Tables (prevent single-character letter collapsing on mobile)
  const tableRegex = /\|(.+)\|\r?\n\|[-:\| ]+\|\r?\n((?:\|.*\|\r?\n?)*)/g;
  html = html.replace(tableRegex, function(match, headerLine, bodyLines) {
    const headers = headerLine.split('|').map(h => h.trim()).filter(h => h.length > 0);
    const rows = bodyLines.trim().split('\n').map(r => r.split('|').map(c => c.trim()).filter(c => c.length > 0));
    
    let tHtml = '<div style="overflow-x:auto;-webkit-overflow-scrolling:touch;margin:8px 0;max-width:100%;"><table style="min-width:340px;width:100%;border-collapse:collapse;font-size:11px;background:#ffffff;border:1px solid #ccfbf1;border-radius:8px;overflow:hidden;white-space:nowrap;">';
    tHtml += '<thead style="background:#0f766e;color:#ffffff;"><tr>';
    headers.forEach(h => { tHtml += `<th style="padding:6px 10px;text-align:left;font-weight:700;border-bottom:1px solid #0f766e;white-space:nowrap;">${h}</th>`; });
    tHtml += '</tr></thead><tbody>';
    rows.forEach((row, i) => {
      tHtml += `<tr style="background:${i % 2 === 0 ? '#f0fdfa' : '#ffffff'};border-bottom:1px solid #e2e8f0;">`;
      row.forEach(cell => { tHtml += `<td style="padding:6px 10px;white-space:normal;line-height:1.4;">${cell}</td>`; });
      tHtml += '</tr>';
    });
    tHtml += '</tbody></table></div>';
    return tHtml;
  });

  // 6. Unordered and ordered lists
  // Group contiguous list items
  html = html.replace(/(?:^[ \t]*[-*+•]\s+[^\n]+(?:\r?\n|$))+/gm, function(listBlock) {
    const items = listBlock.trim().split(/\r?\n/).map(line => {
      const content = line.replace(/^[ \t]*[-*+•]\s+/, '').trim();
      return `<li style="margin-left:14px;list-style-type:disc;margin-bottom:3px;line-height:1.45;">${content}</li>`;
    }).join('');
    return `<ul style="margin:6px 0;padding-left:4px;">${items}</ul>`;
  });

  // 7. Clean up any leftover stray asterisks or dashes
  html = html.replace(/\s\*\s/g, ' ');
  html = html.replace(/(^|\n)\*\s/g, '$1');

  // 8. Replace product tags [[PRODUCT:id]] with placeholders (rendered by renderRoxProductCardHtml in app)
  html = html.replace(/\[\[PRODUCT:(?:ID:)?([^\]]+)\]\]/gi, '[[PRODUCT:$1]]');

  // 9. Convert newlines
  html = html.replace(/\n\n+/g, '<div style="height:6px;"></div>');
  html = html.replace(/\n/g, '<br>');

  return html;
}

const inputMd = `**১০x১২ রুমের তারের হিসাব:**
---
Here are the recommendations:
- **1.0 sq mm Wire**: লাইট ও ফ্যান পয়েন্ট (১ কয়েল / ৯০মি)
- **1.5 sq mm Wire**: সাধারণ প্লাগ পয়েন্ট (১ কয়েল / ৯০মি)
- **2.5 sq mm Wire**: পাওয়ার ও গিজার পয়েন্ট (১ কয়েল / ৯০মি)
---
*Finolex ও Polycab* তার ব্যবহার করার পরামর্শ দেওয়া হচ্ছে।`;

console.log("Formatted HTML:\n", formatMarkdownToHtml(inputMd));
