/**
 * ELDEN MEDIA — Enhanced script.js
 * Libraries: GSAP + ScrollTrigger (CDN)
 * Effects: scroll reveal, cursor, counter, slider, magnetic buttons,
 *           scroll progress bar, back-to-top, image lazy load
 */

/* ══════════════════════════════════════
   GSAP — load from CDN then run all init
══════════════════════════════════════ */
(function () {
  const GSAP_CORE = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';
  const GSAP_ST   = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js';

  function loadScript(src, cb) {
    const s = document.createElement('script');
    s.src = src;
    s.onload = cb;
    document.head.appendChild(s);
  }

  loadScript(GSAP_CORE, function () {
    loadScript(GSAP_ST, function () {
      gsap.registerPlugin(ScrollTrigger);
      initAll();
    });
  });
})();

/* ══════════════════════════════════════
   MAIN INIT
══════════════════════════════════════ */
function initAll() {
  initHeader();
  initBannerEffects();
  initScrollProgress();
  initCursor();
  initHeroSlider();
  initScrollReveal();
  initCounters();
  initMagneticButtons();
  initImageLoad();
  initBackToTop();
  initForm();
  initParallax();
  initCardTilt();
}

/* ══════════════════════════════════════
   BANNER EFFECTS — zoom, blur, parallax
══════════════════════════════════════ */
function initBannerEffects() {
  const bannerWrapper = document.querySelector('.banner-image-wrapper');
  const bannerImage = document.querySelector('.banner-image');
  if (!bannerWrapper || !bannerImage) return;

  gsap.fromTo(bannerImage,
    { scale: 1, filter: 'blur(0px)' },
    {
      scale: 1.08,
      filter: 'blur(1px)',
      scrollTrigger: {
        trigger: bannerWrapper,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
        markers: false,
      }
    }
  );

  const bannerLabel = document.querySelector('.banner-label');
  const bannerTitle = document.querySelector('.banner-title');
  const bannerSubtitle = document.querySelector('.banner-subtitle');

  if (bannerLabel) {
    gsap.fromTo(bannerLabel,
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0,
        duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: bannerLabel, start: 'top 90%', once: true }
      }
    );
  }

  if (bannerTitle) {
    gsap.fromTo(bannerTitle,
      { opacity: 0, y: 28 },
      {
        opacity: 1, y: 0,
        duration: 0.8, ease: 'power3.out',
        delay: 0.1,
        scrollTrigger: { trigger: bannerTitle, start: 'top 90%', once: true }
      }
    );
  }

  if (bannerSubtitle) {
    gsap.fromTo(bannerSubtitle,
      { opacity: 0, y: 24 },
      {
        opacity: 1, y: 0,
        duration: 0.75, ease: 'power3.out',
        delay: 0.2,
        scrollTrigger: { trigger: bannerSubtitle, start: 'top 90%', once: true }
      }
    );
  }
}

/* ══════════════════════════════════════
   HEADER — scroll class + hide on scroll down
══════════════════════════════════════ */
function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  let lastY = 0;
  let ticking = false;

  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(function () {
        const y = window.scrollY;
        header.classList.toggle('scrolled', y > 20);
        ticking = false;
        lastY = y;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ══════════════════════════════════════
   SCROLL PROGRESS BAR
══════════════════════════════════════ */
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.prepend(bar);

  window.addEventListener('scroll', function () {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const pct   = total > 0 ? (window.scrollY / total) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
}

/* ══════════════════════════════════════
   CUSTOM CURSOR (desktop only)
══════════════════════════════════════ */
function initCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const dot  = document.createElement('div');
  const ring = document.createElement('div');
  dot.className  = 'cursor-dot';
  ring.className = 'cursor-ring';
  document.body.append(dot, ring);

  let mx = -100, my = -100;
  let rx = -100, ry = -100;

  document.addEventListener('mousemove', function (e) {
    mx = e.clientX; my = e.clientY;
    dot.style.left  = mx + 'px';
    dot.style.top   = my + 'px';
  });

  // Ring follows with lerp
  (function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  })();

  // Hover states
  document.querySelectorAll('a, button, [data-cursor-hover]').forEach(function (el) {
    el.addEventListener('mouseenter', function () {
      dot.classList.add('hover');
      ring.classList.add('hover');
    });
    el.addEventListener('mouseleave', function () {
      dot.classList.remove('hover');
      ring.classList.remove('hover');
    });
  });

  document.addEventListener('mouseleave', function () { dot.style.opacity = '0'; ring.style.opacity = '0'; });
  document.addEventListener('mouseenter', function () { dot.style.opacity = '1'; ring.style.opacity = '1'; });
}

/* ══════════════════════════════════════
   HERO SLIDER
══════════════════════════════════════ */
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.slider-dot');
  if (!slides.length) return;

  let current = 0;
  let timer;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current] && dots[current].classList.remove('active');

    current = (index + slides.length) % slides.length;

    slides[current].classList.add('active');
    dots[current] && dots[current].classList.add('active');
  }

  function start() { timer = setInterval(function () { goTo(current + 1); }, 4200); }
  function reset() { clearInterval(timer); start(); }

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () { goTo(i); reset(); });
  });

  // Swipe support
  let touchStartX = 0;
  const sliderEl = document.querySelector('.hero-slider');
  if (sliderEl) {
    sliderEl.addEventListener('touchstart', function (e) { touchStartX = e.touches[0].clientX; }, { passive: true });
    sliderEl.addEventListener('touchend', function (e) {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 48) { goTo(current + (dx < 0 ? 1 : -1)); reset(); }
    });
  }

  goTo(0);
  start();
}

/* ══════════════════════════════════════
   SCROLL REVEAL (GSAP + ScrollTrigger)
══════════════════════════════════════ */
function initScrollReveal() {
  // Stagger for groups of cards
  gsap.utils.toArray('.service-grid, .project-grid, .intro-grid, .intro-highlights, .about-cards').forEach(function (grid) {
    const items = grid.children;
    gsap.fromTo(items,
      { opacity: 0, y: 36, scale: 0.97 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.65,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: grid,
          start: 'top 85%',
          once: true,
        }
      }
    );
  });

  // Individual reveal classes
  gsap.utils.toArray('.reveal-up').forEach(function (el) {
    gsap.to(el, {
      opacity: 1, y: 0,
      duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  gsap.utils.toArray('.reveal-fade').forEach(function (el) {
    gsap.to(el, {
      opacity: 1,
      duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  gsap.utils.toArray('.reveal-left').forEach(function (el) {
    gsap.to(el, {
      opacity: 1, x: 0,
      duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  gsap.utils.toArray('.reveal-right').forEach(function (el) {
    gsap.to(el, {
      opacity: 1, x: 0,
      duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  gsap.utils.toArray('.reveal-scale').forEach(function (el) {
    gsap.to(el, {
      opacity: 1, scale: 1,
      duration: 0.65, ease: 'back.out(1.5)',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  // Section headlines
  gsap.utils.toArray('.section-headline').forEach(function (el) {
    gsap.fromTo(el,
      { opacity: 0, y: 24 },
      {
        opacity: 1, y: 0,
        duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true }
      }
    );
  });

  // Hero entrance (first load)
  const heroCopy = document.querySelector('.hero-slide-active .slide-copy');
  const heroVisual = document.querySelector('.hero-slide-active .slide-visual');

  if (heroCopy) {
    gsap.fromTo(heroCopy,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.1 }
    );
  }
  if (heroVisual) {
    gsap.fromTo(heroVisual,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.3 }
    );
  }
}

/* ══════════════════════════════════════
   ANIMATED COUNTERS
══════════════════════════════════════ */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  counters.forEach(function (el) {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;

    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: function () {
        gsap.fromTo({ val: 0 }, { val: target, duration: 1.8, ease: 'power2.out' }, {
          onUpdate: function () {
            el.textContent = prefix + this.targets()[0].val.toFixed(decimals) + suffix;
          }
        });
      }
    });
  });

  // Also handle hero stats strong elements auto-detect
  document.querySelectorAll('.hero-stats strong, .about-card strong').forEach(function (el) {
    const raw = el.textContent.trim();
    const match = raw.match(/^([\d.]+)(.*)$/);
    if (!match) return;
    const num    = parseFloat(match[1]);
    const suffix = match[2] || '';
    if (isNaN(num)) return;

    el.textContent = '0' + suffix;

    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: function () {
        gsap.fromTo({ v: 0 }, { v: num, duration: 1.6, ease: 'power2.out' }, {
          onUpdate: function () {
            const v = this.targets()[0].v;
            el.textContent = (Number.isInteger(num) ? Math.round(v) : v.toFixed(1)) + suffix;
          }
        });
      }
    });
  });
}

/* ══════════════════════════════════════
   MAGNETIC BUTTONS
══════════════════════════════════════ */
function initMagneticButtons() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  document.querySelectorAll('.btn-primary, .btn-secondary').forEach(function (btn) {
    btn.addEventListener('mousemove', function (e) {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (e.clientX - cx) * 0.22;
      const dy = (e.clientY - cy) * 0.22;
      gsap.to(btn, { x: dx, y: dy, duration: 0.35, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', function () {
      gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.4)' });
    });
  });
}

/* ══════════════════════════════════════
   IMAGE PROGRESSIVE LOAD
══════════════════════════════════════ */
function initImageLoad() {
  const imgs = document.querySelectorAll('img');
  imgs.forEach(function (img) {
    if (img.complete) {
      img.classList.add('loaded');
    } else {
      img.addEventListener('load', function () { img.classList.add('loaded'); });
      img.addEventListener('error', function () { img.classList.add('loaded'); });
    }
  });
}

/* ══════════════════════════════════════
   BACK TO TOP
══════════════════════════════════════ */
function initBackToTop() {
  const btn = document.createElement('button');
  btn.className = 'back-to-top';
  btn.innerHTML = '↑';
  btn.setAttribute('aria-label', 'Về đầu trang');
  document.body.appendChild(btn);

  window.addEventListener('scroll', function () {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ══════════════════════════════════════
   FORM HANDLER
══════════════════════════════════════ */
function initForm() {
  const form = document.querySelector('form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]') || form.querySelector('button');
    if (btn) {
      const original = btn.textContent;
      btn.textContent = 'Đang gửi...';
      btn.disabled = true;

      setTimeout(function () {
        btn.textContent = '✓ Đã gửi thành công!';
        btn.style.background = '#10b981';
        form.reset();

        setTimeout(function () {
          btn.textContent = original;
          btn.style.background = '';
          btn.disabled = false;
        }, 3000);
      }, 1200);
    }
  });
}

/* ══════════════════════════════════════
   SUBTLE PARALLAX on hero shapes
══════════════════════════════════════ */
function initParallax() {
  const shapes = document.querySelectorAll('.shape, .hero::before');
  if (!shapes.length) return;

  window.addEventListener('scroll', function () {
    const y = window.scrollY;
    shapes.forEach(function (el, i) {
      const speed = (i % 2 === 0) ? 0.12 : 0.08;
      el.style.transform = 'translateY(' + (y * speed) + 'px)';
    });
  }, { passive: true });

  // Mouse parallax on hero
  const hero = document.querySelector('.hero');
  if (!hero) return;
  hero.addEventListener('mousemove', function (e) {
    const rect = hero.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = (e.clientX - rect.left - cx) / cx;
    const dy = (e.clientY - rect.top  - cy) / cy;

    document.querySelectorAll('.shape').forEach(function (el, i) {
      const depth = (i + 1) * 6;
      gsap.to(el, {
        x: dx * depth, y: dy * depth,
        duration: 0.9, ease: 'power2.out'
      });
    });
  });
}

/* ══════════════════════════════════════
   CARD 3D TILT on hover (desktop)
══════════════════════════════════════ */
function initCardTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  document.querySelectorAll('.service-card, .project-card, .intro-card').forEach(function (card) {
    card.style.willChange = 'transform';
    card.style.transformStyle = 'preserve-3d';

    card.addEventListener('mousemove', function (e) {
      const rect  = card.getBoundingClientRect();
      const cx    = rect.left + rect.width  / 2;
      const cy    = rect.top  + rect.height / 2;
      const rotX  = ((e.clientY - cy) / (rect.height / 2)) * -5;
      const rotY  = ((e.clientX - cx) / (rect.width  / 2)) *  5;

      gsap.to(card, {
        rotationX: rotX, rotationY: rotY,
        duration: 0.4, ease: 'power2.out',
        transformPerspective: 800,
      });
    });

    card.addEventListener('mouseleave', function () {
      gsap.to(card, {
        rotationX: 0, rotationY: 0,
        duration: 0.6, ease: 'elastic.out(1, 0.5)',
      });
    });
  });
}

/* ══════════════════════════════════════
   FOOTER VISIBILITY (kept from original)
══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function () {
  const footerEl = document.querySelector('footer');
  if (footerEl && typeof ScrollTrigger === 'undefined') {
    // Fallback if GSAP hasn't loaded yet
    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          footerEl.classList.add('visible');
          obs.unobserve(footerEl);
        }
      });
    }, { threshold: 0.18 });
    obs.observe(footerEl);
  }
});