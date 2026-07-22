/**
 * Vigil Kerala Foundation - Main JavaScript File
 * Author: Senior Frontend Developer
 * Description: Handles navigation, mobile menu, animations, and contact form validation.
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollAnimations();
    initContactForm();
});

/**
 * Sticky Navigation & Mobile Menu Menu Handler
 */
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle Sticky Class on Scroll
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once at start to check initial state

    // Mobile Hamburger Menu Toggle
    if (hamburger && navLinksContainer) {
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            hamburger.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
        });

        // Close menu when clicking on a nav link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinksContainer.classList.remove('active');
            });
        });

        // Close menu when clicking outside of the navbar
        document.addEventListener('click', (e) => {
            if (!navbar.contains(e.target) && navLinksContainer.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLinksContainer.classList.remove('active');
            }
        });
    }

    // Set Active State based on Current Page URL
    const currentPath = window.location.pathname;
    const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === pageName || (pageName === 'index.html' && href === '#') || (pageName === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/**
 * Scroll Animations using Intersection Observer
 */
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');

    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null, // viewport
            threshold: 0.1, // Trigger when 10% of the element is visible
            rootMargin: '0px 0px -50px 0px' // offset bottom slightly
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // Stop observing after animation triggers
                }
            });
        }, observerOptions);

        fadeElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        // Fallback for older browsers
        fadeElements.forEach(element => {
            element.classList.add('visible');
        });
    }
}

/**
 * Custom Frontend Contact Form Validation & Submission
 */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const successAlert = document.getElementById('success-alert');

    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get Form Fields
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');

        let isValid = true;

        // Validation Rules
        if (!validateRequired(nameInput)) isValid = false;
        if (!validateEmail(emailInput)) isValid = false;
        if (!validateRequired(subjectInput)) isValid = false;
        if (!validateRequired(messageInput)) isValid = false;

        if (isValid) {
            // Form is valid - Simulate submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;

            // Show Loading State
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

            setTimeout(() => {
                // Success actions
                if (successAlert) {
                    successAlert.style.display = 'flex';
                    successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }

                // Reset Fields
                contactForm.reset();
                
                // Clear any leftover validation visual states
                [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
                    input.classList.remove('success');
                });

                // Restore Button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;

                // Hide Success Message after 8 seconds
                setTimeout(() => {
                    if (successAlert) {
                        successAlert.style.display = 'none';
                    }
                }, 8000);

            }, 1500); // Simulated delay
        }
    });

    // Realtime input listener for clearing errors
    const inputs = contactForm.querySelectorAll('.form-control');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) {
                if (input.id === 'email') {
                    validateEmail(input);
                } else {
                    validateRequired(input);
                }
            }
        });
    });
}

/**
 * Validation Helpers
 */
function validateRequired(input) {
    const errorMsg = input.nextElementSibling;
    if (input.value.trim() === '') {
        setError(input, errorMsg, 'This field is required.');
        return false;
    } else {
        setSuccess(input, errorMsg);
        return true;
    }
}

function validateEmail(input) {
    const errorMsg = input.nextElementSibling;
    const emailVal = input.value.trim();
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (emailVal === '') {
        setError(input, errorMsg, 'Email address is required.');
        return false;
    } else if (!emailRegex.test(emailVal)) {
        setError(input, errorMsg, 'Please enter a valid email address.');
        return false;
    } else {
        setSuccess(input, errorMsg);
        return true;
    }
}

function setError(input, errorElement, message) {
    input.classList.add('error');
    input.classList.remove('success');
    if (errorElement && errorElement.classList.contains('form-error-msg')) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function setSuccess(input, errorElement) {
    input.classList.remove('error');
    input.classList.add('success');
    if (errorElement && errorElement.classList.contains('form-error-msg')) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}
