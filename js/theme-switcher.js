/**
 * Theme Switcher
 * Dynamically loads and applies themes from JSON configuration
 */

class ThemeSwitcher {
    constructor() {
        this.root = document.documentElement;
        this.currentTheme = this.root.dataset.theme || 'synthpunk';
        this.themeCache = {};
        
        this.init();
    }
    
    async init() {
        // Set up theme selector if it exists
        const selector = document.getElementById('theme-selector');
        if (selector) {
            selector.value = this.currentTheme;
            selector.addEventListener('change', (e) => {
                this.loadTheme(e.target.value);
            });
        }
        
        // Load saved theme preference
        const savedTheme = localStorage.getItem('synthpunk-theme');
        if (savedTheme && savedTheme !== this.currentTheme) {
            await this.loadTheme(savedTheme);
        }
    }
    
    /**
     * Load and apply a theme from JSON
     */
    async loadTheme(themeName) {
        try {
            // Check cache first
            let themeData = this.themeCache[themeName];
            
            // Load from JSON if not cached
            if (!themeData) {
                const response = await fetch(`themes/${themeName}.json`);
                if (!response.ok) {
                    throw new Error(`Failed to load theme: ${themeName}`);
                }
                themeData = await response.json();
                this.themeCache[themeName] = themeData;
            }
            
            // Apply theme
            this.applyTheme(themeData);
            
            // Update state
            this.currentTheme = themeName;
            this.root.dataset.theme = themeName;
            localStorage.setItem('synthpunk-theme', themeName);
            
            console.log(`✨ Theme switched to: ${themeData.name}`);
        } catch (error) {
            console.error('Failed to load theme:', error);
        }
    }
    
    /**
     * Apply theme colors to CSS variables
     */
    applyTheme(theme) {
        const { colors, typography } = theme;
        
        // Apply core colors
        if (colors.core) {
            this.setVariable('--color-black', colors.core.black);
            this.setVariable('--color-white', colors.core.white);
        }
        
        // Apply accent colors
        if (colors.accent) {
            this.setVariable('--color-cyan', colors.accent.primary);
            this.setVariable('--color-cyan-dim', colors.accent.primaryDim);
            this.setVariable('--color-cyan-glow', colors.accent.primaryGlow);
            
            this.setVariable('--color-magenta', colors.accent.secondary);
            this.setVariable('--color-magenta-dim', colors.accent.secondaryDim);
            this.setVariable('--color-magenta-glow', colors.accent.secondaryGlow);
            
            // Update semantic aliases
            this.setVariable('--accent-primary', colors.accent.primary);
            this.setVariable('--accent-primary-dim', colors.accent.primaryDim);
            this.setVariable('--accent-primary-glow', colors.accent.primaryGlow);
            
            this.setVariable('--accent-secondary', colors.accent.secondary);
            this.setVariable('--accent-secondary-dim', colors.accent.secondaryDim);
            this.setVariable('--accent-secondary-glow', colors.accent.secondaryGlow);
        }
        
        // Apply neutral colors
        if (colors.neutral) {
            Object.entries(colors.neutral).forEach(([key, value]) => {
                this.setVariable(`--color-gray-${key}`, value);
            });
            
            // Update background aliases
            this.setVariable('--bg-primary', colors.core?.black || colors.neutral['900']);
            this.setVariable('--bg-secondary', colors.neutral['900']);
            this.setVariable('--bg-elevated', colors.neutral['800']);
            this.setVariable('--bg-interactive', colors.neutral['700']);
            
            // Update border
            this.setVariable('--border-default', colors.neutral['600']);
        }
        
        // Apply semantic colors
        if (colors.semantic) {
            this.setVariable('--color-success', colors.semantic.success);
            this.setVariable('--color-success-dim', colors.semantic.successDim);
            
            this.setVariable('--color-warning', colors.semantic.warning);
            this.setVariable('--color-warning-dim', colors.semantic.warningDim);
            
            this.setVariable('--color-error', colors.semantic.error);
            this.setVariable('--color-error-dim', colors.semantic.errorDim);
            
            this.setVariable('--color-info', colors.semantic.info);
            this.setVariable('--color-info-dim', colors.semantic.infoDim);
            
            // Update glow variables
            if (colors.semantic.success) {
                const successGlow = this.hexToRgba(colors.semantic.success, 0.4);
                this.setVariable('--color-success-glow', successGlow);
                this.setVariable('--glow-success', `0 0 20px ${successGlow}`);
            }
            if (colors.semantic.error) {
                const errorGlow = this.hexToRgba(colors.semantic.error, 0.4);
                this.setVariable('--color-error-glow', errorGlow);
                this.setVariable('--glow-error', `0 0 20px ${errorGlow}`);
            }
            if (colors.semantic.warning) {
                const warningGlow = this.hexToRgba(colors.semantic.warning, 0.3);
                this.setVariable('--color-warning-glow', warningGlow);
                this.setVariable('--glow-warning', `0 0 20px ${warningGlow}`);
            }
        }
        
        // Apply typography
        if (typography) {
            if (typography.fontMono) {
                this.setVariable('--font-mono', typography.fontMono);
            }
            if (typography.fontSans) {
                this.setVariable('--font-sans', typography.fontSans);
            }
        }
    }
    
    /**
     * Set a CSS custom property
     */
    setVariable(name, value) {
        this.root.style.setProperty(name, value);
    }
    
    /**
     * Convert hex color to rgba
     */
    hexToRgba(hex, alpha = 1) {
        // Remove # if present
        hex = hex.replace('#', '');
        
        // Parse hex
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);
        
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
    
    /**
     * Get current theme name
     */
    getCurrentTheme() {
        return this.currentTheme;
    }
    
    /**
     * Get available themes (if you have a themes manifest)
     */
    async getAvailableThemes() {
        // Could fetch from a themes.json manifest
        // For now, return known themes
        return ['synthpunk', 'minimal-dark'];
    }
}

// Initialize theme switcher when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.themeSwitcher = new ThemeSwitcher();
    });
} else {
    window.themeSwitcher = new ThemeSwitcher();
}
