// Wait for DOM content to be loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize typing animation
    initTypingAnimation();

    // Initialize scroll progress indicator
    initScrollProgress();

    // Initialize header scroll effects
    initHeaderScroll();

    // Initialize particle background
    initParticles();

    // Initialize mobile menu toggle
    initMobileMenu();

    // Initialize scroll animations
    initScrollAnimations();

    // Initialize skills section
    initSkills();

    // Initialize logo click behavior
    initLogoClick();

    // Initialize stat counters
    initStatCounters();

    // Initialize contact form validation
    initContactForm();
});

// Scroll Progress Indicator
function initScrollProgress() {
    const scrollProgress = document.querySelector('.scroll-progress');
    
    if (!scrollProgress) return;

    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercentage = (scrollTop / scrollHeight) * 100;
        
        scrollProgress.style.width = `${scrollPercentage}%`;
    });
}

// Header Scroll Effects
function initHeaderScroll() {
    const header = document.querySelector('.header');
    const navLinks = document.querySelectorAll('.nav__link');
    let lastScrollTop = 0;
    let ticking = false;

    if (!header) return;

    function updateHeader() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add scrolled class for styling
        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Update active navigation link based on scroll position
        const sections = document.querySelectorAll('section[id]');
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        // Update active nav link
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });

        lastScrollTop = scrollTop;
        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateHeader);
            ticking = true;
        }
    }

    window.addEventListener('scroll', requestTick);

    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = header.offsetHeight;
                // Add extra offset for better visual spacing
                const extraOffset = 20;
                const targetPosition = targetSection.offsetTop - headerHeight - extraOffset;
                
                window.scrollTo({
                    top: Math.max(0, targetPosition),
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Particle Background
function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Particle settings
    const particleCount = 100;
    const particles = [];
    const colors = ['#00d4ff', '#8b5cf6', '#ff0080', '#00ff88'];
    
    // Create particles
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2 + 1,
            color: colors[Math.floor(Math.random() * colors.length)],
            speed: Math.random() * 0.5 + 0.1,
            directionX: Math.random() * 2 - 1,
            directionY: Math.random() * 2 - 1
        });
    }
    
    // Animation function
    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            // Move particles
            particle.x += particle.directionX * particle.speed;
            particle.y += particle.directionY * particle.speed;
            
            // Bounce off edges
            if (particle.x < 0 || particle.x > canvas.width) {
                particle.directionX *= -1;
            }
            
            if (particle.y < 0 || particle.y > canvas.height) {
                particle.directionY *= -1;
            }
            
            // Draw particles
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.fill();
        });
        
        // Connect particles
        connectParticles();
    }
    
    // Connect particles with lines
    function connectParticles() {
        const maxDistance = 150;
        
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < maxDistance) {
                    const opacity = 1 - (distance / maxDistance);
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(0, 212, 255, ${opacity * 0.2})`;
                    ctx.lineWidth = 1;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    // Handle window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
    
    // Start animation
    animate();
}

// Mobile Menu Toggle
function initMobileMenu() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navOverlay = document.getElementById('navOverlay');
    
    console.log('Mobile menu init:', { navToggle, navMenu, navOverlay });
    
    if (!navToggle || !navMenu) {
        console.error('Mobile menu elements not found');
        return;
    }

    function toggleMenu() {
        console.log('Toggle menu called');
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        if (navOverlay) navOverlay.classList.toggle('active');
        
        console.log('Menu active:', navMenu.classList.contains('active'));
        
        // Add body scroll lock when menu is open
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    function closeMenu() {
        console.log('Close menu called');
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        if (navOverlay) navOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Toggle menu on hamburger click
    navToggle.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Hamburger clicked');
        toggleMenu();
    });

    // Close menu on overlay click
    if (navOverlay) {
        navOverlay.addEventListener('click', closeMenu);
    }

    // Close mobile menu when clicking on a nav link
    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
            // Smooth scroll to section after short delay for menu animation
            setTimeout(() => {
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    const headerElement = document.querySelector('.header');
                    const headerHeight = headerElement ? headerElement.offsetHeight : 75;
                    const extraOffset = 20;
                    const targetPosition = target.offsetTop - headerHeight - extraOffset;
                    
                    window.scrollTo({
                        top: Math.max(0, targetPosition),
                        behavior: 'smooth'
                    });
                }
            }, 300);
        });
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMenu();
        }
    });
}

// Scroll Animations
function initScrollAnimations() {
    // Animate elements when they enter the viewport
    const animateElements = document.querySelectorAll('.section__title, .skill-category, .timeline-item, .contact__item, .contact__form');
    const projectCards = document.querySelectorAll('.project-card');
    
    // Standard animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, { threshold: 0.1 });
    
    // Staggered project card animations
    const projectObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const index = Array.from(projectCards).indexOf(entry.target);
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, index * 150); // 150ms delay between cards
            }
        });
    }, { threshold: 0.2 });
    
    animateElements.forEach(element => {
        observer.observe(element);
    });
    
    projectCards.forEach(card => {
        projectObserver.observe(card);
    });
}

// Advanced Skills Section
function initSkills() {
    // Initialize skill tabs
    const tabs = document.querySelectorAll('.skills__tab');
    const skillCards = document.querySelectorAll('.skill-card');
    
    // Tab switching functionality
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.getAttribute('data-category');
            
            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Filter skill cards
            skillCards.forEach((card, index) => {
                const cardCategory = card.getAttribute('data-category');
                
                if (category === 'all' || cardCategory === category) {
                    card.classList.remove('hidden');
                    setTimeout(() => {
                        card.classList.add('animate');
                    }, index * 100);
                } else {
                    card.classList.add('hidden');
                    card.classList.remove('animate');
                }
            });
        });
    });
    
    // Initialize progress rings
    const progressRings = document.querySelectorAll('.progress-ring__progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target.getAttribute('data-progress');
                
                // Check screen size and set appropriate radius
                let radius;
                if (window.innerWidth <= 480) {
                    radius = 14; // extra small mobile
                } else if (window.innerWidth <= 768) {
                    radius = 16; // mobile
                } else {
                    radius = 20; // desktop
                }
                
                const circumference = 2 * Math.PI * radius;
                const strokeDashoffset = circumference - (progress / 100) * circumference;
                
                // Update stroke-dasharray to match the radius
                entry.target.style.strokeDasharray = circumference;
                entry.target.style.strokeDashoffset = circumference;
                
                // Animate the progress ring
                setTimeout(() => {
                    entry.target.style.strokeDashoffset = strokeDashoffset;
                }, 500);
            }
        });
    }, { threshold: 0.3 });
    
    progressRings.forEach(ring => {
        observer.observe(ring);
    });
    
    // Initialize skill cards animation
    const skillCardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting && !entry.target.classList.contains('hidden')) {
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, index * 150);
            }
        });
    }, { threshold: 0.2 });
    
    skillCards.forEach(card => {
        skillCardObserver.observe(card);
    });
}

// Stat Counters
function initStatCounters() {
    const counters = document.querySelectorAll('.stat__number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                let count = 0;
                const updateCounter = () => {
                    const increment = target / 50;
                    if (count < target) {
                        count += increment;
                        entry.target.textContent = Math.ceil(count);
                        setTimeout(updateCounter, 20);
                    } else {
                        entry.target.textContent = target;
                    }
                };
                updateCounter();
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// Contact Form Validation
function initContactForm() {
    // Initialize EmailJS with your Public Key (not service ID)
    console.log('Initializing EmailJS...');
    
    // Check if EmailJS is loaded
    if (typeof emailjs === 'undefined') {
        console.error('EmailJS library not loaded!');
        return;
    }
    
    // Initialize with your PUBLIC KEY (different from service ID)
    emailjs.init("fIfGGKhryP6owzDsX"); // This should be your PUBLIC KEY from EmailJS dashboard
    
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) {
        console.error('Contact form not found!');
        return;
    }

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        console.log('Form submitted, processing...');
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('from_name');
        const email = formData.get('from_email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        console.log('Form data:', { name, email, subject, message });
        
        // Validation
        const inputs = contactForm.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = 'var(--neon-magenta)';
                input.classList.add('error');
                
                // Reset border after a delay
                setTimeout(() => {
                    input.style.borderColor = '';
                    input.classList.remove('error');
                }, 2000);
            } else {
                input.style.borderColor = 'var(--neon-green)';
                input.classList.add('success');
            }
        });
        
        if (!isValid) {
            showMessage('Please fill in all fields', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showMessage('Please enter a valid email address', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.querySelector('.btn__text').textContent;
        submitBtn.querySelector('.btn__text').textContent = 'Sending...';
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');
        
        try {
            console.log('Sending email via EmailJS...');
            
            // Send email using EmailJS
            const response = await emailjs.send(
                "service_j06tn7q", // Replace with your new service ID if you created a new one
                "template_qhx75ib", // Your EmailJS TEMPLATE ID
                {
                    from_name: name,
                    from_email: email,
                    subject: subject,
                    message: message,
                    to_email: "dipanajnmon09@gmail.com",
                    sent_at: new Date().toLocaleString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                        timeZoneName: 'short'
                    })
                }
            );
            
            console.log('Email sent successfully:', response);
            showMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Reset input styles
            inputs.forEach(input => {
                input.style.borderColor = '';
                input.classList.remove('success', 'error');
            });
            
            // Extra button reset for success case
            if (submitBtn) {
                const btnText = submitBtn.querySelector('.btn__text');
                if (btnText) {
                    btnText.textContent = originalText;
                }
                submitBtn.disabled = false;
                submitBtn.classList.remove('loading');
                console.log('Success: Button state reset immediately');
            }
            
        } catch (error) {
            console.error('Detailed error sending email:', error);
            console.error('Error status:', error.status);
            console.error('Error text:', error.text);
            console.error('Error response:', error.response);
            
            // More specific error messages
            let errorMessage = 'Failed to send message. ';
            
            if (error.status === 400) {
                errorMessage += 'Template configuration error. Please check EmailJS template variables.';
                console.error('Template variables issue - check if template has: from_name, from_email, subject, message, to_email, sent_at');
            } else if (error.status === 401) {
                errorMessage += 'Authentication failed. Please check your EmailJS public key.';
                console.error('Public key issue - current key: fIfGGKhryP6owzDsX');
            } else if (error.status === 404) {
                errorMessage += 'Service or template not found. Please check your service and template IDs.';
                console.error('Service ID: service_ig66c8g, Template ID: template_qhx75ib');
            } else if (error.status === 402) {
                errorMessage += 'Payment required. Your EmailJS account may have exceeded the free quota.';
            } else if (error.text && error.text.includes('rate')) {
                errorMessage += 'Rate limit exceeded. Please try again later.';
            } else if (error.name === 'NetworkError' || error.message.includes('fetch')) {
                errorMessage += 'Network error. Please check your internet connection.';
            } else {
                errorMessage += `Unexpected error: ${error.message || 'Unknown error'}`;
            }
            
            showMessage(errorMessage, 'error');
            
            // Show detailed error for debugging
            console.group('EmailJS Debug Information');
            console.log('Public Key:', 'fIfGGKhryP6owzDsX');
            console.log('Service ID:', 'service_ig66c8g');
            console.log('Template ID:', 'template_qhx75ib');
            console.log('Form Data:', { name, email, subject, message });
            console.log('Full Error Object:', error);
            console.groupEnd();
        } finally {
            // Reset button state - Enhanced version
            console.log('Resetting button state...');
            
            if (submitBtn) {
                // Reset text
                const btnText = submitBtn.querySelector('.btn__text');
                if (btnText) {
                    btnText.textContent = originalText;
                    console.log('Button text reset to:', originalText);
                }
                
                // Reset button state
                submitBtn.disabled = false;
                submitBtn.classList.remove('loading');
                
                // Force remove loading class and styles
                setTimeout(() => {
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                    console.log('Button state force reset completed');
                }, 100);
                
                console.log('Button reset completed');
            }
        }
    });
    
    // Helper function to show messages
    function showMessage(text, type) {
        // Remove existing messages
        const existingMessage = contactForm.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create new message
        const messageDiv = document.createElement('div');
        messageDiv.className = `form-message form-message--${type}`;
        messageDiv.innerHTML = `
            <div class="form-message__content">
                <div class="form-message__icon">
                    ${type === 'success' ? 
                        '<svg viewBox="0 0 24 24" fill="none"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' :
                        '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" stroke-width="2"/><line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" stroke-width="2"/></svg>'
                    }
                </div>
                <span class="form-message__text">${text}</span>
            </div>
        `;
        
        // Add message to form
        const formFooter = contactForm.querySelector('.form__footer');
        formFooter.appendChild(messageDiv);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
}

// Utility function to manually reset contact button if it gets stuck
function resetContactButton() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        if (submitBtn) {
            const btnText = submitBtn.querySelector('.btn__text');
            if (btnText) {
                btnText.textContent = 'Send Message';
            }
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
            console.log('Contact button manually reset');
        }
    }
}

// Make reset function globally available for debugging
window.resetContactButton = resetContactButton;

// Logo Click Behavior
function initLogoClick() {
    const logoLink = document.querySelector('.nav__brand-link');
    
    if (!logoLink) return;

    logoLink.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Go to Top Button
const goToTopBtn = document.getElementById('goToTopBtn');

// Show button when user scrolls down 200px
window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
        goToTopBtn.classList.add('visible');
    } else {
        goToTopBtn.classList.remove('visible');
    }
});

// Smooth scroll to top when button is clicked
goToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Typing Animation
function initTypingAnimation() {
    const typedTextSpan = document.querySelector('.typed-text');
    const cursorSpan = document.querySelector('.cursor');

    if (!typedTextSpan || !cursorSpan) return;

    const textArray = [
        "I create beautiful web experiences",
        "I build responsive applications",
        "I love clean, efficient code",
        "I'm passionate about UI/UX design",
        "I turn ideas into reality"
    ];
    
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000; // Delay between current and next text
    
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            if (!cursorSpan.classList.contains("typing")) {
                cursorSpan.classList.add("typing");
            }
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            cursorSpan.classList.remove("typing");
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            if (!cursorSpan.classList.contains("typing")) {
                cursorSpan.classList.add("typing");
            }
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            cursorSpan.classList.remove("typing");
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 1100);
        }
    }

    // Start the typing animation
    if (textArray.length) setTimeout(type, newTextDelay + 250);
}

// Experience Section Animations
function initExperienceAnimations() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, index * 200);
            }
        });
    }, observerOptions);
    
    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });
    
    // Add hover effects for stat numbers
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const originalNumber = stat.textContent;
        
        stat.addEventListener('mouseenter', () => {
            animateNumber(stat, 0, parseInt(originalNumber), 1000);
        });
    });
}

function animateNumber(element, start, end, duration) {
    const startTime = performance.now();
    const suffix = element.textContent.includes('+') ? '+' : '';
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(start + (end - start) * easeOutQuart);
        
        element.textContent = current + suffix;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

// Initialize experience animations when DOM is loaded
document.addEventListener('DOMContentLoaded', initExperienceAnimations);

// Contact Section Animations and Interactions
function initContactAnimations() {
    const contactCards = document.querySelectorAll('.contact__card');
    const formControls = document.querySelectorAll('.form-control');
    const contactForm = document.getElementById('contactForm');
    
    // Contact cards hover effects
    contactCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Form input animations
    formControls.forEach(input => {
        // Floating label effect
        input.addEventListener('input', () => {
            const label = input.closest('.form-group').querySelector('.form-label');
            if (input.value.length > 0) {
                label.style.color = 'var(--color-primary)';
                label.style.transform = 'translateY(-2px)';
            } else {
                label.style.color = 'var(--color-text)';
                label.style.transform = 'translateY(0)';
            }
        });
    });
    
    // Form submission
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const submitBtn = e.target.querySelector('.btn--form');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = `
        <div class="btn__spinner">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="31.416" stroke-dashoffset="31.416">
                    <animate attributeName="stroke-dasharray" dur="2s" values="0 31.416;15.708 15.708;0 31.416" repeatCount="indefinite"/>
                    <animate attributeName="stroke-dashoffset" dur="2s" values="0;-15.708;-31.416" repeatCount="indefinite"/>
                </circle>
            </svg>
        </div>
        <span>Sending...</span>
    `;
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual form handling)
    setTimeout(() => {
        // Show success state
        submitBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>Message Sent!</span>
        `;
        
        // Reset form
        e.target.reset();
        
        // Show success notification
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        
        // Reset button after delay
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 3000);
    }, 2000);
}

function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
        <div class="notification__content">
            <svg class="notification__icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
                ${type === 'success' 
                    ? '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
                    : '<path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
                }
            </svg>
            <span>${message}</span>
        </div>
        <button class="notification__close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </button>
    `;
    
    // Add notification styles
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 2rem;
            right: 2rem;
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(50, 184, 198, 0.3);
            border-radius: 12px;
            padding: 1rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 400px;
        }
        .notification--success {
            border-color: rgba(34, 197, 94, 0.3);
        }
        .notification__content {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            color: var(--color-text);
        }
        .notification__icon {
            color: var(--color-primary);
        }
        .notification__close {
            background: none;
            border: none;
            color: var(--color-text-secondary);
            cursor: pointer;
            padding: 0.25rem;
            border-radius: 4px;
            transition: all 0.2s ease;
        }
        .notification__close:hover {
            background: rgba(255, 255, 255, 0.1);
            color: var(--color-text);
        }
    `;
    
    if (!document.querySelector('.notification-styles')) {
        style.className = 'notification-styles';
        document.head.appendChild(style);
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    const autoRemove = setTimeout(() => {
        removeNotification(notification);
    }, 5000);
    
    // Close button handler
    notification.querySelector('.notification__close').addEventListener('click', () => {
        clearTimeout(autoRemove);
        removeNotification(notification);
    });
}

function removeNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Initialize contact animations when DOM is loaded
document.addEventListener('DOMContentLoaded', initContactAnimations);

// ========================================
//  BEAUTIFUL SNOWFALL EFFECT
// ========================================

function createSnowfall() {
    const snowfallContainer = document.getElementById('snowfallContainer');
    if (!snowfallContainer) return;

    // Different snowflake characters for variety
    const snowflakeChars = ['❄', '❅', '❆', '✻', '✼', '❋', '✽', '❊'];
    
    // Maximum number of snowflakes based on screen size
    const maxSnowflakes = window.innerWidth < 768 ? 25 : 50;
    let snowflakeCount = 0;

    function createSnowflake() {
        if (snowflakeCount >= maxSnowflakes) return;

        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        
        // Random snowflake character
        snowflake.textContent = snowflakeChars[Math.floor(Math.random() * snowflakeChars.length)];
        
        // Random starting position
        snowflake.style.left = Math.random() * 100 + '%';
        
        // Random animation duration between 10-25 seconds
        const duration = Math.random() * 15 + 10;
        snowflake.style.animationDuration = duration + 's';
        
        // Random horizontal drift
        const drift = (Math.random() - 0.5) * 200;
        snowflake.style.setProperty('--drift', drift + 'px');
        
        // Add special effects to some snowflakes
        const effectRandom = Math.random();
        if (effectRandom < 0.1) {
            snowflake.classList.add('glow');
        } else if (effectRandom < 0.2) {
            snowflake.classList.add('sparkle');
        }
        
        // Add custom CSS variables for individual animation
        snowflake.style.setProperty('--random-x', Math.random() * 100 + 'px');
        
        snowfallContainer.appendChild(snowflake);
        snowflakeCount++;

        // Remove snowflake after animation completes
        setTimeout(() => {
            if (snowflake.parentNode) {
                snowflake.parentNode.removeChild(snowflake);
                snowflakeCount--;
            }
        }, duration * 1000);
    }

    // Create initial batch of snowflakes
    for (let i = 0; i < Math.min(10, maxSnowflakes); i++) {
        setTimeout(() => createSnowflake(), i * 200);
    }

    // Continuously create new snowflakes
    const snowflakeInterval = setInterval(() => {
        createSnowflake();
    }, 800);

    // Pause/resume snowfall when page visibility changes
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            clearInterval(snowflakeInterval);
        } else {
            // Resume snowfall when page becomes visible
            setInterval(() => {
                createSnowflake();
            }, 800);
        }
    });

    // Adjust snowfall on window resize
    window.addEventListener('resize', () => {
        const newMaxSnowflakes = window.innerWidth < 768 ? 25 : 50;
        if (newMaxSnowflakes < maxSnowflakes) {
            // Remove excess snowflakes for smaller screens
            const snowflakes = snowfallContainer.querySelectorAll('.snowflake');
            for (let i = newMaxSnowflakes; i < snowflakes.length; i++) {
                if (snowflakes[i]) {
                    snowflakes[i].remove();
                    snowflakeCount--;
                }
            }
        }
    });
}

// Enhanced snowfall with wind effect
function addWindEffect() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes windySnowfall {
            0% {
                transform: translateY(-100vh) translateX(0px) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 0.8;
            }
            25% {
                transform: translateY(-75vh) translateX(20px) rotate(90deg);
            }
            50% {
                transform: translateY(-50vh) translateX(-10px) rotate(180deg);
            }
            75% {
                transform: translateY(-25vh) translateX(30px) rotate(270deg);
            }
            90% {
                opacity: 0.8;
            }
            100% {
                transform: translateY(100vh) translateX(var(--random-x)) rotate(360deg);
                opacity: 0;
            }
        }
        
        .snowflake:nth-child(6n) {
            animation-name: windySnowfall;
        }
    `;
    document.head.appendChild(style);
}

// Initialize beautiful snowfall effect
function initSnowfall() {
    // Add wind effect styles
    addWindEffect();
    
    // Start snowfall after a short delay
    setTimeout(() => {
        createSnowfall();
    }, 1000);
}

// Start snowfall when DOM is ready
document.addEventListener('DOMContentLoaded', initSnowfall);

// ========================================
//  GLOBAL DOT LIGHTING EFFECTS
// ========================================

function createDotLightingEffect() {
    const dotContainer = document.getElementById('dotLightingContainer');
    if (!dotContainer) return;

    // Different dot types and colors
    const dotTypes = ['small', 'medium', 'large'];
    const dotEffects = ['neon-blue', 'neon-pink', 'neon-green', 'cluster'];
    
    // Maximum number of dots based on screen size
    const maxDots = window.innerWidth < 768 ? 35 : 60;
    let dotCount = 0;

    function createDot() {
        if (dotCount >= maxDots) return;

        const dot = document.createElement('div');
        dot.className = 'dot-light';
        
        // Random size
        const sizeType = dotTypes[Math.floor(Math.random() * dotTypes.length)];
        dot.classList.add(sizeType);
        
        // Random effect (30% chance for special effects)
        if (Math.random() < 0.3) {
            const effect = dotEffects[Math.floor(Math.random() * dotEffects.length)];
            dot.classList.add(effect);
        }
        
        // Special shooting star effect (5% chance)
        if (Math.random() < 0.05) {
            dot.classList.add('shooting');
        }
        
        // Random position
        dot.style.left = Math.random() * 100 + '%';
        dot.style.top = Math.random() * 100 + '%';
        
        // Random animation delay
        dot.style.animationDelay = Math.random() * 5 + 's';
        
        // Random animation duration variation
        const baseDuration = parseFloat(getComputedStyle(dot).animationDuration) || 3;
        const variation = (Math.random() - 0.5) * 1; // ±0.5s variation
        dot.style.animationDuration = (baseDuration + variation) + 's';
        
        dotContainer.appendChild(dot);
        dotCount++;

        // Remove dot after a lifecycle (longer for persistent effect)
        setTimeout(() => {
            if (dot.parentNode) {
                dot.parentNode.removeChild(dot);
                dotCount--;
            }
        }, (15 + Math.random() * 10) * 1000); // 15-25 seconds
    }

    // Create initial batch of dots
    for (let i = 0; i < Math.min(20, maxDots); i++) {
        setTimeout(() => createDot(), i * 150);
    }

    // Continuously create new dots
    const dotInterval = setInterval(() => {
        createDot();
    }, 1200);

    // Create special cluster effects periodically
    setInterval(() => {
        createDotCluster();
    }, 8000);

    function createDotCluster() {
        const clusterSize = 3 + Math.floor(Math.random() * 4); // 3-6 dots
        const centerX = Math.random() * 80 + 10; // 10-90% to avoid edges
        const centerY = Math.random() * 80 + 10;
        
        for (let i = 0; i < clusterSize; i++) {
            if (dotCount >= maxDots) break;
            
            const clusterDot = document.createElement('div');
            clusterDot.className = 'dot-light cluster';
            
            // Position around cluster center
            const offsetX = (Math.random() - 0.5) * 10; // ±5% spread
            const offsetY = (Math.random() - 0.5) * 10;
            
            clusterDot.style.left = Math.max(0, Math.min(100, centerX + offsetX)) + '%';
            clusterDot.style.top = Math.max(0, Math.min(100, centerY + offsetY)) + '%';
            
            // Add special cluster colors
            const clusterColors = ['neon-blue', 'neon-pink'];
            clusterDot.classList.add(clusterColors[Math.floor(Math.random() * clusterColors.length)]);
            
            clusterDot.style.animationDelay = i * 0.2 + 's';
            
            dotContainer.appendChild(clusterDot);
            dotCount++;
            
            // Remove cluster dot
            setTimeout(() => {
                if (clusterDot.parentNode) {
                    clusterDot.parentNode.removeChild(clusterDot);
                    dotCount--;
                }
            }, 8000);
        }
    }

    // Pause/resume when page visibility changes
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            clearInterval(dotInterval);
        } else {
            // Resume dot creation
            setInterval(() => {
                createDot();
            }, 1200);
        }
    });

    // Interactive effect: create dots on mouse movement (throttled)
    let mouseTimer;
    document.addEventListener('mousemove', (e) => {
        if (mouseTimer) return;
        
        mouseTimer = setTimeout(() => {
            if (Math.random() < 0.1 && dotCount < maxDots) { // 10% chance
                const mouseDot = document.createElement('div');
                mouseDot.className = 'dot-light small neon-blue';
                mouseDot.style.left = (e.clientX / window.innerWidth) * 100 + '%';
                mouseDot.style.top = (e.clientY / window.innerHeight) * 100 + '%';
                mouseDot.style.animationDuration = '1s';
                
                dotContainer.appendChild(mouseDot);
                dotCount++;
                
                setTimeout(() => {
                    if (mouseDot.parentNode) {
                        mouseDot.parentNode.removeChild(mouseDot);
                        dotCount--;
                    }
                }, 1000);
            }
            mouseTimer = null;
        }, 100);
    });

    // Adjust on window resize
    window.addEventListener('resize', () => {
        const newMaxDots = window.innerWidth < 768 ? 35 : 60;
        if (newMaxDots < maxDots) {
            const dots = dotContainer.querySelectorAll('.dot-light');
            for (let i = newMaxDots; i < dots.length; i++) {
                if (dots[i]) {
                    dots[i].remove();
                    dotCount--;
                }
            }
        }
    });
}

// Enhanced lighting effects for special occasions
function addSpecialLightingEffects() {
    // Add aurora-like background effect
    const style = document.createElement('style');
    style.textContent = `
        .dot-lighting-container::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: radial-gradient(
                ellipse at 20% 30%, 
                rgba(0, 212, 255, 0.03) 0%, 
                transparent 50%
            ),
            radial-gradient(
                ellipse at 80% 70%, 
                rgba(255, 20, 147, 0.03) 0%, 
                transparent 50%
            ),
            radial-gradient(
                ellipse at 50% 50%, 
                rgba(138, 43, 226, 0.02) 0%, 
                transparent 50%
            );
            animation: auroraShift 20s ease-in-out infinite;
            pointer-events: none;
        }
        
        @keyframes auroraShift {
            0%, 100% {
                opacity: 0.3;
                transform: scale(1) rotate(0deg);
            }
            33% {
                opacity: 0.6;
                transform: scale(1.1) rotate(120deg);
            }
            66% {
                opacity: 0.4;
                transform: scale(0.9) rotate(240deg);
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize beautiful dot lighting effects
function initDotLighting() {
    // Add special lighting effects
    addSpecialLightingEffects();
    
    // Start dot creation after a short delay
    setTimeout(() => {
        createDotLightingEffect();
    }, 500);
}

// Start dot lighting when DOM is ready
document.addEventListener('DOMContentLoaded', initDotLighting);