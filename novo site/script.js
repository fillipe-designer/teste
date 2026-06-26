/* ==========================================================================
   SCRIPT - CÓDIGO MASCULINO C.O.D.E.X.
   Interactive Features: Scroll Animations, FAQ Accordion, Countdown Timer, Sticky CTA
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. INITIALIZE LUCIDE ICONS
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. SCROLL ANIMATIONS (INTERSECTION OBSERVER)
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    
    if ('IntersectionObserver' in window) {
        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Once visible, stop observing to prevent resetting animations
                    scrollObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animateElements.forEach(element => {
            scrollObserver.observe(element);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        animateElements.forEach(element => {
            element.classList.add('visible');
        });
    }

    // 3. SMOOTH SCROLLING FOR LINK ANCHORS
    const scrollLinks = document.querySelectorAll('.scroll-link');
    
    scrollLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. FAQ ACCORDION
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const content = header.nextElementSibling;
            const isActive = item.classList.contains('active');
            
            // Close all other items
            document.querySelectorAll('.accordion-item').forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.accordion-content').style.maxHeight = null;
            });
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            } else {
                item.classList.remove('active');
                content.style.maxHeight = null;
            }
        });
    });

    // 5. PERSISTENT COUNTDOWN TIMER (15 MINUTES)
    const timerDuration = 15 * 60; // 15 minutes in seconds
    const minutesDisplay = document.getElementById('minutes');
    const secondsDisplay = document.getElementById('seconds');
    
    function startTimer() {
        let deadline = localStorage.getItem('codex_timer_deadline');
        const now = Math.floor(Date.now() / 1000);
        
        if (!deadline || parseInt(deadline) < now) {
            // Set a new deadline 15 minutes from now
            const newDeadline = now + timerDuration;
            localStorage.setItem('codex_timer_deadline', newDeadline.toString());
            deadline = newDeadline;
        } else {
            deadline = parseInt(deadline);
        }

        function updateCountdown() {
            const current = Math.floor(Date.now() / 1000);
            const remaining = deadline - current;

            if (remaining <= 0) {
                // Timer expired, restart a new 15-minute countdown for simulated urgency
                const newDeadline = current + timerDuration;
                localStorage.setItem('codex_timer_deadline', newDeadline.toString());
                startTimer();
                return;
            }

            const minutes = Math.floor(remaining / 60);
            const seconds = remaining % 60;

            minutesDisplay.textContent = minutes < 10 ? '0' + minutes : minutes;
            secondsDisplay.textContent = seconds < 10 ? '0' + seconds : seconds;
        }

        updateCountdown();
        const countdownInterval = setInterval(updateCountdown, 1000);
    }

    if (minutesDisplay && secondsDisplay) {
        startTimer();
    }

    // 6. STICKY CTA FOR MOBILE
    const stickyCta = document.getElementById('sticky-cta');
    const heroSection = document.getElementById('hero');

    if (stickyCta && heroSection) {
        window.addEventListener('scroll', () => {
            const heroHeight = heroSection.offsetHeight;
            const scrollPos = window.scrollY;

            // Show sticky CTA when scrolled past 80% of Hero Section
            if (scrollPos > heroHeight * 0.8) {
                stickyCta.classList.add('active');
            } else {
                stickyCta.classList.remove('active');
            }
        });
    }
});

// 7. LIGHTBOX FOR PROOF IMAGES
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

function openLightbox(src) {
    if (lightbox && lightboxImg) {
        lightbox.style.display = 'block';
        lightboxImg.src = src;
        document.body.style.overflow = 'hidden'; // Lock body scroll
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore body scroll
    }
}

// Esc key closes lightbox
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});
