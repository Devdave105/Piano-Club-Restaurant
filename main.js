/* =============================================
   PIANO CLUB RESTAURANT — PREMIUM JAVASCRIPT
   ============================================= */

(function () {
  'use strict';

  /* ===== REGISTER GSAP PLUGINS ===== */
  gsap.registerPlugin(ScrollTrigger);

  /* ===== DOM CACHE ===== */
  const loader      = document.getElementById('loader');
  const navbar      = document.getElementById('navbar');
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobileMenu');
  const mobileClose = document.getElementById('mobileClose');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const backToTop   = document.getElementById('backToTop');
  const bookingForm = document.getElementById('bookingForm');
  const formSuccess = document.getElementById('formSuccess');
  const heroDots    = document.querySelectorAll('.dot');
  const heroSlides  = document.querySelectorAll('.hero-slide');

  /* ===== LOADER ===== */
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      initHeroAnimations();
    }, 2200);
  });

  /* ===== THREE.JS PARTICLE FIELD ===== */
  (function initThree() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas || !window.THREE) return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    // Particle geometry
    const count = window.innerWidth < 768 ? 300 : 700;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const goldR = 0.788, goldG = 0.659, goldB = 0.298;

    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      const t = Math.random();
      colors[i * 3]     = goldR * t + 1 * (1 - t);
      colors[i * 3 + 1] = goldG * t + 1 * (1 - t);
      colors[i * 3 + 2] = goldB * t + 1 * (1 - t);
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.025, vertexColors: true,
      transparent: true, opacity: 0.7,
      sizeAttenuation: true
    });

    const particles = new THREE.Points(geo, mat);
    scene.add(particles);

    let mouseX = 0, mouseY = 0;
    window.addEventListener('mousemove', e => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.3;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.3;
    });

    let raf;
    function animate() {
      raf = requestAnimationFrame(animate);
      const t = Date.now() * 0.0004;
      particles.rotation.y = t + mouseX;
      particles.rotation.x = mouseY * 0.5;
      particles.rotation.z = t * 0.2;
      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  })();

  /* ===== HERO ANIMATIONS ===== */
  function initHeroAnimations() {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.to('#heroEyebrow', { opacity: 1, y: 0, duration: 1, delay: 0.2 })
      .to('.ht-line', { opacity: 1, y: 0, duration: 1.2, stagger: 0.2 }, '-=0.5')
      .to('#heroDesc',  { opacity: 1, y: 0, duration: 0.9 }, '-=0.6')
      .to('#heroBtns',  { opacity: 1, y: 0, duration: 0.9 }, '-=0.5');
  }

  /* ===== HERO SLIDER ===== */
  let currentSlide = 0;
  let sliderInterval;

  function goToSlide(index) {
    heroSlides[currentSlide].classList.remove('active');
    heroDots[currentSlide].classList.remove('active');
    currentSlide = index;
    heroSlides[currentSlide].classList.add('active');
    heroDots[currentSlide].classList.add('active');

    // Re-trigger zoom animation
    heroSlides.forEach(s => { s.style.animation = 'none'; });
    void heroSlides[currentSlide].offsetWidth;
    heroSlides[currentSlide].style.animation = 'heroZoom 8s ease forwards';
  }

  function nextSlide() { goToSlide((currentSlide + 1) % heroSlides.length); }

  function startSlider() {
    clearInterval(sliderInterval);
    sliderInterval = setInterval(nextSlide, 5500);
  }

  heroDots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goToSlide(i); startSlider(); });
  });

  startSlider();

  /* ===== SMOOTH SCROLL (Lenis polyfill via JS) ===== */
  // Native CSS smooth scroll is set; we add keyboard/GSAP anchors
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        gsap.to(window, {
          duration: 1.4,
          scrollTo: { y: target, offsetY: 80 },
          ease: 'power3.inOut'
        });
      }
    });
  });

  /* ===== NAVBAR SCROLL ===== */
  const tickerH = document.querySelector('.ticker-wrap')?.offsetHeight || 36;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    // Back to top
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }, { passive: true });

  /* ===== MOBILE MENU ===== */
  function openMenu() {
    mobileMenu.classList.add('open');
    mobileOverlay.classList.add('visible');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    mobileMenu.classList.remove('open');
    mobileOverlay.classList.remove('visible');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    hamburger.classList.contains('open') ? closeMenu() : openMenu();
  });
  mobileClose.addEventListener('click', closeMenu);
  mobileOverlay.addEventListener('click', closeMenu);
  mobileLinks.forEach(l => l.addEventListener('click', closeMenu));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });

  /* ===== BACK TO TOP ===== */
  backToTop.addEventListener('click', () => {
    gsap.to(window, { duration: 1.2, scrollTo: 0, ease: 'power3.inOut' });
  });

  /* ===== SCROLL-TRIGGERED ANIMATIONS ===== */

  // Stats counter
  const statNums = document.querySelectorAll('.stat-num');
  statNums.forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.fromTo(el,
          { innerText: 0 },
          {
            innerText: target,
            duration: 2,
            ease: 'power2.out',
            snap: { innerText: 1 },
            onUpdate: function () {
              el.textContent = Math.floor(+el.textContent).toLocaleString();
            }
          }
        );
      }
    });
  });

  // Section reveals
  document.querySelectorAll('.section-label, .section-sub').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, y: 24 },
      {
        opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      }
    );
  });

  // Section titles (split text reveal)
  document.querySelectorAll('.section-title').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      }
    );
  });

  // About image reveal
  const aboutFrame = document.querySelector('.about-img-frame');
  if (aboutFrame) {
    ScrollTrigger.create({
      trigger: aboutFrame,
      start: 'top 80%',
      once: true,
      onEnter: () => aboutFrame.classList.add('revealed')
    });
  }

  // About text
  gsap.fromTo('.about-text > *',
    { opacity: 0, x: 40 },
    {
      opacity: 1, x: 0, duration: 0.9, stagger: 0.15, ease: 'power2.out',
      scrollTrigger: { trigger: '.about-text', start: 'top 80%', once: true }
    }
  );

  // Highlights cards
  document.querySelectorAll('.hl-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 0.8,
        delay: i * 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: card, start: 'top 88%', once: true }
      }
    );
  });

  // Menu cards
  document.querySelectorAll('.menu-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 60 },
      {
        opacity: 1, y: 0, duration: 0.9,
        delay: i * 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 90%', once: true }
      }
    );
  });

  // Events
  document.querySelectorAll('.event-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8,
        delay: i * 0.1,
        ease: 'power2.out',
        scrollTrigger: { trigger: card, start: 'top 88%', once: true }
      }
    );
  });

  // Review cards
  document.querySelectorAll('.review-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8,
        delay: i * 0.07,
        ease: 'power2.out',
        scrollTrigger: { trigger: card, start: 'top 90%', once: true }
      }
    );
  });

  // Rating bars
  const ratingFills = document.querySelectorAll('.grb-fill');
  ScrollTrigger.create({
    trigger: '.google-rating-box',
    start: 'top 80%',
    once: true,
    onEnter: () => {
      ratingFills.forEach(fill => {
        const w = fill.style.width;
        fill.style.width = '0';
        setTimeout(() => { fill.style.width = w; }, 100);
      });
    }
  });

  // Booking form
  gsap.fromTo('.booking-text > *',
    { opacity: 0, x: -40 },
    {
      opacity: 1, x: 0, duration: 0.9, stagger: 0.12, ease: 'power2.out',
      scrollTrigger: { trigger: '.booking-text', start: 'top 80%', once: true }
    }
  );
  gsap.fromTo('.booking-form-wrap',
    { opacity: 0, x: 40 },
    {
      opacity: 1, x: 0, duration: 0.9, ease: 'power2.out',
      scrollTrigger: { trigger: '.booking-form-wrap', start: 'top 80%', once: true }
    }
  );

  // Parallax events background
  gsap.to('.events-bg-parallax', {
    y: '30%',
    ease: 'none',
    scrollTrigger: {
      trigger: '.events-section',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });

  /* ===== BOOKING FORM SUBMIT ===== */
  if (bookingForm) {
    bookingForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = bookingForm.querySelector('.btn-booking-submit');
      btn.textContent = 'Sending...';
      btn.disabled = true;

      setTimeout(() => {
        formSuccess.classList.add('visible');
        btn.textContent = 'Reservation Sent';
        btn.style.background = '#2ecc71';
        gsap.from(formSuccess, { opacity: 0, y: 10, duration: 0.5 });
        bookingForm.reset();

        setTimeout(() => {
          btn.disabled = false;
          btn.textContent = 'Confirm Reservation';
          btn.style.background = '';
          formSuccess.classList.remove('visible');
        }, 5000);
      }, 1400);
    });
  }

  /* ===== MAGNETIC HOVER ON BUTTONS ===== */
  document.querySelectorAll('.btn-primary, .nav-cta, .btn-booking-submit').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.2;
      const dy = (e.clientY - cy) * 0.2;
      gsap.to(btn, { x: dx, y: dy, duration: 0.3, ease: 'power1.out' });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
    });
  });

  /* ===== GSAP ScrollTo Plugin polyfill ===== */
  // Fallback if ScrollTo plugin not available
  if (!gsap.plugins || !gsap.plugins.scrollTo) {
    gsap.registerEffect && void 0;
    // Override the scrollTo calls
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const href = a.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const top = target.getBoundingClientRect().top + window.pageYOffset - 80;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ===== CURSOR GLOW (desktop only) ===== */
  if (window.innerWidth > 768) {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position: fixed; pointer-events: none; z-index: 9998;
      width: 300px; height: 300px; border-radius: 50%;
      background: radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%);
      transform: translate(-50%,-50%);
      transition: opacity 0.3s;
    `;
    document.body.appendChild(glow);

    window.addEventListener('mousemove', e => {
      gsap.to(glow, { x: e.clientX, y: e.clientY, duration: 0.5, ease: 'power1.out' });
    });
  }

  console.log('%cPIANO CLUB RESTAURANT — Port Harcourt', 'color: #C9A84C; font-size: 14px; font-weight: bold;');
})();