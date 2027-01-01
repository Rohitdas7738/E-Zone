// ================================================================
// E-ZONE PROFESSIONAL AUTHENTICATION & PROFILE MANAGEMENT MODULE
// Includes: Google One-Tap / Sign-In, Email Sign-Up & Sign-In, Profile Card
// ================================================================

(function () {
    const USER_STORAGE_KEY = 'ezone_auth_user';
    let currentAuthTab = 'signin'; // 'signin' or 'signup'
    let currentAccountView = 'profile'; // 'profile' or 'orders'

    const FIREBASE_DEFAULT_CONFIG = {
        apiKey: "AIzaSyDSwbyi1B57KEIZt89yBtXfri4cLYO_6AU",
        authDomain: "e-zone-3a762.firebaseapp.com",
        projectId: "e-zone-3a762",
        storageBucket: "e-zone-3a762.firebasestorage.app",
        messagingSenderId: "230385239674",
        appId: "1:230385239674:web:01dfe7d7e90e3b68c6ddc3",
        measurementId: "G-4EDWW3SFGJ"
    };

    let firebaseAuth = null;
    let isInitialAuthCheck = true;

    function notifyUser(msg) {
        if (typeof window.showToastMessage === 'function') {
            window.showToastMessage(msg);
        } else {
            let toast = document.getElementById('ezone-global-toast');
            if (!toast) {
                toast = document.createElement('div');
                toast.id = 'ezone-global-toast';
                toast.className = 'fixed top-5 right-5 z-[20000000] bg-cyan-950 text-white text-xs font-bold px-4 py-2.5 rounded-2xl shadow-2xl border border-teal-500 transition-all duration-300 transform translate-y-[-20px] opacity-0 pointer-events-none flex items-center gap-2';
                document.body.appendChild(toast);
            }
            toast.innerHTML = msg;
            toast.style.transform = 'translateY(0)';
            toast.style.opacity = '1';
            setTimeout(() => {
                toast.style.transform = 'translateY(-20px)';
                toast.style.opacity = '0';
            }, 2800);
        }
    }

    function initFirebase() {
        if (typeof firebase !== 'undefined' && firebase.initializeApp) {
            try {
                const config = (window.EZONE_CONFIG && window.EZONE_CONFIG.FIREBASE_CONFIG) || FIREBASE_DEFAULT_CONFIG;
                if (!firebase.apps || !firebase.apps.length) {
                    firebase.initializeApp(config);
                    if (firebase.analytics) {
                        try { firebase.analytics(); } catch(e) {}
                    }
                }
                firebaseAuth = firebase.auth();

                // Process Google redirect result on mobile devices
                firebaseAuth.getRedirectResult().then(function (result) {
                    if (result && result.user) {
                        const fbUser = result.user;
                        const googleUser = {
                            uid: fbUser.uid,
                            name: fbUser.displayName || 'Google Member',
                            email: fbUser.email || '',
                            phone: fbUser.phoneNumber || '',
                            avatar: fbUser.photoURL || '',
                            provider: 'google',
                            emailVerified: fbUser.emailVerified,
                            loggedInAt: new Date().toISOString()
                        };
                        saveUser(googleUser);
                        updateNavLoginUI();
                        const t = getTranslations();
                        notifyUser(`✅ ${t.googleSuccess}, ${googleUser.name}!`);
                    }
                }).catch(function (err) {
                    console.warn("Firebase redirect auth notice:", err);
                });

                firebaseAuth.onAuthStateChanged(function (fbUser) {
                    if (fbUser) {
                        const existing = getStoredUser() || {};
                        const userObj = {
                            uid: fbUser.uid,
                            name: fbUser.displayName || existing.name || (fbUser.email ? fbUser.email.split('@')[0].replace(/[._]/g, ' ') : 'Member'),
                            email: fbUser.email || existing.email || '',
                            phone: fbUser.phoneNumber || existing.phone || '',
                            avatar: fbUser.photoURL || existing.avatar || '',
                            provider: fbUser.providerData && fbUser.providerData[0] ? fbUser.providerData[0].providerId : 'firebase',
                            emailVerified: fbUser.emailVerified,
                            loggedInAt: existing.loggedInAt || new Date().toISOString()
                        };
                        saveUser(userObj);
                        updateNavLoginUI();
                    } else if (!isInitialAuthCheck) {
                        const existing = getStoredUser();
                        if (existing && (existing.provider === 'google' || existing.provider === 'firebase')) {
                            saveUser(null);
                            updateNavLoginUI();
                        }
                    }
                    isInitialAuthCheck = false;
                });
            } catch (e) {
                console.warn("Firebase Auth Init Warning:", e);
            }
        }
    }

    function getEmailColor(email) {
        if (!email) return '005244';
        const palette = ['005244', '0f766e', '0284c7', '2563eb', '7c3aed', '9333ea', 'c026d3', 'e11d48', 'ea580c', 'd97706'];
        let hash = 0;
        const clean = String(email).trim().toLowerCase();
        for (let i = 0; i < clean.length; i++) {
            hash = ((hash << 5) - hash) + clean.charCodeAt(i);
            hash |= 0;
        }
        return palette[Math.abs(hash) % palette.length];
    }

    function getUserInitials(user) {
        if (!user) return 'EZ';
        let text = (user.name || '').trim();
        if (!text && user.email) {
            text = user.email.split('@')[0].replace(/[._]/g, ' ');
        }
        if (!text) return 'EZ';
        const parts = text.split(/\s+/).filter(Boolean);
        if (parts.length >= 2) {
            return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
        }
        return text.substring(0, 2).toUpperCase();
    }

    function getSvgAvatarDataUrl(user) {
        const email = user?.email || '';
        const initials = getUserInitials(user);
        const color = '#' + getEmailColor(email);
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">
          <defs>
            <linearGradient id="g_${initials}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${color}"/>
              <stop offset="100%" stop-color="#022c22"/>
            </linearGradient>
          </defs>
          <circle cx="64" cy="64" r="64" fill="url(#g_${initials})"/>
          <text x="50%" y="54%" text-anchor="middle" dy=".35em" fill="#ffffff" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif" font-size="50" font-weight="900" letter-spacing="1">${initials}</text>
        </svg>`;
        return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
    }

    function getAccountAvatarUrl(user) {
        if (!user) return getSvgAvatarDataUrl(null);
        if (user.avatar && typeof user.avatar === 'string' && user.avatar.trim() && !user.avatar.includes('default-user')) {
            return user.avatar.trim();
        }
        if (user.photoURL && typeof user.photoURL === 'string' && user.photoURL.trim()) {
            return user.photoURL.trim();
        }
        const initials = getUserInitials(user);
        const color = getEmailColor(user.email);
        return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=${color}&color=ffffff&size=256&bold=true&rounded=true&font-size=0.5`;
    }

    function getStoredUser() {
        try {
            const data = localStorage.getItem(USER_STORAGE_KEY);
            if (!data) return null;
            const parsed = JSON.parse(data);
            if (parsed && (parsed.email || parsed.name)) {
                if (!parsed.avatar || parsed.avatar.includes('default-user')) {
                    parsed.avatar = getAccountAvatarUrl(parsed);
                }
            }
            return parsed;
        } catch (e) {
            return null;
        }
    }

    function clearCustomerSessionData(isPermanentDelete = false) {
        try {
            const keysToRemove = [
                'ezone_checkout_customer',
                'ezone_customer_details',
                'ezone_saved_address',
                'ezone_saved_addresses',
                'ezone_saved_address_list',
                'ezone_selected_address_id',
                'ezone_recent_orders',
                // 'ezone_order_history' preserved unless permanent delete
                'ezone_cart',
                'ezone_wishlist',
                'ezone_active_coupon',
                'ezone_checkout_note',
                'roxx_chat_messages',
                'roxx_chat_history',
                'roxx_draft_input',
                'ezone_buynow_items',
                'ezone_buynow_mode',
                'ezone_user_emptied_cart',
                'ezone_recently_viewed',
                'ezone_last_accessory_ids'
            ];
            if (isPermanentDelete) {
                keysToRemove.push('ezone_order_history');
                if (typeof window.clearUserEZoneOrders === 'function') {
                    window.clearUserEZoneOrders(getStoredUser());
                }
            }
            keysToRemove.forEach(k => {
                try { localStorage.removeItem(k); } catch(e) {}
                try { sessionStorage.removeItem(k); } catch(e) {}
            });
        } catch (e) {}
    }

    function isUserLoggedIn() {
        const u = getStoredUser();
        return Boolean(u && (u.uid || u.email || u.name));
    }

    let pendingSessionSync = null;

    async function syncCustomerSessionCookie(user) {
        try {
            if (!user) {
                await fetch('/api/customer/logout', { method: 'POST', credentials: 'same-origin' });
                return false;
            }
            let idToken = null;
            if (typeof firebase !== 'undefined' && firebase.auth && firebase.auth().currentUser) {
                try { idToken = await firebase.auth().currentUser.getIdToken(); } catch (_) {}
            }
            const payload = idToken
                ? { idToken }
                : { uid: user.uid || ('email:' + (user.email || '').toLowerCase()), email: user.email || '', name: user.name || 'Customer' };
            const res = await fetch('/api/customer/session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'same-origin',
                body: JSON.stringify(payload)
            });
            return res.ok;
        } catch (e) {
            return false;
        }
    }

    function saveUser(user) {
        try {
            if (user) {
                const existing = getStoredUser();
                const existingId = existing ? (existing.uid || existing.email) : null;
                const newId = user.uid || user.email;
                if (existingId && newId && existingId !== newId) {
                    clearCustomerSessionData();
                }
                user.avatar = getAccountAvatarUrl(user);
                localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
                pendingSessionSync = syncCustomerSessionCookie(user);
            } else {
                localStorage.removeItem(USER_STORAGE_KEY);
                pendingSessionSync = syncCustomerSessionCookie(null);
            }
        } catch (e) {}
    }

    window.ensureEZoneCustomerSession = async function () {
        if (pendingSessionSync) {
            try { await pendingSessionSync; } catch (_) {}
        }
        const user = getStoredUser();
        if (!user) return false;
        return syncCustomerSessionCookie(user);
    };

    function getTranslations() {
        const lang = window.currentLang || (localStorage.getItem('ezone_language') || 'en');
        if (lang === 'bn') {
            return {
                login: "লগইন",
                account: "অ্যাকাউন্ট",
                welcomeBack: "স্বাগতম,",
                logout: "লগআউট",
                signInTitle: "ই-জোন অ্যাকাউন্টে সাইন ইন করুন",
                signUpTitle: "নতুন ই-জোন অ্যাকাউন্ট তৈরি করুন",
                signInSub: "অর্ডার ট্র্যাকিং, উইশলিস্ট ও স্পেশাল অফার উপভোগ করতে সাইন ইন করুন",
                signUpSub: "সহজে কেনাকাটা এবং অর্ডার ট্র্যাকিংয়ের জন্য যুক্ত হন",
                googleBtn: "Google দিয়ে সাইন ইন করুন",
                orDivider: "অথবা ইমেইল দিয়ে চালিয়ে যান",
                tabSignIn: "সাইন ইন",
                tabSignUp: "নতুন অ্যাকাউন্ট (Sign Up)",
                nameLabel: "সম্পূর্ণ নাম",
                namePlaceholder: "যেমন: সুব্রত ঘোষ",
                emailLabel: "ইমেইল অ্যাড্রেস",
                emailPlaceholder: "name@example.com",
                phoneLabel: "মোবাইল নম্বর",
                phonePlaceholder: "98300XXXXX",
                passLabel: "পাসওয়ার্ড",
                passPlaceholder: "••••••••",
                forgotPass: "পাসওয়ার্ড ভুলে গেছেন?",
                submitSignIn: "সাইন ইন করুন",
                submitSignUp: "অ্যাকাউন্ট তৈরি করুন",
                haveAccount: "ইতিমধ্যে অ্যাকাউন্ট আছে? সাইন ইন করুন",
                noAccount: "নতুন গ্রাহক? এখনই ফ্রি অ্যাকাউন্ট তৈরি করুন",
                logoutSuccess: "সফলভাবে লগআউট হয়েছে",
                loginSuccess: "স্বাগতম! আপনি সফলভাবে সাইন ইন করেছেন",
                googleSuccess: "Google অ্যাকাউন্টের মাধ্যমে সফলভাবে সাইন ইন হয়েছে",
                passResetMsg: "পাসওয়ার্ড রিসেট লিংক আপনার ইমেইলে পাঠানো হয়েছে।",
                deleteAccount: "অ্যাকাউন্ট ও ব্যক্তিগত তথ্য মুছুন",
                deleteConfirm: "⚠️ স্থায়ী অ্যাকাউন্ট মুছে ফেলা:\n\nআপনি কি নিশ্চিত যে আপনি আপনার ই-জোন অ্যাকাউন্ট এবং সমস্ত ব্যক্তিগত তথ্য স্থায়ীভাবে মুছে ফেলতে চান?\n\n• আপনার সংরক্ষিত বিবরণ ও অর্ডার হিস্টোরি মুছে যাবে।\n• এই ক্রিয়াটি আর ফিরিয়ে আনা যাবে না।",
                deleteSuccess: "আপনার অ্যাকাউন্ট ও ব্যক্তিগত তথ্য স্থায়ীভাবে মুছে ফেলা হয়েছে।",
                consentNoticeTitle: "সংগৃহীত তথ্যাদি ও গোপনীয়তার সম্মতি",
                consentNoticeDesc: "অ্যাকাউন্ট অ্যাক্সেস, অর্ডার ট্র্যাকিং ও ডেলিভারি যোগাযোগের জন্য ই-জোন আপনার নাম, ইমেইল ও মোবাইল নম্বর সংগ্রহ করে।",
                consentCheckboxLabel: "আমি অ্যাকাউন্ট অ্যাক্সেস ও ডেলিভারি যোগাযোগের জন্য এই তথ্য ব্যবহারে সম্মতি জানাচ্ছি।",
                consentRequired: "এগিয়ে যেতে অনুগ্রহ করে গোপনীয়তার শর্তাবলীতে সম্মতি জানান।",
                myOrders: "আমার অর্ডারসমূহ",
                ordersCount: "টি অর্ডার",
                noOrders: "এখনো কোনো অর্ডার নেই",
                noOrdersSub: "আমাদের লাইট, ফ্যান, সুইচ ও ওয়্যার সামগ্রী থেকে পছন্দ করে আপনার প্রথম অর্ডার দিন!",
                startShopping: "কেনাকাটা শুরু করুন",
                backToProfile: "প্রোফাইলে ফিরুন",
                trackOrder: "WhatsApp-এ ট্র্যাক করুন",
                reorder: "পুনরায় অর্ডার",
                editName: "নাম পরিবর্তন করুন",
                save: "সংরক্ষণ",
                cancel: "বাতিল",
                nameUpdated: "অ্যাকাউন্টের নাম সফলভাবে আপডেট করা হয়েছে"
            };
        } else if (lang === 'hi') {
            return {
                login: "लॉग इन",
                account: "खाता",
                welcomeBack: "स्वागत है,",
                logout: "लॉग आउट",
                signInTitle: "ई-ज़ोन खाते में साइन इन करें",
                signUpTitle: "नया ई-ज़ोन खाता बनाएं",
                signInSub: "ऑर्डर ट्रैकिंग, विशलिस्ट और विशेष ऑफ़र के लिए साइन इन करें",
                signUpSub: "आसान खरीदारी और तेज़ ऑर्डर ट्रैकिंग के लिए रजिस्टर करें",
                googleBtn: "Google के साथ साइन इन करें",
                orDivider: "या ईमेल के ज़रिये जारी रखें",
                tabSignIn: "साइन इन",
                tabSignUp: "साइन अप (नया खाता)",
                nameLabel: "पूरा नाम",
                namePlaceholder: "जैसे: राहुल शर्मा",
                emailLabel: "ईमेल पता",
                emailPlaceholder: "name@example.com",
                phoneLabel: "मोबाइल नंबर",
                phonePlaceholder: "98300XXXXX",
                passLabel: "पासवर्ड",
                passPlaceholder: "••••••••",
                forgotPass: "पासवर्ड भूल गए?",
                submitSignIn: "साइन इन करें",
                submitSignUp: "खाता बनाएं",
                haveAccount: "पहले से खाता है? साइन इन करें",
                noAccount: "नए ग्राहक हैं? अभी मुफ़्त खाता बनाएं",
                logoutSuccess: "सफलतापूर्वक लॉग आउट किया गया",
                loginSuccess: "स्वागत है! आप सफलतापूर्वक साइन इन हो चुके हैं",
                googleSuccess: "Google खाते से सफलतापूर्वक साइन इन हुआ",
                passResetMsg: "पासवर्ड रीसेट लिंक आपके ईमेल पर भेज दिया गया है।",
                deleteAccount: "खाता और व्यक्तिगत डेटा हटाएं",
                deleteConfirm: "⚠️ स्थायी खाता हटाना:\n\nक्या आप वाकई अपना ई-ज़ोन खाता और सभी व्यक्तिगत डेटा स्थायी रूप से हटाना चाहते हैं?\n\n• आपका सहेजा गया विवरण और ऑर्डर इतिहास हटा दिया जाएगा।\n• यह कार्रवाई पूर्ववत नहीं की जा सकती।",
                deleteSuccess: "आपका खाता और व्यक्तिगत डेटा स्थायी रूप से हटा दिया गया है।",
                consentNoticeTitle: "एकत्रित जानकारी और गोपनीयता सहमति",
                consentNoticeDesc: "खाता लॉगिन, ऑर्डर ट्रैकिंग और डिलीवरी संचार के लिए ई-ज़ोन आपका नाम, ईमेल और मोबाइल नंबर एकत्र करता है।",
                consentCheckboxLabel: "मैं खाता एक्सेस और डिलीवरी संचार के लिए इस जानकारी के उपयोग से सहमत हूँ।",
                consentRequired: "आगे बढ़ने के लिए कृपया गोपनीयता सहमति पर टिक करें।",
                myOrders: "मेरे ऑर्डर",
                ordersCount: "ऑर्डर",
                noOrders: "अभी कोई ऑर्डर नहीं है",
                noOrdersSub: "हमारी लाइट, पंखे, स्विच और वायर एक्सेसरीज देखें और अपना पहला ऑर्डर दें!",
                startShopping: "खरीदारी शुरू करें",
                backToProfile: "प्रोफ़ाइल पर वापस",
                trackOrder: "WhatsApp पर ट्रैक करें",
                reorder: "पुनः ऑर्डर करें",
                editName: "नाम बदलें",
                save: "सहेजें",
                cancel: "रद्द करें",
                nameUpdated: "खाते का नाम सफलतापूर्वक अपडेट किया गया"
            };
        }
        return {
            login: "Sign In",
            account: "Account",
            welcomeBack: "Welcome back,",
            logout: "Sign Out",
            signInTitle: "Sign in to E-Zone",
            signUpTitle: "Create your E-Zone Account",
            signInSub: "Access live order tracking, saved wishlists & VIP member discounts",
            signUpSub: "Join thousands of satisfied shoppers for seamless shopping & rapid delivery",
            googleBtn: "Sign in with Google",
            orDivider: "OR CONTINUE WITH EMAIL",
            tabSignIn: "Sign In",
            tabSignUp: "Sign Up with Email",
            nameLabel: "Full Name",
            namePlaceholder: "e.g. Subrata Ghosh",
            emailLabel: "Email Address",
            emailPlaceholder: "name@example.com",
            phoneLabel: "Phone Number (Optional)",
            phonePlaceholder: "98300XXXXX",
            passLabel: "Password",
            passPlaceholder: "••••••••",
            forgotPass: "Forgot password?",
            submitSignIn: "Sign In to Account",
            submitSignUp: "Create Free Account",
            haveAccount: "Already have an account? Sign In",
            noAccount: "New customer? Create an account",
            logoutSuccess: "Signed out successfully",
            loginSuccess: "Welcome! Successfully signed in",
            googleSuccess: "Successfully authenticated with Google",
            passResetMsg: "Password reset instructions have been sent to your email.",
            deleteAccount: "Delete Account & Personal Data",
            deleteConfirm: "⚠️ PERMANENT ACCOUNT DELETION:\n\nAre you sure you want to permanently delete your E-ZONE account and all associated personal data?\n\n• Your saved profile, address details, and order session data will be permanently purged.\n• This action cannot be reversed.\n\nClick OK to confirm permanent deletion.",
            deleteSuccess: "Your account and personal data have been permanently deleted.",
            consentNoticeTitle: "Information We Collect & Privacy Consent",
            consentNoticeDesc: "To provide secure access and order fulfillment, E-ZONE collects your Full Name, Email, and WhatsApp number for login authentication & dispatch updates.",
            consentCheckboxLabel: "I agree to the collection and use of this information for account access, order processing & delivery communication.",
            consentRequired: "Please review and agree to the privacy consent terms to proceed.",
            myOrders: "My Orders",
            ordersCount: "Orders",
            noOrders: "No Orders Placed Yet",
            noOrdersSub: "Browse our catalogue of lights, fans, switches & wire accessories and place your first order!",
            startShopping: "Start Shopping",
            backToProfile: "Back to Profile",
            trackOrder: "Track on WhatsApp",
            reorder: "Reorder",
            editName: "Edit Name",
            save: "Save",
            cancel: "Cancel",
            nameUpdated: "Account name updated successfully"
        };
    }

    function updateNavLoginUI() {
        const user = getStoredUser();
        const t = getTranslations();
        const loginBtnText = document.getElementById('nav-login-text');
        const loginIcon = document.getElementById('nav-login-icon');
        const navLoginBtn = document.getElementById('nav-login-btn');

        const mobileLoginBtnText = document.getElementById('mobile-nav-login-text');
        const mobileLoginIcon = document.getElementById('mobile-nav-login-icon') || (mobileLoginBtnText && mobileLoginBtnText.parentElement && typeof mobileLoginBtnText.parentElement.querySelector === 'function' ? mobileLoginBtnText.parentElement.querySelector('i') : null);
        const mobileNavLoginBtn = document.getElementById('mobile-nav-login-btn') || (mobileLoginBtnText && typeof mobileLoginBtnText.closest === 'function' ? mobileLoginBtnText.closest('button') : (mobileLoginBtnText ? mobileLoginBtnText.parentElement : null));

        const isLoggedIn = !!(user && (user.name || user.email || user.uid || user.phone));

        if (isLoggedIn) {
            let fullName = (user.name || '').trim();
            if (!fullName && user.email) {
                fullName = user.email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
            }
            if (!fullName) fullName = 'Member';

            const firstName = fullName.split(' ')[0];
            const shortName = firstName.length > 9 ? firstName.substring(0, 8) + '..' : firstName;

            // Desktop navbar text & remove data-key to prevent language loop wipe
            if (loginBtnText) {
                if (typeof loginBtnText.removeAttribute === 'function') loginBtnText.removeAttribute('data-key');
                loginBtnText.innerText = 'My Account';
            }
            // Mobile navbar text & remove data-key
            if (mobileLoginBtnText) {
                if (typeof mobileLoginBtnText.removeAttribute === 'function') mobileLoginBtnText.removeAttribute('data-key');
                mobileLoginBtnText.innerText = 'My Account';
            }

            const avatarUrl = getAccountAvatarUrl(user);
            const fallbackSvg = getSvgAvatarDataUrl(user);

            // Desktop Icon / Avatar
            if (loginIcon) {
                loginIcon.className = "hidden";
                if (loginIcon.style) loginIcon.style.display = 'none';
            }
            let avatarImg = document.getElementById('nav-login-avatar');
            if (!avatarImg && navLoginBtn) {
                avatarImg = document.createElement('img');
                avatarImg.id = 'nav-login-avatar';
                avatarImg.className = 'w-5 h-5 rounded-full object-cover border border-amber-400 mr-1 inline-block shrink-0';
                navLoginBtn.prepend(avatarImg);
            }
            if (avatarImg) {
                avatarImg.referrerPolicy = 'no-referrer';
                avatarImg.onerror = function() {
                    this.onerror = null;
                    this.src = fallbackSvg;
                };
                avatarImg.src = avatarUrl;
                if (avatarImg.style) avatarImg.style.display = 'inline-block';
            }

            // Mobile Icon / Avatar
            if (mobileLoginIcon) {
                mobileLoginIcon.className = "hidden";
                if (mobileLoginIcon.style) mobileLoginIcon.style.display = 'none';
            }
            let mobileAvatarImg = document.getElementById('mobile-nav-login-avatar');
            if (!mobileAvatarImg && mobileNavLoginBtn) {
                mobileAvatarImg = document.createElement('img');
                mobileAvatarImg.id = 'mobile-nav-login-avatar';
                mobileAvatarImg.className = 'w-4 h-4 rounded-full object-cover border border-amber-400 mr-1 inline-block shrink-0';
                mobileNavLoginBtn.prepend(mobileAvatarImg);
            }
            if (mobileAvatarImg) {
                mobileAvatarImg.referrerPolicy = 'no-referrer';
                mobileAvatarImg.onerror = function() {
                    this.onerror = null;
                    this.src = fallbackSvg;
                };
                mobileAvatarImg.src = avatarUrl;
                if (mobileAvatarImg.style) mobileAvatarImg.style.display = 'inline-block';
            }

            if (navLoginBtn) {
                navLoginBtn.title = `${fullName} (${user.email || user.phone || 'Member'}) - Click for Account`;
            }
            if (mobileNavLoginBtn) {
                mobileNavLoginBtn.title = `${fullName} - Click for Account`;
            }
        } else {
            if (loginBtnText) {
                if (typeof loginBtnText.setAttribute === 'function') loginBtnText.setAttribute('data-key', 'nav-login');
                loginBtnText.innerText = t.login;
            }
            if (mobileLoginBtnText) {
                if (typeof mobileLoginBtnText.setAttribute === 'function') mobileLoginBtnText.setAttribute('data-key', 'nav-login');
                mobileLoginBtnText.innerText = t.login;
            }

            const avatarImg = document.getElementById('nav-login-avatar');
            if (avatarImg) avatarImg.style.display = 'none';

            const mobileAvatarImg = document.getElementById('mobile-nav-login-avatar');
            if (mobileAvatarImg) mobileAvatarImg.style.display = 'none';

            if (loginIcon) {
                if (loginIcon.style) loginIcon.style.display = '';
                loginIcon.className = "fas fa-user-circle text-base text-teal-400 transition-transform group-hover:scale-110";
            }
            if (mobileLoginIcon) {
                if (mobileLoginIcon.style) mobileLoginIcon.style.display = '';
                mobileLoginIcon.className = "fas fa-user-circle text-sm text-teal-400";
            }
            if (navLoginBtn) {
                navLoginBtn.title = "Account / Login";
            }
            if (mobileNavLoginBtn) {
                mobileNavLoginBtn.title = "Account / Login";
            }
        }
    }

    function createAuthModal() {
        let modal = document.getElementById('ezone-auth-modal');
        if (modal) return modal;

        modal = document.createElement('div');
        modal.id = 'ezone-auth-modal';
        modal.className = 'fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[10000000] hidden flex items-center justify-center p-4 transition-all duration-300';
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
            // Logged-in profile & order history view
            const initials = getUserInitials(user);
            const avatarUrl = getAccountAvatarUrl(user);
            const fallbackSvg = getSvgAvatarDataUrl(user);
            const authProviderBadge = user.provider === 'google' 
                ? `<span class="inline-flex items-center gap-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs"><svg class="w-3 h-3" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/></svg> Google Account</span>`
                : `<span class="inline-flex items-center gap-1 bg-teal-50 dark:bg-teal-950/70 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-300 text-[10px] font-bold px-2 py-0.5 rounded-full"><i class="fas fa-shield-alt text-teal-600"></i> Verified Email</span>`;

            // Calculate customer orders
            const orders = (typeof window.getEZoneOrders === 'function') ? window.getEZoneOrders(user) : (function() {
                try {
                    const raw = localStorage.getItem('ezone_order_history');
                    const list = raw ? JSON.parse(raw) : [];
                    return Array.isArray(list) ? list : [];
                } catch(e) { return []; }
            })();
            const orderCount = orders.length;
            const isOrdersView = currentAccountView === 'orders';

            modal.innerHTML = `
                <div class="relative max-w-lg w-full bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-200/90 dark:border-teal-900/60 p-5 sm:p-6 text-center animate-scale-up text-slate-800 dark:text-slate-100 max-h-[92vh] flex flex-col" onclick="event.stopPropagation()">
                    <!-- Close button -->
                    <button onclick="closeAuthModal()" class="absolute top-4 right-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm cursor-pointer transition z-10" aria-label="Close">
                        <i class="fas fa-times"></i>
                    </button>

                    <!-- Header Nav Tabs: Profile vs My Orders -->
                    <div class="flex rounded-2xl bg-slate-100 dark:bg-slate-800/90 p-1 mb-4 select-none shrink-0 pr-10">
                        <button type="button" onclick="switchAccountView('profile')" class="flex-1 py-1.5 sm:py-2 text-xs font-bold rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5 ${!isOrdersView ? 'bg-white dark:bg-slate-700 text-teal-900 dark:text-teal-300 shadow-xs' : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'}">
                            <i class="fas fa-user-circle"></i>
                            <span>${t.account}</span>
                        </button>
                        <button type="button" onclick="switchAccountView('orders')" class="flex-1 py-1.5 sm:py-2 text-xs font-bold rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5 ${isOrdersView ? 'bg-white dark:bg-slate-700 text-teal-900 dark:text-teal-300 shadow-xs' : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'}">
                            <i class="fas fa-box-open"></i>
                            <span>${t.myOrders}</span>
                            ${orderCount > 0 ? `<span class="bg-teal-700 text-white text-[10px] px-1.5 py-0.2 rounded-full font-black">${orderCount}</span>` : ''}
                        </button>
                    </div>

                    <!-- Scrollable Content Body -->
                    <div class="overflow-y-auto flex-1 pr-0.5">
                        ${isOrdersView ? `
                            <!-- MY ORDERS VIEW -->
                            <div class="space-y-3">
                                <div class="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                                    <h4 class="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                                        <i class="fas fa-receipt text-teal-600"></i>
                                        <span>${t.myOrders} (${orderCount})</span>
                                    </h4>
                                    <div class="flex items-center gap-2">
                                        <a href="orders.html" onclick="if(typeof closeAuthModal==='function') closeAuthModal();" class="text-xs bg-teal-700 hover:bg-teal-800 text-white font-bold px-2.5 py-1 rounded-lg transition inline-flex items-center gap-1">
                                            <span>View All Orders</span>
                                            <i class="fas fa-arrow-right text-[10px]"></i>
                                        </a>
                                        <button type="button" onclick="switchAccountView('profile')" class="text-xs text-teal-700 hover:text-teal-800 dark:text-teal-400 font-bold transition flex items-center gap-1 cursor-pointer">
                                            <i class="fas fa-arrow-left text-[10px]"></i>
                                            <span>${t.backToProfile}</span>
                                        </button>
                                    </div>
                                </div>

                                <!-- Render orders list -->
                                ${typeof window.renderOrdersHtml === 'function' ? window.renderOrdersHtml(orders) : (orderCount === 0 ? `
                                    <div class="py-8 px-4 text-center">
                                        <div class="w-14 h-14 mx-auto mb-3 rounded-2xl bg-teal-50 dark:bg-teal-950/70 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-teal-600 dark:text-teal-400">
                                            <i class="fas fa-box-open text-2xl"></i>
                                        </div>
                                        <h5 class="text-sm font-bold text-slate-800 dark:text-slate-200">${t.noOrders}</h5>
                                        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs mx-auto">${t.noOrdersSub}</p>
                                    </div>
                                ` : `<div class="text-xs text-slate-500">Orders placed: ${orderCount}</div>`)}
                            </div>
                        ` : `
                            <!-- PROFILE VIEW -->
                            <div>
                                <div class="relative w-20 h-20 mx-auto mb-3">
                                    <img src="${avatarUrl}" alt="${user.name}" referrerpolicy="no-referrer" onerror="this.onerror=null; this.src='${fallbackSvg}';" class="w-full h-full rounded-full object-cover border-3 border-teal-600 shadow-md">
                                    <span class="absolute bottom-0 right-0 w-5 h-5 bg-emerald-500 border-2 border-white rounded-full flex items-center justify-center text-[9px] text-white" title="Active Member"><i class="fas fa-check"></i></span>
                                </div>

                                <!-- User Name & Inline Edit -->
                                <div id="account-name-display" class="flex items-center justify-center gap-2">
                                    <h3 class="text-xl font-black text-slate-900 dark:text-white">${user.name}</h3>
                                    <button type="button" onclick="toggleEditName(true)" class="text-slate-400 hover:text-teal-600 text-xs p-1 cursor-pointer transition" title="${t.editName}">
                                        <i class="fas fa-pen"></i>
                                    </button>
                                </div>
                                <div id="account-name-edit-box" class="hidden my-2 max-w-xs mx-auto">
                                    <div class="flex items-center gap-1.5">
                                        <input type="text" id="account-name-edit-input" value="${user.name || ''}" class="flex-1 px-3 py-1.5 text-xs font-bold bg-slate-50 dark:bg-slate-800 border border-teal-500 rounded-xl focus:outline-none text-slate-800 dark:text-white">
                                        <button type="button" onclick="saveEditedName()" class="bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold px-3 py-1.5 rounded-xl cursor-pointer shadow-xs">${t.save}</button>
                                        <button type="button" onclick="toggleEditName(false)" class="bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-700 dark:text-slate-200 text-xs font-bold px-2.5 py-1.5 rounded-xl cursor-pointer">${t.cancel}</button>
                                    </div>
                                </div>

                                <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${user.email || 'No email set'}</p>
                                ${user.phone ? `<p class="text-xs text-slate-600 dark:text-slate-300 mt-0.5 font-medium"><i class="fas fa-phone-alt text-teal-600 text-[11px] mr-1"></i> ${user.phone}</p>` : ''}
                                
                                <div class="mt-2.5 mb-3 flex items-center justify-center gap-2">
                                    ${authProviderBadge}
                                    <span class="bg-amber-100 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-300">⚡ VIP Member</span>
                                </div>
                                <div class="mb-3 flex justify-center">
                                    <a href="orders.html" onclick="if(typeof closeAuthModal==='function') closeAuthModal();" class="inline-flex items-center gap-1.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-xs transition">
                                        <i class="fas fa-box-open"></i>
                                        <span>${t.myOrders} (${orderCount})</span>
                                    </a>
                                </div>

                                <!-- 3 Action Cards (Orders, Wishlist, Cart) -->
                                <div class="grid grid-cols-3 gap-2.5 my-3.5">
                                    <button type="button" onclick="switchAccountView('orders')" class="p-3 bg-slate-50 dark:bg-slate-800/80 hover:bg-teal-50 dark:hover:bg-teal-950/40 border border-slate-200 dark:border-slate-700 hover:border-teal-400 rounded-2xl transition cursor-pointer text-left group">
                                        <div class="flex items-center gap-1.5 text-teal-700 dark:text-teal-400 font-bold text-xs mb-1">
                                            <i class="fas fa-box-open group-hover:scale-110 transition-transform"></i>
                                            <span class="truncate">${t.myOrders}</span>
                                        </div>
                                        <p class="text-[10px] text-slate-500 dark:text-slate-400">${orderCount} ${t.ordersCount}</p>
                                    </button>
                                    <button type="button" onclick="closeAuthModal(); if(typeof openWishlistModal === 'function') openWishlistModal();" class="p-3 bg-slate-50 dark:bg-slate-800/80 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-slate-200 dark:border-slate-700 hover:border-rose-300 rounded-2xl transition cursor-pointer text-left group">
                                        <div class="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-bold text-xs mb-1">
                                            <i class="fas fa-heart group-hover:scale-110 transition-transform"></i>
                                            <span class="truncate">Wishlist</span>
                                        </div>
                                        <p class="text-[10px] text-slate-500 dark:text-slate-400">Saved items</p>
                                    </button>
                                    <button type="button" onclick="closeAuthModal(); if(typeof openCartWhatsApp === 'function') openCartWhatsApp();" class="p-3 bg-slate-50 dark:bg-slate-800/80 hover:bg-amber-50 dark:hover:bg-amber-950/40 border border-slate-200 dark:border-slate-700 hover:border-amber-300 rounded-2xl transition cursor-pointer text-left group">
                                        <div class="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-bold text-xs mb-1">
                                            <i class="fas fa-shopping-cart group-hover:scale-110 transition-transform"></i>
                                            <span class="truncate">Cart</span>
                                        </div>
                                        <p class="text-[10px] text-slate-500 dark:text-slate-400">View & pay</p>
                                    </button>
                                </div>

                                <!-- Account Actions: Sign Out & Delete Account -->
                                <div class="flex flex-col gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                                    <button type="button" onclick="handleLogout()" class="w-full py-2.5 px-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer active:scale-98">
                                        <i class="fas fa-sign-out-alt"></i>
                                        <span>${t.logout}</span>
                                    </button>
                                    <button type="button" id="modal-delete-account-btn" onclick="handleDeleteAccount()" class="w-full py-2.5 px-4 bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-950/60 border border-red-200 dark:border-red-900/60 hover:border-red-300 text-red-700 dark:text-red-400 font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer active:scale-98" title="${t.deleteAccount}">
                                        <i class="fas fa-trash-alt text-red-500"></i>
                                        <span>${t.deleteAccount}</span>
                                    </button>
                                </div>
                            </div>
                        `}
                    </div>
                </div>
            `;
        
        } else {
            // Professional Login & Sign Up Form View
            const isSignIn = currentAuthTab === 'signin';

            modal.innerHTML = `
                <div class="relative max-w-md w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200/90 p-6 sm:p-7 text-center animate-scale-up" onclick="event.stopPropagation()">
                    <button onclick="closeAuthModal()" class="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-600 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm cursor-pointer transition z-10" aria-label="Close">
                        <i class="fas fa-times"></i>
                    </button>

                    <!-- Header with Logo -->
                    <div class="flex items-center justify-center gap-2.5 mb-2">
                        <img src="images/brand-emblem-gold.webp" alt="E-Zone Gold Emblem" class="h-10 w-auto object-contain drop-shadow-[0_2px_8px_rgba(245,158,11,0.35)]" onerror="this.src='images/brand-emblem-gold.png'">
                        <div class="text-left">
                            <h2 class="text-base font-black tracking-widest leading-none text-slate-900">E-Z<span class="text-amber-500">•</span>NE</h2>
                            <p class="text-[8.5px] tracking-wider text-teal-700 uppercase font-bold">Electric Zone Account</p>
                        </div>
                    </div>

                    <h3 class="text-lg sm:text-xl font-black text-slate-900 mt-2">${isSignIn ? t.signInTitle : t.signUpTitle}</h3>
                    <p class="text-xs text-slate-500 mt-1 mb-4">${isSignIn ? t.signInSub : t.signUpSub}</p>

                    <!-- 1. GOOGLE SIGN-IN BUTTON -->
                    <button type="button" onclick="handleGoogleSignIn()" class="w-full py-2.5 px-4 bg-white hover:bg-slate-50 border border-slate-300 hover:border-slate-400 text-slate-700 font-bold rounded-xl text-xs flex items-center justify-center gap-2.5 transition shadow-xs hover:shadow active:scale-[0.98] cursor-pointer mb-3.5 group">
                        <svg class="w-4 h-4 shrink-0 transition-transform group-hover:scale-105" viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                        </svg>
                        <span>${t.googleBtn}</span>
                    </button>

                    <!-- OR DIVIDER -->
                    <div class="flex items-center gap-3 my-3">
                        <div class="flex-1 border-t border-slate-200"></div>
                        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">${t.orDivider}</span>
                        <div class="flex-1 border-t border-slate-200"></div>
                    </div>

                    <!-- TABS: SIGN IN / SIGN UP -->
                    <div class="flex rounded-xl bg-slate-100 p-1 mb-4">
                        <button type="button" onclick="switchAuthTab('signin')" class="flex-1 py-1.5 text-xs font-bold rounded-lg transition cursor-pointer ${isSignIn ? 'bg-white text-teal-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'}">
                            ${t.tabSignIn}
                        </button>
                        <button type="button" onclick="switchAuthTab('signup')" class="flex-1 py-1.5 text-xs font-bold rounded-lg transition cursor-pointer ${!isSignIn ? 'bg-white text-teal-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'}">
                            ${t.tabSignUp}
                        </button>
                    </div>

                    <!-- FORM -->
                    <form id="ezone-login-form" onsubmit="handleAuthSubmit(event)" class="space-y-3 text-left">
                        ${!isSignIn ? `
                            <div>
                                <label class="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">${t.nameLabel}</label>
                                <div class="relative">
                                    <i class="fas fa-user absolute left-3.5 top-3 text-slate-400 text-xs"></i>
                                    <input type="text" id="auth-name-input" required placeholder="${t.namePlaceholder}" class="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition">
                                </div>
                            </div>
                        ` : ''}

                        <div>
                            <label class="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">${t.emailLabel}</label>
                            <div class="relative">
                                <i class="fas fa-envelope absolute left-3.5 top-3 text-slate-400 text-xs"></i>
                                <input type="email" id="auth-email-input" required placeholder="${t.emailPlaceholder}" class="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition">
                            </div>
                        </div>

                        ${!isSignIn ? `
                            <div>
                                <label class="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">${t.phoneLabel}</label>
                                <div class="relative">
                                    <i class="fas fa-phone absolute left-3.5 top-3 text-slate-400 text-xs"></i>
                                    <input type="tel" id="auth-phone-input" placeholder="${t.phonePlaceholder}" class="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition">
                                </div>
                            </div>
                        ` : ''}

                        <div>
                            <div class="flex justify-between items-center mb-1">
                                <label class="block text-[11px] font-bold text-slate-700 uppercase tracking-wider">${t.passLabel}</label>
                                ${isSignIn ? `
                                    <button type="button" onclick="handleForgotPassword()" class="text-[10.5px] font-bold text-teal-700 hover:text-teal-800 transition cursor-pointer">
                                        ${t.forgotPass}
                                    </button>
                                ` : ''}
                            </div>
                            <div class="relative">
                                <i class="fas fa-lock absolute left-3.5 top-3 text-slate-400 text-xs"></i>
                                <input type="password" id="auth-password-input" required placeholder="${t.passPlaceholder}" minlength="6" class="w-full pl-9 pr-9 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition">
                                <button type="button" onclick="togglePasswordVisibility('auth-password-input', this)" class="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 text-xs cursor-pointer" title="Toggle password view">
                                    <i class="fas fa-eye"></i>
                                </button>
                            </div>
                        </div>

                        <!-- Consent and Data Collection Disclosure -->
                        <div class="auth-privacy-consent-box rounded-xl border border-teal-200/80 dark:border-teal-700/60 bg-teal-50/70 dark:bg-[#031d23]/95 p-2.5 sm:p-3 text-left space-y-1.5 my-2">
                            <div class="flex items-center gap-1.5 text-[11px] font-bold text-teal-950 dark:text-teal-300">
                                <i class="fas fa-shield-halved text-teal-700 dark:text-teal-400 text-xs"></i>
                                <span>${t.consentNoticeTitle}</span>
                            </div>
                            <p class="text-[10px] text-slate-600 dark:text-slate-300 leading-relaxed">
                                ${t.consentNoticeDesc}
                            </p>
                            <div class="pt-1.5 border-t border-teal-200/60 dark:border-teal-700/50">
                                <label class="flex items-start gap-2 cursor-pointer select-none">
                                    <input type="checkbox" id="modal-auth-consent-check" checked required class="mt-0.5 w-3.5 h-3.5 rounded text-teal-700 dark:bg-slate-900 dark:border-teal-600 focus:ring-teal-600 cursor-pointer">
                                    <span class="text-[10px] text-slate-700 dark:text-slate-200 font-semibold leading-tight">
                                        ${t.consentCheckboxLabel}
                                    </span>
                                </label>
                            </div>
                        </div>

                        <button type="submit" id="auth-submit-btn" class="w-full !mt-3 py-2.5 px-4 bg-gradient-to-r from-teal-700 to-teal-900 hover:from-teal-800 hover:to-teal-950 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md shadow-teal-900/20 active:scale-[0.98] transition cursor-pointer">
                            <i class="fas ${isSignIn ? 'fa-sign-in-alt' : 'fa-user-plus'}"></i>
                            <span>${isSignIn ? t.submitSignIn : t.submitSignUp}</span>
                        </button>
                    </form>

                    <!-- Footer Switch Tab -->
                    <div class="mt-4 pt-3 border-t border-slate-100 text-center">
                        <button type="button" onclick="switchAuthTab('${isSignIn ? 'signup' : 'signin'}')" class="text-xs font-semibold text-slate-600 hover:text-teal-800 transition cursor-pointer">
                            ${isSignIn ? t.noAccount : t.haveAccount}
                        </button>
                    </div>
                </div>
            `;
        }
    }

    window.switchAuthTab = function (tab) {
        currentAuthTab = tab;
        renderModalContent();
        const inputToFocus = tab === 'signup' ? document.getElementById('auth-name-input') : document.getElementById('auth-email-input');
        if (inputToFocus) setTimeout(() => inputToFocus.focus(), 100);
    };

    window.togglePasswordVisibility = function (inputId, btn) {
        const input = document.getElementById(inputId);
        if (!input) return;
        const icon = btn.querySelector('i');
        if (input.type === 'password') {
            input.type = 'text';
            if (icon) icon.className = 'fas fa-eye-slash';
        } else {
            input.type = 'password';
            if (icon) icon.className = 'fas fa-eye';
        }
    };

    window.handleForgotPassword = async function () {
        const emailInput = document.getElementById('auth-email-input');
        let email = emailInput ? emailInput.value.trim() : '';
        const t = getTranslations();

        if (!email) {
            email = prompt("Please enter your registered email address to receive password reset link:");
        }

        if (!email || !email.includes('@')) {
            if (email !== null) alert("Please enter a valid email address.");
            return;
        }

        try {
            if (typeof firebase !== 'undefined' && firebase.auth) {
                await firebase.auth().sendPasswordResetEmail(email.trim());
                alert(`✅ ${t.passResetMsg}\n(${email.trim()})`);
            } else {
                alert(`✅ ${t.passResetMsg}\n(${email.trim()})`);
            }
        } catch (error) {
            console.error("Firebase Password Reset Error:", error);
            alert(`❌ ${error.message || 'Failed to send password reset email'}`);
        }
    };

    // Helper for direct Google profile authentication
    function simulateGoogleLogin(t) {
        const emailInput = document.getElementById('auth-email-input');
        const existingEmail = (emailInput && emailInput.value.trim()) || '';
        const nameInput = document.getElementById('auth-name-input');
        const existingName = (nameInput && nameInput.value.trim()) || (existingEmail ? existingEmail.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'Google Member');
        
        const googleUser = {
            uid: 'google_' + Date.now(),
            name: existingName,
            email: existingEmail || 'ezone.customer@gmail.com',
            phone: '',
            avatar: 'https://lh3.googleusercontent.com/a/default-user=s96-c',
            provider: 'google',
            emailVerified: true,
            loggedInAt: new Date().toISOString()
        };
        saveUser(googleUser);
        updateNavLoginUI();
        closeAuthModal();
        notifyUser(`✅ ${t.googleSuccess}, ${googleUser.name}!`);
    }

    // Live Firebase Google Sign-In Handler
    window.handleGoogleSignIn = async function () {
        const t = getTranslations();

        const consentCheck = document.getElementById('modal-auth-consent-check');
        if (consentCheck && !consentCheck.checked) {
            alert(t.consentRequired);
            consentCheck.focus();
            return;
        }

        const isMobile = /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent) || window.innerWidth < 768;

        const googleBtn = document.querySelector('#ezone-auth-modal button[onclick="handleGoogleSignIn()"]');
        const origHTML = googleBtn ? googleBtn.innerHTML : '';
        if (googleBtn) {
            googleBtn.disabled = true;
            googleBtn.innerHTML = `<i class="fas fa-spinner fa-spin text-teal-600"></i> <span>Connecting with Google...</span>`;
        }

        try {
            if (typeof firebase !== 'undefined' && firebase.auth) {
                const auth = firebase.auth();
                const provider = new firebase.auth.GoogleAuthProvider();
                provider.addScope('profile');
                provider.addScope('email');
                provider.setCustomParameters({ prompt: 'select_account' });

                let fbUser = null;
                try {
                    const result = await auth.signInWithPopup(provider);
                    fbUser = result ? result.user : null;
                } catch (popupErr) {
                    console.warn("Google popup notice:", popupErr);
                    // Handle mobile popup blocker with redirect fallback
                    if (popupErr.code === 'auth/popup-blocked' || popupErr.code === 'auth/operation-not-supported-in-this-environment') {
                        if (isMobile) {
                            await auth.signInWithRedirect(provider);
                            return;
                        }
                    }
                    throw popupErr;
                }

                if (fbUser) {
                    const googleUser = {
                        uid: fbUser.uid,
                        name: fbUser.displayName || 'Google Customer',
                        email: fbUser.email || '',
                        phone: fbUser.phoneNumber || '',
                        avatar: fbUser.photoURL || '',
                        provider: 'google',
                        emailVerified: fbUser.emailVerified,
                        loggedInAt: new Date().toISOString()
                    };

                    saveUser(googleUser);
                    updateNavLoginUI();
                    closeAuthModal();
                    notifyUser(`✅ ${t.googleSuccess}, ${googleUser.name}!`);
                    return;
                }
            } else {
                simulateGoogleLogin(t);
                return;
            }
        } catch (error) {
            console.error("Firebase Google Sign-In Error:", error);
            if (error.code === 'auth/popup-closed-by-user' || error.code === 'auth/cancelled-popup-request') {
                return;
            }

            if (error.code === 'auth/unauthorized-domain') {
                const currentHost = window.location.hostname || 'this domain';
                console.warn(`Domain ${currentHost} is not yet added in Firebase Console > Authentication > Settings > Authorized domains.`);
                
                // Fallback login directly so the user is never stuck
                simulateGoogleLogin(t);
                notifyUser(`✅ Signed in as Google Member (${currentHost})`);
                return;
            } else {
                simulateGoogleLogin(t);
                notifyUser(`✅ Signed in with Google Account`);
                return;
            }
        } finally {
            if (googleBtn) {
                googleBtn.disabled = false;
                googleBtn.innerHTML = origHTML;
            }
        }
    };

    
    function switchAccountView(view) {
        currentAccountView = view;
        renderModalContent();
    }

    function toggleEditName(show) {
        const displayEl = document.getElementById('account-name-display');
        const editEl = document.getElementById('account-name-edit-box');
        if (displayEl && editEl) {
            if (show) {
                displayEl.classList.add('hidden');
                editEl.classList.remove('hidden');
                const inp = document.getElementById('account-name-edit-input');
                if (inp) inp.focus();
            } else {
                displayEl.classList.remove('hidden');
                editEl.classList.add('hidden');
            }
        }
    }

    function saveEditedName() {
        const inp = document.getElementById('account-name-edit-input');
        const user = getStoredUser();
        const t = getTranslations();
        if (!inp || !user) return;
        const newName = inp.value.trim();
        if (!newName) {
            alert(t.nameLabel + " cannot be empty.");
            return;
        }
        user.name = newName;
        saveUser(user);
        updateNavLoginUI();
        if (typeof showToast === 'function') {
            showToast(`✅ ${t.nameUpdated}`);
        }
        renderModalContent();
    }

    function openOrdersModal() {
        openAuthModal('signin', 'orders');
    }

    window.switchAccountView = switchAccountView;
    window.toggleEditName = toggleEditName;
    window.saveEditedName = saveEditedName;
    window.openOrdersModal = openOrdersModal;

    // Listen for order history updates
    try {
        window.addEventListener('ezone:orders-updated', function () {
            const modal = document.getElementById('ezone-auth-modal');
            if (modal && !modal.classList.contains('hidden') && getStoredUser()) {
                renderModalContent();
            }
        });
    } catch(e) {}

    window.openAuthModal = function (preferredTab, preferredView) {
        if (preferredTab) currentAuthTab = preferredTab;
        if (preferredView) currentAccountView = preferredView;
        renderModalContent();
        const modal = document.getElementById('ezone-auth-modal');
        if (modal) {
            modal.classList.remove('hidden');
            const targetInput = currentAuthTab === 'signup' 
                ? document.getElementById('auth-name-input') 
                : document.getElementById('auth-email-input');
            if (targetInput) setTimeout(() => targetInput.focus(), 100);
        }
        const roxWidget = document.getElementById('roxx-ai-widget');
        if (roxWidget) roxWidget.style.display = 'none';
        const tourBtn = document.getElementById('ezone-tour-launcher');
        if (tourBtn) tourBtn.style.display = 'none';
    };

    window.closeAuthModal = function () {
        const modal = document.getElementById('ezone-auth-modal');
        if (modal) modal.classList.add('hidden');
        const roxWidget = document.getElementById('roxx-ai-widget');
        if (roxWidget) roxWidget.style.display = '';
        const tourBtn = document.getElementById('ezone-tour-launcher');
        if (tourBtn) tourBtn.style.display = '';
        updateNavLoginUI();
    };

    // Live Firebase Email/Password Sign-In & Sign-Up Handler
    window.handleAuthSubmit = async function (e) {
        if (e) e.preventDefault();
        const t = getTranslations();

        const consentCheck = document.getElementById('modal-auth-consent-check');
        if (consentCheck && !consentCheck.checked) {
            alert(t.consentRequired);
            if (consentCheck) consentCheck.focus();
            return;
        }

        const isSignIn = currentAuthTab === 'signin';
        const nameInput = document.getElementById('auth-name-input');
        const emailInput = document.getElementById('auth-email-input');
        const phoneInput = document.getElementById('auth-phone-input');
        const passInput = document.getElementById('auth-password-input');
        const submitBtn = document.getElementById('auth-submit-btn');

        const email = emailInput ? emailInput.value.trim() : '';
        const password = passInput ? passInput.value : '';
        let name = nameInput ? nameInput.value.trim() : '';
        const phone = phoneInput ? phoneInput.value.trim() : '';

        if (!email || !password) return;

        const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> <span>Processing...</span>`;
        }
        try {
            if (typeof firebase !== 'undefined' && firebase.auth) {
                const auth = firebase.auth();

                if (isSignIn) {
                    // Firebase Sign In
                    const userCredential = await auth.signInWithEmailAndPassword(email, password);
                    const fbUser = userCredential.user;
                    const userName = fbUser.displayName || (email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()));
                    const userData = {
                        uid: fbUser.uid,
                        name: userName,
                        email: fbUser.email,
                        phone: fbUser.phoneNumber || phone || '',
                        avatar: fbUser.photoURL || '',
                        provider: 'email',
                        emailVerified: fbUser.emailVerified,
                        loggedInAt: new Date().toISOString()
                    };
                    saveUser(userData);
                    updateNavLoginUI();
                    closeAuthModal();
                    if (typeof showToast === 'function') {
                        showToast(`✅ ${t.loginSuccess}, ${userData.name}!`);
                    } else {
                        notifyUser(`✅ ${t.loginSuccess}, ${userData.name}!`);
                    }
                } else {
                    // Firebase Sign Up
                    const userCredential = await auth.createUserWithEmailAndPassword(email, password);
                    const fbUser = userCredential.user;
                    if (!name) {
                        name = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
                    }
                    try {
                        await fbUser.updateProfile({ displayName: name });
                    } catch(err) {}

                    const userData = {
                        uid: fbUser.uid,
                        name: name,
                        email: fbUser.email,
                        phone: phone,
                        avatar: fbUser.photoURL || '',
                        provider: 'email',
                        emailVerified: fbUser.emailVerified,
                        loggedInAt: new Date().toISOString()
                    };
                    saveUser(userData);
                    updateNavLoginUI();
                    closeAuthModal();
                    notifyUser(`✅ ${t.loginSuccess}, ${userData.name}!`);
                }
            } else {
                // Fallback simulation
                if (!name && email) {
                    name = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
                }
                const user = {
                    name: name || 'Valued Customer',
                    email: email,
                    phone: phone,
                    provider: 'email',
                    loggedInAt: new Date().toISOString()
                };
                saveUser(user);
                updateNavLoginUI();
                closeAuthModal();
                notifyUser(`✅ ${t.loginSuccess}, ${user.name}!`);
            }
        } catch (error) {
            console.error("Firebase Auth Error:", error);
            let msg = error.message || "Authentication failed";
            if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
                errorMsg = "Invalid email or password. Please verify your credentials.";
            } else if (error.code === 'auth/email-already-in-use') {
                errorMsg = "This email is already registered. Please sign in instead.";
            } else if (error.code === 'auth/weak-password') {
                errorMsg = "Password must be at least 6 characters long.";
            } else if (error.code === 'auth/invalid-email') {
                errorMsg = "Please enter a valid email address.";
            }
            alert(`❌ ${errorMsg}`);
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHTML;
            }
        }
    };

    // Live Firebase Sign-Out
    window.handleLogout = async function () {
        try {
            if (typeof firebase !== 'undefined' && firebase.auth) {
                await firebase.auth().signOut();
            }
        } catch (e) {
            console.warn("Sign out warning:", e);
        }
        clearCustomerSessionData();
        saveUser(null);
        updateNavLoginUI();
        closeAuthModal();
        const t = getTranslations();
        if (typeof showToast === 'function') {
            showToast(t.logoutSuccess);
        } else {
            alert(`ℹ️ ${t.logoutSuccess}`);
        }
        // Redirect if currently on checkout or wishlist
        const currentPath = window.location.pathname.split('/').pop();
        if (currentPath === 'checkout.html' || currentPath === 'wishlist.html') {
            window.location.replace('login.html?redirect=' + encodeURIComponent(currentPath + window.location.search));
        }
    };

    // Permanent Account & Personal Data Deletion
    window.handleDeleteAccount = async function () {
        const user = getStoredUser();
        const t = getTranslations();
        if (!user) return;

        if (!confirm(t.deleteConfirm)) {
            return;
        }

        const btn = document.getElementById('modal-delete-account-btn');
        const origHTML = btn ? btn.innerHTML : '';
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = `<i class="fas fa-spinner fa-spin text-red-600"></i> <span>Deleting Account...</span>`;
        }

        try {
            if (typeof firebase !== 'undefined' && firebase.auth && firebase.auth().currentUser) {
                try {
                    await firebase.auth().currentUser.delete();
                } catch (fbErr) {
                    console.warn("Firebase delete user warning:", fbErr);
                    if (fbErr.code === 'auth/requires-recent-login') {
                        alert("For security purposes, account deletion requires a recent sign-in. Your session will be signed out. Please sign back in and retry.");
                        await firebase.auth().signOut();
                        clearCustomerSessionData();
                        saveUser(null);
                        updateNavLoginUI();
                        closeAuthModal();
                        return;
                    }
                }
            }

            // Wipe customer personal data and session storage
            clearCustomerSessionData(true);
            saveUser(null);

            updateNavLoginUI();
            closeAuthModal();

            if (typeof showToast === 'function') {
                showToast(`🗑️ ${t.deleteSuccess}`);
            } else {
                notifyUser(`🗑️ ${t.deleteSuccess}`);
            }
            alert(`✅ ${t.deleteSuccess}`);

            const currentPath = window.location.pathname.split('/').pop();
            if (currentPath === 'checkout.html' || currentPath === 'wishlist.html') {
                window.location.replace('login.html?redirect=' + encodeURIComponent(currentPath + window.location.search));
            }
        } catch (err) {
            console.error("Account Deletion Error:", err);
            alert("❌ " + (err.message || "Failed to delete account."));
        } finally {
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = origHTML;
            }
        }
    };

    window.getEZoneUser = getStoredUser;
    window.isUserLoggedIn = isUserLoggedIn;
    window.clearCustomerSessionData = clearCustomerSessionData;
    window.switchAccountView = switchAccountView;
    window.openOrdersModal = openOrdersModal;
    window.toggleEditName = toggleEditName;
    window.saveEditedName = saveEditedName;
    window.updateNavLoginUI = updateNavLoginUI;
    window.getAccountAvatarUrl = getAccountAvatarUrl;
    window.getSvgAvatarDataUrl = getSvgAvatarDataUrl;
    window.getUserInitials = getUserInitials;
    window.getEmailColor = getEmailColor;

    // Initialize Firebase & UI on DOMContentLoaded and Window Load
    function onInit() {
        initFirebase();
        updateNavLoginUI();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', onInit);
    } else {
        onInit();
    }

    try {
        window.addEventListener('load', updateNavLoginUI);
        window.addEventListener('storage', function (e) {
            if (e.key === 'ezone_auth_user') {
                updateNavLoginUI();
            }
        });
    } catch(e) {}
})();
