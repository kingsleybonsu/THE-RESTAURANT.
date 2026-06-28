 // =============================================
    // NAVBAR — scroll behaviour
    // =============================================
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    // =============================================
    // MOBILE NAVIGATION
    // =============================================
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');

    hamburger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close mobile nav when a link is clicked
    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', false);
        document.body.style.overflow = '';
      });
    });

    // =============================================
    // SCROLL REVEAL — Intersection Observer
    // =============================================
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // =============================================
    // MENU TABS
    // =============================================
    const tabs = document.querySelectorAll('.menu-tab');
    const categories = document.querySelectorAll('.menu-category');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;

        // Update tabs
        tabs.forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        // Update panels
        categories.forEach(cat => cat.classList.remove('active'));
        const panel = document.getElementById('tab-' + target);
        if (panel) {
          panel.classList.add('active');
          // Re-trigger reveal for newly shown cards
          panel.querySelectorAll('.reveal').forEach(el => {
            el.classList.remove('visible');
            setTimeout(() => revealObserver.observe(el), 10);
          });
        }
      });
    });

    // =============================================
    // TESTIMONIALS SLIDER
    // =============================================
    const track = document.getElementById('testimonialsTrack');
    const dots = document.querySelectorAll('.testimonial-dot');
    let currentSlide = 0;
    let slideWidth = 0;
    let totalSlides = 3;
    let autoSlideTimer;

    function getCardWidth() {
      const card = track.querySelector('.testimonial-card');
      if (!card) return 0;
      const gap = 24;
      const containerW = track.parentElement.offsetWidth;
      const isMobile = window.innerWidth <= 640;
      const isTablet = window.innerWidth <= 960;

      if (isMobile) return containerW;
      if (isTablet) return (containerW - gap) / 2;
      return (containerW - gap * 2) / 3;
    }

    function goToSlide(index) {
      const isMobile = window.innerWidth <= 640;
      const isTablet = window.innerWidth <= 960;
      const visibleCards = isMobile ? 1 : isTablet ? 2 : 3;
      const maxSlide = Math.max(0, totalSlides - visibleCards);
      index = Math.max(0, Math.min(index, maxSlide));

      currentSlide = index;
      const gap = 24;
      const cardW = getCardWidth();
      track.style.transform = `translateX(-${index * (cardW + gap)}px)`;

      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });
    }

    function nextSlide() {
      const isMobile = window.innerWidth <= 640;
      const isTablet = window.innerWidth <= 960;
      const visibleCards = isMobile ? 1 : isTablet ? 2 : 3;
      const maxSlide = Math.max(0, totalSlides - visibleCards);
      goToSlide(currentSlide >= maxSlide ? 0 : currentSlide + 1);
    }

    function prevSlide() {
      const isMobile = window.innerWidth <= 640;
      const isTablet = window.innerWidth <= 960;
      const visibleCards = isMobile ? 1 : isTablet ? 2 : 3;
      const maxSlide = Math.max(0, totalSlides - visibleCards);
      goToSlide(currentSlide <= 0 ? maxSlide : currentSlide - 1);
    }

    document.getElementById('nextBtn').addEventListener('click', () => {
      nextSlide();
      resetAuto();
    });
    document.getElementById('prevBtn').addEventListener('click', () => {
      prevSlide();
      resetAuto();
    });

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        goToSlide(parseInt(dot.dataset.index));
        resetAuto();
      });
    });

    function startAuto() {
      autoSlideTimer = setInterval(nextSlide, 5000);
    }
    function resetAuto() {
      clearInterval(autoSlideTimer);
      startAuto();
    }

    // Re-calculate on resize
    window.addEventListener('resize', () => goToSlide(currentSlide), { passive: true });

    // Start auto-slide
    startAuto();

    // =============================================
    // SMOOTH ACTIVE LINK HIGHLIGHTING
    // =============================================
    const sections = document.querySelectorAll('section[id], footer[id]');
    const navAnchors = document.querySelectorAll('.nav-links a');

    const activeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navAnchors.forEach(a => a.style.color = '');
          const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
          if (active) active.style.color = 'var(--gold)';
        }
      });
    }, { threshold: 0.4 });

    sections.forEach(s => activeObserver.observe(s));
