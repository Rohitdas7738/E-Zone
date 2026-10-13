const fs = require('fs');
const assert = require('assert');

// Simple DOM Mock
class Element {
  constructor(tag, id = '', className = '') {
    this.tagName = tag.toUpperCase();
    this.id = id;
    this.className = className;
    this.classList = {
      _classes: new Set(className ? className.split(/\s+/) : []),
      add: (c) => this.classList._classes.add(c),
      remove: (c) => this.classList._classes.delete(c),
      contains: (c) => this.classList._classes.has(c)
    };
    this.children = [];
    this.innerHTML = '';
    this.value = '';
    this.listeners = {};
    this.style = {};
    this.focus = () => {};
  }
  addEventListener(event, fn) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(fn);
  }
  dispatchEvent(event) {
    if (this.listeners[event.type]) {
      this.listeners[event.type].forEach(fn => fn(event));
    }
  }
  appendChild(el) {
    this.children.push(el);
  }
  querySelector() { return null; }
  querySelectorAll() { return []; }
  getAttribute(attr) { return this[attr] || null; }
  setAttribute(attr, val) { this[attr] = val; }
}

const elements = {
  'roxx-ai-widget': new Element('div', 'roxx-ai-widget', 'roxx-pill-mode'),
  'roxx-ai-chatbox': new Element('div', 'roxx-ai-chatbox', 'roxx-chat-box'),
  'roxx-chat-msg-container': new Element('div', 'roxx-chat-msg-container', 'roxx-chat-messages'),
  'roxx-chat-suggestions': new Element('div', 'roxx-chat-suggestions', 'roxx-chat-suggestions'),
  'roxx-chat-input-field': new Element('input', 'roxx-chat-input-field', 'roxx-chat-input'),
  'roxx-chat-send-btn': new Element('button', 'roxx-chat-send-btn', 'roxx-chat-send-btn'),
  'roxx-chat-mic-btn': new Element('button', 'roxx-chat-mic-btn', 'roxx-chat-mic-btn'),
  'roxx-lang-toggle-btn': new Element('button', 'roxx-lang-toggle-btn'),
  'roxx-current-lang-pill': new Element('span', 'roxx-current-lang-pill'),
  'roxx-sound-toggle-btn': new Element('button', 'roxx-sound-toggle-btn'),
  'roxx-sound-icon': new Element('i', 'roxx-sound-icon'),
  'roxx-header-status-text': new Element('span', 'roxx-header-status-text')
};

const storage = {};
global.localStorage = {
  getItem: (k) => storage[k] || null,
  setItem: (k, v) => { storage[k] = String(v); },
  removeItem: (k) => { delete storage[k]; }
};

global.document = {
  getElementById: (id) => elements[id] || null,
  createElement: (tag) => new Element(tag),
  body: new Element('body'),
  addEventListener: () => {}
};

global.window = {
  location: { pathname: '/index.html' },
  localStorage: global.localStorage,
  addEventListener: () => {},
  innerWidth: 1200,
  requestAnimationFrame: (cb) => cb()
};

// Evaluate rox-splash.js
const vm = require('vm');
const roxJs = fs.readFileSync('js/modules/rox-splash.js', 'utf8');
vm.runInThisContext(roxJs);

console.log('--- TESTING RUNTIME ROX AI BEHAVIOR ---');

// 1. Initial State
assert(typeof window.toggleRoxxChat === 'function', 'toggleRoxxChat is not defined');
assert(typeof window.handleRoxxChipClick === 'function', 'handleRoxxChipClick is not defined');
assert(typeof window.handleRoxxSubmit === 'function', 'handleRoxxSubmit is not defined');
assert(typeof window.clearRoxxChat === 'function', 'clearRoxxChat is not defined');

// 2. Open Chatbox
window.toggleRoxxChat(true);
const widget = elements['roxx-ai-widget'];
const chatbox = elements['roxx-ai-chatbox'];
assert(widget.classList.contains('roxx-expanded-mode'), 'Widget did not expand');
console.log('✔ Chatbox opened into expanded mode successfully');

// 3. Initial Hero Card Rendered
const msgContainer = elements['roxx-chat-msg-container'];
assert(msgContainer.children.length > 0, 'No messages in msgContainer');
assert(msgContainer.children[0].innerHTML.includes('roxx-welcome-hero-card'), 'Welcome Hero Card not rendered in message container');
assert(msgContainer.children[0].innerHTML.includes('images/rox-ai-robot.jpg'), 'Robot asset not rendered in hero card');
console.log('✔ Welcome Hero Card rendered with 3D robot artwork');

// 4. Test Typing Hide Suggestions
const input = elements['roxx-chat-input-field'];
assert(!chatbox.classList.contains('roxx-typing-active'), 'Should not have roxx-typing-active initially');

// Simulate user typing "ceiling fan"
input.value = 'ceiling fan';
input.dispatchEvent({ type: 'input' });

assert(chatbox.classList.contains('roxx-typing-active'), 'Chatbox missing roxx-typing-active after typing');
console.log('✔ Typing in input field activates roxx-typing-active to smoothly collapse suggestions');

// Clear input
input.value = '';
input.dispatchEvent({ type: 'input' });
assert(!chatbox.classList.contains('roxx-typing-active'), 'Chatbox still has roxx-typing-active after input cleared');
console.log('✔ Clearing input field removes roxx-typing-active to smoothly reveal suggestions');

// 5. Test Clear Chat
window.clearRoxxChat();
assert(msgContainer.children.length > 0 && msgContainer.children[0].innerHTML.includes('roxx-welcome-hero-card'), 'Welcome Hero Card re-initialized on clear chat');
console.log('✔ Clear chat successfully re-initializes Welcome Hero Card');

// 6. Test Close / Minimize Chatbox
window.toggleRoxxChat(false);
assert(!widget.classList.contains('roxx-expanded-mode'), 'Widget still expanded after minimize');
assert(widget.classList.contains('roxx-pill-mode'), 'Widget did not return to pill mode');
console.log('✔ Minimize/close chatbox returns widget to pill mode successfully');

console.log('\n--- ALL RUNTIME TESTS PASSED ---');
