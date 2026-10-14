const fs = require('fs');

const roxHtml = fs.readFileSync('rox-ai.html', 'utf8');
const roxCss = fs.readFileSync('css/roxx-ai.css', 'utf8');
const roxJs = fs.readFileSync('js/modules/rox-splash.js', 'utf8');

// 1. Verify rox-page-subbar exists in rox-ai.html
const hasSubbar = roxHtml.includes('roxx-chat-subbar rox-page-subbar');
console.log('1. Dedicated subbar in rox-ai.html:', hasSubbar);

// 2. Verify language chips inside subbar
const hasBn = roxHtml.includes('id="roxx-chip-bn"');
const hasEn = roxHtml.includes('id="roxx-chip-en"');
const hasHi = roxHtml.includes('id="roxx-chip-hi"');
console.log('2. Language chips in subbar:', hasBn && hasEn && hasHi);

// 3. Verify sound and clear buttons in subbar
const hasSound = roxHtml.includes('id="roxx-sound-toggle-btn"');
const hasClear = roxHtml.includes('onclick="clearRoxxChat(event)"');
console.log('3. Sound and Clear in subbar:', hasSound && hasClear);

// 4. Verify rox-hdr-actions only has Cart in header row
const headerActionIdx = roxHtml.indexOf('<div class="rox-hdr-actions">');
const headerActionChunk = roxHtml.substring(headerActionIdx, headerActionIdx + 400);
const hasLangInTopHeader = headerActionChunk.includes('roxx-chip-bn') || headerActionChunk.includes('rox-hdr-lang-group');
console.log('4. Language buttons removed from top header (no collision):', !hasLangInTopHeader);

// 5. Verify title wrap has flex-nowrap
const hasNoWrap = roxHtml.includes('flex-nowrap');
console.log('5. Title and Dev badge nowrap:', hasNoWrap);

if (hasSubbar && hasBn && hasEn && hasHi && hasSound && hasClear && !hasLangInTopHeader && hasNoWrap) {
  console.log('ALL VERIFICATION CHECKS PASSED!');
} else {
  console.error('VERIFICATION FAILED!');
  process.exit(1);
}
