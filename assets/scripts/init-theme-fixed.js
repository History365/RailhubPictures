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