// =========================================================
// S.S. MAKEOVER — MAIN INTERACTIONS
// =========================================================
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- LOADER ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hide'), 500);
  });
  // fallback in case load event is slow
  setTimeout(() => loader.classList.add('hide'), 2500);

  /* ---------- LENIS SMOOTH SCROLL ---------- */
  let lenis;
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    function raf(time){ lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
  }

  /* ---------- HEADER SCROLL STATE ---------- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 60);
  document.addEventListener('scroll', onScroll);
  onScroll();

  /* ---------- MOBILE NAV ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
  mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mainNav.classList.remove('open')));

  /* ---------- ANCHOR SMOOTH SCROLL (fallback + lenis) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          if (lenis) lenis.scrollTo(target, { offset: -60 });
          else target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  /* ---------- GSAP SCROLL REVEALS ---------- */
  if (window.gsap) {
    gsap.registerPlugin(ScrollTrigger);

    document.querySelectorAll('.reveal-up').forEach(el => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        onEnter: () => el.classList.add('in-view'),
        once: true
      });
    });

    // hero title line reveal
    gsap.to('.reveal-line span', {
      y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.6
    });
    gsap.to('.hero .reveal-up', {
      opacity: 1, y: 0, duration: 1, ease: 'power2.out', stagger: 0.15, delay: 1.2
    });

    // gallery items stagger reveal
    gsap.utils.toArray('.mas-item').forEach((item, i) => {
      gsap.fromTo(item, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.7, ease: 'power2.out',
        scrollTrigger: { trigger: item, start: 'top 92%' }
      });
    });

    // service cards stagger
    gsap.utils.toArray('.service-card').forEach((card, i) => {
      gsap.fromTo(card, { opacity: 0, y: 24 }, {
        opacity: 1, y: 0, duration: 0.6, delay: (i % 4) * 0.08, ease: 'power2.out',
        scrollTrigger: { trigger: card, start: 'top 92%' }
      });
    });
  } else {
    document.querySelectorAll('.reveal-up, .reveal-line span').forEach(el => {
      el.classList.add('in-view'); el.style.transform = 'none'; el.style.opacity = 1;
    });
  }

  /* ---------- HERO MOUSE PARALLAX ---------- */
  const hero = document.getElementById('hero');
  const floaters = document.querySelectorAll('.floater');
  hero.addEventListener('mousemove', (e) => {
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX / innerWidth - 0.5);
    const y = (e.clientY / innerHeight - 0.5);
    floaters.forEach((f, i) => {
      const depth = (i + 1) * 14;
      f.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
    });
  });

  /* ---------- MAGNETIC BUTTONS ---------- */
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = 'translate(0,0)'; });
  });

  /* ---------- ANIMATED COUNTERS ---------- */
  const counters = document.querySelectorAll('.counter');
  const animateCounter = (el) => {
    const target = parseInt(el.dataset.count, 10);
    let count = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const tick = () => {
      count += step;
      if (count >= target) { el.textContent = target; return; }
      el.textContent = count;
      requestAnimationFrame(tick);
    };
    tick();
  };
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { animateCounter(entry.target); counterObserver.unobserve(entry.target); }
    });
  }, { threshold: 0.6 });
  counters.forEach(c => counterObserver.observe(c));

  /* ---------- GALLERY FILTER ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const masItems = document.querySelectorAll('.mas-item');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      masItems.forEach(item => {
        const show = filter === 'all' || item.dataset.cat === filter;
        item.classList.toggle('hidden', !show);
      });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });

  /* ---------- LIGHTBOX ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  document.querySelectorAll('.mas-item img').forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('open');
    });
  });
  const closeLightbox = () => lightbox.classList.remove('open');
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  /* ---------- COMPARE SLIDER ---------- */
  const compare = document.getElementById('compareSlider');
  const compareBefore = document.getElementById('compareBefore');
  const compareHandle = document.getElementById('compareHandle');
  let dragging = false;

  const setCompare = (clientX) => {
    const rect = compare.getBoundingClientRect();
    let pct = ((clientX - rect.left) / rect.width) * 100;
    pct = Math.max(0, Math.min(100, pct));
    compareBefore.style.width = pct + '%';
    compareHandle.style.left = pct + '%';
    const img = compareBefore.querySelector('img');
    img.style.width = rect.width + 'px';
  };
  const initCompareWidth = () => {
    const rect = compare.getBoundingClientRect();
    compareBefore.querySelector('img').style.width = rect.width + 'px';
  };
  window.addEventListener('resize', initCompareWidth);
  initCompareWidth();

  compareHandle.addEventListener('mousedown', () => dragging = true);
  window.addEventListener('mouseup', () => dragging = false);
  window.addEventListener('mousemove', (e) => { if (dragging) setCompare(e.clientX); });
  compareHandle.addEventListener('touchstart', () => dragging = true, { passive: true });
  window.addEventListener('touchend', () => dragging = false);
  window.addEventListener('touchmove', (e) => { if (dragging) setCompare(e.touches[0].clientX); }, { passive: true });
  compare.addEventListener('click', (e) => { if (!dragging) setCompare(e.clientX); });

  /* ---------- TESTIMONIAL CAROUSEL ---------- */
  const testiTrack = document.getElementById('testiTrack');
  const testiCards = document.querySelectorAll('.testi-card');
  let testiIndex = 0;
  const perView = () => window.innerWidth >= 760 ? 3 : 1;
  const updateTesti = () => {
    const cardWidth = testiTrack.children[0].getBoundingClientRect().width + 26; // gap approx
    testiTrack.scrollTo({ left: testiIndex * cardWidth, behavior: 'smooth' });
  };
  document.getElementById('testiNext').addEventListener('click', () => {
    testiIndex = Math.min(testiIndex + 1, testiCards.length - perView());
    updateTesti();
  });
  document.getElementById('testiPrev').addEventListener('click', () => {
    testiIndex = Math.max(testiIndex - 1, 0);
    updateTesti();
  });

  /* ---------- FAQ ACCORDION ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* ---------- CONTACT FORM (front-end only) ---------- */
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    formNote.textContent = "Thank you — we'll reach out on WhatsApp shortly. For a faster reply, tap the WhatsApp button above.";
  });

});
