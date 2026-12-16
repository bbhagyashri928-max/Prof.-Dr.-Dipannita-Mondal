/**
 * Dr. A. P. J. Abdul Kalam — Student Inspiration & Legacy Portfolio
 * Obsidian Aurora Edition
 * Interactions, Starfield, Filters, Book Explorer, Quote Spark & Pledge Wall
 */

document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('multicolour-dark-theme');

  /* ==========================================================================
     1. Sovereign Navigation & Mobile Drawer
     ========================================================================== */
  const menuToggle = document.getElementById('menuToggle');
  const executiveNav = document.getElementById('executiveNav');
  const navItems = document.querySelectorAll('.nav-item, .nav-btn-action');
  const header = document.getElementById('header');

  if (menuToggle && executiveNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = executiveNav.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navItems.forEach(item => {
      item.addEventListener('click', () => {
        executiveNav.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!executiveNav.contains(e.target) && !menuToggle.contains(e.target)) {
        if (executiveNav.classList.contains('active')) {
          executiveNav.classList.remove('active');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  }

  /* ==========================================================================
     2. Sticky Header & Reading Progress Bar
     ========================================================================== */
  const progressBar = document.getElementById('scrollProgressBar');
  const trackedSections = document.querySelectorAll('section[id]');
  const mainNavLinks = document.querySelectorAll('.executive-nav .nav-item');

  function handleScrollEffects() {
    const scrollTop = window.scrollY || window.pageYOffset;

    if (scrollTop > 30) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    }

    const scrollSpyPos = scrollTop + 200;
    trackedSections.forEach(sec => {
      const secTop = sec.offsetTop;
      const secHeight = sec.offsetHeight;
      const secId = sec.getAttribute('id');

      if (scrollSpyPos >= secTop && scrollSpyPos < secTop + secHeight) {
        mainNavLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${secId}`);
        });
      }
    });
  }

  window.addEventListener('scroll', handleScrollEffects, { passive: true });
  handleScrollEffects();

  /* ==========================================================================
     3. Smooth Scroll for Anchor Links
     ========================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const offsetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - 84;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    });
  });

  /* ==========================================================================
     4. Dynamic Cosmic Starfield in Hero
     ========================================================================== */
  const starCanvas = document.getElementById('cosmicStarfield');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (starCanvas) {
    const ctx = starCanvas.getContext('2d');
    const stars = [];
    const starCount = 75;

    function resizeStarfield() {
      const hero = starCanvas.parentElement;
      if (!hero) return;
      starCanvas.width = hero.clientWidth;
      starCanvas.height = hero.clientHeight;
    }

    function initStars() {
      stars.length = 0;
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * starCanvas.width,
          y: Math.random() * starCanvas.height,
          r: Math.random() * 1.6 + 0.4,
          alpha: Math.random() * 0.65 + 0.25,
          delta: (Math.random() * 0.014 + 0.004) * (Math.random() > 0.5 ? 1 : -1),
          vx: (Math.random() - 0.5) * 0.14,
          vy: (Math.random() - 0.5) * 0.14,
          tint: i % 5 === 0 ? '251, 191, 36' : i % 3 === 0 ? '96, 165, 250' : '248, 250, 252'
        });
      }
    }

    function drawStars() {
      if (!ctx) return;
      ctx.clearRect(0, 0, starCanvas.width, starCanvas.height);
      stars.forEach(s => {
        s.alpha += s.delta;
        if (s.alpha > 0.95 || s.alpha < 0.18) s.delta *= -1;
        if (!prefersReducedMotion) {
          s.x = (s.x + s.vx + starCanvas.width) % starCanvas.width;
          s.y = (s.y + s.vy + starCanvas.height) % starCanvas.height;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.tint}, ${s.alpha.toFixed(2)})`;
        ctx.fill();
      });
      if (!prefersReducedMotion) {
        requestAnimationFrame(drawStars);
      }
    }

    resizeStarfield();
    initStars();
    drawStars();
    window.addEventListener('resize', () => {
      resizeStarfield();
      initStars();
      if (prefersReducedMotion) drawStars();
    });
  }

  /* ==========================================================================
     5. Cursor Spotlight Glow on Interactive Cards
     ========================================================================== */
  document.querySelectorAll('.bento-card, .tablet-monument').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  /* ==========================================================================
     6. Animated Metric Counters
     ========================================================================== */
  const counterElements = document.querySelectorAll('.metric-num');
  let metricsStarted = false;

  function runMetricCounters() {
    counterElements.forEach(counter => {
      const rawTarget = counter.getAttribute('data-target');
      if (!rawTarget) return;
      const targetVal = parseFloat(rawTarget);
      const hasDecimal = targetVal % 1 !== 0;
      const animDuration = 1600;
      const startStamp = performance.now();

      function updateStep(now) {
        const progress = Math.min((now - startStamp) / animDuration, 1);
        const easeVal = 1 - Math.pow(1 - progress, 3);
        counter.textContent = hasDecimal
          ? (easeVal * targetVal).toFixed(1)
          : String(Math.floor(easeVal * targetVal));

        if (progress < 1) {
          requestAnimationFrame(updateStep);
        } else {
          counter.textContent = String(targetVal);
        }
      }

      requestAnimationFrame(updateStep);
    });
  }

  const metricsGrid = document.querySelector('.metrics-grid');
  if (metricsGrid) {
    const metricsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !metricsStarted) {
          metricsStarted = true;
          runMetricCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });

    metricsObserver.observe(metricsGrid);
  }

  /* ==========================================================================
     7. Scientific Achievements Category Filter & Book Explorer
     ========================================================================== */
  const scienceFilterBtns = document.querySelectorAll('.dynamic-filter-bar [data-filter]');
  const bentoCards = document.querySelectorAll('.bento-initiatives-grid .bento-card');

  scienceFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-filter');
      scienceFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      bentoCards.forEach(card => {
        const category = card.getAttribute('data-category');
        const show = selected === 'all' || category === selected;
        card.classList.toggle('is-filtered-out', !show);
        card.classList.remove('is-filtered-in');
        if (show) {
          void card.offsetWidth;
          card.classList.add('is-filtered-in');
        }
      });
    });
  });

  const bookCatalog = {
    bci: {
      year: '2026',
      icon: '🧠',
      title: 'Advanced Digital Filtering & ML-Based EEG Signal Analysis',
      meta: 'Postdoctoral & Ph.D. Research • Brain-Computer Interface & Neural Signal Processing',
      desc: 'Includes 2026 publications on "Advanced Digital Filtering and Machine Learning-Based EEG Signal Analysis for Optimized BCI Applications", "Review on Design of a Cross-System Neural Filter for Processing of Brain Signals Using AI", and 2025 studies on Peripheral Nervous System (PNS) & Respiratory Signals (RS).'
    },
    healthcare: {
      year: '2025',
      icon: '🏥',
      title: 'AI & Machine Learning in Healthcare & Smart Systems',
      meta: 'Applied AI • Medical Diagnostics, Predictive Analytics & Edge AI',
      desc: 'Authored 2025 papers on Breast Cancer Detection System Using ML, AI-Driven Symptom Analysis & Disease Prediction Assistant, Intelligent Medication Recommendation Systems, Smart Regional Alert & Navigation System, and Ovarian Disease Classification.'
    },
    patents: {
      year: '10+',
      icon: '📜',
      title: 'Patents & Registered Copyrights',
      meta: '6+ Granted/Published Patents • AI, BCI, IoT & Smart Healthcare',
      desc: 'Filed and published multiple patents in AI & ML, Brain-Computer Interface (BCI), IoT & Embedded Systems, and Smart Healthcare—including Smart AI-Based Food Recommendation System and Disaster Detection using Geosensing & Cloud—plus multiple registered software & academic copyrights.'
    },
    books: {
      year: 'Books',
      icon: '📚',
      title: 'National-Level Authored Textbooks & Book Chapters',
      meta: 'Everest Publication • Data Structures, OOP, Mechatronics & Embedded Systems',
      desc: 'Authored national-level textbooks on Data Structures, Object-Oriented Programming, Mechatronics, and Embedded Systems (Everest Publication), along with a book chapter on "Multiscale Modeling in Smart Cities".'
    }
  };

  const bookTabBtns = document.querySelectorAll('.book-tab-btn');
  const bookYear = document.getElementById('bookYear');
  const bookIcon = document.getElementById('bookIcon');
  const bookTitle = document.getElementById('bookTitle');
  const bookMeta = document.getElementById('bookMeta');
  const bookDesc = document.getElementById('bookDesc');

  bookTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-book');
      const data = key ? bookCatalog[key] : null;
      if (!data) return;

      bookTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (bookYear) bookYear.textContent = data.year;
      if (bookIcon) bookIcon.textContent = data.icon;
      if (bookTitle) bookTitle.textContent = data.title;
      if (bookMeta) bookMeta.textContent = data.meta;
      if (bookDesc) bookDesc.textContent = data.desc;
    });
  });

  /* ==========================================================================
     8. Interactive Timeline Chapter Jump & Takeaway Toggle
     ========================================================================== */
  const timelineCards = document.querySelectorAll('.timeline-parchment-card');
  const jumpBtns = document.querySelectorAll('.timeline-jump-btn');

  timelineCards.forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('expanded');
    });
  });

  jumpBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-chapter');
      const targetEntry = targetId ? document.getElementById(targetId) : null;
      if (!targetEntry) return;

      jumpBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const card = targetEntry.querySelector('.timeline-parchment-card');
      card?.classList.add('expanded');
      const offsetTop = targetEntry.getBoundingClientRect().top + window.pageYOffset - 110;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    });
  });

  /* ==========================================================================
     9. Interactive Quote Spark Explorer
     ========================================================================== */
  const kalamQuotes = [
    {
      theme: 'dreams',
      label: 'DREAMS & VISION',
      text: '"Dream, dream, dream. Dreams transform into thoughts and thoughts result in action."',
      context: 'Dr. A. P. J. Abdul Kalam — On turning imagination into real scientific and personal achievement.'
    },
    {
      theme: 'dreams',
      label: 'DREAMS & VISION',
      text: '"Dream is not that which you see while sleeping; it is something that does not let you sleep."',
      context: 'Dr. A. P. J. Abdul Kalam — On finding a purpose that energizes every waking hour.'
    },
    {
      theme: 'resilience',
      label: 'FAILURE & GRIT',
      text: '"If you want to shine like a sun, first burn like a sun."',
      context: 'Dr. A. P. J. Abdul Kalam — On the discipline and perseverance behind every triumph.'
    },
    {
      theme: 'resilience',
      label: 'FAILURE & GRIT',
      text: '"Man needs difficulties in life because they are necessary to enjoy success."',
      context: 'From Wings of Fire — On treating setbacks as stepping stones to mastery.'
    },
    {
      theme: 'science',
      label: 'SCIENCE & CREATIVITY',
      text: '"Science is a beautiful gift to humanity; we should not distort it."',
      context: 'Dr. A. P. J. Abdul Kalam — On pairing scientific discovery with human compassion.'
    },
    {
      theme: 'science',
      label: 'SCIENCE & CREATIVITY',
      text: '"Learning gives creativity, creativity leads to thinking, thinking provides knowledge, knowledge makes you great."',
      context: 'Address to Students — The four-step cycle of student growth.'
    },
    {
      theme: 'character',
      label: 'CHARACTER & SERVICE',
      text: '"Where there is righteousness in the heart, there is beauty in the character."',
      context: 'From Ignited Minds — Part of Dr. Kalam’s cherished message on harmony and integrity.'
    },
    {
      theme: 'character',
      label: 'CHARACTER & SERVICE',
      text: '"Small aim is a crime; have great aim."',
      context: 'Youth Oath — Encouraging every student to aim high and serve society.'
    }
  ];

  const quoteFilterBtns = document.querySelectorAll('#quoteFilterBar [data-qtheme]');
  const sparkThemeBadge = document.getElementById('sparkThemeBadge');
  const sparkQuoteText = document.getElementById('sparkQuoteText');
  const sparkQuoteContext = document.getElementById('sparkQuoteContext');
  const nextSparkBtn = document.getElementById('nextSparkBtn');
  const copySparkBtn = document.getElementById('copySparkBtn');

  let activeQuoteTheme = 'all';
  let activeQuoteIndex = 0;

  function getFilteredQuotes() {
    return activeQuoteTheme === 'all'
      ? kalamQuotes
      : kalamQuotes.filter(q => q.theme === activeQuoteTheme);
  }

  function renderSparkQuote(animate = true) {
    const pool = getFilteredQuotes();
    if (!pool.length || !sparkQuoteText || !sparkQuoteContext || !sparkThemeBadge) return;
    activeQuoteIndex = activeQuoteIndex % pool.length;
    const item = pool[activeQuoteIndex];

    if (animate) {
      sparkQuoteText.classList.add('fade-swap');
      setTimeout(() => {
        sparkThemeBadge.textContent = item.label;
        sparkQuoteText.textContent = item.text;
        sparkQuoteContext.textContent = item.context;
        sparkQuoteText.classList.remove('fade-swap');
      }, 200);
    } else {
      sparkThemeBadge.textContent = item.label;
      sparkQuoteText.textContent = item.text;
      sparkQuoteContext.textContent = item.context;
    }
  }

  quoteFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeQuoteTheme = btn.getAttribute('data-qtheme') || 'all';
      activeQuoteIndex = 0;
      quoteFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderSparkQuote(true);
    });
  });

  nextSparkBtn?.addEventListener('click', () => {
    const pool = getFilteredQuotes();
    activeQuoteIndex = (activeQuoteIndex + 1) % pool.length;
    renderSparkQuote(true);
  });

  copySparkBtn?.addEventListener('click', async () => {
    const textToCopy = `${sparkQuoteText?.textContent || ''} — Dr. A. P. J. Abdul Kalam`;
    try {
      await navigator.clipboard.writeText(textToCopy.trim());
      copySparkBtn.textContent = 'Copied ✓';
      setTimeout(() => {
        copySparkBtn.textContent = 'Copy Quote';
      }, 1800);
    } catch {
      copySparkBtn.textContent = 'Select & Copy';
      setTimeout(() => {
        copySparkBtn.textContent = 'Copy Quote';
      }, 1800);
    }
  });

  /* ==========================================================================
     10. Student Dream Pledge Form & Live Pledge Wall
     ========================================================================== */
  const audienceForm = document.getElementById('audienceForm');
  const audienceSuccess = document.getElementById('audienceSuccess');
  const pledgeWallGrid = document.getElementById('pledgeWallGrid');
  const STORAGE_KEY = 'kalam_student_pledges_v1';

  const defaultPledges = [
    {
      name: 'Ananya R.',
      role: 'Undergraduate Student',
      focus: 'Aerospace & Physics',
      text: 'Inspired by SLV-3, I pledge to stay curious after setbacks and build open-source science kits for rural classrooms.'
    },
    {
      name: 'Rohan M.',
      role: 'School Student',
      focus: 'Wings of Fire',
      text: 'I will plant five saplings this year and never fear tough math problems—F.A.I.L. is my First Attempt In Learning.'
    }
  ];

  function loadPledges() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors in restricted modes
    }
    return defaultPledges;
  }

  function savePledges(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 6)));
    } catch {
      // Ignore storage errors
    }
  }

  function renderPledgeWall(list) {
    if (!pledgeWallGrid) return;
    pledgeWallGrid.replaceChildren();
    list.slice(0, 4).forEach(entry => {
      const card = document.createElement('div');
      card.className = 'pledge-wall-card';

      const top = document.createElement('div');
      top.className = 'pledge-card-top';

      const author = document.createElement('span');
      author.className = 'pledge-author';
      author.textContent = entry.name;

      const tag = document.createElement('span');
      tag.className = 'pledge-tag';
      tag.textContent = entry.focus;

      const body = document.createElement('p');
      body.className = 'pledge-body';
      body.textContent = entry.text;

      top.append(author, tag);
      card.append(top, body);
      pledgeWallGrid.appendChild(card);
    });
  }

  let pledges = loadPledges();
  renderPledgeWall(pledges);

  if (audienceForm) {
    audienceForm.addEventListener('submit', (evt) => {
      evt.preventDefault();

      const fullName = document.getElementById('fullName');
      const affiliationRole = document.getElementById('affiliationRole');
      const emailAddr = document.getElementById('emailAddr');
      const audiencePurpose = document.getElementById('audiencePurpose');
      const agendaBrief = document.getElementById('agendaBrief');

      let isValid = true;

      function checkValidity(inputEl, condition) {
        if (!inputEl) return;
        const parentField = inputEl.closest('.form-field');
        if (!condition) {
          parentField?.classList.add('has-error');
          isValid = false;
        } else {
          parentField?.classList.remove('has-error');
        }
      }

      checkValidity(fullName, fullName && fullName.value.trim().length >= 2);
      checkValidity(affiliationRole, affiliationRole && affiliationRole.value !== '');
      checkValidity(emailAddr, emailAddr && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddr.value.trim()));
      checkValidity(audiencePurpose, audiencePurpose && audiencePurpose.value !== '');
      checkValidity(agendaBrief, agendaBrief && agendaBrief.value.trim().length >= 6);

      if (isValid) {
        const dispatchBtn = document.getElementById('dispatchBtn');
        const prevContent = dispatchBtn ? dispatchBtn.innerHTML : '';
        const selectedFocusLabel = audiencePurpose.options[audiencePurpose.selectedIndex]?.text || 'Ignited Minds';

        const newPledge = {
          name: fullName.value.trim(),
          role: affiliationRole.options[affiliationRole.selectedIndex]?.text || 'Student',
          focus: selectedFocusLabel.split('&')[0].trim(),
          text: agendaBrief.value.trim()
        };

        if (dispatchBtn) {
          dispatchBtn.disabled = true;
          dispatchBtn.innerHTML = '<span>Recording Student Pledge...</span>';
        }

        setTimeout(() => {
          if (dispatchBtn) {
            dispatchBtn.disabled = false;
            dispatchBtn.innerHTML = prevContent;
          }

          pledges = [newPledge, ...pledges];
          savePledges(pledges);
          renderPledgeWall(pledges);

          if (audienceSuccess) {
            audienceSuccess.style.display = 'flex';
            audienceSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }

          audienceForm.reset();

          setTimeout(() => {
            if (audienceSuccess) audienceSuccess.style.display = 'none';
          }, 9000);
        }, 700);
      }
    });

    audienceForm.querySelectorAll('.field-input, .field-select, .field-textarea').forEach(elem => {
      elem.addEventListener('input', () => {
        elem.closest('.form-field')?.classList.remove('has-error');
      });
    });
  }

  /* ==========================================================================
     11. Sovereign Back to Top Button
     ========================================================================== */
  const backToTop = document.getElementById('backToTop');

  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 450);
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================================================
     12. Regal Scroll Reveal Animations
     ========================================================================== */
  const cardsToReveal = document.querySelectorAll(
    '.metric-plaque, .editorial-manuscript-card, .cornerstone-card, .tablet-monument, .bento-card, .timeline-parchment-card, .laurel-monument-box, .voice-plaque, .book-explorer-panel, .quote-spark-stage'
  );

  if ('IntersectionObserver' in window) {
    const revealWatcher = new IntersectionObserver((entries, watcher) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          watcher.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.08
    });

    cardsToReveal.forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1), transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)';
      revealWatcher.observe(card);
    });
  } else {
    cardsToReveal.forEach(card => {
      card.style.opacity = '1';
      card.style.transform = 'none';
    });
  }
});


// ==========================================================================
// Dynamic Animations: Scroll Reveal, Hero Counters & 3D Portrait Tilt
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll-Reveal Observer for Sections, Cards & Timeline
  const revealTargets = document.querySelectorAll(
    '.section-header-block, .bento-card, .tablet-card, .book-explorer-panel, .timeline-entry, .laurel-card, .letter-parchment-card'
  );

  revealTargets.forEach((el, index) => {
    el.classList.add('reveal-on-scroll');
    el.style.transitionDelay = `${(index % 4) * 80}ms`;
  });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealTargets.forEach(el => revealObserver.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('is-visible'));
  }

  // 2. Animated Hero Metric Counters
  const metricValues = document.querySelectorAll('.hero-metrics-grid .metric-value');
  metricValues.forEach(el => {
    const rawText = el.textContent.trim();
    const numericMatch = rawText.match(/^([\d.]+)(\+?)$/);
    if (!numericMatch) return;

    const target = parseFloat(numericMatch[1]);
    const suffix = numericMatch[2] || '';
    const isDecimal = rawText.includes('.');
    const duration = 1200;
    const startTime = performance.now();

    const step = now => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = rawText;
      }
    };

    requestAnimationFrame(step);
  });

  // 3. Subtle 3D Tilt on Portrait Frame
  const portraitFrame = document.querySelector('.portrait-royal-frame');
  if (portraitFrame && window.matchMedia('(pointer: fine)').matches) {
    portraitFrame.addEventListener('mousemove', e => {
      const rect = portraitFrame.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      portraitFrame.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });

    portraitFrame.addEventListener('mouseleave', () => {
      portraitFrame.style.transform = '';
    });
  }
});


// ==========================================================================
// Premium Upgrade: Compact Navbar on Scroll & Subtle Starfield Parallax
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Subtle mouse-based parallax on hero starfield
  const starfield = document.getElementById('cosmicStarfield');
  if (starfield && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', e => {
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 14;
      starfield.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
    }, { passive: true });
  }
});

// Back to Top Button
document.addEventListener('DOMContentLoaded', () => {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (!backToTopBtn) return;

  const toggleBackToTop = () => {
    backToTopBtn.classList.toggle('visible', window.scrollY > 400);
  };

  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  toggleBackToTop();

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
