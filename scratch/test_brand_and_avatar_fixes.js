const fs = require('fs');
const vm = require('vm');

console.log('=== TEST SUITE: BRAND UPDATES & ACCOUNT PROFILE PICTURE VERIFICATION ===\n');

// =========================================================================
// TEST 1: BRAND VERIFICATION
// =========================================================================
console.log('--- TEST 1: Product Brands in js/data/products.js ---');
const productsRaw = fs.readFileSync('js/data/products.js', 'utf8')
    .replace(/^(?:const|var|let)\s+originalProducts\s*=\s*/, '')
    .replace(/;\s*$/, '');
const productsList = JSON.parse(productsRaw);

const sconceLamp = productsList.find(p => p.id === 'new-12w-sconce-lamp');
if (!sconceLamp) throw new Error('FAIL: new-12w-sconce-lamp not found in products.js');
console.log(`12 Watt Sconce Wall Lamp brand: "${sconceLamp.brand}"`);
if (sconceLamp.brand !== 'Generic') {
    throw new Error(`FAIL: Expected brand "Generic", got "${sconceLamp.brand}"`);
}
console.log('✅ PASS: 12 Watt Sconce Wall Lamp is correctly Generic in products.js!');

const crystalPanel = productsList.find(p => p.id === 'new-crystal-led-panel');
if (!crystalPanel) throw new Error('FAIL: new-crystal-led-panel not found in products.js');
console.log(`Crystal LED Panel Light brand: "${crystalPanel.brand}"`);
if (crystalPanel.brand !== 'JJ Ultra') {
    throw new Error(`FAIL: Expected brand "JJ Ultra", got "${crystalPanel.brand}"`);
}
console.log('✅ PASS: Crystal LED Panel Light is correctly JJ Ultra in products.js!');

console.log('\n--- TEST 2: Product Brands in DOC-20260821-WA0010.html ---');
const docHtml = fs.readFileSync('DOC-20260821-WA0010.html', 'utf8');

const docSconceMatch = docHtml.match(/\{"id":"new-12w-sconce-lamp"[^}]*?"brand":"([^"]+)"/);
if (!docSconceMatch) throw new Error('FAIL: new-12w-sconce-lamp not found in DOC HTML');
console.log(`DOC HTML 12 Watt Sconce Wall Lamp brand: "${docSconceMatch[1]}"`);
if (docSconceMatch[1] !== 'Generic') {
    throw new Error(`FAIL: Expected "Generic" in DOC HTML, got "${docSconceMatch[1]}"`);
}
console.log('✅ PASS: 12 Watt Sconce Wall Lamp is correctly Generic in DOC HTML!');

const docCrystalMatch = docHtml.match(/\{"id":"new-crystal-led-panel"[^}]*?"brand":"([^"]+)"/);
if (!docCrystalMatch) throw new Error('FAIL: new-crystal-led-panel not found in DOC HTML');
console.log(`DOC HTML Crystal LED Panel Light brand: "${docCrystalMatch[1]}"`);
if (docCrystalMatch[1] !== 'JJ Ultra') {
    throw new Error(`FAIL: Expected "JJ Ultra" in DOC HTML, got "${docCrystalMatch[1]}"`);
}
console.log('✅ PASS: Crystal LED Panel Light is correctly JJ Ultra in DOC HTML!');

// =========================================================================
// TEST 3: ACCOUNT PROFILE PICTURE VERIFICATION (login.html & auth.js)
// =========================================================================
console.log('\n--- TEST 3: Account Profile Picture in login.html ---');

// Mock DOM & storage for login.html
const mockLocalStorage = {
    _data: {},
    getItem(k) { return this._data[k] || null; },
    setItem(k, v) { this._data[k] = String(v); },
    removeItem(k) { delete this._data[k]; },
    clear() { this._data = {}; }
};

const domElements = {
    'auth-account-card': { classList: { classes: new Set(['hidden']), add(c) { this.classes.add(c); }, remove(c) { this.classes.delete(c); }, contains(c) { return this.classes.has(c); } } },
    'auth-form-card': { classList: { classes: new Set(), add(c) { this.classes.add(c); }, remove(c) { this.classes.delete(c); }, contains(c) { return this.classes.has(c); } } },
    'account-user-name': { innerText: '' },
    'account-user-email': { innerText: '' },
    'account-user-phone': { classList: { classes: new Set(), add(c) { this.classes.add(c); }, remove(c) { this.classes.delete(c); } } },
    'account-phone-val': { innerText: '' },
    'account-avatar-img': { 
        src: '', 
        referrerPolicy: '', 
        classList: { classes: new Set(['hidden']), add(c) { this.classes.add(c); }, remove(c) { this.classes.delete(c); }, contains(c) { return this.classes.has(c); } } 
    },
    'account-avatar-initials': { 
        innerText: '', 
        classList: { classes: new Set(), add(c) { this.classes.add(c); }, remove(c) { this.classes.delete(c); }, contains(c) { return this.classes.has(c); } } 
    },
    'account-provider-badge': { innerHTML: '' },
    'ezone-global-toast': { innerHTML: '', style: {} }
};

const loginHtml = fs.readFileSync('login.html', 'utf8');
const loginScriptMatches = loginHtml.match(/<script[\s\S]*?>([\s\S]*?)<\/script>/gi);
let loginInlineScript = '';
for (const sm of loginScriptMatches) {
    if (sm.includes('function checkAuthState') && sm.includes('getAccountAvatarUrl')) {
        loginInlineScript = sm.replace(/<script[\s\S]*?>/i, '').replace(/<\/script>/i, '');
        break;
    }
}
if (!loginInlineScript) throw new Error('FAIL: login.html inline script not found');

const loginSandbox = {
    console,
    localStorage: mockLocalStorage,
    document: {
        getElementById(id) { return domElements[id] || null; },
        querySelector() { return null; },
        querySelectorAll() { return []; },
        addEventListener() {}
    },
    window: {
        localStorage: mockLocalStorage,
        innerWidth: 1024,
        location: { search: '', replace() {} }
    },
    clearTimeout() {},
    setTimeout(cb) { cb(); }
};
loginSandbox.window.window = loginSandbox.window;
vm.createContext(loginSandbox);
vm.runInContext(loginInlineScript, loginSandbox);

// Case A: User logged in with email: rohit7738@gmail.com (no existing avatar URL)
console.log('Case A: Email Login (rohit7738@gmail.com with NO prior photoURL)');
const emailUser = {
    uid: 'user_123',
    name: 'Rohit Das',
    email: 'rohit7738@gmail.com',
    provider: 'email'
};
mockLocalStorage.setItem('ezone_auth_user', JSON.stringify(emailUser));

vm.runInContext(`checkAuthState();`, loginSandbox);

const imgEl = domElements['account-avatar-img'];
console.log('Account avatar image src:', imgEl.src);
console.log('Account avatar referrerpolicy:', imgEl.referrerPolicy);
console.log('Account avatar is hidden?', imgEl.classList.contains('hidden'));
console.log('Account initials is hidden?', domElements['account-avatar-initials'].classList.contains('hidden'));

if (imgEl.classList.contains('hidden')) {
    throw new Error('FAIL: Account avatar image is still hidden!');
}
if (!imgEl.src || !imgEl.src.includes('rohit7738') && !imgEl.src.includes('RD') && !imgEl.src.includes('ui-avatars')) {
    throw new Error('FAIL: Avatar image src was not set with a valid email avatar URL!');
}
if (imgEl.referrerPolicy !== 'no-referrer') {
    throw new Error('FAIL: Avatar image missing referrerpolicy="no-referrer"!');
}

// Test image fallback trigger (onerror)
console.log('Testing onerror fallback behavior...');
imgEl.onerror();
console.log('After error fallback src:', imgEl.src.substring(0, 50) + '...');
if (!imgEl.src.startsWith('data:image/svg+xml')) {
    throw new Error('FAIL: Onerror fallback did not provide inline SVG data URI!');
}
console.log('✅ PASS: Email login generates valid avatar and falls back gracefully to SVG!');

// Case B: User logged in with Google photoURL
console.log('\nCase B: Google OAuth Login (with lh3.googleusercontent.com photo)');
const googleUser = {
    uid: 'google_456',
    name: 'Rohit Google',
    email: 'rohit@example.com',
    avatar: 'https://lh3.googleusercontent.com/a/ACg8ocISamplePhoto=s96-c',
    provider: 'google'
};
mockLocalStorage.setItem('ezone_auth_user', JSON.stringify(googleUser));

vm.runInContext(`checkAuthState();`, loginSandbox);
console.log('Google avatar image src:', imgEl.src);
if (imgEl.src !== googleUser.avatar) {
    throw new Error('FAIL: Expected Google photoURL to be preserved!');
}
if (imgEl.referrerPolicy !== 'no-referrer') {
    throw new Error('FAIL: Missing referrerpolicy="no-referrer" for Google image!');
}
console.log('✅ PASS: Google photoURL displayed with no-referrer policy!');

// =========================================================================
// TEST 4: AUTH.JS MODAL & NAVBAR AVATAR
// =========================================================================
console.log('\n--- TEST 4: Global Auth Module (js/modules/auth.js) ---');
const authJs = fs.readFileSync('js/modules/auth.js', 'utf8');

let createdNavAvatar = null;
let createdModalHtml = '';

const authSandbox = {
    console,
    localStorage: mockLocalStorage,
    document: {
        getElementById(id) { 
            if (id === 'nav-login-avatar') return createdNavAvatar;
            if (id === 'nav-login-btn') return {
                prepend(el) { createdNavAvatar = el; }
            };
            if (id === 'nav-login-icon') return { className: '' };
            if (id === 'nav-login-text') return { innerText: '' };
            if (id === 'mobile-nav-login-text') return { innerText: '' };
            if (id === 'ezone-auth-modal') return {
                innerHTML: '',
                set innerHTML(val) { createdModalHtml = val; },
                get innerHTML() { return createdModalHtml; },
                classList: { add() {}, remove() {} }
            };
            return null;
        },
        createElement(tag) {
            return {
                tagName: tag.toUpperCase(),
                id: '',
                className: '',
                src: '',
                referrerPolicy: '',
                style: {},
                classList: { add() {}, remove() {} },
                setAttribute() {}
            };
        },
        body: { appendChild() {} },
        addEventListener() {},
        readyState: 'complete'
    },
    window: {
        localStorage: mockLocalStorage,
        innerWidth: 1024,
        currentLang: 'en'
    },
    navigator: { userAgent: 'Mozilla/5.0 Chrome' }
};
authSandbox.window.window = authSandbox.window;
vm.createContext(authSandbox);
vm.runInContext(authJs, authSandbox);

// Check window exports
console.log('window.getAccountAvatarUrl available?', typeof authSandbox.window.getAccountAvatarUrl === 'function');
console.log('window.getSvgAvatarDataUrl available?', typeof authSandbox.window.getSvgAvatarDataUrl === 'function');

if (typeof authSandbox.window.getAccountAvatarUrl !== 'function') {
    throw new Error('FAIL: getAccountAvatarUrl not exported on window!');
}

// Render navbar login UI for email user
mockLocalStorage.setItem('ezone_auth_user', JSON.stringify({
    uid: 'user_789',
    name: 'Priya Sharma',
    email: 'priya.sharma@gmail.com',
    provider: 'email'
}));

authSandbox.window.updateNavLoginUI();
if (!createdNavAvatar) throw new Error('FAIL: nav-login-avatar was not created in navbar!');
console.log('Navbar avatar created src:', createdNavAvatar.src);
console.log('Navbar avatar referrerpolicy:', createdNavAvatar.referrerPolicy);

if (createdNavAvatar.referrerPolicy !== 'no-referrer') {
    throw new Error('FAIL: Navbar avatar missing referrerpolicy="no-referrer"!');
}
if (!createdNavAvatar.src.includes('PS') && !createdNavAvatar.src.includes('ui-avatars')) {
    throw new Error('FAIL: Navbar avatar src is not set with email avatar!');
}
console.log('✅ PASS: Navbar avatar rendered correctly for email login!');

// Render account modal
authSandbox.window.openAuthModal();
console.log('Modal HTML contains avatar img?', createdModalHtml.includes('account-avatar') || createdModalHtml.includes('referrerpolicy="no-referrer"'));
console.log('Modal HTML contains user name?', createdModalHtml.includes('Priya Sharma'));

if (!createdModalHtml.includes('referrerpolicy="no-referrer"')) {
    throw new Error('FAIL: Account modal image missing referrerpolicy="no-referrer"!');
}
if (!createdModalHtml.includes('Priya Sharma')) {
    throw new Error('FAIL: Account modal missing member name!');
}
console.log('✅ PASS: Global auth modal displays profile picture for the logged in email!');

console.log('\n======================================================');
console.log('🎉 ALL BRAND AND AVATAR TESTS PASSED 100% SUCCESSFULLY!');
console.log('======================================================');
