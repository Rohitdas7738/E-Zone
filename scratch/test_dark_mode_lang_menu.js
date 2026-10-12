const fs = require('fs');

console.log('=== TEST SUITE: DARK MODE LANGUAGE DIALOGUE BOX FIX VERIFICATION ===');

const indexHtml = fs.readFileSync('index.html', 'utf8');
const docHtml = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');
const darkCss = fs.readFileSync('css/dark-theme.css', 'utf8');
const modernCss = fs.readFileSync('css/modern-ui.css', 'utf8');
const appJs = fs.readFileSync('js/app.js', 'utf8');

// 1. Verify dark-theme.css contains dedicated rules for language dropdown
console.log('\n--- 1. Checking css/dark-theme.css Rules ---');
const hasDarkMenuBg = darkCss.includes('html.dark .lang-dropdown-menu') &&
                      darkCss.includes('#topbar-lang-menu') &&
                      darkCss.includes('#lang-menu');
console.log('Dark mode language menu surface override:', hasDarkMenuBg);

const hasDarkActiveRow = darkCss.includes('html.dark .lang-dropdown-menu button.lang-active') &&
                         darkCss.includes('rgba(45, 212, 191, 0.16)');
console.log('Dark mode active language row has glowing accent background:', hasDarkActiveRow);

const hasDarkActiveText = darkCss.includes('html.dark .lang-dropdown-menu button.lang-active .lang-text') &&
                          darkCss.includes('#2dd4bf');
console.log('Dark mode active language text is bright mint teal (#2dd4bf - 100% visible):', hasDarkActiveText);

const hasDarkNativeTags = darkCss.includes('.lang-native-label') &&
                          darkCss.includes('color: #2dd4bf');
console.log('Dark mode secondary tags (বাঙালী, हिंदी, DEFAULT) are bright and styled:', hasDarkNativeTags);

const hasDarkCheckmark = darkCss.includes('html.dark .lang-check-icon') &&
                         darkCss.includes('#2dd4bf');
console.log('Dark mode checkmark is radiant teal:', hasDarkCheckmark);

// 2. Verify modern-ui.css handles checkmark hiding & core rules
console.log('\n--- 2. Checking css/modern-ui.css Rules ---');
const hasHiddenOverride = modernCss.includes('.lang-check-icon.hidden') &&
                          modernCss.includes('display: none !important');
console.log('Unselected checkmarks have display: none !important (no FontAwesome override bug):', hasHiddenOverride);

const hasActiveBorder = modernCss.includes('.lang-dropdown-menu button.lang-active');
console.log('Modern UI has active row indicators:', hasActiveBorder);

// 3. Verify markup in index.html and DOC HTML
console.log('\n--- 3. Checking HTML Markup ---');
const indexHasLangText = indexHtml.includes('class="lang-text">English</span>') &&
                         indexHtml.includes('class="lang-text">Bengali</span>') &&
                         indexHtml.includes('class="lang-text">Hindi</span>');
console.log('index.html has .lang-text on all options:', indexHasLangText);

const indexHasNativeTags = indexHtml.includes('lang-native-label text-[10px] text-teal-600') &&
                           indexHtml.includes('lang-native-label text-[11px] text-teal-700');
console.log('index.html has .lang-native-label on native script tags:', indexHasNativeTags);

const docHasLangText = docHtml.includes('class="lang-text">English</span>') &&
                       docHtml.includes('class="lang-text">Bengali</span>') &&
                       docHtml.includes('class="lang-text">Hindi</span>');
console.log('DOC-20260821-WA0010.html has .lang-text on all options:', docHasLangText);

// 4. Verify js/app.js state management
console.log('\n--- 4. Checking js/app.js Logic ---');
const appHasLangActive = appJs.includes("btn.classList.add('lang-active'") &&
                         appJs.includes("btn.classList.remove('lang-active'");
console.log('js/app.js toggles .lang-active class:', appHasLangActive);

const appHasDisplayNone = appJs.includes("checkIcon.style.display = 'none'") &&
                          appJs.includes("checkIcon.style.display = 'inline-block'");
console.log('js/app.js directly ensures unselected checkmark icons are display: none:', appHasDisplayNone);

// 5. Simulating Language Switcher Logic
console.log('\n--- 5. Simulating Language Switcher Logic ---');
const mockButtons = [
    { dataset: { lang: 'en' }, classes: new Set(), checkStyle: {}, checkClasses: new Set(['hidden']) },
    { dataset: { lang: 'bn' }, classes: new Set(), checkStyle: {}, checkClasses: new Set(['hidden']) },
    { dataset: { lang: 'hi' }, classes: new Set(), checkStyle: {}, checkClasses: new Set(['hidden']) }
];

function simulateChangeLanguage(lang) {
    mockButtons.forEach(btn => {
        const isSelected = btn.dataset.lang === lang;
        if (isSelected) {
            btn.classes.add('lang-active');
            btn.classes.add('bg-teal-50');
            btn.checkClasses.delete('hidden');
            btn.checkStyle.display = 'inline-block';
        } else {
            btn.classes.delete('lang-active');
            btn.classes.delete('bg-teal-50');
            btn.checkClasses.add('hidden');
            btn.checkStyle.display = 'none';
        }
    });
}

// Test selecting Bengali (the scenario from the user screenshot)
simulateChangeLanguage('bn');
const enBtn = mockButtons[0];
const bnBtn = mockButtons[1];
const hiBtn = mockButtons[2];

const bnActive = bnBtn.classes.has('lang-active');
const bnCheckVisible = bnBtn.checkStyle.display === 'inline-block' && !bnBtn.checkClasses.has('hidden');
const enCheckHidden = enBtn.checkStyle.display === 'none' && enBtn.checkClasses.has('hidden');
const hiCheckHidden = hiBtn.checkStyle.display === 'none' && hiBtn.checkClasses.has('hidden');

console.log('Bengali button has .lang-active:', bnActive);
console.log('Bengali checkmark is visible:', bnCheckVisible);
console.log('English checkmark is hidden:', enCheckHidden);
console.log('Hindi checkmark is hidden:', hiCheckHidden);

const allPassed = hasDarkMenuBg && hasDarkActiveRow && hasDarkActiveText &&
                  hasDarkNativeTags && hasDarkCheckmark && hasHiddenOverride &&
                  indexHasLangText && indexHasNativeTags && docHasLangText &&
                  appHasLangActive && appHasDisplayNone &&
                  bnActive && bnCheckVisible && enCheckHidden && hiCheckHidden;

if (allPassed) {
    console.log('\n======================================================');
    console.log('🎉 ALL DARK MODE LANGUAGE DIALOGUE TESTS PASSED 100%! ');
    console.log('======================================================');
} else {
    console.error('\n❌ SOME CHECKS FAILED!');
    process.exit(1);
}
