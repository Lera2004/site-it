// ========== SMOOTH SCROLLING ==========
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

// (burger/menu removed — no mobile toggle required)
// ========== SCROLL ANIMATIONS ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.team-card, .culture-item, .about-card, .stat-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========== BURGER MENU TOGGLE (mobile) ==========
document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('burgerBtn');
    const mobileNav = document.getElementById('mobileNav');
    if (!burger || !mobileNav) return;

    function closeMenu() {
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('open');
        mobileNav.setAttribute('aria-hidden', 'true');
    }

    function openMenu() {
        burger.classList.add('open');
        burger.setAttribute('aria-expanded', 'true');
        mobileNav.classList.add('open');
        mobileNav.setAttribute('aria-hidden', 'false');
    }

    burger.addEventListener('click', (e) => {
        e.stopPropagation();
        const opened = burger.classList.contains('open');
        if (opened) closeMenu(); else openMenu();
    });

    // Close when a mobile link is clicked
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => closeMenu()));

    // Close on overlay background click or outside click, and on Escape
    document.addEventListener('click', (e) => {
        if (!mobileNav.classList.contains('open')) return;
        // click directly on overlay background -> close
        if (e.target === mobileNav) {
            closeMenu();
            return;
        }
        // otherwise, if click is outside both nav and burger -> close
        if (!mobileNav.contains(e.target) && !burger.contains(e.target)) {
            closeMenu();
        }
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });
});

// ========== ACTIVE NAVIGATION HIGHLIGHT ==========
window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ========== STATS NUMBER COUNTER ANIMATION ==========
function animateStatNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsSection = document.querySelector('.stats');
    
    if (!statsSection) return;
    
    const observerOptions = {
        threshold: 0.5,
    };
    
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach(el => {
                    if (el.dataset.animated === 'true') return;
                    
                    const text = el.textContent;
                    const number = parseInt(text.replace(/[^0-9]/g, ''));
                    const suffix = text.replace(/[0-9]/g, '');
                    
                    if (isNaN(number)) return;
                    
                    let current = 0;
                    const increment = Math.ceil(number / 50);
                    const duration = 2000;
                    const stepDuration = duration / (number / increment);
                    
                    const counter = setInterval(() => {
                        current += increment;
                        if (current >= number) {
                            current = number;
                            clearInterval(counter);
                            el.dataset.animated = 'true';
                        }
                        el.textContent = current + suffix;
                    }, stepDuration);
                });
                
                statsObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
}

animateStatNumbers();

// ========== BUTTON RIPPLE EFFECT ==========
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// ========== DYNAMIC STYLES ==========
const style = document.createElement('style');
style.textContent = `
    .cta-button {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background-color: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .nav-link.active {
        color: var(--secondary-color);
        border-bottom: 2px solid var(--secondary-color);
        padding-bottom: 0.25rem;
    }
`;
document.head.appendChild(style);

console.log('✅ Скрипт завантажений успішно!');
