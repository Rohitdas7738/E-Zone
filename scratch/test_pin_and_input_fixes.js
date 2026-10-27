const fs = require('fs');
const assert = require('assert');

console.log('Testing AI dark mode input fix and smooth pin folding animation...');

// 1. Verify rox-ai.html dark mode input styling
const roxAiHtml = fs.readFileSync('rox-ai.html', 'utf8');

// Check that dark mode input has transparent background and no border
assert(roxAiHtml.includes('html.dark body.rox-standalone-page #roxx-chat-input-field'), 'Missing dark mode input rule in rox-ai.html');
assert(roxAiHtml.includes('background: transparent !important;'), 'Dark mode input must have transparent background');
assert(!roxAiHtml.match(/html\.dark body\.rox-standalone-page #roxx-chat-input-field\s*\{[^}]*background:\s*#ffffff/i), 'Dark mode input must not have white background');

// Check input has oninput handler
assert(roxAiHtml.includes('id="roxx-chat-input-field" class="roxx-chat-input" placeholder="Ask something..." autocomplete="off" oninput="handleRoxxInputTyping()"'), 'rox-ai.html input missing oninput');

// 2. Verify css/dark-theme.css
const darkCss = fs.readFileSync('css/dark-theme.css', 'utf8');
assert(darkCss.includes('html.dark #roxx-chat-input-field'), 'dark-theme.css missing #roxx-chat-input-field');
assert(darkCss.includes('html.dark .roxx-attach-btn'), 'dark-theme.css missing .roxx-attach-btn');
assert(darkCss.includes('color: #ffffff !important;'), 'dark-theme.css pin must be white in dark mode');

// 3. Verify css/roxx-ai.css
const roxxCss = fs.readFileSync('css/roxx-ai.css', 'utf8');
assert(roxxCss.includes('transform-origin: 24px calc(100% + 24px) !important;'), 'Missing transform-origin for suggestions pin tuck');
assert(roxxCss.includes('@keyframes roxxPinGlowPulse'), 'Missing roxxPinGlowPulse keyframes');
assert(roxxCss.includes('animation: roxxPinGlowPulse 1.8s infinite ease-in-out !important;'), 'Missing glowing animation on roxx-pin-folded');
assert(/html\.dark\s+\.roxx-attach-btn\s*\{\s*color:\s*#ffffff\s*!important;/i.test(roxxCss), 'Dark mode pin must be white when unfolded');

// 4. Verify js/modules/rox-splash.js
const roxSplash = fs.readFileSync('js/modules/rox-splash.js', 'utf8');
assert(roxSplash.includes('window.handleRoxxInputTyping = function()'), 'Missing handleRoxxInputTyping in rox-splash.js');
assert(roxSplash.includes('attachRoxxInputListeners()'), 'Missing attachRoxxInputListeners call in rox-splash.js');

// 5. Test DOM simulation of typing and pin toggle
class MockClassList {
  constructor() { this.classes = new Set(); }
  add(c) { this.classes.add(c); }
  remove(c) { this.classes.delete(c); }
  contains(c) { return this.classes.has(c); }
}

class MockElement {
  constructor(id, tag = 'div') {
    this.id = id;
    this.tagName = tag;
    this.classList = new MockClassList();
    this.value = '';
    this.attributes = {};
    this.listeners = {};
    this.children = [];
  }
  setAttribute(k, v) { this.attributes[k] = v; }
  getAttribute(k) { return this.attributes[k]; }
  addEventListener(event, fn) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(fn);
  }
  dispatchEvent(event) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(fn => fn({ type: event, preventDefault: () => {} }));
    }
  }
}

// Setup fake DOM
const elements = {
  'roxx-chat-input-field': new MockElement('roxx-chat-input-field', 'input'),
  'roxx-chat-suggestions': new MockElement('roxx-chat-suggestions', 'div'),
  'roxx-attach-btn': new MockElement('roxx-attach-btn', 'button')
};

const fakeDoc = {
  getElementById: (id) => elements[id] || null,
  querySelectorAll: (sel) => sel.includes('roxx-attach-btn') ? [elements['roxx-attach-btn']] : [],
  addEventListener: () => {}
};

global.document = fakeDoc;
global.window = {
  location: { pathname: '/rox-ai.html' },
  sessionStorage: { setItem: () => {}, getItem: () => null }
};

// Evaluate the functions
const toggleFnMatch = roxSplash.match(/window\.toggleRoxxSuggestions = function[\s\S]*?\n    \};/);
const typingFnMatch = roxSplash.match(/window\.handleRoxxInputTyping = function[\s\S]*?\n    \};/);

eval(toggleFnMatch[0]);
eval(typingFnMatch[0]);

const inputEl = elements['roxx-chat-input-field'];
const suggestionsEl = elements['roxx-chat-suggestions'];
const pinEl = elements['roxx-attach-btn'];

// Initially suggestions are visible, pin is NOT glowing (not folded)
assert.strictEqual(suggestionsEl.classList.contains('roxx-suggestions-hidden'), false);
assert.strictEqual(pinEl.classList.contains('roxx-pin-folded'), false);

// Customer starts writing: "iPhone"
inputEl.value = 'i';
window.handleRoxxInputTyping();

// Suggestions should automatically fold, pin starts glowing
assert.strictEqual(suggestionsEl.classList.contains('roxx-suggestions-hidden'), true, 'Suggestions should hide when user starts typing');
assert.strictEqual(pinEl.classList.contains('roxx-pin-folded'), true, 'Pin should glow when suggestions are folded');

// Customer clicks the pin button to unhide
window.toggleRoxxSuggestions();

// Suggestions should come back, pin should turn white again (roxx-pin-folded removed)
assert.strictEqual(suggestionsEl.classList.contains('roxx-suggestions-hidden'), false, 'Suggestions should unhide on pin click');
assert.strictEqual(pinEl.classList.contains('roxx-pin-folded'), false, 'Pin should stop glowing and turn white on unhide');

// Customer clicks pin button again to hide
window.toggleRoxxSuggestions();
assert.strictEqual(suggestionsEl.classList.contains('roxx-suggestions-hidden'), true, 'Pin click can also toggle fold');
assert.strictEqual(pinEl.classList.contains('roxx-pin-folded'), true, 'Pin glows when folded via click');

// Unhide again
window.toggleRoxxSuggestions();
assert.strictEqual(suggestionsEl.classList.contains('roxx-suggestions-hidden'), false);
assert.strictEqual(pinEl.classList.contains('roxx-pin-folded'), false);

console.log('ALL VERIFICATIONS PASSED SUCCESSFULLY!');
