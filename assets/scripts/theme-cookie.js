/**
 * Simple Theme Management using Cookies
 * Handles theme persistence between page loads
 */

// Function to get cookie by name
function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}

// Function to set cookie
function setCookie(name, value, days) {
    let expires = '';
    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = `; expires=${date.toUTCString()}`;
    }
    // Use path=/ to make cookie available across the entire site
    document.cookie = `${name}=${value}${expires}; path=/; SameSite=Lax`;
}

// Apply theme based on cookie (defaulting to light mode)
function applyTheme() {
    // Check if theme cookie exists, default to light
    const savedTheme = getCookie('railhub-theme') || 'light';
    
    // Apply theme to document
    document.documentElement.setAttribute('data-bs-theme', savedTheme);
    
    console.log('Theme applied from cookie:', savedTheme);
}

// Function to toggle theme
function toggleTheme() {
    // Get current theme
    const currentTheme = document.documentElement.getAttribute('data-bs-theme') || 'light';
    
    // Toggle to the other theme
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Apply new theme to document
    document.documentElement.setAttribute('data-bs-theme', newTheme);
    
    // Save in cookie with 365 days expiry
    setCookie('railhub-theme', newTheme, 365);
    
    console.log('Theme toggled to:', newTheme);
    
    // Update UI elements
    updateThemeToggleButton(newTheme);
    
    // Return the new theme in case it needs to be used
    return newTheme;
}

// Function to update theme toggle button
function updateThemeToggleButton(theme) {
    // Find the theme toggle button
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;
    
    // Update aria attributes
    themeToggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    themeToggle.setAttribute('aria-label', theme === 'dark' ? 
        'Switch to light mode' : 'Switch to dark mode');
    
    // Update icon visibility
    const moonIcon = themeToggle.querySelector('.moon-icon');
    const sunIcon = themeToggle.querySelector('.sun-icon');
    
    if (moonIcon && sunIcon) {
        // In dark mode, show sun icon (to switch to light)
        // In light mode, show moon icon (to switch to dark)
        moonIcon.style.display = theme === 'dark' ? 'none' : 'block';
        sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    // Apply theme from cookie (runs once DOM is ready)
    applyTheme();
    
    // Update button to match current theme
    const currentTheme = document.documentElement.getAttribute('data-bs-theme') || 'light';
    updateThemeToggleButton(currentTheme);
});

// Also apply theme immediately to prevent flash of incorrect theme
applyTheme();

// Make functions available globally
window.themeUtils = {
    toggleTheme,
    getCookie,
    setCookie,
    applyTheme,
    updateThemeToggleButton
};