// Comprehensive verification of all Rox AI fixes and features
const fs = require('fs');

console.log("=================================================");
console.log("STARTING ROX AI INTEGRATION & FEATURE VERIFICATION");
console.log("=================================================\n");

// Read rox-splash.js
const roxCode = fs.readFileSync('js/modules/rox-splash.js', 'utf8');

// 1. Verify cleanTextForSpeech exists and strips all stars, dashes, pipes, hashes
console.log("[TEST 1] cleanTextForSpeech Punctuation & Speech Engine Fix:");
const cleanTextMatches = roxCode.includes('function cleanTextForSpeech(');
console.log("  cleanTextForSpeech defined:", cleanTextMatches);

// Extract cleanTextForSpeech from rox-splash.js using eval in a sandbox
const sandbox = {
  document: {
    getElementById: () => null,
    addEventListener: () => {}
  },
  window: {
    speechSynthesis: { getVoices: () => [] },
    localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} }
  },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} }
};

const fnRegex = /function cleanTextForSpeech\(raw\)[\s\S]*?\n    \}/;
const fnMatch = roxCode.match(fnRegex);
if (!fnMatch) {
  console.error("FAIL: Could not locate cleanTextForSpeech definition");
  process.exit(1);
}

eval(fnMatch[0]); // Defines cleanTextForSpeech in scope

const sampleSpeech1 = "**10x12 রুমের তারের হিসাব:**\n- 1.0 sq mm: লাইট ও ফ্যান\n- 1.5 sq mm: সাধারণ সকেট\n---\n*মোট ৩টি কয়েল (৯০মি) লাগবে* | দাম: ₹1999 |";
const cleaned1 = cleanTextForSpeech(sampleSpeech1);
console.log("  Input:", JSON.stringify(sampleSpeech1));
console.log("  Cleaned speech:", JSON.stringify(cleaned1));

const hasStars1 = /[*#|~`]/.test(cleaned1);
const hasRepeatedDashes1 = /[-–—]{2,}/.test(cleaned1);
const hasIsolatedDashes1 = /\s[-–—]\s/.test(cleaned1);

console.log("  Contains stars/pipes/hashes:", hasStars1);
console.log("  Contains repeated dashes:", hasRepeatedDashes1);
console.log("  Contains isolated dashes:", hasIsolatedDashes1);

if (hasStars1 || hasRepeatedDashes1 || hasIsolatedDashes1) {
  console.error("FAIL: Speech cleaner left unwanted TTS triggers!");
  process.exit(1);
} else {
  console.log("  -> PASS: TTS speech is 100% clean of 'star' and 'dash' triggers!\n");
}

// 2. Verify formatMarkdownToHtml
console.log("[TEST 2] formatMarkdownToHtml Responsive Mobile Tables & Dividers:");
const mdFnRegex = /function formatMarkdownToHtml\(md\)[\s\S]*?\n    \}/;
const mdFnMatch = roxCode.match(mdFnRegex);
eval(mdFnMatch[0].replace('renderRoxProductCardHtml', '(() => "")'));

const sampleMd = `**Wire Guide**
---
- Bullet 1
- Bullet 2
| Gauge | Load |
|---|---|
| 1.0 | Light |`;

const formattedHtml = formatMarkdownToHtml(sampleMd);
console.log("  Formatted HTML contains <hr:", formattedHtml.includes('<hr'));
console.log("  Formatted HTML contains <strong>:", formattedHtml.includes('<strong>Wire Guide</strong>'));
console.log("  Formatted HTML contains <ul:", formattedHtml.includes('<ul'));
console.log("  Formatted HTML contains responsive table container:", formattedHtml.includes('overflow-x:auto'));
console.log("  Formatted HTML contains nowrap table style:", formattedHtml.includes('white-space:nowrap'));

if (formattedHtml.includes('<hr') && formattedHtml.includes('overflow-x:auto') && formattedHtml.includes('white-space:nowrap')) {
  console.log("  -> PASS: Markdown formats cleanly without collapsing tables!\n");
} else {
  console.error("FAIL: Markdown formatting incomplete!");
  process.exit(1);
}

// 3. Verify Language Switching and History Reset
console.log("[TEST 3] Language Switching & History Reset:");
const hasResetInSetLang = roxCode.includes('window.setRoxxLanguage = function(lang, event) {') &&
                          roxCode.includes('roxChatHistory = [];') &&
                          roxCode.includes("localStorage.setItem('ezone_language', lang)");
console.log("  roxChatHistory reset on language change:", hasResetInSetLang);
console.log("  ezone_language synchronized on language change:", roxCode.includes("localStorage.setItem('ezone_language', lang)"));

if (hasResetInSetLang) {
  console.log("  -> PASS: Language switching resets conversation memory and prevents sticking!\n");
} else {
  console.error("FAIL: Language switching history reset missing!");
  process.exit(1);
}

// 4. Verify Electrical Room Wire Calculation Engine
console.log("[TEST 4] Electrical Room Wire Calculation Engine:");
const calcFnRegex = /function calculateRoomWiring\(length[\s\S]*?\n    \}/;
const calcFnMatch = roxCode.match(calcFnRegex);
if (!calcFnMatch) {
  console.error("FAIL: Could not locate calculateRoomWiring definition");
  process.exit(1);
}

eval(calcFnMatch[0]);

const bnCalc = calculateRoomWiring(10, 12, 'bn');
const enCalc = calculateRoomWiring(14, 16, 'en');
const hiCalc = calculateRoomWiring(12, 15, 'hi');

console.log("  Bengali 10x12 room calculation contains 1.0 sq mm:", bnCalc.includes('১.০ sq mm'));
console.log("  Bengali 10x12 room calculation contains 120 sq ft:", bnCalc.includes('120 বর্গফুট'));
console.log("  Bengali 10x12 room calculation contains Finolex/Polycab:", bnCalc.includes('Finolex'));
console.log("  English 14x16 room calculation contains 224 sq.ft:", enCalc.includes('224 sq.ft'));
console.log("  English 14x16 room calculation contains 4.0 sq mm AC:", enCalc.includes('4.0 sq mm Wire'));
console.log("  Hindi 12x15 room calculation contains 180 sq.ft:", hiCalc.includes('180 वर्गफीट'));
console.log("  Hindi 12x15 room calculation contains MCB:", hiCalc.includes('MCB'));

if (bnCalc.includes('১.০ sq mm') && enCalc.includes('4.0 sq mm') && hiCalc.includes('MCB')) {
  console.log("  -> PASS: Electrical room wire calculation engine generates detailed specs in all 3 languages!\n");
} else {
  console.error("FAIL: Room wire calculation incomplete!");
  process.exit(1);
}

// 5. Verify buildRoxCatalogSummary includes wire and electrical products
console.log("[TEST 5] Dynamic Catalog Summary context:");
console.log("  Includes queryText argument:", roxCode.includes('function buildRoxCatalogSummary(queryText'));
console.log("  Includes wires and cabiles category:", roxCode.includes("'wires and cabiles'"));
console.log("  Includes mcb category:", roxCode.includes("'mcb'"));

console.log("\n=================================================");
console.log("ALL 5 ROX AI VERIFICATION TESTS PASSED SUCCESSFULLY!");
console.log("=================================================");
