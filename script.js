document.addEventListener('DOMContentLoaded', () => {

    // ===== Mobile Menu Drawer Toggle =====
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileDrawer = document.querySelector('.mobile-drawer');

    if (menuToggle && mobileDrawer) {
        menuToggle.addEventListener('click', () => {
            const isOpen = mobileDrawer.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', isOpen);
            mobileDrawer.setAttribute('aria-hidden', !isOpen);

            // Toggle hamburger icon animation states
            const bars = menuToggle.querySelectorAll('.bar');
            if (isOpen) {
                bars[0].style.transform = 'translateY(8px) rotate(45deg)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'translateY(-8px) rotate(-45deg)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });

        // Close drawer when clicking nav links
        const mobileLinks = mobileDrawer.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileDrawer.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
                mobileDrawer.setAttribute('aria-hidden', 'true');
                const bars = menuToggle.querySelectorAll('.bar');
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            });
        });
    }

    // ===== "We Do" Operational Pillars Tabs =====
    const tabs = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.tab-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active state from all tabs
            tabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });

            // Hide all panels
            panels.forEach(panel => {
                panel.classList.remove('active');
                panel.setAttribute('hidden', 'true');
            });

            // Set active clicked tab
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            // Show corresponding panel
            const panelId = tab.getAttribute('aria-controls');
            const targetPanel = document.getElementById(panelId);
            if (targetPanel) {
                targetPanel.classList.add('active');
                targetPanel.removeAttribute('hidden');
            }
        });
    });

    // ===== Hero Illustration Brand List Interactive Rows =====
    const visualRows = document.querySelectorAll('.visual-row');
    visualRows.forEach(row => {
        row.addEventListener('click', () => {
            visualRows.forEach(r => r.classList.remove('active'));
            row.classList.add('active');
        });
    });

    // ===== Smooth Scroll Nav Transitions =====
    const navLinks = document.querySelectorAll('.nav-link, .mobile-link, .footer-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ===== Contact Form Handling & Validation =====
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');

    // Language-aware feedback messages (keeps index.html and index-it.html in sync)
    const lang = (document.documentElement.lang || 'en').toLowerCase().startsWith('it') ? 'it' : 'en';
    const formMessages = {
        en: {
            required: 'Please fill out all required fields.',
            email: 'Please enter a valid email address.',
            consent: 'You must consent to the privacy policy to submit.',
            sending: 'Sending message...',
            success: 'Thank you! Your message has been sent successfully.'
        },
        it: {
            required: 'Compila tutti i campi obbligatori.',
            email: 'Inserisci un indirizzo email valido.',
            consent: 'Devi acconsentire alla privacy policy per inviare.',
            sending: 'Invio del messaggio in corso...',
            success: 'Grazie! Il tuo messaggio è stato inviato con successo.'
        }
    };
    const t = formMessages[lang];

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Clear previous feedback
            formFeedback.textContent = '';
            formFeedback.className = 'form-feedback';
            formFeedback.setAttribute('hidden', 'true');

            // Basic values
            const name = document.getElementById('name').value.trim();
            const surname = document.getElementById('surname').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            const consent = contactForm.querySelector('input[name="consent"]').checked;

            // Simple validation
            if (!name || !surname || !email || !message) {
                showFeedback(t.required, 'error');
                return;
            }

            if (!validateEmail(email)) {
                showFeedback(t.email, 'error');
                return;
            }

            if (!consent) {
                showFeedback(t.consent, 'error');
                return;
            }

            // Success response animation
            showFeedback(t.sending, '');

            setTimeout(() => {
                showFeedback(t.success, 'success');
                contactForm.reset();
            }, 1000);
        });
    }

    function showFeedback(text, type) {
        formFeedback.textContent = text;
        formFeedback.className = 'form-feedback ' + type;
        formFeedback.removeAttribute('hidden');
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // ===== Reduced motion preference =====
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ===== Auto-stagger: assign incremental delays to children of [data-stagger] =====
    document.querySelectorAll('[data-stagger]').forEach(group => {
        const step = parseInt(group.getAttribute('data-stagger'), 10) || 90;
        let i = 0;
        Array.from(group.children).forEach(child => {
            if (child.hasAttribute('data-reveal')) {
                child.setAttribute('data-reveal-delay', i * step);
                i++;
            }
        });
    });

    // ===== Animated number counters =====
    function animateCounter(el) {
        const target = parseFloat(el.getAttribute('data-count')) || 0;
        const suffix = el.getAttribute('data-suffix') || '';
        if (prefersReducedMotion) {
            el.textContent = target + suffix;
            return;
        }
        const duration = 1600;
        const start = performance.now();
        function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
            el.textContent = Math.round(target * eased) + suffix;
            if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    // ===== Scroll-Reveal Engine (supports .scroll-reveal class AND [data-reveal]) =====
    const revealElements = document.querySelectorAll('.scroll-reveal, [data-reveal]');

    function reveal(el) {
        const delay = parseInt(el.getAttribute('data-reveal-delay'), 10) || 0;
        if (delay) el.style.transitionDelay = delay + 'ms';
        el.classList.add('active');      // CSS uses .scroll-reveal.active
        el.classList.add('is-visible');  // CSS uses [data-reveal].is-visible
        // Trigger any counters living inside this element
        el.querySelectorAll('[data-count]').forEach(animateCounter);
    }

    if (!('IntersectionObserver' in window)) {
        revealElements.forEach(reveal);
    } else {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    reveal(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05, rootMargin: '0px' });

        revealElements.forEach(el => {
            if (el.classList.contains('hero-section')) {
                setTimeout(() => reveal(el), 100);
            } else {
                revealObserver.observe(el);
            }
        });
    }

    // ===== Scroll Progress Bar =====
    const progressBar = document.querySelector('.scroll-progress');
    // ===== Header scrolled state =====
    const header = document.querySelector('.header');
    // ===== Scroll Spy (active nav link) =====
    const sections = document.querySelectorAll('main section[id]');
    const spyNavLinks = document.querySelectorAll('.nav-link');

    let ticking = false;
    function onScroll() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;

        // Progress bar
        if (progressBar) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            progressBar.style.width = pct + '%';
        }

        // Header shadow / compact state
        if (header) {
            header.classList.toggle('scrolled', scrollTop > 20);
        }

        // Scroll spy
        let currentId = '';
        sections.forEach(section => {
            if (scrollTop >= section.offsetTop - 120) {
                currentId = section.getAttribute('id');
            }
        });
        spyNavLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
        });

        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(onScroll);
            ticking = true;
        }
    }, { passive: true });

    onScroll(); // initialise on load

    // ===== Hero Neural Network Animation =====
    // Lightweight canvas particle network in the brand colours (navy nodes,
    // cyan connections). Sits behind the hero content and is masked in CSS so
    // it never reduces text legibility. Pauses when the hero is off-screen.
    (function initHeroNeural() {
        const canvas = document.querySelector('.hero-neural');
        if (!canvas) return;
        const hero = canvas.closest('.hero-section') || canvas.parentElement;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const NAVY = '21, 39, 86';
        const CYAN = '0, 189, 255';
        const LINK_DIST = 130;

        let width = 0, height = 0;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        let nodes = [];
        let rafId = null;
        let running = false;
        let isVisible = true;
        let t = 0; // time accumulator driving the pulse

        function nodeCount() {
            const w = hero.clientWidth;
            if (w < 600) return 22;
            if (w < 992) return 34;
            return 54;
        }

        function resize() {
            width = hero.clientWidth;
            height = hero.clientHeight;
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            canvas.style.width = width + 'px';
            canvas.style.height = height + 'px';
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function createNodes() {
            const n = nodeCount();
            nodes = [];
            for (let i = 0; i < n; i++) {
                nodes.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.35,
                    vy: (Math.random() - 0.5) * 0.35,
                    r: Math.random() * 1.6 + 1.2,
                    phase: Math.random() * Math.PI * 2
                });
            }
        }

        function draw() {
            ctx.clearRect(0, 0, width, height);

            // Connections — brightness pulses over time (each link slightly offset)
            for (let i = 0; i < nodes.length; i++) {
                const a = nodes[i];
                for (let j = i + 1; j < nodes.length; j++) {
                    const b = nodes[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < LINK_DIST) {
                        const pulse = 0.55 + 0.45 * Math.sin(t + a.phase + b.phase);
                        const alpha = (1 - dist / LINK_DIST) * 0.45 * pulse;
                        ctx.strokeStyle = 'rgba(' + CYAN + ',' + alpha + ')';
                        ctx.lineWidth = 1.1;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }
            }

            // Nodes — brighter core + gently pulsing cyan halo
            for (const p of nodes) {
                const glow = 0.2 + 0.16 * Math.sin(t + p.phase);
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r + 2.5, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(' + CYAN + ',' + glow + ')';
                ctx.fill();
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(' + NAVY + ',0.68)';
                ctx.fill();
            }
        }

        function step() {
            t += 0.035;
            for (const p of nodes) {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;
            }
            draw();
            rafId = requestAnimationFrame(step);
        }

        function start() {
            if (running || !isVisible) return;
            running = true;
            if (reduce) { draw(); return; } // single static frame
            rafId = requestAnimationFrame(step);
        }

        function stop() {
            running = false;
            if (rafId) cancelAnimationFrame(rafId);
            rafId = null;
        }

        function init() {
            resize();
            createNodes();
            draw();
        }

        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                stop();
                init();
                start();
            }, 200);
        });

        // Re-measure after fonts finish loading (hero height can shift)
        window.addEventListener('load', () => { stop(); init(); start(); });

        if ('IntersectionObserver' in window) {
            const obs = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    isVisible = entry.isIntersecting;
                    if (isVisible) start();
                    else stop();
                });
            }, { threshold: 0 });
            obs.observe(hero);
        }

        init();
        start();
    })();
});
