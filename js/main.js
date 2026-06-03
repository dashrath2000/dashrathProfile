// Javascript Controllers for Dashrath's Portfolio Showcase

document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize Lucide Vector Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // -------------------------------------------------------------
    // 1. Mobile Menu Navigation Logic
    // -------------------------------------------------------------
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const menuToggleIcon = menuToggle ? menuToggle.querySelector('i') : null;

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            
            // Toggle menu icon between burger and close x
            if (menuToggleIcon && typeof lucide !== 'undefined') {
                const isActive = navMenu.classList.contains('active');
                menuToggle.innerHTML = isActive 
                    ? '<i data-lucide="x"></i>' 
                    : '<i data-lucide="menu"></i>';
                lucide.createIcons();
            }
        });
    }

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                if (menuToggle && menuToggleIcon && typeof lucide !== 'undefined') {
                    menuToggle.innerHTML = '<i data-lucide="menu"></i>';
                    lucide.createIcons();
                }
            }
        });
    });

    // Close menu when clicking outside of it
    document.addEventListener('click', (event) => {
        if (navMenu && navMenu.classList.contains('active') && !navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
            navMenu.classList.remove('active');
            if (menuToggle && menuToggleIcon && typeof lucide !== 'undefined') {
                menuToggle.innerHTML = '<i data-lucide="menu"></i>';
                lucide.createIcons();
            }
        }
    });


    // -------------------------------------------------------------
    // 2. Sticky Header and Scroll Indicators
    // -------------------------------------------------------------
    const header = document.querySelector('.header');
    const backToTopBtn = document.getElementById('back-to-top-btn');

    const handleScrollEffects = () => {
        const scrollY = window.scrollY;
        
        // Sticky Header class toggling
        if (header) {
            if (scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
        
        // Back To Top button visibility toggling
        if (backToTopBtn) {
            if (scrollY > 500) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }
    };

    window.addEventListener('scroll', handleScrollEffects);
    handleScrollEffects(); // Trigger once on load in case page was reloaded halfway down

    // Back to top click action
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }


    // -------------------------------------------------------------
    // 3. Scroll Reveal (Animate on Scroll) using IntersectionObserver
    // -------------------------------------------------------------
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    // -------------------------------------------------------------
    // 4. Portfolio Filters Logic
    // -------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.btn-filter');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active status from other buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Set active to current clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const categories = card.getAttribute('data-category').split(' ');
                
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    card.classList.remove('hide');
                    // Add fade-in transition
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        card.style.transition = 'all 0.4s ease-out';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });


    // -------------------------------------------------------------
    // 5. Active Nav Highlight on Scroll
    // -------------------------------------------------------------
    const sections = document.querySelectorAll('section');

    const navHighlightObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-10% 0px -60% 0px'
    });

    sections.forEach(section => {
        navHighlightObserver.observe(section);
    });


    // -------------------------------------------------------------
    // 6. Contact Form Processing & Success Toast Overlay
    // -------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const toastSuccess = document.getElementById('toast-success');

    if (contactForm && toastSuccess) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Select submit button
            const submitBtn = contactForm.querySelector('.form-submit-btn');
            const submitText = submitBtn.querySelector('span');
            const originalText = submitText.textContent;
            
            // Simulating API submitting status
            submitBtn.disabled = true;
            submitText.textContent = 'Sending...';

            setTimeout(() => {
                // Show Success Toast
                toastSuccess.classList.add('show');
                
                // Reset submit button state
                submitBtn.disabled = false;
                submitText.textContent = originalText;
                
                // Clear Form Fields
                contactForm.reset();

                // Auto hide the success toast window overlay after 4 seconds
                setTimeout(() => {
                    toastSuccess.classList.remove('show');
                }, 4500);

            }, 1500);
        });
    }

});
