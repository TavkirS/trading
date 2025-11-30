// ===== MAIN JAVASCRIPT FILE =====

// DOM Elements
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navList = document.querySelector('.nav-list');
const coursesContainer = document.querySelector('.courses-container');
const sliderBtns = document.querySelectorAll('.slider-btn');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const carouselIndicators = document.querySelectorAll('.indicator');
const contactForm = document.getElementById('contactForm');
const statNumbers = document.querySelectorAll('.stat-number');

// ===== THEME TOGGLE =====
function toggleTheme() {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);

    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'light') {
        icon.className = 'fas fa-moon';
    } else {
        icon.className = 'fas fa-sun';
    }
}

function loadSavedTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

// ===== MOBILE MENU =====
function toggleMobileMenu() {
    navList.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
}

// ===== COURSE SLIDER =====
function slideCourses(direction) {
    const scrollAmount = 320; // Course card width + gap
    const currentScroll = coursesContainer.scrollLeft;

    if (direction === 'next') {
        coursesContainer.scrollTo({
            left: currentScroll + scrollAmount,
            behavior: 'smooth'
        });
    } else {
        coursesContainer.scrollTo({
            left: currentScroll - scrollAmount,
            behavior: 'smooth'
        });
    }
}

// ===== TESTIMONIAL CAROUSEL =====
let currentTestimonial = 0;
let testimonialInterval;

function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
        card.style.transform = `translateX(${100 * (i - index)}%)`;
    });

    carouselIndicators.forEach((indicator, i) => {
        indicator.classList.toggle('active', i === index);
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}

function startTestimonialCarousel() {
    testimonialInterval = setInterval(nextTestimonial, 5000);
}

function stopTestimonialCarousel() {
    clearInterval(testimonialInterval);
}

// ===== CALCULATOR FUNCTIONS =====
function calculateSIP() {
    const amount = parseFloat(document.getElementById('sip-amount').value) || 0;
    const years = parseFloat(document.getElementById('sip-years').value) || 0;
    const rate = parseFloat(document.getElementById('sip-return').value) || 0;

    if (amount <= 0 || years <= 0 || rate <= 0) {
        alert('Please enter valid values');
        return;
    }

    const monthlyRate = rate / 100 / 12;
    const months = years * 12;

    const totalInvested = amount * months;
    const futureValue = amount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
    const totalReturns = futureValue - totalInvested;

    animateNumber('sip-total-investment', totalInvested);
    animateNumber('sip-total-returns', totalReturns);
    animateNumber('sip-final-amount', futureValue);
}

function calculatePL() {
    const buyPrice = parseFloat(document.getElementById('pl-buy-price').value) || 0;
    const sellPrice = parseFloat(document.getElementById('pl-sell-price').value) || 0;
    const quantity = parseFloat(document.getElementById('pl-quantity').value) || 0;

    if (buyPrice <= 0 || sellPrice <= 0 || quantity <= 0) {
        alert('Please enter valid values');
        return;
    }

    const perSharePL = sellPrice - buyPrice;
    const totalPL = perSharePL * quantity;
    const percentage = (perSharePL / buyPrice) * 100;

    document.getElementById('pl-per-share').textContent = `₹${perSharePL.toFixed(2)}`;
    animateNumber('pl-total', totalPL);
    document.getElementById('pl-percentage').textContent = `${percentage.toFixed(2)}%`;

    // Color coding
    const totalElement = document.getElementById('pl-total');
    const percentageElement = document.getElementById('pl-percentage');

    if (totalPL >= 0) {
        totalElement.style.color = 'var(--accent-green)';
        percentageElement.style.color = 'var(--accent-green)';
    } else {
        totalElement.style.color = '#ff4757';
        percentageElement.style.color = '#ff4757';
    }
}

function calculateCAGR() {
    const initial = parseFloat(document.getElementById('cagr-initial').value) || 0;
    const final = parseFloat(document.getElementById('cagr-final').value) || 0;
    const years = parseFloat(document.getElementById('cagr-years').value) || 0;

    if (initial <= 0 || final <= 0 || years <= 0) {
        alert('Please enter valid values');
        return;
    }

    const cagr = (Math.pow(final / initial, 1 / years) - 1) * 100;
    const totalReturn = ((final - initial) / initial) * 100;
    const annualReturn = totalReturn / years;

    document.getElementById('cagr-result').textContent = `${cagr.toFixed(2)}%`;
    document.getElementById('cagr-total-return').textContent = `${totalReturn.toFixed(2)}%`;
    document.getElementById('cagr-annual-return').textContent = `${annualReturn.toFixed(2)}%`;
}

// ===== NUMBER ANIMATION =====
function animateNumber(elementId, targetValue) {
    const element = document.getElementById(elementId);
    const startValue = 0;
    const duration = 1000;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentValue = startValue + (targetValue - startValue) * easeOut;

        if (targetValue >= 1000000) {
            element.textContent = `₹${(currentValue / 1000000).toFixed(2)}M`;
        } else if (targetValue >= 1000) {
            element.textContent = `₹${(currentValue / 1000).toFixed(1)}K`;
        } else {
            element.textContent = `₹${Math.round(currentValue)}`;
        }

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// ===== STATS COUNTER ANIMATION =====
function animateStats() {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        animateNumber(stat.id, target);
    });
}

// ===== WHATSAPP FORM SUBMISSION =====
function submitWhatsAppForm(event) {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const mobile = formData.get('mobile');
    const course = formData.get('course');

    const courseNames = {
        'intraday': 'Intraday Trading Masterclass',
        'options': 'Options Buying & Selling',
        'swing': 'Swing Trading Strategies',
        'psychology': 'Market Psychology & Mindset'
    };

    const message = `Hi! I'm ${name} (${email}, ${mobile}). I'm interested in the ${courseNames[course] || 'trading courses'}. Please provide more information.`;

    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank');

    // Reset form
    contactForm.reset();
}

// ===== SCROLL ANIMATIONS =====
function handleScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Observe feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
        observer.observe(card);
    });

    // Observe course cards
    document.querySelectorAll('.course-card').forEach(card => {
        observer.observe(card);
    });
}

// ===== SMOOTH SCROLLING =====
function smoothScrollToSection(event) {
    event.preventDefault();
    const targetId = event.target.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// ===== MARKET WIDGET ANIMATION =====
function animateMarketWidgets() {
    // Simulate live market data updates
    setInterval(() => {
        const widgets = document.querySelectorAll('.market-widget');

        widgets.forEach(widget => {
            const valueElement = widget.querySelector('.widget-value');
            const changeElement = widget.querySelector('.widget-change');

            // Random small change simulation
            const currentValue = parseFloat(valueElement.textContent.replace(/,/g, ''));
            const change = (Math.random() - 0.5) * 0.1; // Small random change
            const newValue = currentValue * (1 + change / 100);

            // Update value with animation
            animateNumber(valueElement.id, newValue);

            // Update change indicator
            const changePercent = change.toFixed(2);
            changeElement.textContent = `${changePercent >= 0 ? '+' : ''}${changePercent}%`;

            if (changePercent >= 0) {
                changeElement.className = 'widget-change positive';
            } else {
                changeElement.className = 'widget-change negative';
            }
        });
    }, 5000); // Update every 5 seconds
}

// ===== PARTICLE ANIMATION (Optional Background Effect) =====
function createParticles() {
    const heroSection = document.querySelector('.hero');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: var(--accent-green);
            border-radius: 50%;
            opacity: ${Math.random() * 0.5 + 0.1};
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${Math.random() * 10 + 10}s linear infinite;
        `;

        heroSection.appendChild(particle);
    }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Load saved theme
    loadSavedTheme();

    // Initialize scroll animations
    handleScrollAnimations();

    // Start testimonial carousel
    showTestimonial(currentTestimonial);
    startTestimonialCarousel();

    // Animate stats when about section is visible
    const aboutSection = document.querySelector('.about');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statsObserver.observe(aboutSection);

    // Create particles
    createParticles();

    // Start market widget animations
    animateMarketWidgets();

    // Add CSS for floating particles
    const particleCSS = document.createElement('style');
    particleCSS.textContent = `
        @keyframes float {
            0% { transform: translateY(0px) translateX(0px); }
            33% { transform: translateY(-20px) translateX(10px); }
            66% { transform: translateY(-10px) translateX(-10px); }
            100% { transform: translateY(0px) translateX(0px); }
        }
    `;
    document.head.appendChild(particleCSS);
});

// ===== EVENT LISTENERS =====
themeToggle.addEventListener('click', toggleTheme);
mobileMenuToggle.addEventListener('click', toggleMobileMenu);
contactForm.addEventListener('submit', submitWhatsAppForm);

// Slider controls
sliderBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const direction = btn.classList.contains('next') ? 'next' : 'prev';
        slideCourses(direction);
    });
});

// Carousel indicators
carouselIndicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        currentTestimonial = index;
        showTestimonial(currentTestimonial);
        stopTestimonialCarousel();
        startTestimonialCarousel();
    });
});

// Navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', smoothScrollToSection);
});

// Mobile menu links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (navList.classList.contains('active')) {
            toggleMobileMenu();
        }
    });
});

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', function(event) {
    // Theme toggle with 'T' key
    if (event.key.toLowerCase() === 't') {
        toggleTheme();
    }

    // Course slider navigation
    if (event.key === 'ArrowLeft' && coursesContainer) {
        slideCourses('prev');
    }
    if (event.key === 'ArrowRight' && coursesContainer) {
        slideCourses('next');
    }

    // Testimonial navigation
    if (event.key === 'ArrowUp') {
        stopTestimonialCarousel();
        currentTestimonial = Math.max(0, currentTestimonial - 1);
        showTestimonial(currentTestimonial);
        startTestimonialCarousel();
    }
    if (event.key === 'ArrowDown') {
        stopTestimonialCarousel();
        currentTestimonial = Math.min(testimonialCards.length - 1, currentTestimonial + 1);
        showTestimonial(currentTestimonial);
        startTestimonialCarousel();
    }
});

// ===== PERFORMANCE OPTIMIZATION =====
// Throttle scroll events
let scrollTimeout;
window.addEventListener('scroll', function() {
    if (!scrollTimeout) {
        scrollTimeout = setTimeout(function() {
            // Handle scroll-based animations here if needed
            scrollTimeout = null;
        }, 16); // ~60fps
    }
});

// ===== ERROR HANDLING =====
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    // Could send to error tracking service
});

// ===== ACCESSIBILITY =====
document.addEventListener('DOMContentLoaded', function() {
    // Add ARIA labels where needed
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        if (!input.getAttribute('aria-label') && input.previousElementSibling?.tagName === 'LABEL') {
            input.setAttribute('aria-label', input.previousElementSibling.textContent);
        }
    });

    // Keyboard navigation for carousel
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            const focusedElement = document.activeElement;
            if (focusedElement.classList.contains('indicator')) {
                e.preventDefault();
                focusedElement.click();
            }
        }
    });
});
