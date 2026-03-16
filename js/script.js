(function() {
    'use strict';

    // EmailJS Configuration
    if (window.emailjs) {
        emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your EmailJS public key
    }

    // DOM Elements
    const loader = document.querySelector('.loader');
    const navbar = document.getElementById('navbar');
    const orderModal = document.getElementById('orderModal');
    const selectedPlan = document.getElementById('selectedPlan');
    const orderForm = document.getElementById('orderForm');
    const contactForm = document.getElementById('contactForm');
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    // Loading Screen
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 2000);
    });

    // Navbar Scroll Effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // Mobile Menu Toggle
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-open');
        mobileToggle.classList.toggle('open');
    });

    // Smooth Scroll Functions
    window.scrollToPricing = () => {
        document.getElementById('pricing').scrollIntoView({ 
            behavior: 'smooth' 
        });
    };

    window.scrollToContact = () => {
        document.getElementById('contact').scrollIntoView({ 
            behavior: 'smooth' 
        });
    };

    // Modal Functions
    window.openOrder = (plan) => {
        selectedPlan.value = plan;
        orderModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.closeOrder = () => {
        orderModal.classList.remove('active');
        document.body.style.overflow = '';
    };

    // Close Modal on Outside Click
    orderModal.addEventListener('click', (e) => {
        if (e.target === orderModal) {
            closeOrder();
        }
    });

    // Close Modal on Escape Key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && orderModal.classList.contains('active')) {
            closeOrder();
        }
    });

    // Form Submission Handler
    function handleFormSubmit(event, successMessage) {
        event.preventDefault();

        if (!window.emailjs) {
            alert('Email service not configured. Please contact us directly.');
            return;
        }

        const form = event.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        // Disable button and show loading
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form)
            .then(() => {
                alert(successMessage);
                form.reset();
                if (form === orderForm) {
                    closeOrder();
                }
            })
            .catch((error) => {
                console.error('EmailJS error:', error);
                alert('Failed to send message. Please try again or email us directly.');
            })
            .finally(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            });
    }

    // Event Listeners
    if (orderForm) {
        orderForm.addEventListener('submit', (e) => handleFormSubmit(e, 'Your project enquiry sent successfully! We\'ll respond within 24 hours.'));
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => handleFormSubmit(e, 'Message sent successfully! We\'ll get back to you soon.'));
    }

    // Reveal Animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal, .about-card, .service-card, .pricing-card, .step').forEach(el => {
        revealObserver.observe(el);
    });

    // Services Band Animation Restart
    const servicesTrack = document.querySelector('.services-track');
    if (servicesTrack) {
        servicesTrack.addEventListener('mouseenter', () => {
            servicesTrack.style.animationPlayState = 'paused';
        });
        servicesTrack.addEventListener('mouseleave', () => {
            servicesTrack.style.animationPlayState = 'running';
        });
    }

    // Navbar Links Smooth Scroll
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
            // Close mobile menu
            navLinks.classList.remove('mobile-open');
            mobileToggle.classList.remove('open');
        });
    });

    // Add mobile menu styles
    const style = document.createElement('style');
    style.textContent = `
        .nav-links.mobile-open {
            display: flex !important;
            position: fixed;
            top: 80px;
            left: 0;
            right: 0;
            background: rgba(15, 15, 35, 0.98);
            flex-direction: column;
            padding: 2rem;
            gap: 1rem;
            backdrop-filter: blur(20px);
        }
        
        .mobile-menu-toggle.open span:nth-child(1) {
            transform: rotate(45deg) translate(6px, 6px);
        }
        
        .mobile-menu-toggle.open span:nth-child(2) {
            opacity: 0;
        }
        
        .mobile-menu-toggle.open span:nth-child(3) {
            transform: rotate(-45deg) translate(6px, -6px);
        }
    `;
    document.head.appendChild(style);

})();