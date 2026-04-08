/**
 * Nihar Reddy Gopidi — Portfolio Script
 * Handles: navbar scroll state, mobile menu, smooth scroll,
 *          IntersectionObserver reveal animations, typed-text effect,
 *          active nav-link highlighting.
 */

'use strict';

/* ──────────────────────────────────────────────
   1. DOM READY GUARD
   Run everything after the DOM is parsed.
   ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initTypedText();
  initActiveNavLinks();
});

/* ──────────────────────────────────────────────
   2. NAVBAR — scroll-triggered background
   ────────────────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const SCROLL_THRESHOLD = 60;

  function onScroll() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  // Run once in case page is loaded mid-scroll
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ──────────────────────────────────────────────
   3. MOBILE MENU — hamburger toggle
   ────────────────────────────────────────────── */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  if (!hamburger || !navLinks) return;

  // Toggle menu open/close
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));

    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu when a nav link is clicked
  navLinks.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      hamburger.focus();
    }
  });

  // Close menu when clicking the overlay (outside the nav panel)
  document.addEventListener('click', (e) => {
    if (
      navLinks.classList.contains('open') &&
      !navLinks.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

/* ──────────────────────────────────────────────
   4. SCROLL REVEAL — IntersectionObserver
   Adds `.visible` to elements with class `.reveal`
   when they enter the viewport.
   ────────────────────────────────────────────── */
function initScrollReveal() {
  // Respect reduced-motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    // Make all reveal elements visible immediately
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    return;
  }

  const options = {
    root: null,          // viewport
    rootMargin: '0px 0px -80px 0px', // trigger 80px before bottom edge
    threshold: 0.08,     // 8% of element visible
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Stop observing once revealed — no re-animation on scroll up
        observer.unobserve(entry.target);
      }
    });
  }, options);

  // Observe all elements marked for reveal
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ──────────────────────────────────────────────
   5. TYPED TEXT EFFECT — hero role text
   Cycles through an array of roles with a
   typewriter/erase animation.
   ────────────────────────────────────────────── */
function initTypedText() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const roles = [
    'Software Engineer',
    'Backend Developer',
    'Data Engineer',
    'DevOps Enthusiast',
    'ML Practitioner',
  ];

  let roleIndex  = 0;
  let charIndex  = 0;
  let isDeleting = false;

  // Typing speeds (ms)
  const TYPE_SPEED   = 80;
  const DELETE_SPEED = 45;
  const PAUSE_END    = 1800; // pause at end of word
  const PAUSE_START  = 350;  // pause before typing next word

  function tick() {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      // Typing forward
      el.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentRole.length) {
        // Word complete — pause then start deleting
        isDeleting = true;
        setTimeout(tick, PAUSE_END);
        return;
      }
      setTimeout(tick, TYPE_SPEED);

    } else {
      // Deleting backward
      el.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        // Word fully erased — move to next role
        isDeleting = false;
        roleIndex  = (roleIndex + 1) % roles.length;
        setTimeout(tick, PAUSE_START);
        return;
      }
      setTimeout(tick, DELETE_SPEED);
    }
  }

  // Kick off with a short delay so the hero animation has settled
  setTimeout(tick, 900);
}

/* ──────────────────────────────────────────────
   6. ACTIVE NAV LINKS — highlight current section
   Uses IntersectionObserver to watch sections
   and update the corresponding nav link.
   ────────────────────────────────────────────── */
function initActiveNavLinks() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  // Map section id → nav link element
  const linkMap = {};
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      linkMap[href.slice(1)] = link;
    }
  });

  // Use a small set to track which sections are intersecting
  const visibleSections = new Set();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        visibleSections.add(entry.target.id);
      } else {
        visibleSections.delete(entry.target.id);
      }
    });

    // Determine the topmost visible section in document order
    let activeId = null;
    sections.forEach(section => {
      if (visibleSections.has(section.id)) {
        activeId = section.id;
      }
    });

    // Update active class
    navLinks.forEach(link => link.classList.remove('active'));
    if (activeId && linkMap[activeId]) {
      linkMap[activeId].classList.add('active');
    }
  }, {
    rootMargin: '-20% 0px -70% 0px', // fire when section is in the middle band
    threshold: 0,
  });

  sections.forEach(section => observer.observe(section));
}

/* ──────────────────────────────────────────────
   7. SMOOTH SCROLL — for browsers that may not
   support CSS scroll-behavior (belt & suspenders)
   ────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    // Account for fixed navbar height
    const navbar     = document.getElementById('navbar');
    const navHeight  = navbar ? navbar.offsetHeight : 70;
    const targetTop  = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;

    window.scrollTo({ top: targetTop, behavior: 'smooth' });

    // Update URL without triggering scroll
    if (history.pushState) {
      history.pushState(null, '', targetId);
    }
  });
});

/* ──────────────────────────────────────────────
   8. STAT COUNTER ANIMATION
   Animates the numeric stat cards when they
   scroll into view.
   ────────────────────────────────────────────── */
function initStatCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el       = entry.target;
      const rawText  = el.textContent.trim();
      // Extract the numeric portion (handles "3+", "99.9%", "4", "10+")
      const match    = rawText.match(/^([\d.]+)(.*)$/);
      if (!match) return;

      const target   = parseFloat(match[1]);
      const suffix   = match[2] || '';
      const isFloat  = rawText.includes('.');
      const duration = 1200; // ms
      const start    = performance.now();

      function update(now) {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic
        const eased    = 1 - Math.pow(1 - progress, 3);
        const current  = target * eased;
        el.textContent = (isFloat ? current.toFixed(1) : Math.round(current)) + suffix;

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = rawText; // ensure exact final value
        }
      }

      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => observer.observe(el));
}

// Run stat counters after DOM ready
document.addEventListener('DOMContentLoaded', initStatCounters);

/* ──────────────────────────────────────────────
   9. SKILL BADGE HOVER RIPPLE
   Adds a subtle ripple effect on badge hover.
   Pure JS, no libraries needed.
   ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.badge').forEach(badge => {
    badge.addEventListener('mouseenter', function(e) {
      const rect   = badge.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size   = Math.max(rect.width, rect.height) * 1.5;

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0);
        background: rgba(255,255,255,0.06);
        border-radius: 50%;
        pointer-events: none;
        animation: badge-ripple 0.4s ease-out forwards;
      `;

      // Ensure badge has position:relative for the ripple to be positioned correctly
      const prevPos = badge.style.position;
      badge.style.position = 'relative';
      badge.style.overflow  = 'hidden';
      badge.appendChild(ripple);

      ripple.addEventListener('animationend', () => {
        ripple.remove();
        badge.style.position = prevPos;
      });
    });
  });

  // Inject keyframe into document if not already present
  if (!document.getElementById('badge-ripple-style')) {
    const style = document.createElement('style');
    style.id = 'badge-ripple-style';
    style.textContent = `
      @keyframes badge-ripple {
        to { transform: translate(-50%, -50%) scale(1); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
});

/* ──────────────────────────────────────────────
   10. CONSOLE EASTER EGG
   A friendly message for developers who open
   the browser console.
   ────────────────────────────────────────────── */
console.log(
  '%c  Nihar Reddy Gopidi  ',
  'background: #58a6ff; color: #0d1117; font-size: 16px; font-weight: bold; padding: 8px 20px; border-radius: 4px;'
);
console.log(
  '%c  Software Engineer | Full-Stack | Data Engineering  ',
  'color: #64ffda; font-size: 12px; padding: 4px 0;'
);
console.log(
  '%c  gopidiniharreddy@gmail.com | linkedin.com/in/nihar-gopidi  ',
  'color: #8b949e; font-size: 11px; padding: 4px 0;'
);
