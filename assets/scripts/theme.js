// Theme management for Railhub Pictures - Simplified
class ThemeSystem {
    constructor() {
        this.themeKey = 'railhub-theme';
        this.defaultTheme = 'light';
        this.htmlElement = document.documentElement;
        
        // Get saved theme from localStorage
        const savedTheme = localStorage.getItem(this.themeKey) || this.defaultTheme;
        
        // Apply theme immediately
        this.htmlElement.setAttribute('data-bs-theme', savedTheme);
        if (document.body) {
            if (savedTheme === 'dark') {
                document.body.classList.add('dark-theme');
            } else {
                document.body.classList.add('light-theme');
            }
        }
        
        // Set up the toggle functionality
        document.addEventListener('DOMContentLoaded', () => {
            this.setupToggleButtons();
        });
    }
    
    // Set up toggle buttons
    setupToggleButtons() {
        const themeTogglers = document.querySelectorAll('[data-toggle-theme]');
        
        // Add click handlers to each toggle button
        themeTogglers.forEach(toggle => {
            toggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        });
        
        // Update toggle button appearance based on current theme
        this.updateToggleButtons();
    }
    
    // Get current theme from HTML element
    getCurrentTheme() {
        return this.htmlElement.getAttribute('data-bs-theme') || this.defaultTheme;
    }    // Toggle between light and dark themes
    toggleTheme() {
        const currentTheme = this.getCurrentTheme();
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // Apply the new theme
        this.htmlElement.setAttribute('data-bs-theme', newTheme);
        
        // Update body classes
        if (document.body) {
            if (newTheme === 'dark') {
                document.body.classList.add('dark-theme');
                document.body.classList.remove('light-theme');
            } else {
                document.body.classList.remove('dark-theme');
                document.body.classList.add('light-theme');
            }
        }
        
        // Save to localStorage for persistence
        localStorage.setItem(this.themeKey, newTheme);
        
        // Update meta theme-color for browser UI if it exists
        const metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (metaThemeColor) {
            metaThemeColor.setAttribute('content', newTheme === 'dark' ? '#121212' : '#ffffff');
        }
        
        // Update toggle buttons
        this.updateToggleButtons();
        
        return newTheme;
    }
    
    // Update the appearance of all toggle buttons
    updateToggleButtons() {
        const theme = this.getCurrentTheme();
        const themeTogglers = document.querySelectorAll('[data-toggle-theme]');
        
        themeTogglers.forEach(toggler => {
            const lightIcon = toggler.querySelector('.theme-light-icon, .sun-icon');
            const darkIcon = toggler.querySelector('.theme-dark-icon, .moon-icon');
            const themeName = toggler.querySelector('.theme-name, .theme-label');
            
            if (theme === 'dark') {
                if (lightIcon) lightIcon.style.display = 'inline-block';
                if (darkIcon) darkIcon.style.display = 'none';
                if (themeName) themeName.textContent = 'Dark Mode';
            } else {
                if (lightIcon) lightIcon.style.display = 'none';
                if (darkIcon) darkIcon.style.display = 'inline-block';
                if (themeName) themeName.textContent = 'Light Mode';
            }
        });
    }
}

// Initialize the theme system immediately
const themeSystem = new ThemeSystem();

// Export for other scripts
window.themeSystem = themeSystem;