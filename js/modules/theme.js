// ================================================================
// E-ZONE DUAL THEME ENGINE (LIGHT & CYBER-TEAL DARK MODE)
// WITH MINIMAL & PROFESSIONAL THEME SWITCHING ANIMATION
// ================================================================

(function () {
    const THEME_STORAGE_KEY = 'ezone_theme';
    const THEME_INIT_KEY = 'ezone_theme_init_light_v1';
    let themeTransitionTimer = null;

    /**
     * Get preferred theme: defaults strictly to 'light' mode
     */
    function getInitialTheme() {
        try {
            // One-time initialization to ensure all returning/existing clients reset to Light mode by default
            if (!localStorage.getItem(THEME_INIT_KEY)) {
                localStorage.setItem(THEME_INIT_KEY, '1');
                localStorage.setItem(THEME_STORAGE_KEY, 'light');
                return 'light';
            }

            const saved = localStorage.getItem(THEME_STORAGE_KEY);
            if (saved === 'dark' || saved === 'light') return saved;
        } catch (e) {}

        // Default strictly to light mode
        return 'light';
    }

    /**
     * Apply theme to <html> element
     * @param {string} theme - 'dark' or 'light'
     * @param {boolean} animated - Whether to apply universal CSS cross-fade
     */
    function applyTheme(theme, animated = false) {
        const isDark = theme === 'dark';
        const root = document.documentElement;
        const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (animated && !prefersReducedMotion) {
            root.classList.add('theme-transitioning');
            clearTimeout(themeTransitionTimer);
            themeTransitionTimer = setTimeout(() => {
                root.classList.remove('theme-transitioning');
            }, 420);
        }

        if (isDark) {
            root.classList.add('dark');
            root.setAttribute('data-theme', 'dark');
            root.style.colorScheme = 'dark';
        } else {
            root.classList.remove('dark');
            root.setAttribute('data-theme', 'light');
            root.style.colorScheme = 'light';
        }

        try {
            localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch (e) {}

        syncThemeUI(theme);

        // Dispatch custom event for dynamic components
        try {
            if (typeof CustomEvent === 'function') {
                window.dispatchEvent(new CustomEvent('ezonethemechange', { detail: { theme, isDark } }));
            } else if (typeof window.CustomEvent === 'function') {
                window.dispatchEvent(new window.CustomEvent('ezonethemechange', { detail: { theme, isDark } }));
            }
        } catch (e) {}
    }

    /**
     * Trigger micro-interaction on toggle buttons (halo ripple & spring bounce)
     */
    function triggerButtonPulse(targetEl) {
        const buttons = targetEl ? [targetEl] : document.querySelectorAll('.ezone-theme-toggle-btn');
        buttons.forEach(btn => {
            btn.classList.remove('btn-pulse');
            // Force browser reflow to restart animation reliably
            void btn.offsetWidth;
            btn.classList.add('btn-pulse');
            setTimeout(() => {
                btn.classList.remove('btn-pulse');
            }, 550);
        });
    }

    let curtainElement = null;
    let curtainAnimation = null;
    let themeSwitchTimer = null;

    /**
     * Get or create dedicated full-page circular transition curtain
     */
    function getOrCreateCurtain() {
        if (!curtainElement && typeof document !== 'undefined' && document.body) {
            curtainElement = document.getElementById('ezone-theme-curtain');
            if (!curtainElement) {
                curtainElement = document.createElement('div');
                curtainElement.id = 'ezone-theme-curtain';
                curtainElement.setAttribute('aria-hidden', 'true');
                document.body.appendChild(curtainElement);
            }
        }
        return curtainElement;
    }

    /**
     * Smoothly animate theme switch in both directions (Light -> Dark & Dark -> Light)
     * using hardware-accelerated circular expanding ripple curtain & universal cross-fade.
     */
    function switchThemeAnimated(nextTheme, event) {
        const isCurrentlyDark = document.documentElement.classList.contains('dark');
        const isNextDark = nextTheme === 'dark';
        if (isCurrentlyDark === isNextDark) return;

        const evt = event || (typeof window !== 'undefined' ? window.event : null);
        const triggerEl = evt && (evt.currentTarget || evt.target)
            ? (evt.currentTarget || evt.target).closest('.ezone-theme-toggle-btn, .theme-pill-btn')
            : document.querySelector('.ezone-theme-toggle-btn');

        // Micro-interaction on toggle button: spring bounce & halo ripple
        triggerButtonPulse(triggerEl);

        const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // If reduced motion requested or SSR/test mock without DOM body
        if (prefersReducedMotion || typeof document === 'undefined' || !document.body) {
            applyTheme(nextTheme, false);
            return;
        }

        // Calculate click / button center origin
        let x = window.innerWidth - 64;
        let y = 32;

        if (triggerEl) {
            const rect = triggerEl.getBoundingClientRect();
            x = Math.round(rect.left + rect.width / 2);
            y = Math.round(rect.top + rect.height / 2);
        } else if (evt && typeof evt.clientX === 'number') {
            x = evt.clientX;
            y = evt.clientY;
        }

        // Max radius to fully cover all 4 viewport corners from (x, y)
        const endRadius = Math.ceil(Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y)
        )) + 60;

        const curtain = getOrCreateCurtain();
        if (!curtain) {
            applyTheme(nextTheme, true);
            return;
        }

        // If a previous animation or timer is active, cancel it cleanly
        if (curtainAnimation) {
            try { curtainAnimation.cancel(); } catch (e) {}
            curtainAnimation = null;
        }
        if (themeSwitchTimer) {
            clearTimeout(themeSwitchTimer);
            themeSwitchTimer = null;
        }

        curtain.className = isNextDark ? 'curtain-dark' : 'curtain-light';
        curtain.style.setProperty('--curtain-x', `${x}px`);
        curtain.style.setProperty('--curtain-y', `${y}px`);
        curtain.style.display = 'block';
        curtain.style.opacity = '1';

        // Check if Web Animations API animate is available
        if (typeof curtain.animate === 'function') {
            // Apply new theme right as the circular curtain covers the screen (at ~360ms)
            themeSwitchTimer = setTimeout(() => {
                applyTheme(nextTheme, true);
            }, 360);

            curtainAnimation = curtain.animate(
                [
                    { clipPath: `circle(0px at ${x}px ${y}px)`, opacity: 1 },
                    { clipPath: `circle(${endRadius}px at ${x}px ${y}px)`, opacity: 1 }
                ],
                {
                    duration: 420,
                    easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
                    fill: 'forwards'
                }
            );

            curtainAnimation.onfinish = () => {
                if (themeSwitchTimer) {
                    clearTimeout(themeSwitchTimer);
                    themeSwitchTimer = null;
                }
                // Ensure theme is applied
                applyTheme(nextTheme, true);

                // Smoothly fade out curtain to reveal newly rendered page underneath
                const fadeAnimation = curtain.animate(
                    [
                        { opacity: 1 },
                        { opacity: 0 }
                    ],
                    {
                        duration: 220,
                        easing: 'ease-out',
                        fill: 'forwards'
                    }
                );

                fadeAnimation.onfinish = () => {
                    curtain.style.display = 'none';
                    curtain.style.clipPath = 'none';
                    curtainAnimation = null;
                };
            };

            curtainAnimation.oncancel = () => {
                if (themeSwitchTimer) {
                    clearTimeout(themeSwitchTimer);
                    themeSwitchTimer = null;
                }
                applyTheme(nextTheme, false);
                curtain.style.display = 'none';
                curtain.style.clipPath = 'none';
                curtainAnimation = null;
            };
        } else {
            // Fallback for older browsers
            applyTheme(nextTheme, true);
            setTimeout(() => {
                curtain.style.display = 'none';
            }, 450);
        }
    }

    /**
     * Update all toggle buttons & switcher pills across the document
     */
    function syncThemeUI(theme) {
        const isDark = theme === 'dark';

        // 1. Navbar Toggle Buttons
        document.querySelectorAll('.ezone-theme-toggle-btn').forEach(btn => {
            btn.setAttribute('aria-label', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
            btn.setAttribute('title', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
            
            const icon = btn.querySelector('.theme-toggle-icon');
            if (icon) {
                icon.className = isDark ? 'fas fa-sun text-amber-400 theme-toggle-icon' : 'fas fa-moon text-teal-600 theme-toggle-icon';
            }
            const label = btn.querySelector('.theme-toggle-text');
            if (label) {
                label.textContent = isDark ? 'Light' : 'Dark';
            }
        });

        // 2. Footer Dedicated Switcher Pills (Matching Reference Mockup)
        document.querySelectorAll('.theme-pill-btn').forEach(btn => {
            const mode = btn.dataset.themeMode;
            if (mode === theme) {
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
            } else {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            }
        });
    }

    // Immediately execute before first paint to prevent flash of unstyled theme
    const currentTheme = getInitialTheme();
    applyTheme(currentTheme, false);

    // Global APIs
    window.setEzoneTheme = function (mode, event) {
        if (mode !== 'dark' && mode !== 'light') return;
        switchThemeAnimated(mode, event);
    };

    window.toggleEzoneTheme = function (event) {
        const isCurrentlyDark = document.documentElement.classList.contains('dark');
        switchThemeAnimated(isCurrentlyDark ? 'light' : 'dark', event);
    };

    // Initialize UI states when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => syncThemeUI(getInitialTheme()));
    } else {
        syncThemeUI(currentTheme);
    }

})();
