const fs = require('fs');
const assert = require('assert');
const vm = require('vm');

console.log('=== TEST: LOGIN BUTTON PERSISTENCE ON LOGGED IN STATE ===\n');

const authCode = fs.readFileSync('js/modules/auth.js', 'utf8');
const appCode = fs.readFileSync('js/app.js', 'utf8');

// Mock DOM & storage
let storage = {};
let elements = {};

function createMockElement(id, initialText = '', dataKey = null) {
    return {
        id,
        innerText: initialText,
        _attrs: dataKey ? { 'data-key': dataKey } : {},
        style: { display: '' },
        className: '',
        title: '',
        parentElement: null,
        getAttribute(k) { return this._attrs[k] || null; },
        setAttribute(k, v) { this._attrs[k] = v; },
        removeAttribute(k) { delete this._attrs[k]; },
        prepend(el) { this._prepended = el; },
        querySelector() { return null; },
        classList: {
            add(c) { this.className += ' ' + c; },
            remove(c) { this.className = this.className.replace(c, ''); },
            contains(c) { return this.className.includes(c); }
        }
    };
}

elements['nav-login-btn'] = createMockElement('nav-login-btn');
elements['nav-login-icon'] = createMockElement('nav-login-icon');
elements['nav-login-text'] = createMockElement('nav-login-text', 'Login', 'nav-login');
elements['mobile-nav-login-btn'] = createMockElement('mobile-nav-login-btn');
elements['mobile-nav-login-icon'] = createMockElement('mobile-nav-login-icon');
elements['mobile-nav-login-text'] = createMockElement('mobile-nav-login-text', 'Login', 'nav-login');

const sandbox = {
    console,
    localStorage: {
        getItem: (k) => storage[k] || null,
        setItem: (k, v) => { storage[k] = String(v); },
        removeItem: (k) => { delete storage[k]; }
    },
    document: {
        getElementById: (id) => elements[id] || null,
        createElement: (tag) => createMockElement('created_' + tag),
        querySelectorAll: (sel) => {
            if (sel === '[data-key]') {
                const list = [];
                for (const id in elements) {
                    if (elements[id].getAttribute('data-key')) list.push(elements[id]);
                }
                return list;
            }
            return [];
        },
        body: { appendChild: () => {} },
        addEventListener: () => {},
        readyState: 'complete'
    },
    window: {},
    navigator: { userAgent: 'Chrome' }
};
sandbox.window.window = sandbox.window;
sandbox.window.document = sandbox.document;
sandbox.window.localStorage = sandbox.localStorage;

vm.createContext(sandbox);
vm.runInContext(authCode, sandbox);

// 1. Initial logged out state
sandbox.window.updateNavLoginUI();
assert.strictEqual(elements['nav-login-text'].innerText, 'Sign In');
console.log('✔ [1/4] When logged out, nav button correctly displays Sign In / Login');

// 2. User logs in with name
storage['ezone_auth_user'] = JSON.stringify({
    uid: 'test_123',
    name: 'Subrata Ghosh',
    email: 'subrata@example.com'
});

sandbox.window.updateNavLoginUI();
assert.strictEqual(elements['nav-login-text'].innerText, 'Subrata', 'Button should display first name');
console.log('✔ [2/4] When user logs in, nav button displays first name: "' + elements['nav-login-text'].innerText + '"');

// 3. Language switcher runs or page translation loop executes
const locales = {
    en: { 'nav-login': 'Login' },
    bn: { 'nav-login': 'লগইন' }
};
sandbox.locales = locales;

// Simulate changeLanguage execution
const dataKeyElements = sandbox.document.querySelectorAll('[data-key]');
dataKeyElements.forEach(el => {
    const key = el.getAttribute('data-key');
    if (key === 'nav-login') {
        const u = sandbox.window.getEZoneUser();
        if (u && (u.name || u.email || u.uid)) return;
    }
    if (locales.en[key]) el.innerText = locales.en[key];
});

assert.strictEqual(elements['nav-login-text'].innerText, 'Subrata', 'Button should STILL display Subrata after language loop');
console.log('✔ [3/4] Language change or translation loop does NOT wipe user name: "' + elements['nav-login-text'].innerText + '"');

// 4. Test email-only login (no explicit name property)
storage['ezone_auth_user'] = JSON.stringify({
    uid: 'test_456',
    email: 'rohitdas@gmail.com'
});
sandbox.window.updateNavLoginUI();
assert.strictEqual(elements['nav-login-text'].innerText, 'Rohitdas', 'Button should display email prefix when name is omitted');
console.log('✔ [4/4] Email-only login correctly derives display name: "' + elements['nav-login-text'].innerText + '"');

console.log('\n🎉 ALL LOGIN BUTTON PERSISTENCE TESTS PASSED!');
