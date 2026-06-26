document.addEventListener('DOMContentLoaded', () => {
    
    /* =========================================
       Scroll Progress Bar & Navbar Scroll Effect
       ========================================= */
    const navbar = document.querySelector('.navbar');
    const scrollProgress = document.querySelector('.scroll-progress');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links li a');

    // Handle scroll progress and navbar visual style
    const handleScrollEffects = () => {
        // Calculate scroll progress percentage
        const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (totalScroll > 0) {
            const percentage = (window.scrollY / totalScroll) * 100;
            if (scrollProgress) {
                scrollProgress.style.width = `${percentage}%`;
            }
        }

        // Add visual blur and box shadow on scroll
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.4)';
            navbar.style.background = 'rgba(5, 7, 15, 0.85)';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.background = 'rgba(5, 7, 15, 0.7)';
        }
    };

    window.addEventListener('scroll', handleScrollEffects, { passive: true });
    // Run once at load
    handleScrollEffects();

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    /* =========================================
       Typing Animation
       ========================================= */
    const textArray = ["Full Stack Developer", "CSE Student", "Tech Enthusiast", "Problem Solver"];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000; // Delay between current and next text
    let textArrayIndex = 0;
    let charIndex = 0;

    const typedTextSpan = document.querySelector(".typing-text");
    const cursorSpan = document.querySelector(".cursor");

    function type() {
        if (!typedTextSpan) return;
        if (charIndex < textArray[textArrayIndex].length) {
            if (cursorSpan && !cursorSpan.classList.contains("typing")) {
                cursorSpan.classList.add("typing");
            }
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            if (cursorSpan) cursorSpan.classList.remove("typing");
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (!typedTextSpan) return;
        if (charIndex > 0) {
            if (cursorSpan && !cursorSpan.classList.contains("typing")) {
                cursorSpan.classList.add("typing");
            }
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            if (cursorSpan) cursorSpan.classList.remove("typing");
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 1100);
        }
    }

    if (textArray.length && typedTextSpan) {
        setTimeout(type, newTextDelay + 250);
    }

    /* =========================================
       Performance-Optimized Scroll Reveal
       ========================================= */
    const revealElements = document.querySelectorAll('.reveal');

    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Unobserve after revealing to save resources
                    // revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.05,
            rootMargin: "0px 0px -40px 0px"
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    }

    /* =========================================
       Advanced Custom Cursor (Fluid Lag & Hover)
       ========================================= */
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if (cursorDot && cursorOutline) {
        let mouseX = 0, mouseY = 0;
        let outlineX = 0, outlineY = 0;
        let isMoving = false;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            isMoving = true;
            
            // Instantly position the center dot
            cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        }, { passive: true });

        // Smooth custom outline tracking using Linear Interpolation (lerp)
        const animateOutline = () => {
            if (isMoving) {
                const ease = 0.15; // Smoothness factor (lag rate)
                outlineX += (mouseX - outlineX) * ease;
                outlineY += (mouseY - outlineY) * ease;
                cursorOutline.style.transform = `translate(${outlineX}px, ${outlineY}px)`;
            }
            requestAnimationFrame(animateOutline);
        };
        requestAnimationFrame(animateOutline);

        // Morph the cursor on hoverable elements
        const hoverableSelectors = 'a, button, .btn, .stat-card, .skill-badge, .project-card, .contact-card, .hamburger';
        const addCursorHoverListeners = () => {
            const hoverElements = document.querySelectorAll(hoverableSelectors);
            hoverElements.forEach(el => {
                el.addEventListener('mouseenter', () => {
                    document.body.classList.add('cursor-hover');
                });
                el.addEventListener('mouseleave', () => {
                    document.body.classList.remove('cursor-hover');
                });
            });
        };

        addCursorHoverListeners();

        // Dynamically add listeners when content might change (like dynamic sections)
        const observer = new MutationObserver(addCursorHoverListeners);
        observer.observe(document.body, { childList: true, subtree: true });
    }
});
