/* =========================================================================
   TEMPLATE — JS riutilizzabile per siti vetrina "clean & elegant"
   Vanilla JS, nessuna dipendenza. Vedi SOP_SITO_VETRINA.md.

   Include:
   - Menu mobile (hamburger -> drawer)
   - Tabs accessibili
   - Hero visual list interattiva (opzionale)
   - Smooth scroll su link ancora
   - Validazione form (DEMO: sostituire con backend reale)
   - Motore scroll-reveal con auto-stagger
   - Contatori animati
   - Scroll progress bar + header scrolled + scroll spy
   ========================================================================= */
document.addEventListener('DOMContentLoaded', () => {

    /* ===== Mobile menu drawer ===== */
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileDrawer = document.querySelector('.mobile-drawer');

    function closeDrawer() {
        if (!mobileDrawer || !menuToggle) return;
        mobileDrawer.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        const bars = menuToggle.querySelectorAll('.bar');
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
    }

    if (menuToggle && mobileDrawer) {
        menuToggle.addEventListener('click', () => {
            const isOpen = mobileDrawer.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', isOpen);
            mobileDrawer.setAttribute('aria-hidden', !isOpen);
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
        mobileDrawer.querySelectorAll('a').forEach(link => link.addEventListener('click', closeDrawer));
    }

    /* ===== Tabs ===== */
    const tabs = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.tab-panel');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
            panels.forEach(p => { p.classList.remove('active'); p.setAttribute('hidden', 'true'); });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            const target = document.getElementById(tab.getAttribute('aria-controls'));
            if (target) { target.classList.add('active'); target.removeAttribute('hidden'); }
        });
    });

    /* ===== Hero visual list (opzionale) ===== */
    const visualRows = document.querySelectorAll('.visual-row');
    visualRows.forEach(row => {
        row.addEventListener('click', () => {
            visualRows.forEach(r => r.classList.remove('active'));
            row.classList.add('active');
        });
    });

    /* ===== Smooth scroll ancore ===== */
    document.querySelectorAll('.nav-link, .mobile-link, .footer-link').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#') && href.length > 1) {
                const target = document.querySelector(href);
                if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
            }
        });
    });

    /* ===== Form (DEMO — collegare a backend reale prima della consegna) ===== */
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    if (contactForm && formFeedback) {
        const showFeedback = (text, type) => {
            formFeedback.textContent = text;
            formFeedback.className = 'form-feedback ' + (type || '');
            formFeedback.removeAttribute('hidden');
        };
        const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            formFeedback.setAttribute('hidden', 'true');
            const name = (document.getElementById('name') || {}).value?.trim() || '';
            const surname = (document.getElementById('surname') || {}).value?.trim() || '';
            const email = (document.getElementById('email') || {}).value?.trim() || '';
            const message = (document.getElementById('message') || {}).value?.trim() || '';
            const consentEl = contactForm.querySelector('input[name="consent"]');
            const consent = consentEl ? consentEl.checked : true;

            if (!name || !surname || !email || !message) return showFeedback('Please fill out all required fields.', 'error');
            if (!validateEmail(email)) return showFeedback('Please enter a valid email address.', 'error');
            if (!consent) return showFeedback('You must consent to the privacy policy to submit.', 'error');

            showFeedback('Sending message...', '');
            // TODO: sostituire con fetch() verso il tuo endpoint / Formspree / EmailJS
            setTimeout(() => { showFeedback('Thank you! Your message has been sent successfully.', 'success'); contactForm.reset(); }, 1000);
        });
    }

    /* ===== Animazioni: preferenza reduced motion ===== */
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ===== Auto-stagger ===== */
    document.querySelectorAll('[data-stagger]').forEach(group => {
        const step = parseInt(group.getAttribute('data-stagger'), 10) || 90;
        let i = 0;
        Array.from(group.children).forEach(child => {
            if (child.hasAttribute('data-reveal')) { child.setAttribute('data-reveal-delay', i * step); i++; }
        });
    });

    /* ===== Contatori animati ===== */
    function animateCounter(el) {
        const target = parseFloat(el.getAttribute('data-count')) || 0;
        const suffix = el.getAttribute('data-suffix') || '';
        if (prefersReducedMotion) { el.textContent = target + suffix; return; }
        const duration = 1600;
        const start = performance.now();
        (function tick(now) {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased) + suffix;
            if (p < 1) requestAnimationFrame(tick);
        })(performance.now());
    }

    /* ===== Scroll-reveal engine ===== */
    const revealElements = document.querySelectorAll('[data-reveal]');
    function reveal(el) {
        const delay = parseInt(el.getAttribute('data-reveal-delay'), 10) || 0;
        el.style.transitionDelay = delay + 'ms';
        el.classList.add('is-visible');
        el.querySelectorAll('[data-count]').forEach(animateCounter);
    }
    if (!('IntersectionObserver' in window)) {
        revealElements.forEach(reveal);
    } else {
        const io = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => { if (entry.isIntersecting) { reveal(entry.target); obs.unobserve(entry.target); } });
        }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
        revealElements.forEach(el => io.observe(el));
    }

    /* ===== Scroll progress + header scrolled + scroll spy ===== */
    const progressBar = document.querySelector('.scroll-progress');
    const header = document.querySelector('.header');
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let ticking = false;
    function onScroll() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        if (progressBar) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            progressBar.style.width = (docHeight > 0 ? (scrollTop / docHeight) * 100 : 0) + '%';
        }
        if (header) header.classList.toggle('scrolled', scrollTop > 20);
        let currentId = '';
        sections.forEach(section => { if (scrollTop >= section.offsetTop - 120) currentId = section.getAttribute('id'); });
        navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + currentId));
        ticking = false;
    }
    window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
    onScroll();

    /* ===== Hero neural network animation =====
       Canvas particle network nei colori brand (nodi scuri, connessioni accento).
       Sta dietro al contenuto del hero ed è mascherato in CSS per non disturbare il testo.
       Si mette in pausa quando il hero esce dallo schermo e rispetta reduced-motion. */
    (function initHeroNeural() {
        const canvas = document.querySelector('.hero-neural');
        if (!canvas) return;
        const hero = canvas.closest('.hero-section') || canvas.parentElement;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const NODE = '21, 39, 86';   // colore nodi (= --brand in RGB)
        const LINK = '0, 189, 255';  // colore connessioni (= --accent in RGB)
        const LINK_DIST = 130;

        let width = 0, height = 0, nodes = [], rafId = null, running = false, isVisible = true, t = 0;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        function nodeCount() { const w = hero.clientWidth; return w < 600 ? 22 : (w < 992 ? 34 : 54); }
        function resize() {
            width = hero.clientWidth; height = hero.clientHeight;
            canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
            canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        function createNodes() {
            nodes = [];
            for (let i = 0; i < nodeCount(); i++) {
                nodes.push({ x: Math.random() * width, y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
                    r: Math.random() * 1.6 + 1.2, phase: Math.random() * Math.PI * 2 });
            }
        }
        function draw() {
            ctx.clearRect(0, 0, width, height);
            for (let i = 0; i < nodes.length; i++) {
                const a = nodes[i];
                for (let j = i + 1; j < nodes.length; j++) {
                    const b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < LINK_DIST) {
                        const pulse = 0.55 + 0.45 * Math.sin(t + a.phase + b.phase);
                        ctx.strokeStyle = 'rgba(' + LINK + ',' + ((1 - dist / LINK_DIST) * 0.45 * pulse) + ')';
                        ctx.lineWidth = 1.1;
                        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                    }
                }
            }
            for (const p of nodes) {
                const glow = 0.2 + 0.16 * Math.sin(t + p.phase);
                ctx.beginPath(); ctx.arc(p.x, p.y, p.r + 2.5, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(' + LINK + ',' + glow + ')'; ctx.fill();
                ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(' + NODE + ',0.68)'; ctx.fill();
            }
        }
        function step() {
            t += 0.035;
            for (const p of nodes) {
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;
            }
            draw(); rafId = requestAnimationFrame(step);
        }
        function start() { if (running || !isVisible) return; running = true; if (reduce) { draw(); return; } rafId = requestAnimationFrame(step); }
        function stop() { running = false; if (rafId) cancelAnimationFrame(rafId); rafId = null; }
        function init() { resize(); createNodes(); draw(); }

        let resizeTimer;
        window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { stop(); init(); start(); }, 200); });
        window.addEventListener('load', () => { stop(); init(); start(); });
        if ('IntersectionObserver' in window) {
            new IntersectionObserver((entries) => entries.forEach(e => { isVisible = e.isIntersecting; isVisible ? start() : stop(); }), { threshold: 0 }).observe(hero);
        }
        init(); start();
    })();
});
