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

// ==========================================================================
// AI Academic Assistant Chatbot
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('aiChatToggle');
  const chatWindow = document.getElementById('aiChatWindow');
  const closeBtn = document.getElementById('aiChatClose');
  const chatForm = document.getElementById('aiChatForm');
  const chatInput = document.getElementById('aiChatInput');
  const chatMessages = document.getElementById('aiChatMessages');
  const chips = document.querySelectorAll('.ai-chip');

  if (!toggleBtn || !chatWindow || !chatForm || !chatInput || !chatMessages) return;

  const knowledgeBase = [
    {
      keys: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'namaste'],
      reply: 'Hello! I am the AI Assistant for Prof. (Dr.) Dipannita Mondal. You can ask me anything about her academic profile, research, publications, patents, conferences, awards, teaching, or contact details.'
    },
    {
      keys: ['who is', 'about', 'profile', 'dipannita', 'mondal', 'name', 'designation', 'current', 'role', 'hod', 'iqac', 'dypcoei', 'college', 'pune'],
      reply: 'Prof. (Dr.) Dipannita Mondal is Professor & Head (AI, Data Science & Machine Learning), IQAC Director, Institute Autonomous Coordinator, Chairman – Board of Studies (AI & DS / AI & ML), and Governing Body Member at Dr. D. Y. Patil College of Engineering & Innovation (DYPCOEI), Pune, as well as Adjunct Research Faculty at an International University.'
    },
    {
      keys: ['experience', 'years', 'career', 'wipro', 'sinhgad', 'sits', 'timeline', 'history', 'background'],
      reply: 'She has 18.9+ years of combined academic, research, and industry experience (12 years SPPU UGC-approved): Software Engineer at Wipro Technologies (2007–2009), Assistant Professor at Sinhgad Institute of Technology, Pune (2009–2021), HOD First Year Engineering at DYPCOEI (2022–2024), and Professor & HOD (AI-DS & ML) & IQAC Director at DYPCOEI (2022–Present).'
    },
    {
      keys: ['research', 'bci', 'brain', 'ai', 'ml', 'iot', 'vlsi', 'cyber', 'interest', 'domain', 'eeg', 'neural', 'healthcare'],
      reply: 'Her interdisciplinary research spans AI-Driven Brain Mapping, Brain-Computer Interfaces (BCI), Brain-to-Brain Communication, EEG Signal Analysis, Machine Learning in Healthcare (breast cancer, ovarian disease, TB detection), IoT & Embedded Systems, RTOS, VLSI, and Cybersecurity & Cryptography.'
    },
    {
      keys: ['publication', 'paper', 'journal', 'scopus', 'wos', 'scholar', 'book', 'textbook', 'flipkart', 'patent', 'copyright'],
      reply: 'She has 78+ International Journal publications (18 Scopus Indexed, 3 WoS Indexed), 88+ Conferences, 20+ Patents & Copyrights, and authored national-level textbooks on Data Structures, OOP, Mechatronics, and Embedded Systems (Everest Publication, available on Flipkart).'
    },
    {
      keys: ['award', 'honour', 'laurel', 'scholarship', 'sih', 'cisco', 'natcon', 'bep', 'conclave', 'prize'],
      reply: 'Her major honours include the Education Leadership Conclave HOD Award (Aug 2026), Platinum Sustainable Campus Partner (BEP 2026), Outstanding Leadership in Higher Education (May 2026), 5th IEEE ICBDS 2026 Session Chair, 81st NATCON 2026 Invited Speaker & Elsevier Guest Editor, International Ph.D. Scholarship (~₹12 Lakhs), Cisco CCNA Felicitation, and Smart India Hackathon SPOC & ₹1 Lakh Winner Mentor.'
    },
    {
      keys: ['conference', 'session chair', 'general chair', 'ai4sd', 'icetci', 'icsaiem', 'ai4greenworld', 'springer', 'reviewer'],
      reply: 'She has participated in 44+ International Conferences, serves as MDPI/Scopus Reviewer (Indian Journal of Tuberculosis), General Chair of ICSAIEM 2026 (DYPCOEI Pune), and Session Chair at AI4SD 2026 (Bali, Indonesia), 5th IEEE ICBDS 2026, ICETCI-2026, and AI4GreenWorld 2026.'
    },
    {
      keys: ['education', 'phd', 'postdoc', 'degree', 'qualification', 'student', 'supervis', 'guide', 'me', 'be', 'sppu'],
      reply: 'She completed her Postdoctoral Research in AI-Driven Brain Mapping (Feb 2026) and Ph.D. in Brain-to-Brain Communication using AI (Aug 2024) at Lincoln University College, Malaysia, plus M.E. (VLSI & Embedded Systems, 2013) and B.E. (E&TC, 2007) with First Class with Distinction from SPPU. She is currently guiding 2 Ph.D. and 2 Postdoctoral students.'
    },
    {
      keys: ['certification', 'membership', 'ieee', 'iste', 'iete', 'aws', 'ccna', 's4ds'],
      reply: 'She is a CISCO CCNA Certified Instructor, AWS Instructor, and active member of IEEE (AM-102336256), ISTE (LM141627), IETE (AM-222273), and S4DS & BRAIN Student Chapters.'
    },
    {
      keys: ['contact', 'email', 'phone', 'mobile', 'call', 'linkedin', 'address', 'reach', 'meet'],
      reply: 'You can contact Prof. (Dr.) Dipannita Mondal at ddmondal2684@gmail.com or +91 93732 19187, or connect via her LinkedIn Profile and DYPCOEI HOD Desk.'
    },
    {
      keys: ['thank', 'thanks', 'bye', 'goodbye'],
      reply: 'You are welcome! Feel free to ask anytime if you need more details about Prof. (Dr.) Dipannita Mondal.'
    }
  ];

  const appendMessage = (text, isUser) => {
    const div = document.createElement('div');
    div.className = `ai-msg ${isUser ? 'ai-msg-user' : 'ai-msg-bot'}`;
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  const getReply = query => {
    const q = query.toLowerCase();
    let bestMatch = null;
    let bestScore = 0;

    for (const item of knowledgeBase) {
      const score = item.keys.reduce((acc, k) => acc + (q.includes(k) ? 1 : 0), 0);
      if (score > bestScore) {
        bestScore = score;
        bestMatch = item.reply;
      }
    }

    if (bestMatch) return bestMatch;
    return 'Prof. (Dr.) Dipannita Mondal is Professor & HOD (AI-DS & ML) and IQAC Director at DYPCOEI Pune with 18.9+ years of experience, 78+ papers, and 20+ patents. You can ask me about her education, research, publications, patents, conferences, awards, certifications, or contact details!';
  };

  // Optional: Set your free Groq API key here or in localStorage ('groq_api_key')
  const GROQ_API_KEY = localStorage.getItem('groq_api_key') || '';
  const SYSTEM_PROMPT = 'You are the AI Academic Assistant for Prof. (Dr.) Dipannita Mondal — Professor & Head (AI-DS & ML), IQAC Director, Institute Autonomous Coordinator, Chairman BoS, and Governing Body Member at DYPCOEI Pune, and Adjunct Research Faculty at an International University. She has 18.9+ years of experience, Postdoc (Feb 2026) & Ph.D. (Aug 2024) in AI & Brain Mapping / Brain-to-Brain Communication, 78+ journal papers, 20+ patents & copyrights, 88+ conferences, and guides 2 Ph.D. & 2 Postdoc students. Answer concisely and professionally.';

  const askGroqAI = async text => {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: text }
        ],
        temperature: 0.5
      })
    });
    if (!res.ok) throw new Error('Groq API error');
    const data = await res.json();
    return data.choices?.[0]?.message?.content?.trim() || getReply(text);
  };

  const handleQuery = async text => {
    const trimmed = text.trim();
    if (!trimmed) return;
    appendMessage(trimmed, true);

    // 1. Try Vercel Serverless Function (/api/chat) using Vercel Environment Variable GROQ_API_KEY
    try {
      const vercelRes = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, systemPrompt: SYSTEM_PROMPT })
      });
      if (vercelRes.ok) {
        const data = await vercelRes.json();
        if (data.reply) {
          appendMessage(data.reply, false);
          return;
        }
      }
    } catch {
      // Not running on Vercel or /api/chat unavailable
    }

    // 2. Try localStorage GROQ_API_KEY if set locally
    if (GROQ_API_KEY) {
      try {
        const reply = await askGroqAI(trimmed);
        appendMessage(reply, false);
        return;
      } catch {
        // Fallback to built-in knowledge base if Groq API fails
      }
    }

    // 3. Built-in knowledge base fallback
    setTimeout(() => appendMessage(getReply(trimmed), false), 250);
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = chatWindow.classList.toggle('open');
    chatWindow.setAttribute('aria-hidden', String(!isOpen));
    if (isOpen) chatInput.focus();
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      chatWindow.classList.remove('open');
      chatWindow.setAttribute('aria-hidden', 'true');
    });
  }

  chatForm.addEventListener('submit', e => {
    e.preventDefault();
    handleQuery(chatInput.value);
    chatInput.value = '';
  });

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const q = chip.getAttribute('data-q');
      if (q) handleQuery(q);
    });
  });
});

// Disable right-click and F12 DevTools shortcut
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('keydown', e => {
  if (e.key === 'F12' || e.keyCode === 123) {
    e.preventDefault();
  }
});

// Ensure mobile 3-line menu toggle works reliably
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const executiveNav = document.getElementById('executiveNav');
  if (!menuToggle || !executiveNav) return;

  menuToggle.addEventListener('click', () => {
    executiveNav.classList.toggle('open');
  });

  executiveNav.querySelectorAll('.nav-item').forEach(link => {
    link.addEventListener('click', () => {
      executiveNav.classList.remove('open');
    });
  });
});

// Interactive Cursor Spotlight on Cards
document.addEventListener('DOMContentLoaded', () => {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  document.querySelectorAll('.bento-card, .tablet-card, .laurel-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }, { passive: true });
  });
});
