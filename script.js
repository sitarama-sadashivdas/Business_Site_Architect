/**
 * Bean & Bloom Coffee Shop Scripts
 * Handles mobile menu toggling and form submissions
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.main-nav');

    if (menuBtn && nav) {
        menuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
            
            // Accessibility: Toggle aria-expanded
            const isExpanded = nav.classList.contains('active');
            menuBtn.setAttribute('aria-expanded', isExpanded);
        });
    }

    // 2. Contact Form Submission (Data Storage)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            
            // Visual feedback
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            try {
                // Store data using LeadGenRuntime
                await window.LeadGenRuntime.insertData('contacts', data);
                
                // Success message
                alert('Thanks for your message! We specifically love reading ' + data.subject + '. We will get back to you shortly.');
                contactForm.reset();
            } catch (error) {
                console.error('Error submitting form:', error);
                alert('Something went wrong. Please try again.');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // 3. Newsletter Subscription
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[name="email"]');
            const email = emailInput.value;
            const btn = newsletterForm.querySelector('button');

            if (!email) return;

            btn.textContent = '...';
            
            try {
                await window.LeadGenRuntime.insertData('newsletter', { email });
                alert('You are subscribed! Watch your inbox for coffee tips.');
                newsletterForm.reset();
            } catch (error) {
                alert('Error subscribing. Try again!');
            } finally {
                btn.textContent = 'Join';
            }
        });
    }

    // 4. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (href === '#' || href.length < 2) return;
            
            const target = (() => { try { return document.querySelector(href); } catch(e) { return null; } })();
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
                // Close mobile menu if open
                if (nav.classList.contains('active')) {
                    nav.classList.remove('active');
                }
            }
        });
    });
});