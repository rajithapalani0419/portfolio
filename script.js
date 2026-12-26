/* =========================================================
   B.Tech AI & ML Portfolio — Interactive JavaScript
   Handles theme toggle, mobile nav, typing effect, scroll
   reveal, counters, skill/project filters, project modal,
   contact validation, copy email, and neural canvas.
   ========================================================= */

'use strict';

/* EDIT: Replace placeholders below with your verified project details and technologies */
const PROJECT_DETAILS = {
  'milk-quality': {
    title: 'Smart Milk Quality Monitoring System',
    category: 'AI and ML Academic Project',
    metric: 'Status: Completed',
    summary:
      '[Editable Description: Add a short summary of your Smart Milk Quality Monitoring System academic project, its goal, and final outcome.]',
    problem:
      '[Describe the problem related to milk quality monitoring that your project addresses.]',
    highlights: [
      '[Add the actual steps you followed during this academic project.]',
      '[Add the real method, model, or workflow used.]',
      '[Add any verified results, observations, or learnings.]'
    ],
    stack: ['[Technology 1]', '[Technology 2]', '[Technology 3]'],
    github: 'https://github.com/rajithapalani0419'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initYear();
  initThemeToggle();
  initNavigation();
  initScrollEffects();
  initTypingEffect();
  initRevealObserver();
  initCounters();
  initSkillFilters();
  initProjectFilters();
  initProjectModal();
  initCopyEmail();
  initContactForm();
  initNeuralCanvas();
});

/* ==================== DYNAMIC YEAR ==================== */
function initYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ==================== THEME TOGGLE ==================== */
function initThemeToggle() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch (e) {}
    showToast(next === 'dark' ? 'Dark theme enabled' : 'Light theme enabled');
  });
}

/* ==================== NAVIGATION ==================== */
function initNavigation() {
  const header = document.getElementById('siteHeader');
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  // Mobile drawer toggle
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    links.forEach((link) => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        menu.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Highlight active section in navbar
  if (sections.length && links.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            links.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
  }

  // Sticky header border on scroll
  window.addEventListener(
    'scroll',
    () => {
      if (header) header.classList.toggle('scrolled', window.scrollY > 24);
    },
    { passive: true }
  );
}

/* ==================== SCROLL PROGRESS & BACK TO TOP ==================== */
function initScrollEffects() {
  const progressBar = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');

  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (progressBar) progressBar.style.width = `${percent}%`;
    if (backToTop) backToTop.classList.toggle('visible', scrollTop > 420);
  };

  window.addEventListener('scroll', update, { passive: true });
  update();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ==================== TYPING ROLE ROTATOR ==================== */
function initTypingEffect() {
  const el = document.getElementById('typedRole');
  if (!el) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const roles = [
    'Machine Learning Engineer Aspirant',
    '2nd-Year B.Tech Student',
    'Python · Java · C · SQL',
    'QIS College of Engineering and Technology'
  ];

  if (prefersReduced) {
    el.textContent = roles[0];
    return;
  }

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  function tick() {
    const current = roles[roleIndex];
    if (isDeleting) {
      charIndex -= 1;
      el.textContent = current.slice(0, charIndex);
    } else {
      charIndex += 1;
      el.textContent = current.slice(0, charIndex);
    }

    let delay = isDeleting ? 42 : 85;
    if (!isDeleting && charIndex === current.length) {
      isDeleting = true;
      delay = 1700;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 360;
    }
    window.setTimeout(tick, delay);
  }

  window.setTimeout(tick, 1400);
}

/* ==================== SCROLL REVEAL & SKILL BARS ==================== */
function initRevealObserver() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    items.forEach((item) => {
      item.classList.add('is-visible');
      animateSkillBarsInside(item);
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          animateSkillBarsInside(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  items.forEach((item) => observer.observe(item));
}

function animateSkillBarsInside(container) {
  const fills = container.querySelectorAll('.skill-fill');
  fills.forEach((fill) => {
    const level = fill.getAttribute('data-level') || '0';
    fill.style.width = `${level}%`;
  });
}

/* ==================== ANIMATED COUNTERS ==================== */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const animate = (el) => {
    const rawTarget = (el.getAttribute('data-target') || '').trim();
    if (rawTarget === '' || Number.isNaN(parseFloat(rawTarget))) {
      // Leave clearly editable placeholder text untouched until a real number is set
      return;
    }
    const target = parseFloat(rawTarget);
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const duration = 1100;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toFixed(decimals);
      }
    };
    requestAnimationFrame(step);
  };

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    counters.forEach((el) => {
      const rawTarget = (el.getAttribute('data-target') || '').trim();
      if (rawTarget === '' || Number.isNaN(parseFloat(rawTarget))) return;
      const target = parseFloat(rawTarget);
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      el.textContent = target.toFixed(decimals);
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

/* ==================== SKILL FILTERS ==================== */
function initSkillFilters() {
  const buttons = document.querySelectorAll('[data-skill-filter]');
  const cards = document.querySelectorAll('[data-skill-category]');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-skill-filter');
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      cards.forEach((card) => {
        const match = filter === 'all' || card.getAttribute('data-skill-category') === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('is-visible');
          animateSkillBarsInside(card);
        }
      });
    });
  });
}

/* ==================== PROJECT FILTERS ==================== */
function initProjectFilters() {
  const buttons = document.querySelectorAll('[data-project-filter]');
  const cards = document.querySelectorAll('[data-project-category]');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-project-filter');
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      cards.forEach((card) => {
        const match = filter === 'all' || card.getAttribute('data-project-category') === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) card.classList.add('is-visible');
      });
    });
  });
}

/* ==================== PROJECT MODAL ==================== */
function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalClose');
  const doneBtn = document.getElementById('modalDone');
  const triggers = document.querySelectorAll('.open-project-modal');
  if (!modal) return;

  const titleEl = document.getElementById('modalTitle');
  const categoryEl = document.getElementById('modalCategory');
  const metricEl = document.getElementById('modalMetric');
  const summaryEl = document.getElementById('modalSummary');
  const problemEl = document.getElementById('modalProblem');
  const highlightsEl = document.getElementById('modalHighlights');
  const stackEl = document.getElementById('modalStack');
  const githubEl = document.getElementById('modalGithub');

  let lastTrigger = null;

  const openModal = (id, trigger) => {
    const data = PROJECT_DETAILS[id];
    if (!data) return;

    lastTrigger = trigger;
    titleEl.textContent = data.title;
    categoryEl.textContent = data.category;
    metricEl.textContent = data.metric;
    summaryEl.textContent = data.summary;
    problemEl.textContent = data.problem;

    highlightsEl.innerHTML = '';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      highlightsEl.appendChild(li);
    });

    stackEl.innerHTML = '';
    data.stack.forEach((tech) => {
      const span = document.createElement('span');
      span.className = 'chip';
      span.textContent = tech;
      stackEl.appendChild(span);
    });

    githubEl.href = data.github;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-project-id'), btn);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (doneBtn) doneBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}

/* ==================== COPY EMAIL ==================== */
function initCopyEmail() {
  const btn = document.getElementById('copyEmailBtn');
  const emailEl = document.getElementById('emailAddress');
  if (!btn || !emailEl) return;

  btn.addEventListener('click', async () => {
    const email = emailEl.textContent.trim();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const temp = document.createElement('textarea');
        temp.value = email;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
      }
      btn.textContent = 'Copied!';
      showToast(`Copied ${email} to clipboard`);
      window.setTimeout(() => {
        btn.textContent = 'Copy';
      }, 2000);
    } catch (err) {
      showToast('Could not copy automatically — please copy the address manually.');
    }
  });
}

/* ==================== CONTACT FORM VALIDATION ==================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');
  if (!form || !statusEl) return;

  const fields = {
    name: {
      input: document.getElementById('senderName'),
      error: document.getElementById('nameError'),
      validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).')
    },
    email: {
      input: document.getElementById('senderEmail'),
      error: document.getElementById('emailError'),
      validate: (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.'
    },
    subject: {
      input: document.getElementById('messageSubject'),
      error: document.getElementById('subjectError'),
      validate: (v) => (v.trim().length >= 3 ? '' : 'Please add a short subject line.')
    },
    message: {
      input: document.getElementById('messageBody'),
      error: document.getElementById('messageError'),
      validate: (v) => (v.trim().length >= 10 ? '' : 'Please write at least 10 characters.')
    }
  };

  Object.values(fields).forEach(({ input, error, validate }) => {
    input.addEventListener('input', () => {
      const msg = validate(input.value);
      error.textContent = msg;
      input.classList.toggle('invalid', Boolean(msg));
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    Object.values(fields).forEach(({ input, error, validate }) => {
      const msg = validate(input.value);
      error.textContent = msg;
      input.classList.toggle('invalid', Boolean(msg));
      if (msg) isValid = false;
    });

    if (!isValid) {
      statusEl.hidden = true;
      showToast('Please fix the highlighted form fields.');
      return;
    }

    const name = fields.name.input.value.trim();
    const subject = encodeURIComponent(fields.subject.input.value.trim());
    const body = encodeURIComponent(
      `Hi,\n\n${fields.message.input.value.trim()}\n\nBest regards,\n${name} (${fields.email.input.value.trim()})`
    );
    const targetEmail = (document.getElementById('emailAddress')?.textContent || 'rajithapalani0419@gmail.com').trim();
    const mailtoHref = `mailto:${targetEmail}?subject=${subject}&body=${body}`;

    statusEl.innerHTML = '';
    const strong = document.createElement('strong');
    strong.textContent = `Thanks, ${name}! `;
    const text = document.createTextNode(
      'Your message passed validation. Since this is a static portfolio, click here to send it via your email app: '
    );
    const link = document.createElement('a');
    link.href = mailtoHref;
    link.textContent = 'Open Email Draft';

    statusEl.appendChild(strong);
    statusEl.appendChild(text);
    statusEl.appendChild(link);
    statusEl.hidden = false;

    form.reset();
    showToast('Message validated — ready to send!');
  });
}

/* ==================== TOAST NOTIFICATION ==================== */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 3000);
}

/* ==================== NEURAL NETWORK CANVAS ==================== */
function initNeuralCanvas() {
  const canvas = document.getElementById('neuralCanvas');
  const hero = document.getElementById('home');
  if (!canvas || !hero) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let nodes = [];
  let animationId = null;
  let isVisible = true;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = hero.clientWidth;
    height = hero.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(58, Math.max(24, Math.floor((width * height) / 22000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: Math.random() * 2 + 1.2
    }));
  };

  const draw = () => {
    if (!isVisible) return;
    ctx.clearRect(0, 0, width, height);

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const nodeColor = isLight ? 'rgba(79, 70, 229, 0.45)' : 'rgba(129, 140, 248, 0.65)';
    const lineRgb = isLight ? '8, 145, 178' : '6, 182, 212';
    const maxDist = 135;

    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;

      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = nodeColor;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * (isLight ? 0.18 : 0.28);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${lineRgb}, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    animationId = requestAnimationFrame(draw);
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = entry.isIntersecting;
        if (isVisible) {
          cancelAnimationFrame(animationId);
          draw();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(hero);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
}
