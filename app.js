// PlastLive Bioplastic Interactive Application
class PlastLiveApp {
    constructor() {
        this.progressBar = document.getElementById('progressBar');
        this.methodCards = document.querySelectorAll('.method-card');
        this.sections = document.querySelectorAll('.section');
        this.expandButtons = document.querySelectorAll('.expand-btn');
        
        this.init();
    }

    init() {
        this.setupProgressBar();
        this.setupMethodCards();
        this.setupScrollAnimations();
        this.setupSmoothScrolling();
        this.addScrollListeners();
        
        // Initialize enhanced features
        setTimeout(() => {
            this.initEnhancedFeatures();
        }, 100);
    }

    // Progress Bar Functionality
    setupProgressBar() {
        const updateProgress = () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            
            this.progressBar.style.width = `${Math.min(Math.max(scrollPercent, 0), 100)}%`;
        };

        window.addEventListener('scroll', updateProgress, { passive: true });
        updateProgress(); // Initialize
    }

    // Method Cards Expand/Collapse - Fixed Implementation
    setupMethodCards() {
        console.log('Setting up method cards...', this.expandButtons.length);
        
        // Initialize all method content to be collapsed
        this.methodCards.forEach(card => {
            const content = card.querySelector('.method-content');
            if (content) {
                content.style.maxHeight = '0px';
                content.style.overflow = 'hidden';
                content.style.transition = 'max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
            }
        });
        
        this.expandButtons.forEach((button, index) => {
            const card = button.closest('.method-card');
            const content = card.querySelector('.method-content');
            
            // Ensure button has proper initial state
            button.textContent = '+';
            button.style.transform = 'rotate(0deg)';
            button.setAttribute('aria-expanded', 'false');
            
            button.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                const isExpanded = card.classList.contains('expanded');
                
                console.log('Card clicked:', index, 'Currently expanded:', isExpanded);

                // Close all other cards first
                this.methodCards.forEach((otherCard, otherIndex) => {
                    if (otherCard !== card && otherCard.classList.contains('expanded')) {
                        this.collapseCard(otherCard);
                    }
                });

                // Toggle current card
                if (isExpanded) {
                    this.collapseCard(card);
                } else {
                    this.expandCard(card);
                    
                    // Smooth scroll to show expanded content after animation
                    setTimeout(() => {
                        const cardRect = card.getBoundingClientRect();
                        const windowHeight = window.innerHeight;
                        
                        // Only scroll if card is not fully visible
                        if (cardRect.bottom > windowHeight || cardRect.top < 100) {
                            card.scrollIntoView({
                                behavior: 'smooth',
                                block: 'start'
                            });
                        }
                    }, 400);
                }
            });

            // Add keyboard support
            button.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    button.click();
                }
            });
            
            // Ensure button is focusable and accessible
            button.setAttribute('tabindex', '0');
            button.setAttribute('role', 'button');
            button.setAttribute('aria-label', 'Expandir información del método');
        });
    }

    expandCard(card) {
        const button = card.querySelector('.expand-btn');
        const content = card.querySelector('.method-content');
        
        if (!content) return;
        
        card.classList.add('expanded');
        button.textContent = '×';
        button.style.transform = 'rotate(45deg)';
        button.setAttribute('aria-expanded', 'true');
        
        // Force a reflow to ensure we get the correct scrollHeight
        content.style.display = 'block';
        const scrollHeight = content.scrollHeight;
        
        // Set max-height for smooth animation
        content.style.maxHeight = scrollHeight + 'px';
        
        console.log('Expanding card, scrollHeight:', scrollHeight);
        
        // Add expanded styling with animation
        setTimeout(() => {
            card.style.transform = 'scale(1.02)';
        }, 100);
        
        setTimeout(() => {
            card.style.transform = 'scale(1)';
        }, 300);
    }

    collapseCard(card) {
        const button = card.querySelector('.expand-btn');
        const content = card.querySelector('.method-content');
        
        if (!content) return;
        
        card.classList.remove('expanded');
        button.textContent = '+';
        button.style.transform = 'rotate(0deg)';
        button.setAttribute('aria-expanded', 'false');
        
        // Collapse with animation
        content.style.maxHeight = '0px';
        card.style.transform = 'scale(1)';
        
        console.log('Collapsing card');
    }

    // Scroll Animations using Intersection Observer
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    
                    // Add staggered animation for grid items
                    if (entry.target.classList.contains('project-grid') ||
                        entry.target.classList.contains('advantages-grid') ||
                        entry.target.classList.contains('results-grid') ||
                        entry.target.classList.contains('legal-grid') ||
                        entry.target.classList.contains('team-grid')) {
                        this.animateGridItems(entry.target);
                    }
                    
                    // Add wave animation for method cards
                    if (entry.target.classList.contains('methods-grid')) {
                        this.animateMethodCards(entry.target);
                    }

                    // Animate comparison cards
                    if (entry.target.classList.contains('impact-comparison')) {
                        this.animateComparisonCards(entry.target);
                    }

                    // Animate survey stats
                    if (entry.target.classList.contains('survey-stats')) {
                        this.animateNumbers(entry.target);
                    }
                }
            });
        }, observerOptions);

        // Observe sections and grids
        this.sections.forEach(section => observer.observe(section));
        
        const grids = document.querySelectorAll('.project-grid, .advantages-grid, .results-grid, .legal-grid, .team-grid, .methods-grid, .impact-comparison, .survey-stats');
        grids.forEach(grid => observer.observe(grid));
    }

    // Animate grid items with staggered delay
    animateGridItems(grid) {
        const items = grid.children;
        Array.from(items).forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px) scale(0.95)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0) scale(1)';
            }, index * 150);
        });
    }

    // Animate method cards with wave effect
    animateMethodCards(grid) {
        const cards = grid.children;
        Array.from(cards).forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(40px) scale(0.9)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0) scale(1)';
                
                // Add special effect for featured card
                if (card.classList.contains('featured')) {
                    setTimeout(() => {
                        card.style.boxShadow = '0 12px 48px rgba(124, 179, 66, 0.2)';
                    }, 300);
                }
            }, index * 200);
        });
    }

    // Animate comparison cards
    animateComparisonCards(container) {
        const cards = container.querySelectorAll('.comparison-card');
        const divider = container.querySelector('.vs-divider');
        
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = index === 0 ? 'translateX(-50px)' : 'translateX(50px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                card.style.opacity = '1';
                card.style.transform = 'translateX(0)';
            }, index * 300);
        });

        if (divider) {
            divider.style.opacity = '0';
            divider.style.transform = 'scale(0) rotate(180deg)';
            
            setTimeout(() => {
                divider.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                divider.style.opacity = '1';
                divider.style.transform = 'scale(1) rotate(0deg)';
            }, 600);
        }
    }

    // Animate numbers with counting effect
    animateNumbers(container) {
        const statNumbers = container.querySelectorAll('.stat-number');
        
        statNumbers.forEach((element, index) => {
            const finalText = element.textContent;
            const finalNumber = parseInt(finalText.replace('%', ''));
            
            if (!isNaN(finalNumber)) {
                element.textContent = '0%';
                
                setTimeout(() => {
                    this.animateCounter(element, 0, finalNumber, 1000, '%');
                }, index * 200);
            }
        });
    }

    // Counter animation helper
    animateCounter(element, start, end, duration, suffix = '') {
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (end - start) * easeOut);
            
            element.textContent = current + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    }

    // Smooth Scrolling for Navigation
    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Additional scroll listeners for enhanced UX
    addScrollListeners() {
        let ticking = false;

        const handleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const scrollTop = window.pageYOffset;
                    
                    // Parallax effect for hero section
                    this.updateParallax(scrollTop);
                    
                    // Update navigation state
                    this.updateNavigationState(scrollTop);
                    
                    // Update progress sections
                    this.updateProgressSections(scrollTop);
                    
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
    }

    // Parallax effect for hero section
    updateParallax(scrollTop) {
        const hero = document.querySelector('.hero');
        if (hero && scrollTop < window.innerHeight) {
            const parallaxSpeed = 0.5;
            hero.style.transform = `translateY(${scrollTop * parallaxSpeed}px)`;
        }
    }

    // Update navigation state
    updateNavigationState(scrollTop) {
        const sections = document.querySelectorAll('.section');
        sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isVisible) {
                section.classList.add('in-view');
                
                // Add special effects for certain sections
                if (section.classList.contains('methods-section')) {
                    this.highlightFeaturedMethod();
                }
            }
        });
    }

    // Update progress sections with scroll-based reveals
    updateProgressSections(scrollTop) {
        const progressElements = document.querySelectorAll('.stat-item, .result-item, .effectiveness-item');
        
        progressElements.forEach((element, index) => {
            const rect = element.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight * 0.8;
            
            if (isVisible && !element.classList.contains('animated')) {
                element.classList.add('animated');
                setTimeout(() => {
                    element.style.transform = 'scale(1.05)';
                    setTimeout(() => {
                        element.style.transform = 'scale(1)';
                    }, 200);
                }, index * 100);
            }
        });
    }

    // Highlight featured method
    highlightFeaturedMethod() {
        const featuredCard = document.querySelector('.method-card.featured');
        if (featuredCard && !featuredCard.classList.contains('highlighted')) {
            featuredCard.classList.add('highlighted');
            
            setTimeout(() => {
                featuredCard.style.borderColor = 'var(--color-lime-green)';
                featuredCard.style.boxShadow = '0 0 30px rgba(124, 179, 66, 0.3)';
            }, 500);
        }
    }

    // Enhanced hover effects
    addHoverEffects() {
        const cards = document.querySelectorAll('.project-card, .advantage-card, .team-card, .result-card, .legal-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transition = 'all 0.3s ease';
                card.style.transform = 'translateY(-8px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });

        // Enhanced effects for application tags
        const tags = document.querySelectorAll('.application-tag, .property-tag');
        tags.forEach(tag => {
            tag.addEventListener('mouseenter', () => {
                tag.style.transition = 'all 0.3s ease';
                tag.style.transform = 'translateY(-3px) scale(1.05)';
            });
            
            tag.addEventListener('mouseleave', () => {
                tag.style.transform = 'translateY(0) scale(1)';
            });
        });

        // Special effect for the VS divider
        const vsDivider = document.querySelector('.vs-divider');
        if (vsDivider) {
            vsDivider.addEventListener('mouseenter', () => {
                vsDivider.style.transform = 'scale(1.2) rotate(360deg)';
                vsDivider.style.background = 'var(--color-lime-green)';
            });
            
            vsDivider.addEventListener('mouseleave', () => {
                vsDivider.style.transform = 'scale(1) rotate(0deg)';
                vsDivider.style.background = 'var(--color-forest-green)';
            });
        }
    }

    // Add ripple effect to buttons and interactive elements
    addRippleEffect() {
        const buttons = document.querySelectorAll('.expand-btn');
        
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                const ripple = document.createElement('span');
                const rect = button.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.6);
                    transform: scale(0);
                    animation: ripple 0.6s ease-out;
                    left: ${x}px;
                    top: ${y}px;
                    width: ${size}px;
                    height: ${size}px;
                    pointer-events: none;
                `;
                
                button.style.position = 'relative';
                button.style.overflow = 'hidden';
                button.appendChild(ripple);
                
                setTimeout(() => ripple.remove(), 600);
            });
        });

        // Add ripple animation CSS
        if (!document.querySelector('#ripple-style')) {
            const style = document.createElement('style');
            style.id = 'ripple-style';
            style.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(2);
                        opacity: 0;
                    }
                }
                
                .stat-item.animated {
                    transition: transform 0.3s ease;
                }
                
                .method-card.highlighted {
                    transition: all 0.5s ease;
                }
                
                .vs-divider {
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                }
                
                .method-content {
                    transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    overflow: hidden;
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Keyboard navigation support
    addKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // Escape key closes all expanded method cards
            if (e.key === 'Escape') {
                this.methodCards.forEach(card => {
                    if (card.classList.contains('expanded')) {
                        this.collapseCard(card);
                    }
                });
            }
            
            // Arrow key navigation for method cards
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                const focusedButton = document.activeElement;
                if (focusedButton && focusedButton.classList.contains('expand-btn')) {
                    e.preventDefault();
                    const buttons = Array.from(this.expandButtons);
                    const currentIndex = buttons.indexOf(focusedButton);
                    
                    let nextIndex;
                    if (e.key === 'ArrowDown') {
                        nextIndex = (currentIndex + 1) % buttons.length;
                    } else {
                        nextIndex = currentIndex === 0 ? buttons.length - 1 : currentIndex - 1;
                    }
                    
                    buttons[nextIndex].focus();
                }
            }
        });
    }

    // Touch/swipe support for mobile
    addTouchSupport() {
        let startY = 0;
        let startTime = 0;

        document.addEventListener('touchstart', (e) => {
            startY = e.touches[0].clientY;
            startTime = Date.now();
        }, { passive: true });

        document.addEventListener('touchend', (e) => {
            const endY = e.changedTouches[0].clientY;
            const endTime = Date.now();
            const distance = startY - endY;
            const duration = endTime - startTime;
            
            // Detect swipe up gesture for quick navigation
            if (Math.abs(distance) > 50 && duration < 300) {
                if (distance > 0) {
                    // Swipe up - scroll to next section
                    this.scrollToNextSection();
                } else {
                    // Swipe down - scroll to previous section
                    this.scrollToPreviousSection();
                }
            }
        }, { passive: true });
    }

    scrollToNextSection() {
        const sections = Array.from(this.sections);
        const currentScroll = window.pageYOffset;
        
        for (let section of sections) {
            const rect = section.getBoundingClientRect();
            if (rect.top > 100) {
                section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                break;
            }
        }
    }

    scrollToPreviousSection() {
        const sections = Array.from(this.sections).reverse();
        const currentScroll = window.pageYOffset;
        
        for (let section of sections) {
            const rect = section.getBoundingClientRect();
            if (rect.top < -100) {
                section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                break;
            }
        }
    }

    // Initialize enhanced features
    initEnhancedFeatures() {
        this.addHoverEffects();
        this.addRippleEffect();
        this.addKeyboardNavigation();
        this.addTouchSupport();
        
        // Add loading completion class
        document.body.classList.add('app-loaded');
        
        console.log('PlastLive enhanced features initialized');
    }
}

// Performance optimization: Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing PlastLive app...');
    const app = new PlastLiveApp();
    
    // Store app instance globally for debugging
    window.plastLiveApp = app;
});

// Add loading animation and initial setup
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Trigger initial hero animations
    setTimeout(() => {
        const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-institution, .hero-decoration');
        heroElements.forEach((element, index) => {
            element.style.animationDelay = `${index * 0.3}s`;
            element.classList.add('animate');
        });
    }, 100);
    
    // Initialize institutional branding animation
    setTimeout(() => {
        const institutionCard = document.querySelector('.institution-card');
        if (institutionCard) {
            institutionCard.style.transform = 'scale(0.8) rotate(-5deg)';
            institutionCard.style.opacity = '0';
            
            setTimeout(() => {
                institutionCard.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                institutionCard.style.transform = 'scale(1) rotate(0deg)';
                institutionCard.style.opacity = '1';
            }, 100);
        }
    }, 1500);
});

// Handle resize events for responsive behavior
window.addEventListener('resize', throttle(() => {
    const progressBar = document.getElementById('progressBar');
    if (progressBar) {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = `${Math.min(Math.max(scrollPercent, 0), 100)}%`;
    }
    
    // Update CSS variables for viewport height
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
    
    // Recalculate expanded card heights
    if (window.plastLiveApp) {
        setTimeout(() => {
            window.plastLiveApp.methodCards.forEach(card => {
                if (card.classList.contains('expanded')) {
                    const content = card.querySelector('.method-content');
                    if (content) {
                        content.style.maxHeight = content.scrollHeight + 'px';
                    }
                }
            });
        }, 100);
    }
}, 250));

// Initialize CSS variables
function updateCSSVariables() {
    const root = document.documentElement;
    const vh = window.innerHeight * 0.01;
    root.style.setProperty('--vh', `${vh}px`);
}

// Performance monitoring
function logPerformance() {
    if (window.performance && window.performance.timing) {
        const timing = window.performance.timing;
        const loadTime = timing.loadEventEnd - timing.navigationStart;
        console.log(`PlastLive app loaded in ${loadTime}ms`);
    }
}

updateCSSVariables();

// Log performance after everything loads
window.addEventListener('load', () => {
    setTimeout(logPerformance, 100);
});