"use strict";

/* ================================================================
   CONFIGURATION — Update personal details here
================================================================ */
const portfolioConfig = {
  name:     "Harsh Yadav",
  role:     "Full Stack Web Developer",
  email:    "harshyadav@example.com",       // ← Replace with real email
  github:   "https://github.com/harshyadav", // ← Replace with real URL
  linkedin: "https://linkedin.com/in/harshyadav", // ← Replace with real URL
  resume:   "assets/Harsh-Yadav-Resume.pdf",

  // GitHub stats (manually configurable)
  stats: {
    repos:   25,
    commits: 150,
    projects: 10,
  },

  // Project links (set to "#" if not public)
  projects: {
    hrm:       "#",
    hrmCase:   "#",
    empApi:    "#",
    portfolio: "#",
    ecom:      "#",
  },
};

/* ================================================================
   UTILITY
================================================================ */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ================================================================
   INIT ON DOM READY
================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  initLoader();
  initCursor();
  initNavigation();
  initMobileMenu();
  initParticles();
  initScrollReveal();
  initCounters();
  initTypingEffect();
  initMagneticButtons();
  initProjectInteractions();
  initContactForm();
});

/* ================================================================
   APPLY CONFIG — Wire up links and personalisation
================================================================ */
function applyConfig() {
  const cfg = portfolioConfig;

  // Social links
  const ids = {
    heroGithub:       cfg.github,
    heroLinkedin:     cfg.linkedin,
    heroEmail:        `mailto:${cfg.email}`,
    githubBtn:        cfg.github,
    emailBtn:         `mailto:${cfg.email}`,
    linkedinBtn:      cfg.linkedin,
    contactGithubBtn: cfg.github,
    footerGithub:     cfg.github,
    footerLinkedin:   cfg.linkedin,
    footerEmail:      `mailto:${cfg.email}`,
    featProjLink:     cfg.projects.hrm,
    featCaseLink:     cfg.projects.hrmCase,
  };

  Object.entries(ids).forEach(([id, href]) => {
    const el = document.getElementById(id);
    if (el) el.href = href;
  });

  // Resume download
  const resumeBtns = $$('[download]');
  resumeBtns.forEach(btn => {
    btn.href = cfg.resume;
    btn.setAttribute('download', '');
  });

  // Update counter targets from config
  const counterEls = $$('.counter');
  counterEls.forEach(el => {
    const parent = el.closest('.code-stat-card');
    if (!parent) return;
    const label = parent.querySelector('.csc-label')?.textContent?.trim() || '';
    if (label.includes('Repositor')) el.dataset.target = cfg.stats.repos;
    if (label.includes('Commit'))    el.dataset.target = cfg.stats.commits;
    if (label.includes('Project'))   el.dataset.target = cfg.stats.projects;
  });
}

/* ================================================================
   LOADER
================================================================ */
function initLoader() {
  const loader     = document.getElementById('loader');
  const percentEl  = document.getElementById('loaderPercent');
  const barFill    = document.getElementById('loaderBarFill');
  const statusEl   = document.getElementById('loaderStatus');

  if (!loader) return;

  document.body.classList.add('loading');

  const steps = [
    { pct: 0,   label: 'INITIALIZING...' },
    { pct: 25,  label: 'LOADING ASSETS...' },
    { pct: 50,  label: 'BUILDING COMPONENTS...' },
    { pct: 75,  label: 'FINALIZING...' },
    { pct: 100, label: 'READY.' },
  ];

  let stepIndex = 0;

  const run = () => {
    if (stepIndex >= steps.length) {
      // Done — hide loader
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.classList.remove('loading');
        // Trigger hero entrance animations
        setTimeout(() => triggerHeroReveal(), 100);
      }, 320);
      return;
    }

    const { pct, label } = steps[stepIndex];
    percentEl.textContent = pct;
    barFill.style.width   = `${pct}%`;
    statusEl.textContent  = label;
    stepIndex++;

    const delay = stepIndex === 1 ? 100 : stepIndex === steps.length ? 300 : 500;
    setTimeout(run, delay);
  };

  // Small initial pause for visual polish
  setTimeout(run, 200);
}

function triggerHeroReveal() {
  $$('.reveal-up, .reveal-right').forEach(el => {
    // Only reveal elements inside the hero
    if (el.closest('#hero')) {
      el.classList.add('visible');
    }
  });
}

/* ================================================================
   CUSTOM CURSOR
================================================================ */
function initCursor() {
  // Only on non-touch devices
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  let mouseX = -100, mouseY = -100;
  let ringX  = -100, ringY  = -100;
  let rafId  = null;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(calc(${mouseX}px - 50%), calc(${mouseY}px - 50%))`;
    if (!rafId) rafId = requestAnimationFrame(animateRing);
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.transform = `translate(calc(${ringX}px - 50%), calc(${ringY}px - 50%))`;
    rafId = requestAnimationFrame(animateRing);
  }

  // Hover effect on interactive elements
  const interactives = 'a, button, .proj-card, .skill-tag, .stat-item, .process-step, .code-stat-card, .dash-nav-item, input, textarea';

  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactives)) {
      document.body.classList.add('cursor-hover');
    }
  });

  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactives)) {
      document.body.classList.remove('cursor-hover');
    }
  });

  // Hide when leaving window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity  = '1';
    ring.style.opacity = '1';
  });
}

/* ================================================================
   NAVIGATION — scroll blur + active link highlighting
================================================================ */
function initNavigation() {
  const header = document.getElementById('site-header');
  if (!header) return;

  // Scroll handler
  const onScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    updateActiveLink();
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Smooth scroll for nav links
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function updateActiveLink() {
  const sections = $$('section[id]');
  const navLinks = $$('.nav-link');
  let current = '';

  sections.forEach(section => {
    const sTop = section.offsetTop - 120;
    if (window.scrollY >= sTop) current = section.id;
  });

  navLinks.forEach(link => {
    const href = link.getAttribute('href')?.replace('#', '');
    link.classList.toggle('active', href === current);
  });
}

/* ================================================================
   MOBILE MENU
================================================================ */
function initMobileMenu() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!isOpen));
    mobileMenu.classList.toggle('open', !isOpen);
    mobileMenu.setAttribute('aria-hidden', String(isOpen));
  });

  // Close on link click
  $$('.mob-link', mobileMenu).forEach(link => {
    link.addEventListener('click', () => {
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.remove('open');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    const header = document.getElementById('site-header');
    if (header && !header.contains(e.target)) {
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.remove('open');
      mobileMenu.setAttribute('aria-hidden', 'true');
    }
  });
}

/* ================================================================
   PARTICLE CANVAS
================================================================ */
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const particles = [];
  const COUNT = window.innerWidth < 768 ? 30 : 55;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  class Particle {
    constructor() { this.reset(true); }

    reset(init = false) {
      this.x  = Math.random() * canvas.width;
      this.y  = init ? Math.random() * canvas.height : canvas.height + 10;
      this.vx = (Math.random() - 0.5) * 0.18;
      this.vy = -(Math.random() * 0.3 + 0.08);
      this.alpha = Math.random() * 0.35 + 0.05;
      this.r = Math.random() * 1.2 + 0.3;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.y < -10) this.reset();
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,255,136,${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < COUNT; i++) particles.push(new Particle());

  // Check for reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!prefersReducedMotion) {
      particles.forEach(p => { p.update(); p.draw(); });
    }
    requestAnimationFrame(animate);
  }

  animate();
}

/* ================================================================
   SCROLL REVEAL — IntersectionObserver
================================================================ */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px',
  });

  $$('.reveal-up, .reveal-right').forEach(el => {
    // Skip hero items (handled by loader callback)
    if (!el.closest('#hero')) {
      observer.observe(el);
    }
  });
}

/* ================================================================
   COUNTER ANIMATION
================================================================ */
function initCounters() {
  const counters = $$('.counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target   = parseInt(el.dataset.target, 10) || 0;
  const duration = 1400;
  const start    = performance.now();

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };

  requestAnimationFrame(step);
}

/* ================================================================
   TYPING EFFECT — Terminal
================================================================ */
function initTypingEffect() {
  const termBody = document.getElementById('termBody');
  if (!termBody) return;

  const lines = [
    { prompt: '$ whoami',       value: portfolioConfig.name },
    { prompt: '$ role',         value: portfolioConfig.role },
    { prompt: '$ company',      value: 'Eleva8cxm' },
    { prompt: '$ experience',   value: '1+ year' },
    { prompt: '$ project',      value: 'HRM — Human Resource Management System' },
    { prompt: '$ stack',        value: 'Java / Spring Boot / React / SQL / TypeScript' },
    { prompt: '$ status',       value: 'Building something awesome...' },
  ];

  let lineIndex = 0;
  let charIndex = 0;
  let currentEl = null;
  let currentLineData = null;
  let phase = 'prompt'; // 'prompt' | 'pause' | 'value'

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      observer.unobserve(termBody);
      startTyping();
    }
  }, { threshold: 0.3 });

  observer.observe(termBody);

  function startTyping() {
    if (lineIndex >= lines.length) return;

    currentLineData = lines[lineIndex];
    currentEl = document.createElement('span');
    currentEl.className = 'term-line';

    // Prompt part
    const promptSpan = document.createElement('span');
    promptSpan.className = 'prompt';
    currentEl.appendChild(promptSpan);

    termBody.appendChild(currentEl);

    // Trigger visibility transition
    requestAnimationFrame(() => {
      requestAnimationFrame(() => currentEl.classList.add('visible'));
    });

    phase = 'prompt';
    charIndex = 0;
    typeChar();
  }

  function typeChar() {
    if (phase === 'prompt') {
      const target = currentLineData.prompt;
      if (charIndex < target.length) {
        currentEl.querySelector('.prompt').textContent = target.slice(0, charIndex + 1);
        charIndex++;
        setTimeout(typeChar, 35);
      } else {
        // Pause, then type value
        setTimeout(() => {
          phase = 'value';
          charIndex = 0;
          const valSpan = document.createElement('span');
          valSpan.className = 'value';
          valSpan.textContent = ' ';
          currentEl.appendChild(valSpan);
          typeChar();
        }, 200);
      }
    } else if (phase === 'value') {
      const target = currentLineData.value;
      if (charIndex < target.length) {
        currentEl.querySelector('.value').textContent = ' ' + target.slice(0, charIndex + 1);
        charIndex++;
        setTimeout(typeChar, 22);
      } else {
        // Line done
        lineIndex++;
        setTimeout(startTyping, 350);
      }
    }
  }
}

/* ================================================================
   MAGNETIC BUTTONS
================================================================ */
function initMagneticButtons() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  $$('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => {
      const rect   = el.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) * 0.28;
      const dy     = (e.clientY - cy) * 0.28;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

/* ================================================================
   PROJECT INTERACTIONS — keyboard nav & card effects
================================================================ */
function initProjectInteractions() {
  $$('.proj-card').forEach(card => {
    // Keyboard activation
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });

    // Subtle tilt effect on mouse move
    card.addEventListener('mousemove', e => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / rect.width  * 5;
      const dy     = (e.clientY - cy) / rect.height * 5;
      card.style.transform = `perspective(800px) rotateY(${dx}deg) rotateX(${-dy}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ================================================================
   CONTACT FORM VALIDATION
================================================================ */
function initContactForm() {
  const form    = document.getElementById('contactForm');
  if (!form) return;

  const nameInput  = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const msgInput   = document.getElementById('contactMessage');

  const nameErr  = document.getElementById('nameError');
  const emailErr = document.getElementById('emailError');
  const msgErr   = document.getElementById('msgError');
  const submitBtn = form.querySelector('.form-submit');

  const setError = (input, errEl, msg) => {
    errEl.textContent = msg;
    input.classList.toggle('error', !!msg);
  };

  const validateEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  form.addEventListener('submit', e => {
    e.preventDefault();

    let valid = true;

    // Name
    if (!nameInput.value.trim()) {
      setError(nameInput, nameErr, 'Name is required');
      valid = false;
    } else {
      setError(nameInput, nameErr, '');
    }

    // Email
    if (!emailInput.value.trim()) {
      setError(emailInput, emailErr, 'Email is required');
      valid = false;
    } else if (!validateEmail(emailInput.value.trim())) {
      setError(emailInput, emailErr, 'Please enter a valid email');
      valid = false;
    } else {
      setError(emailInput, emailErr, '');
    }

    // Message
    if (!msgInput.value.trim()) {
      setError(msgInput, msgErr, 'Message is required');
      valid = false;
    } else if (msgInput.value.trim().length < 10) {
      setError(msgInput, msgErr, 'Message must be at least 10 characters');
      valid = false;
    } else {
      setError(msgInput, msgErr, '');
    }

    if (!valid) return;

    // Mailto fallback
    const subject = encodeURIComponent(`Portfolio Contact from ${nameInput.value.trim()}`);
    const body    = encodeURIComponent(
      `Name: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\n${msgInput.value.trim()}`
    );
    const mailtoLink = `mailto:${portfolioConfig.email}?subject=${subject}&body=${body}`;

    // Show success state
    submitBtn.classList.add('sent');
    submitBtn.setAttribute('aria-label', 'Message sent successfully');

    // Open mailto
    setTimeout(() => {
      window.location.href = mailtoLink;
    }, 400);

    // Reset after delay
    setTimeout(() => {
      submitBtn.classList.remove('sent');
      submitBtn.setAttribute('aria-label', 'Send message');
      form.reset();
    }, 4000);
  });

  // Live validation feedback
  [nameInput, emailInput, msgInput].forEach(input => {
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) {
        const errEl = input === nameInput  ? nameErr
                    : input === emailInput ? emailErr
                    : msgErr;
        if (input.value.trim()) setError(input, errEl, '');
      }
    });
  });
}
