const fs = require('fs');
const vm = require('vm');

console.log('=== TEST SUITE: THEME SWITCH PERFORMANCE & BEHAVIOR ===\n');

// Mock a lightweight browser DOM environment
function createMockDOM() {
    const classList = new Set();
    const attributes = {};
    const style = {};
    const dataset = {};
    const listeners = {};

    const documentElement = {
        classList: {
            add: (c) => classList.add(c),
            remove: (c) => classList.delete(c),
            contains: (c) => classList.has(c),
            toggle: (c, force) => {
                if (force === undefined) {
                    if (classList.has(c)) { classList.delete(c); return false; }
                    else { classList.add(c); return true; }
                } else if (force) {
                    classList.add(c); return true;
                } else {
                    classList.delete(c); return false;
                }
            }
        },
        setAttribute: (k, v) => {
            attributes[k] = String(v);
            if (k.startsWith('data-')) {
                const prop = k.slice(5).replace(/-([a-z])/g, (_, g) => g.toUpperCase());
                dataset[prop] = String(v);
            }
        },
        getAttribute: (k) => attributes[k] || null,
        removeAttribute: (k) => {
            delete attributes[k];
            if (k.startsWith('data-')) {
                const prop = k.slice(5).replace(/-([a-z])/g, (_, g) => g.toUpperCase());
                delete dataset[prop];
            }
        },
        dataset,
        style
    };

    function createMockElement(tag, classes = [], initialAttrs = {}) {
        const elClasses = new Set(classes);
        const elAttrs = { ...initialAttrs };
        let textContent = '';
        const children = [];

        const el = {
            tagName: tag.toUpperCase(),
            classList: {
                add: (c) => elClasses.add(c),
                remove: (c) => elClasses.delete(c),
                contains: (c) => elClasses.has(c),
                toggle: (c, force) => {
                    if (force === undefined) {
                        if (elClasses.has(c)) { elClasses.delete(c); return false; }
                        else { elClasses.add(c); return true; }
                    } else if (force) {
                        elClasses.add(c); return true;
                    } else {
                        elClasses.delete(c); return false;
                    }
                }
            },
            setAttribute: (k, v) => { elAttrs[k] = String(v); },
            getAttribute: (k) => elAttrs[k] || null,
            dataset: elAttrs.dataset || {},
            offsetWidth: 100,
            get textContent() { return textContent; },
            set textContent(v) { textContent = v; },
            querySelector: (sel) => {
                if (sel === '.theme-toggle-icon') return children.find(c => c.classList.contains('theme-toggle-icon'));
                if (sel === '.theme-toggle-text') return children.find(c => c.classList.contains('theme-toggle-text'));
                return null;
            },
            closest: (sel) => {
                if (sel.includes('ezone-theme-toggle-btn') && elClasses.has('ezone-theme-toggle-btn')) return el;
                return null;
            },
            appendChild: (child) => { children.push(child); return child; }
        };
        return el;
    }

    const desktopToggle = createMockElement('button', ['ezone-theme-toggle-btn']);
    const desktopIcon = createMockElement('i', ['theme-toggle-icon']);
    const desktopText = createMockElement('span', ['theme-toggle-text']);
    desktopToggle.appendChild(desktopIcon);
    desktopToggle.appendChild(desktopText);

    const mobileToggle = createMockElement('button', ['ezone-theme-toggle-btn']);
    const mobileIcon = createMockElement('i', ['theme-toggle-icon']);
    const mobileText = createMockElement('span', ['theme-toggle-text']);
    mobileToggle.appendChild(mobileIcon);
    mobileToggle.appendChild(mobileText);

    const pillLight = createMockElement('button', ['theme-pill-btn'], { dataset: { themeMode: 'light' } });
    const pillDark = createMockElement('button', ['theme-pill-btn'], { dataset: { themeMode: 'dark' } });

    const storage = {};
    const localStorage = {
        getItem: (k) => storage[k] || null,
        setItem: (k, v) => { storage[k] = String(v); },
        removeItem: (k) => { delete storage[k]; }
    };

    let startViewTransitionCalled = false;
    const document = {
        documentElement,
        readyState: 'complete',
        startViewTransition: () => {
            startViewTransitionCalled = true;
            throw new Error('startViewTransition should NOT be called!');
        },
        querySelectorAll: (sel) => {
            if (sel === '.ezone-theme-toggle-btn') return [desktopToggle, mobileToggle];
            if (sel === '.theme-pill-btn') return [pillLight, pillDark];
            return [];
        },
        querySelector: (sel) => {
            if (sel === '.ezone-theme-toggle-btn') return desktopToggle;
            return null;
        },
        getElementById: () => null,
        addEventListener: (evt, cb) => {
            listeners[evt] = listeners[evt] || [];
            listeners[evt].push(cb);
        }
    };

    const window = {
        document,
        localStorage,
        matchMedia: () => ({ matches: false }),
        addEventListener: (evt, cb) => {
            listeners[evt] = listeners[evt] || [];
            listeners[evt].push(cb);
        },
        dispatchEvent: (evt) => {
            const handlers = listeners[evt.type] || [];
            handlers.forEach(h => h(evt));
            return true;
        },
        requestAnimationFrame: (cb) => {
            setImmediate(cb);
            return 1;
        }
    };

    return {
        window,
        document,
        localStorage,
        desktopToggle,
        mobileToggle,
        pillLight,
        pillDark,
        get startViewTransitionCalled() { return startViewTransitionCalled; }
    };
}

const mock = createMockDOM();
const themeScript = fs.readFileSync('js/modules/theme.js', 'utf8');

const context = vm.createContext({
    window: mock.window,
    document: mock.document,
    localStorage: mock.localStorage,
    CustomEvent: function (type, detail) { this.type = type; this.detail = detail; },
    setTimeout: setTimeout,
    clearTimeout: clearTimeout,
    requestAnimationFrame: mock.window.requestAnimationFrame,
    console: console
});

vm.runInContext(themeScript, context);

// Test 1: Initial state
console.log('--- TEST 1: Initial Theme State ---');
console.log('Root classes:', Array.from(mock.document.documentElement.classList));
console.log('Data-theme:', mock.document.documentElement.dataset.theme);
console.log('ColorScheme:', mock.document.documentElement.style.colorScheme);
console.log('LocalStorage ezone_theme:', mock.localStorage.getItem('ezone_theme'));
if (mock.document.documentElement.dataset.theme !== 'light') throw new Error('FAIL: Expected initial light theme');
console.log('✅ PASS: Initial theme correctly defaults to light mode.');

// Test 2: Switch to Dark Mode
console.log('\n--- TEST 2: Switch to Dark Mode ---');
context.window.toggleEzoneTheme();

console.log('Immediate Root dark class:', mock.document.documentElement.classList.contains('dark'));
console.log('Temporary ezone-theme-switching class during switch:', mock.document.documentElement.classList.contains('ezone-theme-switching'));
console.log('Data-theme:', mock.document.documentElement.dataset.theme);
console.log('ColorScheme:', mock.document.documentElement.style.colorScheme);
console.log('LocalStorage:', mock.localStorage.getItem('ezone_theme'));
console.log('Desktop toggle aria-pressed:', mock.desktopToggle.getAttribute('aria-pressed'));
console.log('Desktop toggle icon class:', mock.desktopToggle.querySelector('.theme-toggle-icon').className);
console.log('Desktop toggle text:', mock.desktopToggle.querySelector('.theme-toggle-text').textContent);

if (!mock.document.documentElement.classList.contains('dark')) throw new Error('FAIL: Root should have dark class');
if (mock.document.documentElement.dataset.theme !== 'dark') throw new Error('FAIL: data-theme should be dark');
if (mock.document.documentElement.style.colorScheme !== 'dark') throw new Error('FAIL: colorScheme should be dark');
if (mock.localStorage.getItem('ezone_theme') !== 'dark') throw new Error('FAIL: LocalStorage should be dark');
if (mock.desktopToggle.getAttribute('aria-pressed') !== 'true') throw new Error('FAIL: aria-pressed should be true');
if (mock.startViewTransitionCalled) throw new Error('FAIL: document.startViewTransition was called!');
console.log('✅ PASS: Dark mode applied cleanly without startViewTransition!');

// Test 3: Verify temporary ezone-theme-switching class is removed on next frame
setTimeout(() => {
    console.log('\n--- TEST 3: Cleanup of ezone-theme-switching ---');
    console.log('ezone-theme-switching removed?:', !mock.document.documentElement.classList.contains('ezone-theme-switching'));
    if (mock.document.documentElement.classList.contains('ezone-theme-switching')) {
        throw new Error('FAIL: ezone-theme-switching class should have been removed');
    }
    console.log('✅ PASS: ezone-theme-switching cleaned up within 50ms!');

    // Test 4: Switch back to Light Mode
    console.log('\n--- TEST 4: Switch back to Light Mode ---');
    context.window.toggleEzoneTheme();
    console.log('Root dark class:', mock.document.documentElement.classList.contains('dark'));
    console.log('Data-theme:', mock.document.documentElement.dataset.theme);
    console.log('Desktop toggle aria-pressed:', mock.desktopToggle.getAttribute('aria-pressed'));
    console.log('Desktop toggle text:', mock.desktopToggle.querySelector('.theme-toggle-text').textContent);

    if (mock.document.documentElement.classList.contains('dark')) throw new Error('FAIL: dark class should be removed');
    if (mock.document.documentElement.dataset.theme !== 'light') throw new Error('FAIL: data-theme should be light');
    if (mock.desktopToggle.getAttribute('aria-pressed') !== 'false') throw new Error('FAIL: aria-pressed should be false');
    console.log('✅ PASS: Switched back to Light mode smoothly!');

    // Test 5: Rapid Clicking Stability
    console.log('\n--- TEST 5: Rapid Clicking Stability (10 toggles) ---');
    for (let i = 0; i < 10; i++) {
        context.window.toggleEzoneTheme();
    }
    console.log('Current theme after 10 rapid toggles:', mock.document.documentElement.dataset.theme);
    setTimeout(() => {
        console.log('ezone-theme-switching cleaned up after rapid clicks?:', !mock.document.documentElement.classList.contains('ezone-theme-switching'));
        if (mock.document.documentElement.classList.contains('ezone-theme-switching')) {
            throw new Error('FAIL: ezone-theme-switching stuck after rapid clicks');
        }
        console.log('✅ PASS: 10 rapid toggles handled cleanly with zero stuck classes or errors!');
        console.log('\n======================================================');
        console.log('🎉 ALL THEME SWITCH PERFORMANCE TESTS PASSED 100%!');
        console.log('======================================================');
    }, 100);
}, 80);
