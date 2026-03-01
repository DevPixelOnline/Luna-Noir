// ========================================
// Navigation Scroll Effect
// ========================================

const nav = document.getElementById('mainNav');
const navToggle = document.getElementById('navToggle');
const navLogo = document.querySelector('.nav-logo');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Logo click to scroll to top
if (navLogo) {
    navLogo.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Keyboard accessibility for logo
    navLogo.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });
}

// ========================================
// Parallax Hero Background
// ========================================

const heroGradient = document.querySelector('.hero-gradient');
let mouseX = 0;
let mouseY = 0;
let currentX = 0;
let currentY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) - 0.5;
    mouseY = (e.clientY / window.innerHeight) - 0.5;
});

function animateHeroBackground() {
    currentX += (mouseX - currentX) * 0.05;
    currentY += (mouseY - currentY) * 0.05;
    
    if (heroGradient) {
        const translateX = currentX * 30;
        const translateY = currentY * 30;
        heroGradient.style.transform = `translate(${translateX}px, ${translateY}px)`;
    }
    
    requestAnimationFrame(animateHeroBackground);
}

animateHeroBackground();

// ========================================
// Scroll Reveal Animation with IntersectionObserver
// ========================================

const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('revealed');
            }, index * 100);
            revealObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const revealElements = document.querySelectorAll('.reveal-up');
revealElements.forEach(el => revealObserver.observe(el));

// ========================================
// Game Modal System
// ========================================

const modal = document.getElementById('gameModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const modalOverlay = document.querySelector('.modal-overlay');

const gameData = {
    blackjack: {
        title: 'Blackjack Royal',
        description: 'Classic 21 with VIP side bets and premium dealer experience',
        stakes: '$25 — $50,000',
        type: 'Live Dealer',
        players: '1-7',
        rtp: '99.5%',
        features: ['Perfect Pairs', '21+3 Side Bets', 'Insurance', 'Surrender Option', 'Multi-hand Play']
    },
    roulette: {
        title: 'European Roulette',
        description: 'Zero-edge precision wheel with enhanced betting options',
        stakes: '$10 — $100,000',
        type: 'Private Tables',
        players: 'Unlimited',
        rtp: '97.3%',
        features: ['La Partage Rule', 'Neighbor Bets', 'Race Track', 'Statistics Panel', 'Auto Play']
    },
    poker: {
        title: 'Texas Hold\'em Elite',
        description: 'High-stakes tournament room with professional dealers',
        stakes: '$100 — $250,000',
        type: 'Pro Tables',
        players: '2-9',
        rtp: 'Skill-based',
        features: ['Tournament Mode', 'Cash Games', 'Sit & Go', 'Multi-table', 'Hand History']
    },
    baccarat: {
        title: 'Baccarat Prestige',
        description: 'Premium banker experience with commission-free options',
        stakes: '$50 — $500,000',
        type: 'VIP Only',
        players: 'Unlimited',
        rtp: '98.9%',
        features: ['No Commission', 'Dragon Bonus', 'Pair Betting', 'Squeeze Play', 'Roadmap Charts']
    },
    slot1: {
        title: 'Midnight Fortune',
        description: '7-figure progressive jackpot with cascading wins',
        stakes: '$1 — $500',
        type: 'Progressive',
        paylines: '243 Ways',
        rtp: '96.8%',
        features: ['Mega Jackpot', 'Free Spins', 'Multipliers', 'Wild Symbols', 'Bonus Rounds']
    },
    slot2: {
        title: 'Diamond Dynasty',
        description: 'Cascading mega-ways slot with expanding reels',
        stakes: '$0.50 — $250',
        type: 'Megaways',
        paylines: 'Up to 117,649',
        rtp: '97.2%',
        features: ['Cascading Reels', 'Expanding Wilds', 'Buy Feature', 'Free Spins', 'Tumble Mechanic']
    }
};

function openGameModal(gameId) {
    const game = gameData[gameId];
    if (!game) return;
    
    const isSlot = gameId.startsWith('slot');
    
    modalBody.innerHTML = `
        <div class="modal-game-header">
            <div class="modal-game-icon">
                ${document.querySelector(`[data-game="${gameId}"] .game-icon`).outerHTML}
            </div>
            <h2 class="modal-game-title">${game.title}</h2>
            <p class="modal-game-description">${game.description}</p>
        </div>
        
        <div class="modal-game-details">
            <div class="modal-detail-row">
                <span class="modal-detail-label">Betting Range</span>
                <span class="modal-detail-value">${game.stakes}</span>
            </div>
            <div class="modal-detail-row">
                <span class="modal-detail-label">Type</span>
                <span class="modal-detail-value">${game.type}</span>
            </div>
            <div class="modal-detail-row">
                <span class="modal-detail-label">${isSlot ? 'Paylines' : 'Players'}</span>
                <span class="modal-detail-value">${isSlot ? game.paylines : game.players}</span>
            </div>
            <div class="modal-detail-row">
                <span class="modal-detail-label">RTP</span>
                <span class="modal-detail-value">${game.rtp}</span>
            </div>
        </div>
        
        <div style="margin-bottom: 1.5rem;">
            <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 1rem; color: var(--color-emerald-light);">Key Features</h3>
            <ul style="display: flex; flex-direction: column; gap: 0.75rem;">
                ${game.features.map(feature => `
                    <li style="display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; background: rgba(255, 255, 255, 0.02); border-radius: 8px; border: 1px solid var(--color-border);">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <circle cx="10" cy="10" r="9" stroke="var(--color-emerald)" stroke-width="1.5"/>
                            <path d="M6 10 L9 13 L14 7" stroke="var(--color-emerald)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span style="color: var(--color-text-secondary);">${feature}</span>
                    </li>
                `).join('')}
            </ul>
        </div>
        
        <div class="modal-game-actions">
            <button class="btn-secondary btn-large">Demo Play</button>
            <button class="btn-primary btn-large">Play Now</button>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeGameModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Event Listeners for Game Cards
const gameCards = document.querySelectorAll('.game-card');
gameCards.forEach(card => {
    const gameBtn = card.querySelector('.game-btn');
    const gameId = card.getAttribute('data-game');
    
    if (gameBtn && gameId) {
        gameBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openGameModal(gameId);
        });
    }
    
    card.addEventListener('click', () => {
        if (gameId) {
            openGameModal(gameId);
        }
    });
    
    // Keyboard accessibility
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && gameId) {
            openGameModal(gameId);
        }
    });
});

// Modal Close Events
if (modalClose) {
    modalClose.addEventListener('click', closeGameModal);
}

if (modalOverlay) {
    modalOverlay.addEventListener('click', closeGameModal);
}

// ESC Key to Close Modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (modal && modal.classList.contains('active')) {
            closeGameModal();
        }
        if (plansDrawer && plansDrawer.classList.contains('active')) {
            closePlansDrawer();
        }
    }
});

// Prevent modal content clicks from closing modal
const modalContent = document.querySelector('.modal-content');
if (modalContent) {
    modalContent.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

// ========================================
// Smooth Scroll for Navigation Links
// ========================================

const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ========================================
// Explore Games Button Scroll
// ========================================

const exploreGamesBtn = document.getElementById('exploreGamesBtn');
if (exploreGamesBtn) {
    exploreGamesBtn.addEventListener('click', () => {
        const gamesSection = document.getElementById('games');
        if (gamesSection) {
            const offsetTop = gamesSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
}

// ========================================
// Plans Drawer System
// ========================================

const plansDrawer = document.getElementById('plansDrawer');
const morePlansBtn = document.getElementById('morePlansBtn');
const drawerClose = document.getElementById('drawerClose');
const drawerOverlay = document.getElementById('drawerOverlay');

function openPlansDrawer() {
    if (plansDrawer) {
        plansDrawer.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closePlansDrawer() {
    if (plansDrawer) {
        plansDrawer.classList.remove('active');
        document.body.style.overflow = '';
    }
}

if (morePlansBtn) {
    morePlansBtn.addEventListener('click', openPlansDrawer);
}

if (drawerClose) {
    drawerClose.addEventListener('click', closePlansDrawer);
}

if (drawerOverlay) {
    drawerOverlay.addEventListener('click', closePlansDrawer);
}

// Prevent drawer content clicks from closing
const drawerContent = document.querySelector('.drawer-content');
if (drawerContent) {
    drawerContent.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

// ========================================
// Form Validation (Sign Up)
// ========================================

const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const terms = document.getElementById('terms').checked;
        const age = document.getElementById('age').checked;
        
        let isValid = true;
        
        // Validate full name
        if (fullName.length < 2) {
            showError('fullName', 'Please enter your full name');
            isValid = false;
        } else {
            clearError('fullName');
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showError('email', 'Please enter a valid email address');
            isValid = false;
        } else {
            clearError('email');
        }
        
        // Validate username
        if (username.length < 3) {
            showError('username', 'Username must be at least 3 characters');
            isValid = false;
        } else {
            clearError('username');
        }
        
        // Validate password
        if (password.length < 8) {
            showError('password', 'Password must be at least 8 characters');
            isValid = false;
        } else {
            clearError('password');
        }
        
        // Validate confirm password
        if (password !== confirmPassword) {
            showError('confirmPassword', 'Passwords do not match');
            isValid = false;
        } else {
            clearError('confirmPassword');
        }
        
        if (isValid && terms && age) {
            // Form is valid - show success message
            alert('Account created successfully! Welcome to Luna Noir.');
            signupForm.reset();
        }
    });
}

// ========================================
// Form Validation (Sign In)
// ========================================

const signinForm = document.getElementById('signinForm');
if (signinForm) {
    signinForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const emailOrUsername = document.getElementById('emailOrUsername').value.trim();
        const password = document.getElementById('signinPassword').value;
        
        let isValid = true;
        
        if (emailOrUsername.length < 3) {
            showError('emailOrUsername', 'Please enter your email or username');
            isValid = false;
        } else {
            clearError('emailOrUsername');
        }
        
        if (password.length < 8) {
            showError('signinPassword', 'Please enter your password');
            isValid = false;
        } else {
            clearError('signinPassword');
        }
        
        if (isValid) {
            alert('Sign in successful! Welcome back.');
            signinForm.reset();
        }
    });
}

// ========================================
// Form Validation (Affiliate)
// ========================================

const affiliateForm = document.getElementById('affiliateApplicationForm');
if (affiliateForm) {
    affiliateForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const fullName = document.getElementById('affFullName').value.trim();
        const email = document.getElementById('affEmail').value.trim();
        const website = document.getElementById('affWebsite').value.trim();
        const terms = document.getElementById('affTerms').checked;
        
        let isValid = true;
        
        if (fullName.length < 2) {
            alert('Please enter your full name');
            isValid = false;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            isValid = false;
        }
        
        if (website.length < 5) {
            alert('Please enter your website or social media URL');
            isValid = false;
        }
        
        if (!terms) {
            alert('Please agree to the terms and conditions');
            isValid = false;
        }
        
        if (isValid) {
            alert('Application submitted successfully! Our team will review your application within 24 hours.');
            affiliateForm.reset();
        }
    });
}

// Helper functions for form validation
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const formGroup = field.closest('.form-group');
    const errorSpan = document.getElementById(fieldId + 'Error');
    
    if (formGroup) {
        formGroup.classList.add('error');
        formGroup.classList.remove('success');
    }
    
    if (errorSpan) {
        errorSpan.textContent = message;
        errorSpan.style.display = 'block';
    }
}

function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const formGroup = field.closest('.form-group');
    const errorSpan = document.getElementById(fieldId + 'Error');
    
    if (formGroup) {
        formGroup.classList.remove('error');
        formGroup.classList.add('success');
    }
    
    if (errorSpan) {
        errorSpan.textContent = '';
        errorSpan.style.display = 'none';
    }
}

// ========================================
// Input Focus Effects
// ========================================

const formInputs = document.querySelectorAll('.form-input');
formInputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', () => {
        input.parentElement.classList.remove('focused');
    });
});

// ========================================
// Performance: Debounce Resize Events
// ========================================

let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Add any resize-dependent calculations here
    }, 250);
});

// ========================================
// Initialization Log
// ========================================

console.log('%cLuna Noir Casino', 'font-size: 20px; font-weight: bold; color: #D4AF37;');
console.log('%cWhere Fortune Meets Elegance', 'font-size: 12px; color: #047857;');