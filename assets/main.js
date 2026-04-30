/* ============================================================
   McClone Construction — Shared interactions
   ============================================================ */
(function () {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Scroll progress bar ---------- */
  const fill = document.getElementById('scrollFill');
  if (fill) {
    const onScroll = () => {
      const h = document.documentElement;
      const denom = (h.scrollHeight - h.clientHeight) || 1;
      const ratio = h.scrollTop / denom;
      fill.style.width = (ratio * 100) + '%';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Float nav: hide on scroll down, show up; toggle on-dark when over dark hero ---------- */
  const floatNav = document.getElementById('floatNav');
  if (floatNav) {
    let lastY = window.scrollY;
    let ticking = false;
    const heroDark = document.querySelector('.hero-dark');
    const heroDarkBottom = heroDark ? heroDark.offsetTop + heroDark.offsetHeight : 0;
    const update = () => {
      const y = window.scrollY;
      if (y > 240 && y > lastY) floatNav.classList.add('hidden');
      else floatNav.classList.remove('hidden');
      if (heroDark) {
        if (y < heroDarkBottom - 80) floatNav.classList.add('on-dark');
        else floatNav.classList.remove('on-dark');
      }
      lastY = y;
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  }

  /* ---------- Hero parallax ---------- */
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (parallaxEls.length && !reduced) {
    const onScroll = () => {
      const y = window.scrollY;
      parallaxEls.forEach(el => {
        const rate = parseFloat(el.dataset.parallax) || 0.25;
        if (y < 1400) el.style.transform = `translateY(${y * rate}px) scale(1.1)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Reveal on enter viewport ---------- */
  const ioReveal = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        ioReveal.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal, .reveal-stagger, .word-reveal').forEach(el => ioReveal.observe(el));

  /* ---------- Hero word reveals on load (above the fold won't trigger via IO) ---------- */
  window.addEventListener('load', () => {
    document.querySelectorAll('[data-reveal-on-load]').forEach(el => {
      requestAnimationFrame(() => el.classList.add('in'));
    });
  });

  /* ---------- Animated counters ---------- */
  const ioCounter = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.target);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const dur = parseInt(el.dataset.duration || '1800', 10);
      const t0 = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        const v = target * eased;
        el.textContent = decimals > 0 ? v.toFixed(decimals) : Math.floor(v).toLocaleString();
        if (t < 1) requestAnimationFrame(tick);
        else el.textContent = decimals > 0 ? target.toFixed(decimals) : Math.floor(target).toLocaleString();
      };
      requestAnimationFrame(tick);
      ioCounter.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter').forEach(el => ioCounter.observe(el));

  /* ---------- Cursor preview thumbnail (over portfolio tiles) ---------- */
  const preview = document.getElementById('cursorPreview');
  const previewImg = document.getElementById('cursorPreviewImg');
  const previewLabel = document.getElementById('cursorPreviewLabel');
  if (preview && previewImg && previewLabel) {
    let active = false;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    document.querySelectorAll('[data-preview]').forEach(el => {
      el.addEventListener('mouseenter', () => {
        if (window.innerWidth < 1024) return;
        previewImg.style.backgroundImage = `url('${el.dataset.preview}')`;
        previewLabel.textContent = el.dataset.label || '';
        preview.classList.add('show');
        active = true;
      });
      el.addEventListener('mouseleave', () => {
        preview.classList.remove('show');
        active = false;
      });
    });
    document.addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; });
    const animate = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      if (active) { preview.style.left = cx + 'px'; preview.style.top = cy + 'px'; }
      requestAnimationFrame(animate);
    };
    animate();
  }

  /* ---------- Magnetic buttons ---------- */
  if (!reduced) {
    document.querySelectorAll('[data-magnetic]').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.25}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------- Fullscreen menu overlay ---------- */
  const overlay = document.getElementById('menuOverlay');
  const trigger = document.getElementById('menuTrigger');
  const closer = document.getElementById('menuClose');
  const backdrop = document.getElementById('menuBackdrop');
  if (overlay && trigger) {
    const openMenu = () => {
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    };
    const closeMenu = () => {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    };
    trigger.addEventListener('click', openMenu);
    closer && closer.addEventListener('click', closeMenu);
    backdrop && backdrop.addEventListener('click', closeMenu);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) closeMenu();
    });

    /* Hover preview swap on menu links */
    const menuImg = document.getElementById('menuSideImg');
    const menuTitle = document.getElementById('menuSideTitle');
    const menuSub = document.getElementById('menuSideSub');
    if (menuImg) {
      document.querySelectorAll('.menu-link').forEach(link => {
        link.addEventListener('mouseenter', () => {
          if (link.dataset.preview) menuImg.style.backgroundImage = `url('${link.dataset.preview}')`;
          if (link.dataset.title && menuTitle) menuTitle.textContent = link.dataset.title;
          if (link.dataset.sub && menuSub) menuSub.textContent = link.dataset.sub;
        });
      });
    }
  }

  /* ---------- Filter chips (visual swap) ---------- */
  document.querySelectorAll('[data-filter-group]').forEach(group => {
    group.querySelectorAll('.chip').forEach(chip => {
      chip.addEventListener('click', () => {
        group.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
      });
    });
  });

})();
