// ==========================================
// PORTFOLIO JAVASCRIPT - ANIMATIONS & INTERACTIONS
// ==========================================

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navbar = document.querySelector('.navbar');
const navItems = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('.section');
const contactForm = document.getElementById('contactForm');
const downloadResume = document.querySelector('.download-resume');
const skillBars = document.querySelectorAll('.skill-progress');

// ==========================================
// HAMBURGER MENU FUNCTIONALITY
// ==========================================
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu when a link is clicked
navItems.forEach(item => {
    item.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ==========================================
// SCROLL ANIMATIONS & EFFECTS
// ==========================================

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            
            // Trigger skill bars animation
            if (entry.target.classList.contains('skills')) {
                animateSkillBars();
            }
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
sections.forEach(section => {
    observer.observe(section);
});

// ==========================================
// SKILL BARS ANIMATION
// ==========================================
function animateSkillBars() {
    skillBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
}

// ==========================================
// NAVBAR BACKGROUND ON SCROLL
// ==========================================
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
    }
});

// ==========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const offsetTop = target.offsetTop - 60;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==========================================
// CONTACT FORM HANDLING
// ==========================================
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;

        if (!name || !email || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email', 'error');
            return;
        }

        // EmailJS integration
        emailjs.send("service_xs02xjo", "template_6973izc", {
            from_name: name,
            from_email: email,
            message: message
        }, "1gNYRzCMln8m9nUc2")
        .then(() => {
            showNotification("Message sent successfully! I'll get back to you soon.", "success");
            this.reset();
        })
        .catch((error) => {
            console.error("EmailJS Error:", error);
            showNotification("Failed to send message. Please try again later.", "error");
        });
    });
}

// ==========================================
// NOTIFICATION SYSTEM
// ==========================================
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 0.8rem;
        z-index: 2000;
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ==========================================
// DOWNLOAD RESUME FUNCTIONALITY
// ==========================================
if (downloadResume) {
    downloadResume.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Direct Google Drive download link
        const driveLink = "https://drive.google.com/uc?export=download&id=1fS2wYbtUHwU-3z3kZr1GfO5Cyh8Zunnw";

        const element = document.createElement('a');
        element.setAttribute('href', driveLink);
        element.setAttribute('download', 'Athul_V_Pillai_Resume.pdf'); // optional filename hint
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);

        showNotification('Resume download started!', 'success');
    });
}

// ==========================================
// TYPING ANIMATION FOR HERO TITLE
// ==========================================
function createTypingAnimation() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;
    
    const text = heroTitle.innerText;
    heroTitle.innerText = '';
    let index = 0;
    
    function type() {
        if (index < text.length) {
            heroTitle.innerText += text.charAt(index);
            index++;
            setTimeout(type, 50);
        }
    }
    
    // Start typing after page loads
    setTimeout(type, 500);
}

// ==========================================
// PARALLAX EFFECT
// ==========================================
function createParallaxEffect() {
    const heroSection = document.querySelector('.hero');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (heroSection) {
            heroSection.style.backgroundPosition = `0 ${scrollY * 0.5}px`;
        }
    });
}

// ==========================================
// ACTIVE SECTION HIGHLIGHT IN NAV
// ==========================================
function updateActiveNav() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// ==========================================
// COUNTER ANIMATION FOR STATS
// ==========================================
function animateCounters() {
    const stats = document.querySelectorAll('.stat-card h3');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const target = parseFloat(element.innerText);
                const increment = target / 100;
                let current = 0;
                
                const counter = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        element.innerText = Math.round(target * 10) / 10;
                        clearInterval(counter);
                    } else {
                        element.innerText = Math.round(current * 10) / 10;
                    }
                }, 20);
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    stats.forEach(stat => observer.observe(stat));
}

// ==========================================
// PROJECT CARD HOVER EFFECTS
// ==========================================
function enhanceProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ==========================================
// THEME TOGGLE (Optional - for future use)
// ==========================================
function createThemeToggle() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (prefersDark) {
        // You can add dark theme support here
        document.body.classList.add('dark-theme');
    }
}

// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'scroll-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #6366f1, #764ba2);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        z-index: 999;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    `;
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
}

// ==========================================
// INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
// ==========================================
function observeElements() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe various elements
    document.querySelectorAll('.project-card, .cert-card, .interest-card, .skill-category').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ==========================================
// LAZY LOADING FOR IMAGES (when images are added)
// ==========================================
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ==========================================
// KEYBOARD NAVIGATION
// ==========================================
function enableKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        const navLinks = document.querySelectorAll('.nav-links a');
        
        // Press 's' to focus on skills section
        if (e.key === 's' || e.key === 'S') {
            document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        }
        
        // Press 'c' to focus on contact section
        if (e.key === 'c' || e.key === 'C') {
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }
        
        // Press 'Home' to go to top
        if (e.key === 'Home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
}

// ==========================================
// STAR GENERATION FOR HERO SECTION
// ==========================================
function generateStars() {
    const starsContainer = document.querySelector('.hero');
    if (!starsContainer) return;
    
    for (let i = 0; i < 20; i++) {
        const star = document.createElement('div');
        star.className = 'stars';
        star.style.cssText = `
            position: absolute;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            width: ${Math.random() * 3}px;
            height: ${Math.random() * 3}px;
            animation-delay: ${Math.random() * 3}s;
            z-index: 0;
        `;
        starsContainer.appendChild(star);
    }
}

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all features
    createTypingAnimation();
    createParallaxEffect();
    updateActiveNav();
    animateCounters();
    enhanceProjectCards();
    createThemeToggle();
    createScrollToTopButton();
    observeElements();
    initLazyLoading();
    enableKeyboardNavigation();
    generateStars();
    
    // Add loading complete indicator
    document.body.classList.add('loaded');
    
    console.log('Portfolio loaded and ready!');
});

// ==========================================
// PERFORMANCE MONITORING
// ==========================================
if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page loaded in ' + pageLoadTime + 'ms');
    });
}

// ==========================================
// ERROR HANDLING
// ==========================================
window.addEventListener('error', (event) => {
    console.error('An error occurred:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
});
