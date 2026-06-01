// Main JavaScript for Denotate Website

// Carousel Auto-play (if needed)
document.addEventListener('DOMContentLoaded', function() {
    // Initialize carousel if it exists
    const carousel = document.querySelector('#heroCarousel');
    if (carousel) {
        // Bootstrap carousel is already initialized via data-bs-ride
        // Add any custom carousel functionality here if needed
    }
    
    // Form validation helpers
    initializeFormValidation();
});

// Form Validation
function initializeFormValidation() {
    // Phone number validation
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function() {
            this.value = this.value.replace(/[^0-9]/g, '');
        });
    });
    
    // Aadhar number validation
    const aadharInputs = document.querySelectorAll('input[id*="aadhar"], input[id*="Aadhar"]');
    aadharInputs.forEach(input => {
        input.addEventListener('input', function() {
            this.value = this.value.replace(/[^0-9]/g, '');
        });
    });
    
    // Number input validation
    const numberInputs = document.querySelectorAll('input[type="number"]');
    numberInputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.value < 0) {
                this.value = 0;
            }
        });
    });
}

// Service Selection Helper
function selectService(serviceType, cardElement) {
    // Remove selected class from all cards
    document.querySelectorAll('.service-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Uncheck all checkboxes
    document.querySelectorAll('input[name="service"]').forEach(checkbox => {
        checkbox.checked = false;
    });
    
    // Select the clicked service
    const checkbox = document.getElementById(serviceType);
    if (checkbox) {
        checkbox.checked = true;
        cardElement.classList.add('selected');
    }
}

// OTP Input Auto-focus
function initializeOTPInputs() {
    const otpInputs = document.querySelectorAll('.otp-input');
    otpInputs.forEach((input, index) => {
        input.addEventListener('input', function() {
            if (this.value && index < otpInputs.length - 1) {
                otpInputs[index + 1].focus();
            }
        });
        
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' && !this.value && index > 0) {
                otpInputs[index - 1].focus();
            }
        });
    });
}

// Smooth Scroll
function smoothScroll(target) {
    document.querySelector(target).scrollIntoView({
        behavior: 'smooth'
    });
}

// Form Data Storage Helper
function storeFormData(key, data) {
    try {
        sessionStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
        console.error('Error storing form data:', e);
    }
}

function getFormData(key) {
    try {
        const data = sessionStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (e) {
        console.error('Error retrieving form data:', e);
        return null;
    }
}

// Initialize OTP inputs if on OTP page
if (document.querySelector('.otp-input')) {
    initializeOTPInputs();
}

// Animated Number Counter
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16); // 60fps
    let current = start;
    const suffix = element.getAttribute('data-suffix') || '';
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        // Format number with commas (or just the number if it's small like "2")
        let formatted;
        if (target >= 1000) {
            formatted = Math.floor(current).toLocaleString('en-IN');
        } else {
            formatted = Math.floor(current);
        }
        
        element.textContent = formatted + (suffix ? ' ' + suffix : '');
    }, 16);
}

// Initialize counters when stats section is visible
function initializeCounters() {
    const counters = document.querySelectorAll('.count-number');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// Update Copyright Year
function updateCopyrightYear() {
    const copyrightElement = document.getElementById('copyright-year');
    if (copyrightElement) {
        copyrightElement.textContent = new Date().getFullYear();
    }
}

// FAQ Accordion Functionality
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items smoothly
            faqItems.forEach(faqItem => {
                if (faqItem !== item && faqItem.classList.contains('active')) {
                    faqItem.classList.remove('active');
                }
            });
            
            // Toggle clicked item
            if (isActive) {
                item.classList.remove('active');
            } else {
                // Use requestAnimationFrame for smoother transition
                requestAnimationFrame(() => {
                    item.classList.add('active');
                });
            }
        });
    });
}

// Scroll to Top Button Functionality
function initializeScrollToTop() {
    const scrollButton = document.getElementById('scrollToTop');
    if (!scrollButton) return;
    
    // Show/hide button based on scroll position
    function toggleScrollButton() {
        if (window.pageYOffset > 300) {
            scrollButton.classList.add('show');
        } else {
            scrollButton.classList.remove('show');
        }
    }
    
    // Smooth scroll to top
    scrollButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Throttle scroll event for better performance
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                toggleScrollButton();
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Initial check
    toggleScrollButton();
}

// Initialize counters on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeCounters();
    initializeStickyNav();
    initializeLanguageSelector();
    updateCopyrightYear();
    initializeFAQ();
    initializeScrollToTop();
});

// Sticky Navigation Scroll Handler
function initializeStickyNav() {
    const stickyNav = document.getElementById('stickyNav');
    const heroCarousel = document.querySelector('.hero-carousel');
    
    if (!stickyNav || !heroCarousel) return;
    
    const heroHeight = heroCarousel.offsetHeight;
    
    function handleScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > heroHeight - 100) {
            stickyNav.classList.add('scrolled');
        } else {
            stickyNav.classList.remove('scrolled');
        }
    }
    
    // Initial check
    handleScroll();
    
    // Throttle scroll event for better performance
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                handleScroll();
                ticking = false;
            });
            ticking = true;
        }
    });
}

// Language Selector Handler
function initializeLanguageSelector() {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            langButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get selected language
            const selectedLang = this.getAttribute('data-lang');
            
            // Store language preference
            localStorage.setItem('selectedLanguage', selectedLang);
            
            // You can add language switching logic here
            // For now, it just updates the UI
            console.log('Language changed to:', selectedLang);
        });
    });
    
    // Load saved language preference
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang) {
        langButtons.forEach(btn => {
            if (btn.getAttribute('data-lang') === savedLang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }
}

// Export functions for use in inline scripts
window.selectService = selectService;
window.storeFormData = storeFormData;
window.getFormData = getFormData;

