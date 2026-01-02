/**
 * ACREPEAK STUDIOS - CORE ENGINE
 * Script handles: AOS Init, Navbar Transitions, Stats Counter, and Form Logic.
 */

"use strict";

document.addEventListener('DOMContentLoaded', function() {

    // 1. INITIALIZE AOS (Animate On Scroll)
    // This powers the professional fade and zoom entries defined in the HTML.
    AOS.init({
        duration: 1000, // Duration of animation in milliseconds
        easing: 'ease-in-out-quad', // Smooth acceleration/deceleration
        once: true, // Animation happens only once while scrolling down
        mirror: false,
        offset: 100 // Trigger animation 100px before element enters viewport
    });

    // 2. NAVBAR SCROLL EFFECT
    // Adds the 'navbar-shrink' class when user scrolls down to change background/height.
    const mainNav = document.querySelector('#mainNav');
    
    const handleNavbarScroll = () => {
        if (window.scrollY > 50) {
            mainNav.classList.add('navbar-shrink');
        } else {
            mainNav.classList.remove('navbar-shrink');
        }
    };

    window.addEventListener('scroll', handleNavbarScroll);

    // 3. STATS COUNTER ANIMATION
    // Automatically detects when the stats section is visible and counts up the numbers.
    const statsSection = document.querySelector('.bg-dark.text-white.border-bottom');
    let counted = false;

    const countUp = (el) => {
        const target = +el.innerText.replace(/[^\d.]/g, ''); // Extract number
        const suffix = el.innerText.replace(/[\d.]/g, ''); // Extract symbols like $, +, B
        const speed = 200; // Lower is faster
        const increment = target / speed;

        const updateCount = () => {
            const count = +el.getAttribute('data-count') || 0;
            if (count < target) {
                const current = count + increment;
                el.setAttribute('data-count', current);
                el.innerText = suffix.includes('$') 
                    ? `$${Math.ceil(current)}${suffix.replace('$', '')}` 
                    : `${Math.ceil(current)}${suffix}`;
                setTimeout(updateCount, 1);
            } else {
                el.innerText = suffix.includes('$') ? `$${target}${suffix.replace('$', '')}` : `${target}${suffix}`;
            }
        };
        updateCount();
    };

    // Intersection Observer for Stats
    const observerOptions = { threshold: 0.5 };
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counted) {
                document.querySelectorAll('.bg-dark h2.fw-bold').forEach(stat => {
                    countUp(stat);
                });
                counted = true;
            }
        });
    }, observerOptions);

    if (statsSection) statsObserver.observe(statsSection);

    // 4. SMOOTH SCROLLING FOR ANCHOR LINKS
    // Ensures all #links slide smoothly to their destination.
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70, // Adjust for fixed header height
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navbarToggler = document.querySelector('.navbar-toggler');
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }
            }
        });
    });

    // 5. FORM SUBMISSION INTERACTION (SIMULATION)
    // Provides professional feedback when a lead submits their info.
    const contactForm = document.getElementById('acrepeakForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get the button to show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Securing Connection...';

            // Simulate API delay
            setTimeout(() => {
                submitBtn.classList.replace('btn-primary', 'btn-success');
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Inquiry Sent Successfully';
                
                // Reset form after a few seconds
                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerText = originalText;
                    submitBtn.classList.replace('btn-success', 'btn-primary');
                }, 3000);
            }, 2000);
        });
    }

    // 6. MICRO-ZOOM MOUSE PARALLAX (Optional Luxury Feature)
    // Makes the hero image move slightly with the mouse for a 3D effect.
    const hero = document.querySelector('.hero-section');
    if (hero) {
        hero.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const xPos = (clientX / window.innerWidth - 0.5) * 20;
            const yPos = (clientY / window.innerHeight - 0.5) * 20;
            
            const overlay = hero.querySelector('.hero-overlay');
            if (overlay) {
                overlay.style.transform = `translate(${xPos}px, ${yPos}px)`;
            }
        });
    }

    // 7. ACTIVE NAV LINK HIGHLIGHTING
    // Highlights the current section in the menu as you scroll.
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    console.log("AcrePeak Studios Engine Initialized: 2026 Standards Active.");
});
// REPLACE SECTION 5 IN YOUR SCRIPT.JS WITH THIS:

const contactForm = document.getElementById('acrepeakForm');
if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerText;
        
        // Capture Form Data
        const formData = {
            name: this.querySelector('input[placeholder="John Doe"]').value,
            email: this.querySelector('input[placeholder="john@brokerage.com"]').value,
            portfolioSize: this.querySelector('select').value,
            message: this.querySelector('textarea').value
        };

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Connecting to AcrePeak...';

        try {
            // SENDING DATA TO THE BACKEND
            const response = await fetch('http://localhost:3000/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (result.success) {
                submitBtn.classList.replace('btn-primary', 'btn-success');
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Lead Secured';
                contactForm.reset();
            } else {
                throw new Error("Server rejected data");
            }
        } catch (error) {
            submitBtn.classList.replace('btn-primary', 'btn-danger');
            submitBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Error Connecting';
            console.error("Backend connection failed:", error);
        }

        // Reset button state
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerText = originalText;
            submitBtn.classList.remove('btn-success', 'btn-danger');
            submitBtn.classList.add('btn-primary');
        }, 4000);
    });
}