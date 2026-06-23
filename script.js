document.addEventListener('DOMContentLoaded', () => {
    // ===== LASER CURSOR ENGINE =====
    const cursor = document.querySelector('.cursor');
    const cursorDot = document.querySelector('.cursor-dot');
    let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0, dotX = 0, dotY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.12;
        cursorY += (mouseY - cursorY) * 0.12;
        dotX += (mouseX - dotX) * 0.5;
        dotY += (mouseY - dotY) * 0.5;

        cursor.style.transform = `translate(${cursorX - 8}px, ${cursorY - 8}px)`;
        cursorDot.style.transform = `translate(${dotX - 2}px, ${dotY - 2}px)`;
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Attach custom hover events to portfolio interaction layers
    const interactiveTargets = document.querySelectorAll('a, button, .skill-card, .project-card, .social-link, .highlight-item');
    interactiveTargets.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    // ===== SCROLL CAPTURE SYSTEM =====
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ===== PARTICLE GRID ENGINES =====
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        for (let i = 0; i < 40; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = -Math.random() * 18 + 's';
            particle.style.animationDuration = (12 + Math.random() * 12) + 's';
            const size = 2 + Math.random() * 3;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particlesContainer.appendChild(particle);
        }
    }

    // ===== INTERSECTION ANIMATION HANDLER =====
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // ===== DYNAMIC SKILL BARS CONTROL =====
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target.querySelector('.skill-bar');
                const level = entry.target.dataset.level;
                if (bar && level) {
                    setTimeout(() => {
                        bar.style.width = level + '%';
                    }, 300);
                }
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.skill-card').forEach(el => skillObserver.observe(el));

    // ===== INTER-LINK SCROLL VELOCITY =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const hrefAttr = this.getAttribute('href');
            if (hrefAttr === '#') return;
            
            const target = document.querySelector(hrefAttr);
            if (target) {
                const navOffset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navOffset;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        });
    });

    // ===== RETURNING SCROLL EVENT =====
    const backToTopBtn = document.querySelector('.footer-back');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ===== ORB MATRIX PARALLAX EFFECTS =====
    const orbs = document.querySelectorAll('.orb');
    document.addEventListener('mousemove', (e) => {
        const deltaX = (e.clientX / window.innerWidth - 0.5) * 2;
        const deltaY = (e.clientY / window.innerHeight - 0.5) * 2;

        orbs.forEach((orb, index) => {
            const shiftVelocity = (index + 1) * 15;
            orb.style.transform = `translate(${deltaX * shiftVelocity}px, ${deltaY * shiftVelocity}px)`;
        });
    });
});