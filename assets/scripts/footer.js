function createFooter() {
    // Create footer element
    const footer = document.createElement('footer');
    footer.style.cssText = `background-color: var(--footer-bg, #f8f8f8); 
                           color: var(--footer-text, #666); 
                           border-top: 1px solid var(--border-color, #eee); 
                           padding: 1.5rem 0; 
                           margin-top: auto; 
                           width: 100%;`;
    footer.className = 'site-footer';
    footer.setAttribute('role', 'contentinfo');

    // Create container
    const container = document.createElement('div');
    container.style.cssText = 'max-width: 1400px; margin: 0 auto; padding: 0 2rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap;';

    // Create left column (copyright info)
    const leftCol = document.createElement('div');
    leftCol.style.cssText = 'display: flex; align-items: center; gap: 0.5rem; flex: 1;';
    
    // Copyright text
    const currentYear = new Date().getFullYear();
    leftCol.innerHTML = `Railhub Pictures © 2024-${currentYear}`;

    // Bullet point
    const bullet1 = document.createElement('span');
    bullet1.textContent = '•';
    leftCol.appendChild(bullet1);

    // Photos copyright
    const photosText = document.createElement('span');
    photosText.textContent = 'All Photos © Respective Authors';
    leftCol.appendChild(photosText);

    // We'll move the theme toggle to the right column, so no need for middle column
    // Theme toggle button
    const themeToggle = document.createElement('button');
    themeToggle.id = 'theme-toggle';
    themeToggle.className = 'theme-toggle';
    themeToggle.setAttribute('aria-label', 'Toggle dark mode');
    themeToggle.setAttribute('aria-pressed', 'false');
    themeToggle.setAttribute('aria-controls', 'page-theme');
    
    // Moon icon (for light mode)
    const moonIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    moonIcon.classList.add('moon-icon');
    moonIcon.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    moonIcon.setAttribute('width', '18');
    moonIcon.setAttribute('height', '18');
    moonIcon.setAttribute('viewBox', '0 0 24 24');
    moonIcon.setAttribute('fill', 'none');
    moonIcon.setAttribute('stroke', 'currentColor');
    moonIcon.setAttribute('stroke-width', '2');
    moonIcon.setAttribute('stroke-linecap', 'round');
    moonIcon.setAttribute('stroke-linejoin', 'round');
    const moonPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    moonPath.setAttribute('d', 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z');
    moonIcon.appendChild(moonPath);
    
    // Sun icon (for dark mode)
    const sunIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    sunIcon.classList.add('sun-icon');
    sunIcon.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    sunIcon.setAttribute('width', '18');
    sunIcon.setAttribute('height', '18');
    sunIcon.setAttribute('viewBox', '0 0 24 24');
    sunIcon.setAttribute('fill', 'none');
    sunIcon.setAttribute('stroke', 'currentColor');
    sunIcon.setAttribute('stroke-width', '2');
    sunIcon.setAttribute('stroke-linecap', 'round');
    sunIcon.setAttribute('stroke-linejoin', 'round');
    
    // Create all the sun icon elements
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', '12');
    circle.setAttribute('cy', '12');
    circle.setAttribute('r', '5');
    sunIcon.appendChild(circle);
    
    const lines = [
        { x1: '12', y1: '1', x2: '12', y2: '3' },
        { x1: '12', y1: '21', x2: '12', y2: '23' },
        { x1: '4.22', y1: '4.22', x2: '5.64', y2: '5.64' },
        { x1: '18.36', y1: '18.36', x2: '19.78', y2: '19.78' },
        { x1: '1', y1: '12', x2: '3', y2: '12' },
        { x1: '21', y1: '12', x2: '23', y2: '12' },
        { x1: '4.22', y1: '19.78', x2: '5.64', y2: '18.36' },
        { x1: '18.36', y1: '5.64', x2: '19.78', y2: '4.22' }
    ];
    
    lines.forEach(lineAttrs => {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', lineAttrs.x1);
        line.setAttribute('y1', lineAttrs.y1);
        line.setAttribute('x2', lineAttrs.x2);
        line.setAttribute('y2', lineAttrs.y2);
        sunIcon.appendChild(line);
    });
    
    // No theme label, just the icons
    
    // Append icons to toggle button
    themeToggle.appendChild(moonIcon);
    themeToggle.appendChild(sunIcon);
    
    // Style the button
    themeToggle.style.cssText = `
        border: none;
        background: transparent;
        cursor: pointer;
        padding: 0.5rem;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--footer-text, #666);
        border-radius: 50%;
        width: 32px;
        height: 32px;
        transition: background-color 0.2s;
        margin-left: 0.5rem;
    `;
    
    // Add hover effect
    themeToggle.addEventListener('mouseenter', () => {
        themeToggle.style.backgroundColor = 'rgba(0,0,0,0.05)';
    });
    
    themeToggle.addEventListener('mouseleave', () => {
        themeToggle.style.backgroundColor = 'transparent';
    });

    // Create right side with links
    const rightCol = document.createElement('div');
    rightCol.style.cssText = 'display: flex; align-items: center; gap: 1rem; justify-content: flex-end; flex: 1;';

    // Privacy Policy link
    const privacyLink = document.createElement('a');
    privacyLink.href = 'privacyPolicy.html';
    privacyLink.textContent = 'Privacy Policy';
    privacyLink.style.cssText = 'text-decoration: none; transition: all 0.2s; color: var(--footer-text, #666);';
    rightCol.appendChild(privacyLink);

    // Terms of Service link
    const tosLink = document.createElement('a');
    tosLink.href = 'termsOfService.html';
    tosLink.textContent = 'Terms of Service';
    tosLink.style.cssText = 'text-decoration: none; transition: all 0.2s; color: var(--footer-text, #666);';
    rightCol.appendChild(tosLink);
    
    // Add a separator dot
    const separator = document.createElement('span');
    separator.textContent = '•';
    separator.style.color = 'var(--footer-text, #666)';
    rightCol.appendChild(separator);
    
    // Now add the theme toggle to the right column
    rightCol.appendChild(themeToggle);

    // Append everything to the DOM
    container.appendChild(leftCol);
    container.appendChild(rightCol);
    footer.appendChild(container);
    document.body.appendChild(footer);
}

/**
 * Set up event listeners for theme toggle button
 * Direct implementation to avoid conflicts
 */
function setupThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;
    
    const moonIcon = themeToggle.querySelector('.moon-icon');
    const sunIcon = themeToggle.querySelector('.sun-icon');
    
    // Get current theme from localStorage or fallback
    const currentTheme = localStorage.getItem('railhub-theme') || 'light';
    
    // Set initial icon state
    updateToggleAppearance(currentTheme);
    
    // Add direct click handler to toggle theme
    themeToggle.addEventListener('click', function() {
        // Get current theme
        const currentTheme = document.documentElement.getAttribute('data-bs-theme') || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // Apply the new theme
        document.documentElement.setAttribute('data-bs-theme', newTheme);
        
        // Update body classes
        if (newTheme === 'dark') {
            document.body.classList.add('dark-theme');
            document.body.classList.remove('light-theme');
        } else {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
        }
        
        // Save to localStorage
        localStorage.setItem('railhub-theme', newTheme);
        
        // Update toggle appearance
        updateToggleAppearance(newTheme);
            document.documentElement.setAttribute('data-bs-theme', newTheme);
            localStorage.setItem('railhub-theme', newTheme);
            updateToggleAppearance(newTheme);
        }
    });
    
    // Listen for theme changes from the ThemeSystem
    document.addEventListener('themeChanged', (event) => {
        updateToggleAppearance(event.detail.theme);
    });
    
    // Function to update the theme toggle appearance
    function updateToggleAppearance(theme) {
        if (theme === 'dark') {
            if (moonIcon) moonIcon.style.display = 'none';
            if (sunIcon) sunIcon.style.display = 'block';
            themeToggle.setAttribute('aria-pressed', 'true');
            themeToggle.setAttribute('aria-label', 'Switch to light mode');
        } else {
            if (moonIcon) moonIcon.style.display = 'block';
            if (sunIcon) sunIcon.style.display = 'none';
            themeToggle.setAttribute('aria-pressed', 'false');
            themeToggle.setAttribute('aria-label', 'Switch to dark mode');
        }
    }
}

// Initialize everything when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    createFooter();
    setupThemeToggle();
});
