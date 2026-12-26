/**
 * Islam Mohamed Portfolio — Minimal Interaction Engine
 * Arabic default (RTL) with English toggle (LTR), Dark/Light themes,
 * category filters, compact frosted project cards, clear constellation canvas.
 */

(function () {
  'use strict';

  /* ==========================================================================
     1. BILINGUAL DICTIONARY (AR DEFAULT / EN)
     ========================================================================== */
  const translations = {
    ar: {
      meta_title: 'إسلام محمد | منصات وتطبيقات ويب عملية',
      meta_desc: 'معرض أعمال إسلام محمد — أصمم منصات حجز، متاجر وكتالوجات رقمية، وتطبيقات ويب عملية بواجهة واضحة وسهلة الاستخدام.',
      brand_name: 'إسلام محمد',
      lang_label: 'EN',

      aria_brand: 'إسلام محمد — الرئيسية',
      aria_lang: 'تبديل اللغة إلى الإنجليزية',
      aria_theme: 'تبديل الوضع الليلي والنهاري',
      aria_filters: 'تصفية المشاريع',
      aria_wa: 'تواصل عبر واتساب',
      aria_fb: 'تواصل عبر فيس بوك',
      aria_email: 'إرسال بريد إلكتروني',
      aria_top: 'العودة للأعلى',

      hero_greeting: 'أهلاً، أنا إسلام محمد.',
      hero_title: 'أصمم منصات حجز ومتاجر وتطبيقات ويب عملية.',
      hero_subtitle: 'أنظمة ويب جاهزة للتشغيل الفوري، بواجهة واضحة وسهلة الاستخدام على الموبايل والديسكتوب.',
      hero_status: 'متاح لمشاريع جديدة وفرص عمل',
      hero_cta_contact: 'تواصل معايا',

      projects_title: 'المشاريع',
      projects_desc: 'مجموعة من الأنظمة والتطبيقات التي قمت ببنائها وتشغيلها.',
      filter_all: 'الكل',
      filter_saas: 'منصات ويب',
      filter_booking: 'حجز وخدمات',
      filter_commerce: 'متاجر وتشغيل',
      btn_open_project: 'معاينة',

      contact_title: 'تواصل معايا',
      contact_whatsapp: 'واتساب',
      contact_facebook: 'فيس بوك',
      contact_email: 'إيميل',

      footer_meta: 'إسلام محمد — بورسعيد، مصر',
      footer_top: 'للأعلى'
    },

    en: {
      meta_title: 'Islam Mohamed | Practical Web Platforms & Apps',
      meta_desc: 'Portfolio of Islam Mohamed — building booking platforms, digital catalogs, and practical bilingual web apps.',
      brand_name: 'Islam Mohamed',
      lang_label: 'عربي',

      aria_brand: 'Islam Mohamed — Home',
      aria_lang: 'Switch language to Arabic',
      aria_theme: 'Toggle dark and light theme',
      aria_filters: 'Filter projects',
      aria_wa: 'Contact via WhatsApp',
      aria_fb: 'Contact via Facebook',
      aria_email: 'Send an email',
      aria_top: 'Back to top',

      hero_greeting: "Hi, I'm Islam Mohamed.",
      hero_title: 'I build practical booking platforms, digital catalogs, and web apps.',
      hero_subtitle: 'Ready-to-use bilingual web systems designed for clarity and ease of use across mobile and desktop.',
      hero_status: 'Available for projects and roles',
      hero_cta_contact: 'Get in Touch',

      projects_title: 'Projects',
      projects_desc: 'A selection of web platforms and apps I built and launched.',
      filter_all: 'All',
      filter_saas: 'Web Platforms',
      filter_booking: 'Booking & Services',
      filter_commerce: 'Shops & Operations',
      btn_open_project: 'Preview',

      contact_title: 'Get in Touch',
      contact_whatsapp: 'WhatsApp',
      contact_facebook: 'Facebook',
      contact_email: 'Email',

      footer_meta: 'Islam Mohamed — Port Said, Egypt',
      footer_top: 'Top'
    }
  };

  /* ==========================================================================
     2. THEME CONTROLLER (Clear Moon Icon in Dark Mode, Synchronized Switch)
     ========================================================================== */
  const root = document.documentElement;
  const body = document.body;
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');

  const MOON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const SUN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.05" y2="7.05"/><line x1="16.95" y1="16.95" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.05" y2="16.95"/><line x1="16.95" y1="7.05" x2="19.07" y2="4.93"/></svg>';

  function applyTheme(theme, skipTransition) {
    if (skipTransition && body) {
      body.classList.add('theme-switching');
    }
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme_preference', theme);
    if (themeIcon) {
      // Light mode shows crisp crescent moon (never gear-like); dark mode shows delicate thin-ray sun SVG
      themeIcon.innerHTML = theme === 'dark' ? SUN_SVG : MOON_SVG;
    }
    if (skipTransition && body) {
      void body.offsetHeight;
      requestAnimationFrame(function () {
        body.classList.remove('theme-switching');
      });
    }
  }

  const savedTheme = localStorage.getItem('theme_preference');
  applyTheme(savedTheme === 'light' ? 'light' : 'dark', false);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function () {
      const current = root.getAttribute('data-theme') || 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ==========================================================================
     3. PROJECTS RENDERER & CATEGORY FILTER
     ========================================================================== */
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const projectFiltersEl = document.getElementById('projectFilters');
  const projectsGridEl = document.getElementById('projectsGrid');
  let activeCategory = 'all';

  function getCategoryCount(category) {
    if (category === 'all') return projects.length;
    return projects.filter(function (p) { return p.category === category; }).length;
  }

  function renderFilters(lang) {
    if (!projectFiltersEl) return;
    const dict = translations[lang] || translations.ar;
    const cats = [
      { id: 'all', label: dict.filter_all },
      { id: 'saas', label: dict.filter_saas },
      { id: 'booking', label: dict.filter_booking },
      { id: 'commerce', label: dict.filter_commerce }
    ];

    projectFiltersEl.textContent = '';
    cats.forEach(function (cat) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-tab' + (activeCategory === cat.id ? ' is-active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', activeCategory === cat.id ? 'true' : 'false');

      const labelSpan = document.createElement('span');
      labelSpan.textContent = cat.label;

      const countSpan = document.createElement('span');
      countSpan.className = 'filter-count';
      countSpan.textContent = String(getCategoryCount(cat.id));

      btn.appendChild(labelSpan);
      btn.appendChild(countSpan);

      btn.addEventListener('click', function () {
        activeCategory = cat.id;
        renderFilters(lang);
        renderProjects(lang);
      });

      projectFiltersEl.appendChild(btn);
    });
  }

  function renderProjects(lang) {
    if (!projectsGridEl) return;
    const dict = translations[lang] || translations.ar;
    const filtered = activeCategory === 'all'
      ? projects
      : projects.filter(function (p) { return p.category === activeCategory; });

    projectsGridEl.textContent = '';
    filtered.forEach(function (project) {
      const copy = project[lang] || project.ar;
      const card = document.createElement('article');
      card.className = 'project-card reveal is-visible';

      if (project.image) {
        const previewLink = document.createElement('a');
        previewLink.className = 'project-preview';
        previewLink.href = project.liveUrl;
        previewLink.target = '_blank';
        previewLink.rel = 'noopener noreferrer';
        previewLink.setAttribute('aria-label', dict.btn_open_project + ' ' + copy.title);

        const previewImg = document.createElement('img');
        previewImg.className = 'project-preview-img';
        previewImg.src = project.image;
        previewImg.alt = copy.title;
        previewImg.width = 960;
        previewImg.height = 600;
        previewImg.loading = 'lazy';
        previewImg.decoding = 'async';

        previewLink.appendChild(previewImg);
        card.appendChild(previewLink);
      }

      const top = document.createElement('div');
      top.className = 'project-card-top';

      const heading = document.createElement('div');
      heading.className = 'project-heading';

      const titleEl = document.createElement('h3');
      titleEl.className = 'project-title';
      titleEl.textContent = copy.title;

      const categoryEl = document.createElement('span');
      categoryEl.className = 'project-category';
      categoryEl.textContent = copy.categoryLabel;

      heading.appendChild(titleEl);
      heading.appendChild(categoryEl);

      const openLink = document.createElement('a');
      openLink.className = 'project-open-link';
      openLink.href = project.liveUrl;
      openLink.target = '_blank';
      openLink.rel = 'noopener noreferrer';
      openLink.setAttribute('aria-label', dict.btn_open_project + ' ' + copy.title);

      const openText = document.createElement('span');
      openText.textContent = dict.btn_open_project;
      const openIcon = document.createElement('i');
      openIcon.className = 'fas fa-arrow-up-right-from-square';
      openIcon.setAttribute('aria-hidden', 'true');
      openLink.appendChild(openText);
      openLink.appendChild(openIcon);

      top.appendChild(heading);
      top.appendChild(openLink);

      const outcomeEl = document.createElement('p');
      outcomeEl.className = 'project-outcome';
      outcomeEl.textContent = copy.outcome;

      const highlightsUl = document.createElement('ul');
      highlightsUl.className = 'project-highlights';
      copy.highlights.forEach(function (item) {
        const li = document.createElement('li');
        li.textContent = item;
        highlightsUl.appendChild(li);
      });

      const stackWrap = document.createElement('div');
      stackWrap.className = 'project-stack-list';
      stackWrap.setAttribute('dir', 'ltr');
      project.stack.forEach(function (tech) {
        const span = document.createElement('span');
        span.textContent = tech;
        stackWrap.appendChild(span);
      });

      card.appendChild(top);
      card.appendChild(outcomeEl);
      card.appendChild(highlightsUl);
      card.appendChild(stackWrap);

      projectsGridEl.appendChild(card);
    });
  }

  /* ==========================================================================
     4. BILINGUAL I18N CONTROLLER (AR DEFAULT / EN)
     ========================================================================== */
  const langToggleBtn = document.getElementById('langToggleBtn');
  const langLabel = document.getElementById('langLabel');
  const metaDescEl = document.querySelector('meta[name="description"]');

  function applyLanguage(lang) {
    const safeLang = lang === 'en' ? 'en' : 'ar';
    root.setAttribute('lang', safeLang);
    root.setAttribute('dir', safeLang === 'ar' ? 'rtl' : 'ltr');
    localStorage.setItem('lang_preference', safeLang);

    const dict = translations[safeLang];
    document.title = dict.meta_title;
    if (metaDescEl) metaDescEl.setAttribute('content', dict.meta_desc);
    if (langLabel) langLabel.textContent = dict.lang_label;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key]) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-alt');
      if (dict[key]) {
        el.setAttribute('alt', dict[key]);
      }
    });

    renderFilters(safeLang);
    renderProjects(safeLang);
  }

  const savedLang = localStorage.getItem('lang_preference') || 'ar';
  applyLanguage(savedLang);

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', function () {
      const current = root.getAttribute('lang') || 'ar';
      applyLanguage(current === 'ar' ? 'en' : 'ar');
    });
  }

  /* ==========================================================================
     5. SUBTLE SCROLL REVEAL ANIMATION
     ========================================================================== */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ==========================================================================
     6. RESTORED CLEAR CONSTELLATION ANIMATION (Cyan/Blue Nodes & Lines)
     ========================================================================== */
  (function initAmbientConstellation() {
    const canvas = document.getElementById('ambientCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let width, height;
    const particles = [];
    let animId = null;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = Math.min(Math.floor(window.innerWidth / 25), 52);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.48,
        vy: (Math.random() - 0.5) * 0.48,
        radius: Math.random() * 2 + 1.3
      });
    }

    function render() {
      ctx.clearRect(0, 0, width, height);

      const isDark = root.getAttribute('data-theme') === 'dark';
      const nodeColor = isDark ? 'rgba(56, 189, 248, 0.85)' : 'rgba(29, 78, 216, 0.6)';
      const linePrefix = isDark ? 'rgba(56, 189, 248, ' : 'rgba(29, 78, 216, ';
      const maxDist = 155;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            const alpha = (1 - dist / maxDist) * (isDark ? 0.48 : 0.28);
            ctx.strokeStyle = linePrefix + alpha + ')';
            ctx.lineWidth = 1.3;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(render);
    }

    render();

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (animId) {
          cancelAnimationFrame(animId);
          animId = null;
        }
      } else if (!animId) {
        render();
      }
    });
  })();
})();
