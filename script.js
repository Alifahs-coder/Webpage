// ===================================
// ALLICOE PROJECTS - JAVASCRIPT
// ===================================

// ===================================
// SMOOTH SCROLL & NAVIGATION
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize navigation
    initializeNavigation();
    
    // Initialize scroll animations
    initializeScrollAnimations();
    
    // Initialize form
    initializeForm();
    
    // Initialize hamburger menu
    initializeHamburger();
});

/**
 * Initialize Navigation
 */
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Close mobile menu if open
            const mobileMenu = document.querySelector('.nav-links');
            if (mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                document.querySelector('.hamburger').classList.remove('active');
            }
        });
    });
    
    // Update active link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
}

/**
 * Update Active Navigation Link on Scroll
 */
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}

/**
 * Initialize Scroll Animations
 */
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all elements with fade-in class
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

/**
 * Initialize Form
 */
function initializeForm() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                projectType: document.getElementById('projectType').value,
                message: document.getElementById('message').value,
                submittedAt: new Date().toISOString()
            };
            
            // Validate form
            if (!validateForm(formData)) {
                showFormError('Please fill in all required fields');
                return;
            }
            
            // Submit form (log to console for now)
            console.log('Form submitted:', formData);
            
            // Show success message
            showFormSuccess(form);
            
            // Reset form
            form.reset();
        });
    }
}

/**
 * Validate Form Data
 */
function validateForm(data) {
    if (!data.name || !data.email || !data.projectType || !data.message) {
        return false;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        return false;
    }
    
    return true;
}

/**
 * Show Form Success Message
 */
function showFormSuccess(form) {
    const successMessage = document.createElement('div');
    successMessage.className = 'form-success';
    successMessage.style.cssText = `
        background-color: #d4edda;
        color: #155724;
        padding: 1rem;
        border-radius: 4px;
        margin-bottom: 1rem;
        border: 1px solid #c3e6cb;
    `;
    successMessage.textContent = '✓ Thank you! Your inquiry has been sent successfully. We\'ll contact you within 24 hours.';
    
    form.parentNode.insertBefore(successMessage, form);
    
    // Remove success message after 5 seconds
    setTimeout(() => {
        successMessage.remove();
    }, 5000);
}

/**
 * Show Form Error Message
 */
function showFormError(message) {
    const errorMessage = document.createElement('div');
    errorMessage.className = 'form-error';
    errorMessage.style.cssText = `
        background-color: #f8d7da;
        color: #721c24;
        padding: 1rem;
        border-radius: 4px;
        margin-bottom: 1rem;
        border: 1px solid #f5c6cb;
    `;
    errorMessage.textContent = '✗ ' + message;
    
    const form = document.getElementById('contactForm');
    form.parentNode.insertBefore(errorMessage, form);
    
    // Remove error message after 5 seconds
    setTimeout(() => {
        errorMessage.remove();
    }, 5000);
}

/**
 * Initialize Hamburger Menu
 */
function initializeHamburger() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
}

/**
 * Lazy Load Images
 */
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for browsers without IntersectionObserver
        images.forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        });
    }
}

/**
 * Utility: Scroll to Element
 */
function scrollToElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

/**
 * Utility: Get Query Parameters
 */
function getQueryParams() {
    const params = {};
    const queryString = window.location.search.slice(1);
    
    if (queryString) {
        queryString.split('&').forEach(param => {
            const [key, value] = param.split('=');
            params[decodeURIComponent(key)] = decodeURIComponent(value);
        });
    }
    
    return params;
}

/**
 * Utility: Format Date
 */
function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString('en-AU', options);
}

/**
 * Utility: Debounce Function
 */
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

/**
 * Handle Window Resize Events
 */
window.addEventListener('resize', debounce(function() {
    // Handle resize events
    console.log('Window resized');
}, 250));

/**
 * Analytics Placeholder
 * Replace with your actual analytics code
 */
function trackEvent(eventName, eventData) {
    console.log('Event tracked:', eventName, eventData);
    // Add your analytics tracking code here
    // Example: gtag('event', eventName, eventData);
}

/**
 * Track Navigation Clicks
 */
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function() {
        const sectionId = this.getAttribute('href').slice(1);
        trackEvent('navigation_click', { section: sectionId });
    });
});

/**
 * Track Form Submissions
 */
document.getElementById('contactForm')?.addEventListener('submit', function() {
    trackEvent('form_submission', { form: 'contact' });
});

// ===================================
// LOG ON LOAD
// ===================================

console.log('Allicoe Projects - Website Loaded');
console.log('Current Page:', window.location.pathname);
console.log('User Agent:', navigator.userAgent);
