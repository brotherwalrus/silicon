// Theme management
const themeSwitch = document.getElementById('theme-switch');
const toggleLabel = document.querySelector('.toggle-label');
const body = document.body;

// Load saved theme preference
function loadThemePreference() {
    const savedTheme = localStorage.getItem('silicon-theme');
    if (savedTheme === 'purple-cyan') {
        themeSwitch.checked = true;
        body.classList.add('purple-cyan-theme');
        toggleLabel.textContent = 'Purple Cyan';
    } else {
        themeSwitch.checked = false;
        body.classList.remove('purple-cyan-theme');
        toggleLabel.textContent = 'Dark Green';
    }
}

// Theme switch handler
themeSwitch.addEventListener('change', function() {
    if (this.checked) {
        body.classList.add('purple-cyan-theme');
        toggleLabel.textContent = 'Purple Cyan';
        localStorage.setItem('silicon-theme', 'purple-cyan');
    } else {
        body.classList.remove('purple-cyan-theme');
        toggleLabel.textContent = 'Dark Green';
        localStorage.setItem('silicon-theme', 'dark-green');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Filter buttons functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const gameItems = document.querySelectorAll('.game-item');

filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        this.classList.add('active');
        
        // Filter games (can be expanded with actual filtering logic)
        gameItems.forEach(item => {
            item.style.animation = 'fadeIn 0.3s ease-in-out';
        });
    });
});

// CTA Button functionality
const ctaButton = document.querySelector('.cta-button');
ctaButton.addEventListener('click', function() {
    const gamesSection = document.getElementById('games');
    gamesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Play button functionality
const playButtons = document.querySelectorAll('.play-button');
playButtons.forEach(button => {
    button.addEventListener('click', function() {
        const gameName = this.parentElement.querySelector('h3').textContent;
        alert(`Starting game: ${gameName}\n\nThis is a demo website. Full game functionality would go here!`);
    });
});

// Initialize theme on page load
loadThemePreference();

// Add animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);
