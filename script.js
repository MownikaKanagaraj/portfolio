document.addEventListener('DOMContentLoaded', () => {

    // ── Custom Cursor Glow ─────────────────────────────────
    const cursor = document.querySelector('.cursor-glow');
    if (cursor) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
        document.querySelectorAll('a, button, .lang-tile, .cert-item').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.width = '550px';
                cursor.style.height = '550px';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.width = '450px';
                cursor.style.height = '450px';
            });
        });
    }

    // ── Sticky Navbar ──────────────────────────────────────
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // ── Mobile Menu ────────────────────────────────────────
    const mobileBtn = document.getElementById('mobileBtn');
    const navLinks = document.getElementById('navLinks');
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            mobileBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileBtn.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // ── Scroll Reveal ──────────────────────────────────────
    const revealEls = document.querySelectorAll('.reveal-up, .reveal-fade');
    const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));

    // Immediately activate elements already in viewport on load
    setTimeout(() => {
        revealEls.forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight) {
                el.classList.add('active');
            }
        });
    }, 100);

    // ── Certificate Hover-to-Preview Overlay ───────────────
    const overlay = document.getElementById('certOverlay');
    const previewImg = document.getElementById('certPreviewImg');
    const previewLabel = document.getElementById('certPreviewLabel');
    const placeholder = document.getElementById('certPlaceholder');
    const closeBtn = document.getElementById('certOverlayClose');

    function openCertPreview(certSrc, certLabel) {
        previewLabel.textContent = certLabel;
        previewImg.classList.remove('loaded');
        placeholder.style.display = 'none';

        // Attempt to load the certificate image
        const testImg = new Image();
        testImg.onload = () => {
            previewImg.src = certSrc;
            previewImg.classList.add('loaded');
            placeholder.style.display = 'none';
        };
        testImg.onerror = () => {
            // Image not found – show placeholder message
            previewImg.classList.remove('loaded');
            placeholder.style.display = 'block';
        };
        testImg.src = certSrc;

        overlay.classList.add('visible');
    }

    function closeCertPreview() {
        overlay.classList.remove('visible');
    }

    // Attach to each cert item (both click and hover for desktop)
    document.querySelectorAll('.cert-item').forEach(item => {
        const src = item.dataset.cert;
        const label = item.dataset.certLabel || 'Certificate';

        // Desktop: open on click (more reliable than pure hover for overlays)
        item.addEventListener('click', () => openCertPreview(src, label));
        // Keyboard accessibility
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.setAttribute('aria-label', `Preview ${label}`);
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openCertPreview(src, label);
            }
        });
    });

    // Close overlay
    closeBtn.addEventListener('click', closeCertPreview);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeCertPreview();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeCertPreview();
    });

    // ── Active Nav Highlight on Scroll ────────────────────
    const sections = document.querySelectorAll('section[id], header[id], div[id]');
    const navItems = document.querySelectorAll('.nav-links a:not(.btn)');

    const activeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navItems.forEach(a => {
                    a.style.color = a.getAttribute('href') === `#${id}`
                        ? 'var(--text-primary)'
                        : '';
                });
            }
        });
    }, { threshold: 0.4 });

    sections.forEach(s => activeObserver.observe(s));
});
