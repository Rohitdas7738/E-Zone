// ================================================================
// E-ZONE DUAL THEME ENGINE (LIGHT & CYBER-TEAL DARK MODE)
// ================================================================

(function () {
    const THEME_STORAGE_KEY = 'ezone_theme';
    const THEME_INIT_KEY = 'ezone_theme_init_light_v1';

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
        window.dispatchEvent(new CustomEvent('ezonethemechange', { detail: { theme, isDark } }));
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
                icon.className = isDark ? 'fas fa-sun text-amber-400 theme-toggle-icon' : 'fas fa-moon text-teal-300 theme-toggle-icon';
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
    applyTheme(currentTheme);

    // Global APIs
    window.setEzoneTheme = function (mode) {
        if (mode !== 'dark' && mode !== 'light') return;
        applyTheme(mode);
    };

    window.toggleEzoneTheme = function () {
        const isCurrentlyDark = document.documentElement.classList.contains('dark');
        applyTheme(isCurrentlyDark ? 'light' : 'dark');
    };

    // Initialize UI states when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => syncThemeUI(getInitialTheme()));
    } else {
        syncThemeUI(currentTheme);
    }

})();
