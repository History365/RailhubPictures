/**
 * Simple theme initialization - immediately apply theme from localStorage
 */
(function() {
    // Get saved theme from localStorage
    const themeKey = 'railhub-theme';
    const savedTheme = localStorage.getItem(themeKey) || 'light';
    
    // Apply theme immediately to prevent flash
    document.documentElement.setAttribute('data-bs-theme', savedTheme);
    
    // Add dark mode class to document if applicable
    if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark-mode');
    }
    
    // Update meta theme-color for browser UI if it exists
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
        metaThemeColor.setAttribute('content', savedTheme === 'dark' ? '#121212' : '#ffffff');
    }
})();
            metaThemeColor.setAttribute('content', savedTheme === 'dark' ? '#121212' : '#ffffff');
        }
    };
    
    // Try to update body classes immediately
    updateBodyClasses();
    updateMetaThemeColor();
    
    // Also ensure body classes are updated when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            updateBodyClasses();
            updateMetaThemeColor();
        });
    }
    
    // Also add a storage event listener for theme changes from other tabs
    window.addEventListener('storage', function(event) {
        if (event.key === themeKey) {
            const newTheme = event.newValue || 'light';
            document.documentElement.setAttribute('data-bs-theme', newTheme);
            savedTheme = newTheme;
            updateBodyClasses();
            updateMetaThemeColor();
            console.log('Theme updated from storage event:', newTheme);
        }
    });
})();