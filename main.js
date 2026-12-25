(function () {
    'use strict';

    // Mobile nav
    var toggle = document.getElementById('navToggle');
    var links = document.getElementById('navLinks');
    if (toggle && links) {
        toggle.addEventListener('click', function () {
            links.classList.toggle('open');
        });
        links.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', function () {
                links.classList.remove('open');
            });
        });
    }

    // FAQ accordion
    document.querySelectorAll('.faq-q').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var item = btn.parentElement;
            var wasOpen = item.classList.contains('open');
            document.querySelectorAll('.faq-item').forEach(function (i) {
                i.classList.remove('open');
            });
            if (!wasOpen) item.classList.add('open');
        });
    });

    // Hide floating WhatsApp button while the hero CTA button is on screen (mobile),
    // so it never covers the main booking button.
    var floatWa = document.querySelector('.float-wa');
    var heroCta = document.querySelector('.hero .btn-group');
    if (floatWa && heroCta) {
        var mqMobile = window.matchMedia('(max-width: 760px)');
        var updateFloat = function () {
            var r = heroCta.getBoundingClientRect();
            var ctaVisible = r.top < window.innerHeight - 24 && r.bottom > 0;
            floatWa.classList.toggle('is-hidden', mqMobile.matches && ctaVisible);
        };
        window.addEventListener('scroll', updateFloat, { passive: true });
        window.addEventListener('resize', updateFloat);
        updateFloat();
    }

    // Lightbox
    var lb = document.getElementById('lightbox');
    var lbImg = document.getElementById('lbImg');
    var lbCap = document.getElementById('lbCap');
    var lbClose = document.getElementById('lbClose');

    function openLightbox(src, cap) {
        if (!lb || !lbImg) return;
        lbImg.src = src;
        lbImg.alt = cap || '';
        lbCap.textContent = cap || '';
        lb.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
    function closeLightbox() {
        if (!lb) return;
        lb.classList.remove('show');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('#galGrid figure').forEach(function (fig) {
        fig.addEventListener('click', function () {
            var img = fig.querySelector('img');
            if (img) openLightbox(img.src, fig.getAttribute('data-cap') || '');
        });
    });
    document.querySelectorAll('.plan-card').forEach(function (card) {
        card.addEventListener('click', function () {
            var img = card.querySelector('img');
            if (img) openLightbox(img.src, card.getAttribute('data-cap') || '');
        });
    });
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lb) {
        lb.addEventListener('click', function (e) {
            if (e.target === lb) closeLightbox();
        });
    }
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeLightbox();
    });
})();
