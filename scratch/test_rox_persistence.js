const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

console.log('--- TESTING ROX AI STATE PERSISTENCE ---');

// Mock localStorage
const storage = {};
const mockLocalStorage = {
  getItem: (key) => (key in storage ? storage[key] : null),
  setItem: (key, val) => { storage[key] = String(val); },
  removeItem: (key) => { delete storage[key]; },
  clear: () => { Object.keys(storage).forEach(k => delete storage[k]); }
};

// Minimal DOM Mock
class MockElement {
  constructor(tagName, id = '') {
    this.tagName = tagName.toUpperCase();
    this.id = id;
    this.className = '';
    this.classList = {
      _classes: new Set(),
      add: (...cls) => cls.forEach(c => this.classList._classes.add(c)),
      remove: (...cls) => cls.forEach(c => this.classList._classes.delete(c)),
      contains: (c) => this.classList._classes.has(c)
    };
    this.children = [];
    this.innerHTML = '';
    this.value = '';
    this.placeholder = '';
    this.textContent = '';
    this._listeners = {};
  }

  appendChild(child) {
    this.children.push(child);
    return child;
  }

  addEventListener(type, cb) {
    if (!this._listeners[type]) this._listeners[type] = [];
    this._listeners[type].push(cb);
  }

  dispatchEvent(type) {
    if (this._listeners[type]) {
      this._listeners[type].forEach(cb => cb({ target: this }));
    }
  }

  querySelector(sel) {
    return null;
  }

  querySelectorAll(sel) {
    return [];
  }

  focus() {}
}

const elements = {};
function getOrCreateElement(id, tag = 'div') {
  if (!elements[id]) {
    elements[id] = new MockElement(tag, id);
  }
  return elements[id];
}

// Setup elements
const msgContainer = getOrCreateElement('roxx-chat-msg-container');
const inputField = getOrCreateElement('roxx-chat-input-field', 'input');
const widgetEl = getOrCreateElement('roxx-ai-widget');
const suggestionsEl = getOrCreateElement('roxx-chat-suggestions');
const currentLangPill = getOrCreateElement('roxx-current-lang-pill');
const chipBn = getOrCreateElement('roxx-chip-bn');
const chipEn = getOrCreateElement('roxx-chip-en');
const chipHi = getOrCreateElement('roxx-chip-hi');

const mockDocument = {
  getElementById: (id) => elements[id] || null,
  createElement: (tag) => new MockElement(tag),
  addEventListener: () => {},
  removeEventListener: () => {}
};

const mockWindow = {
  localStorage: mockLocalStorage,
  location: { pathname: '/index.html', href: 'http://localhost/index.html' },
  innerWidth: 1024,
  addEventListener: () => {},
  removeEventListener: () => {},
  speechSynthesis: { cancel: () => {}, speak: () => {}, speaking: false },
  document: mockDocument
};

const sandbox = {
  window: mockWindow,
  document: mockDocument,
  localStorage: mockLocalStorage,
  setTimeout: setTimeout,
  clearTimeout: clearTimeout,
  console: console,
  products: [
    { id: 'finolex-wire-series', name: 'Finolex FlameGuard FR Wire', brand: 'Finolex', price: 1750, category: 'Wire' }
  ],
  currentProduct: null
};

vm.createContext(sandbox);

// Read and execute rox-splash.js in sandbox
const scriptPath = path.join(__dirname, '..', 'js', 'modules', 'rox-splash.js');
const scriptCode = fs.readFileSync(scriptPath, 'utf8');

try {
  vm.runInContext(scriptCode, sandbox);
  console.log('✅ rox-splash.js evaluated successfully without syntax or execution errors.');
} catch (err) {
  console.error('❌ Error executing rox-splash.js:', err);
  process.exit(1);
}

// TEST 1: Initial greeting created and saved to localStorage when storage is clean
console.log('\n--- TEST 1: Initial Greeting on Clean Start ---');
mockLocalStorage.clear();
msgContainer.children = [];
sandbox.window.initRoxxChatMessages();

assert.ok(msgContainer.children.length >= 1, 'Initial greeting should be inserted');
const savedMsgsRaw = mockLocalStorage.getItem('ezone_rox_chat_messages');
assert.ok(savedMsgsRaw, 'Initial greeting should be persisted to localStorage');
const savedMsgs = JSON.parse(savedMsgsRaw);
assert.strictEqual(savedMsgs.length, 1, 'Should have 1 initial greeting in localStorage');
assert.strictEqual(savedMsgs[0].isUser, false, 'Greeting should be assistant message');
console.log('✅ TEST 1 PASSED: Initial greeting saved.');

// TEST 2: Add messages and verify storage sync
console.log('\n--- TEST 2: User Message & Assistant Message Persistence ---');
sandbox.window.addRoxxMessage('Can you tell me about Finolex wire?', true, false);
sandbox.window.addRoxxMessage('Finolex FlameGuard is 100% pure electrolytic copper.', false, true);

const updatedMsgs = JSON.parse(mockLocalStorage.getItem('ezone_rox_chat_messages'));
assert.strictEqual(updatedMsgs.length, 3, 'Should have 3 messages in localStorage (greeting + user + assistant)');
assert.strictEqual(updatedMsgs[1].text, 'Can you tell me about Finolex wire?');
assert.strictEqual(updatedMsgs[1].isUser, true);
assert.strictEqual(updatedMsgs[2].text, 'Finolex FlameGuard is 100% pure electrolytic copper.');
assert.strictEqual(updatedMsgs[2].isUser, false);
console.log('✅ TEST 2 PASSED: Messages appended and preserved in localStorage.');

// TEST 3: Simulate Page Reload (switching to desktop mode reloads the page)
console.log('\n--- TEST 3: Page Reload / Desktop Mode Switch Restoration ---');
// Wipe the in-memory DOM container completely (simulating fresh page reload)
msgContainer.children = [];
assert.strictEqual(msgContainer.children.length, 0, 'Container is empty before restore');

// Call initRoxxChatMessages() as DOMContentLoaded does
sandbox.window.initRoxxChatMessages();

assert.strictEqual(msgContainer.children.length, 3, 'All 3 messages should be restored from localStorage');
assert.strictEqual(msgContainer.children[1].textContent, 'Can you tell me about Finolex wire?');
assert.strictEqual(msgContainer.children[2].innerHTML, 'Finolex FlameGuard is 100% pure electrolytic copper.');
console.log('✅ TEST 3 PASSED: All chat messages successfully restored after simulated page reload.');

// TEST 4: Draft input preservation across reload
console.log('\n--- TEST 4: Draft Input Preservation ---');
inputField.value = 'How much wire for a 12x15 room?';
sandbox.window.saveRoxDraftToStorage(inputField.value);
assert.strictEqual(mockLocalStorage.getItem('ezone_rox_chat_draft'), 'How much wire for a 12x15 room?');

// Simulate reload with empty input
inputField.value = '';
sandbox.window.initRoxxChatMessages();
assert.strictEqual(inputField.value, 'How much wire for a 12x15 room?', 'Input draft should be restored after reload');
console.log('✅ TEST 4 PASSED: Draft input preserved and restored across reload.');

// TEST 5: Chatbox expanded state preservation across reload
console.log('\n--- TEST 5: Chatbox Open/Expanded Mode Restoration ---');
sandbox.window.toggleRoxxChat(true);
assert.ok(widgetEl.classList.contains('roxx-expanded-mode'), 'Widget is expanded');
assert.strictEqual(mockLocalStorage.getItem('ezone_rox_chat_open'), 'true', 'Open state persisted in localStorage');

// Simulate page reload where widget resets to HTML default class
widgetEl.classList.remove('roxx-expanded-mode');
widgetEl.classList.add('roxx-pill-mode');

sandbox.window.initRoxxChatMessages();
assert.ok(widgetEl.classList.contains('roxx-expanded-mode'), 'Widget should automatically re-expand upon reload');
console.log('✅ TEST 5 PASSED: Chatbox open state preserved and re-expanded after reload.');

// TEST 6: Clear Chat
console.log('\n--- TEST 6: Clear Chat Clears Storage and Resets Greeting ---');
sandbox.window.clearRoxxChat();
assert.strictEqual(mockLocalStorage.getItem('ezone_rox_chat_draft'), null, 'Draft should be cleared');
const clearedMsgs = JSON.parse(mockLocalStorage.getItem('ezone_rox_chat_messages'));
assert.strictEqual(clearedMsgs.length, 1, 'Only clean greeting should remain');
console.log('✅ TEST 6 PASSED: Clear Chat completely wiped state and restored single greeting.');

console.log('\n🎉 ALL STATE PERSISTENCE TESTS PASSED SUCCESSFULLY! 🎉\n');
