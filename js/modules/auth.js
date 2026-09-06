// ================================================================
// E-ZONE AUTHENTICATION & USER PROFILE MANAGEMENT MODULE
// ================================================================

(function () {
    const USER_STORAGE_KEY = 'ezone_auth_user';

    function getStoredUser() {
        try {
            const data = localStorage.getItem(USER_STORAGE_KEY);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            return null;
        }
    }

    function saveUser(user) {
        try {
            if (user) {
                localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
            } else {
                localStorage.removeItem(USER_STORAGE_KEY);
            }
        } catch (e) {}
    }

    function getTranslations() {
        const lang = window.currentLang || (localStorage.getItem('ezone_language') || 'bn');
        if (lang === 'bn') {
            return {
                login: "লগইন",
                account: "অ্যাকাউন্ট",
                welcomeBack: "স্বাগতম,",
                logout: "লগআউট",
                loginTitle: "ই-জোন অ্যাকাউন্টে লগইন করুন",
                loginSubtitle: "অর্ডার ট্র্যাকিং, উইশলিস্ট ও স্পেশাল অফার উপভোগ করুন",
                nameLabel: "আপনার নাম",
                phoneLabel: "ফোন নম্বর",
                submitBtn: "লগইন / এগিয়ে যান",
                logoutSuccess: "সফলভাবে লগআউট হয়েছে",
                loginSuccess: "স্বাগতম! আপনি লগইন করেছেন"
            };
        } else if (lang === 'hi') {
            return {
                login: "लॉग इन",
                account: "खाता",
                welcomeBack: "स्वागत है,",
                logout: "लॉग आउट",
                loginTitle: "ई-ज़ोन खाते में लॉग इन करें",
                loginSubtitle: "ऑर्डर ट्रैकिंग, विशलिस्ट और विशेष छूट का लाभ उठाएं",
                nameLabel: "आपका नाम",
                phoneLabel: "फ़ोन नंबर",
                submitBtn: "लॉग इन करें / जारी रखें",
                logoutSuccess: "सफलतापूर्वक लॉग आउट किया गया",
                loginSuccess: "स्वागत है! आप लॉग इन हैं"
            };
        }
        return {
            login: "Login",
            account: "Account",
            welcomeBack: "Welcome back,",
            logout: "Logout",
            loginTitle: "Sign in to E-Zone Account",
            loginSubtitle: "Access order tracking, wishlist & quick checkout",
            nameLabel: "Your Name",
            phoneLabel: "Phone Number",
            submitBtn: "Sign In / Continue",
            logoutSuccess: "Logged out successfully",
            loginSuccess: "Welcome! Successfully signed in"
        };
    }

    function updateNavLoginUI() {
        const user = getStoredUser();
        const t = getTranslations();
        const loginBtnText = document.getElementById('nav-login-text');
        const loginIcon = document.getElementById('nav-login-icon');
        const navLoginBtn = document.getElementById('nav-login-btn');

        if (!loginBtnText) return;

        if (user && user.name) {
            const firstName = user.name.trim().split(' ')[0];
            loginBtnText.innerText = firstName.length > 8 ? firstName.substring(0, 7) + '..' : firstName;
            if (loginIcon) {
                loginIcon.className = "fas fa-user-check text-base mb-0.5 text-emerald-400 transition-transform";
            }
            if (navLoginBtn) {
                navLoginBtn.title = `${user.name} - Click for Account`;
            }
        } else {
            loginBtnText.innerText = t.login;
            if (loginIcon) {
                loginIcon.className = "fas fa-user-circle text-base mb-0.5 text-teal-400 transition-transform";
            }
            if (navLoginBtn) {
                navLoginBtn.title = "Account / Login";
            }
        }
    }

    function createAuthModal() {
        let modal = document.getElementById('ezone-auth-modal');
        if (modal) return modal;

        modal = document.createElement('div');
        modal.id = 'ezone-auth-modal';
        modal.className = 'fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] hidden flex items-center justify-center p-4 transition-all duration-300';
        modal.onclick = function (e) {
            if (e.target === modal) closeAuthModal();
        };

        document.body.appendChild(modal);
        return modal;
    }

    function renderModalContent() {
        const modal = createAuthModal();
        const user = getStoredUser();
        const t = getTranslations();

        if (user) {
            // Logged-in profile view
            modal.innerHTML = `
                <div class="relative max-w-md w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-teal-800/20 p-6 sm:p-7 text-center animate-scale-up" onclick="event.stopPropagation()">
                    <button onclick="closeAuthModal()" class="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 text-gray-700 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm cursor-pointer transition">
                        <i class="fas fa-times"></i>
                    </button>

                    <div class="w-16 h-16 bg-gradient-to-tr from-teal-700 to-emerald-500 rounded-full flex items-center justify-center mx-auto text-white text-2xl font-bold shadow-lg shadow-teal-700/20 mb-3">
                        <i class="fas fa-user"></i>
                    </div>

                    <h3 class="text-xl font-black text-gray-900">${user.name}</h3>
                    <p class="text-xs text-gray-500 mt-1"><i class="fas fa-phone-alt text-teal-600 mr-1"></i> ${user.phone || 'No phone set'}</p>

                    <div class="grid grid-cols-2 gap-3 my-5">
                        <button type="button" onclick="closeAuthModal(); if(typeof openWishlistModal === 'function') openWishlistModal();" class="p-3 bg-slate-50 hover:bg-rose-50 border border-slate-200 hover:border-rose-300 rounded-2xl transition cursor-pointer text-left group">
                            <div class="flex items-center gap-2 text-rose-500 font-bold text-xs mb-1">
                                <i class="fas fa-heart"></i>
                                <span>Wishlist</span>
                            </div>
                            <p class="text-[10px] text-gray-500">Saved items</p>
                        </button>
                        <button type="button" onclick="closeAuthModal(); if(typeof openCartWhatsApp === 'function') openCartWhatsApp();" class="p-3 bg-slate-50 hover:bg-amber-50 border border-slate-200 hover:border-amber-300 rounded-2xl transition cursor-pointer text-left group">
                            <div class="flex items-center gap-2 text-amber-600 font-bold text-xs mb-1">
                                <i class="fas fa-shopping-bag"></i>
                                <span>Cart / Bag</span>
                            </div>
                            <p class="text-[10px] text-gray-500">Checkout</p>
                        </button>
                    </div>

                    <div class="flex flex-col gap-2 pt-2 border-t border-gray-100">
                        <button type="button" onclick="handleLogout()" class="w-full py-2.5 px-4 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer">
                            <i class="fas fa-sign-out-alt"></i>
                            <span>${t.logout}</span>
                        </button>
                    </div>
                </div>
            `;
        } else {
            // Login form view without account type
            modal.innerHTML = `
                <div class="relative max-w-md w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-teal-800/20 p-6 sm:p-7 text-center animate-scale-up" onclick="event.stopPropagation()">
                    <button onclick="closeAuthModal()" class="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 text-gray-700 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm cursor-pointer transition">
                        <i class="fas fa-times"></i>
                    </button>

                    <div class="w-14 h-14 bg-teal-50 border border-teal-200 rounded-2xl flex items-center justify-center mx-auto text-teal-700 text-2xl font-bold mb-3 shadow-inner">
                        <i class="fas fa-bolt text-amber-500"></i>
                    </div>

                    <h3 class="text-lg sm:text-xl font-black text-cyan-950">${t.loginTitle}</h3>
                    <p class="text-xs text-gray-500 mt-1 mb-5">${t.loginSubtitle}</p>

                    <form id="ezone-login-form" onsubmit="handleAuthSubmit(event)" class="space-y-4 text-left">
                        <div>
                            <label class="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">${t.nameLabel}</label>
                            <div class="relative">
                                <i class="fas fa-user absolute left-3.5 top-3 text-gray-400 text-xs"></i>
                                <input type="text" id="auth-name-input" required placeholder="e.g. Subrata Ghosh" class="w-full pl-9 pr-4 py-2.5 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition">
                            </div>
                        </div>

                        <div>
                            <label class="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">${t.phoneLabel}</label>
                            <div class="relative">
                                <i class="fas fa-phone absolute left-3.5 top-3 text-gray-400 text-xs"></i>
                                <input type="tel" id="auth-phone-input" required placeholder="e.g. 98300XXXXX" class="w-full pl-9 pr-4 py-2.5 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition">
                            </div>
                        </div>

                        <button type="submit" class="w-full mt-2 py-3 px-4 bg-gradient-to-r from-teal-700 to-teal-800 hover:from-teal-800 hover:to-teal-900 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-teal-700/30 transition cursor-pointer">
                            <i class="fas fa-sign-in-alt"></i>
                            <span>${t.submitBtn}</span>
                        </button>
                    </form>
                </div>
            `;
        }
    }

    window.openAuthModal = function () {
        renderModalContent();
        const modal = document.getElementById('ezone-auth-modal');
        if (modal) {
            modal.classList.remove('hidden');
            const nameInput = document.getElementById('auth-name-input');
            if (nameInput) setTimeout(() => nameInput.focus(), 100);
        }
    };

    window.closeAuthModal = function () {
        const modal = document.getElementById('ezone-auth-modal');
        if (modal) modal.classList.add('hidden');
    };

    window.handleAuthSubmit = function (e) {
        if (e) e.preventDefault();
        const nameInput = document.getElementById('auth-name-input');
        const phoneInput = document.getElementById('auth-phone-input');

        const name = nameInput ? nameInput.value.trim() : '';
        const phone = phoneInput ? phoneInput.value.trim() : '';

        if (!name) return;

        const user = {
            name: name,
            phone: phone,
            loggedInAt: new Date().toISOString()
        };

        saveUser(user);
        updateNavLoginUI();
        closeAuthModal();

        const t = getTranslations();
        if (typeof showToast === 'function') {
            showToast(`${t.loginSuccess}, ${user.name}!`);
        } else {
            console.log(`Logged in as ${user.name}`);
        }
    };

    window.handleLogout = function () {
        saveUser(null);
        updateNavLoginUI();
        closeAuthModal();
        const t = getTranslations();
        if (typeof showToast === 'function') {
            showToast(t.logoutSuccess);
        }
    };

    window.getEZoneUser = getStoredUser;
    window.updateNavLoginUI = updateNavLoginUI;

    // Initialize on DOMContentLoaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', updateNavLoginUI);
    } else {
        updateNavLoginUI();
    }
})();
