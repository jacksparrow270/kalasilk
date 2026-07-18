/**
 * KALA SILK — Main JavaScript
 * Heritage interactions: subtle, smooth, refined.
 * Every interaction must feel calm and intentional.
 */

document.addEventListener('DOMContentLoaded', () => {

  // ─── ANNOUNCEMENT BAR + HEADER OFFSET ───────────────────────────
  const announceBar   = document.getElementById('announcement-bar');
  const announceClose = document.getElementById('announce-close');
  const header        = document.getElementById('site-header');

  // Set CSS variable --announce-h so the fixed header sits exactly below the bar
  function setAnnounceOffset() {
    const h = (announceBar && !announceBar.classList.contains('hidden'))
      ? announceBar.offsetHeight
      : 0;
    document.documentElement.style.setProperty('--announce-h', h + 'px');
  }

  // Run once on load, then on resize
  setAnnounceOffset();
  window.addEventListener('resize', setAnnounceOffset, { passive: true });

  if (announceClose && announceBar) {
    announceClose.addEventListener('click', () => {
      announceBar.classList.add('hidden');
      setAnnounceOffset(); // Header slides up immediately after bar closes
    });
  }

  // ─── STICKY HEADER ──────────────────────────────────────────────
  function updateHeader() {
    const scrollY = window.scrollY;
    const barH    = announceBar && !announceBar.classList.contains('hidden')
      ? announceBar.offsetHeight : 0;

    if (scrollY > barH + 20) {
      // Scrolled past the bar — header hugs the top, fully opaque
      header.classList.add('scrolled');
      document.documentElement.style.setProperty('--announce-h', '0px');
    } else {
      header.classList.remove('scrolled');
      document.documentElement.style.setProperty('--announce-h', barH + 'px');
    }
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // ─── MOBILE NAV TOGGLE ───────────────────────────────────────────
  const navToggle = document.getElementById('nav-toggle');
  const navLinks  = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.classList.toggle('active', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen.toString());
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!header.contains(e.target) && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  // ─── SCROLL REVEAL ANIMATIONS ────────────────────────────────────
  const revealElements = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger siblings slightly
          const siblings = Array.from(entry.target.parentElement?.children || []);
          const index = siblings.indexOf(entry.target);
          const delay = Math.min(index * 80, 400);

          setTimeout(() => {
            entry.target.classList.add('revealed');
          }, delay);

          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for older browsers
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  // ─── SMOOTH ANCHOR SCROLL ────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const headerHeight = header.offsetHeight + 20;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: 'smooth'
      });
    });
  });

  // ─── CONTACT FORM ────────────────────────────────────────────────
  const inquiryForm = document.getElementById('inquiry-form');

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name    = document.getElementById('inp-name')?.value.trim();
      const phone   = document.getElementById('inp-phone')?.value.trim();
      const email   = document.getElementById('inp-email')?.value.trim();
      const fabric  = document.getElementById('inp-fabric')?.value;
      const message = document.getElementById('inp-message')?.value.trim();
      const btn     = document.getElementById('form-submit-btn');

      if (!name) {
        shakeField('inp-name');
        return;
      }

      if (!phone && !email) {
        shakeField('inp-phone');
        shakeField('inp-email');
        return;
      }

      // Build WhatsApp message
      const waMessage = encodeURIComponent(
        `Hello Kala Silk 🙏\n\n` +
        `*Name:* ${name}\n` +
        (phone ? `*Phone:* ${phone}\n` : '') +
        (email ? `*Email:* ${email}\n` : '') +
        (fabric ? `*Fabric Interest:* ${fabric}\n` : '') +
        (message ? `\n*Message:*\n${message}` : '')
      );

      // Animate button
      if (btn) {
        btn.textContent = 'Sending…';
        btn.disabled = true;
        btn.style.opacity = '0.7';
      }

      setTimeout(() => {
        // Redirect to WhatsApp
        window.open(`https://wa.me/91XXXXXXXXXX?text=${waMessage}`, '_blank', 'noopener,noreferrer');

        // Reset form
        inquiryForm.reset();

        if (btn) {
          btn.textContent = '✓ Inquiry Sent';
          btn.style.background = '#2E7D32';
          btn.style.opacity = '1';
          btn.disabled = false;

          setTimeout(() => {
            btn.textContent = 'Send Inquiry';
            btn.style.background = '';
          }, 4000);
        }
      }, 800);
    });
  }

  function shakeField(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.style.borderColor = '#C0392B';
    el.style.animation = 'shake 0.4s ease';
    el.addEventListener('animationend', () => {
      el.style.animation = '';
    }, { once: true });
  }

  // Inject shake animation
  const shakeStyle = document.createElement('style');
  shakeStyle.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20%       { transform: translateX(-6px); }
      40%       { transform: translateX(6px); }
      60%       { transform: translateX(-4px); }
      80%       { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(shakeStyle);

  // ─── FAQ ACCORDION ────────────────────────────────────────────────
  // Details/summary elements work natively, but add smooth height animation
  document.querySelectorAll('.faq-item').forEach(item => {
    const summary = item.querySelector('.faq-question');
    const answer  = item.querySelector('.faq-answer');

    if (!summary || !answer) return;

    // Pre-set height for transition
    item.addEventListener('toggle', () => {
      if (item.open) {
        answer.style.maxHeight = answer.scrollHeight + 'px';
        answer.style.overflow = 'hidden';
        answer.style.transition = 'max-height 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      } else {
        answer.style.maxHeight = '0';
      }
    });
  });

  // ─── COLLECTION CARD HOVER PARALLAX ──────────────────────────────
  document.querySelectorAll('.collection-card:not(.collection-card--cta)').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;

      card.style.setProperty('--tilt-x', `${y * -6}deg`);
      card.style.setProperty('--tilt-y', `${x * 6}deg`);
      card.style.transform = `perspective(1000px) rotateX(${y * -3}deg) rotateY(${x * 3}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ─── HERO SCROLL PARALLAX ────────────────────────────────────────
  const heroBg = document.getElementById('hero-bg');

  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroBg.style.transform = `scale(1) translateY(${scrolled * 0.3}px)`;
      }
    }, { passive: true });
  }

  // ─── ACTIVE NAV HIGHLIGHTING ─────────────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navItems.forEach(link => {
          const isActive = link.getAttribute('href') === `#${id}`;
          link.style.color = isActive ? 'var(--color-gold)' : '';
        });
      }
    });
  }, {
    threshold: 0.4
  });

  sections.forEach(s => sectionObserver.observe(s));

  // ─── LOGO FALLBACK ────────────────────────────────────────────────
  // If logo.png doesn't exist, show text fallback
  const logoImgs = document.querySelectorAll('.logo-img, .footer-logo, .seal-logo');
  logoImgs.forEach(img => {
    img.addEventListener('error', function() {
      if (this.classList.contains('seal-logo')) {
        this.parentElement.style.display = 'none';
        return;
      }
      // Replace with text logo
      const span = document.createElement('span');
      span.style.cssText = `
        font-family: 'Cormorant Garamond', serif;
        font-size: ${this.classList.contains('footer-logo') ? '1.6rem' : '1.4rem'};
        font-weight: 500;
        color: var(--color-maroon);
        letter-spacing: 0.04em;
        white-space: nowrap;
      `;
      span.textContent = 'कला Silk';
      this.parentElement.replaceChild(span, this);
    });
  });

  // ─── CONSOLE SIGNATURE ───────────────────────────────────────────
  console.log(
    '%c कला Silk %c Heritage Indian Textiles %c',
    'background: #6A1F1A; color: #F8F3EA; padding: 6px 12px; font-size: 14px; font-weight: bold;',
    'background: #2C1C18; color: #C7A56A; padding: 6px 12px; font-size: 12px;',
    'background: transparent;'
  );

});
