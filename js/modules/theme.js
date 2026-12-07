// ================================================================
// E-ZONE DUAL THEME ENGINE (LIGHT & CYBER-TEAL DARK MODE)
// WITH MINIMAL & PROFESSIONAL THEME SWITCHING ANIMATION
// ================================================================

(function () {
    const THEME_STORAGE_KEY = 'ezone_theme';
    const THEME_INIT_KEY = 'ezone_theme_init_light_v1';
    let switchingTimer = null;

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
     * Modifies only documentElement classes, dataset, style.colorScheme, localStorage, and button UI
     * @param {string} theme - 'dark' or 'light'
     */
    function applyTheme(theme) {
        const isDark = theme === 'dark';
        const root = document.documentElement;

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

    /**
     * Instant, zero-lag theme switch:
     * - Bypasses full-document startViewTransition() to avoid heavy snapshotting of catalog DOM.
     * - Adds temporary html.ezone-theme-switching to disable all broad CSS transitions.
     * - Synchronously swaps theme classes and color schemes.
     * - Cleans up the switching class on the next animation frames (or 50ms fallback).
     */
    function switchThemeAnimated(nextTheme, event) {
        const root = document.documentElement;
        const isCurrentlyDark = root.classList.contains('dark');
        const isNextDark = nextTheme === 'dark';
        if (isCurrentlyDark === isNextDark) return;

        // Clean up any legacy curtain element if still present in DOM
        try {
            const legacyCurtain = document.getElementById('ezone-theme-curtain');
            if (legacyCurtain) legacyCurtain.remove();
        } catch (e) {}

        const evt = event || (typeof window !== 'undefined' ? window.event : null);
        const triggerEl = evt && (evt.currentTarget || evt.target)
            ? (evt.currentTarget || evt.target).closest('.ezone-theme-toggle-btn, .theme-pill-btn')
            : document.querySelector('.ezone-theme-toggle-btn');

        const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Micro-interaction on toggle button: spring bounce & halo ripple
        if (!prefersReducedMotion) {
            triggerButtonPulse(triggerEl);
        }

        // Cancel previous switching timer if any
        if (switchingTimer) {
            clearTimeout(switchingTimer);
            switchingTimer = null;
        }

        // Add temporary fast-switch class to suppress all broad transitions/animations during class swap
        root.classList.add('ezone-theme-switching');

        // Apply theme synchronously (classList, dataset, colorScheme, localStorage, UI sync)
        applyTheme(nextTheme);

        // Clean up ezone-theme-switching on the next animation frames or max 50ms fallback
        const cleanupSwitching = () => {
            root.classList.remove('ezone-theme-switching');
            if (switchingTimer) {
                clearTimeout(switchingTimer);
                switchingTimer = null;
            }
        };

        if (typeof requestAnimationFrame === 'function') {
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    cleanupSwitching();
                });
            });
        }
        switchingTimer = setTimeout(cleanupSwitching, 50);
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
            btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
            
            const icon = btn.querySelector('.theme-toggle-icon');
            if (icon) {
                icon.className = isDark ? 'fas fa-sun text-amber-400 theme-toggle-icon' : 'fas fa-moon text-teal-600 theme-toggle-icon';
            }
            const label = btn.querySelector('.theme-toggle-text');
            if (label) {
                label.textContent = '';
                label.style.display = 'none';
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
