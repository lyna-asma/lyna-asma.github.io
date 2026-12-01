(() => {
  // 0. Theme toggle (dark default / light mode)
  const themeBtn = document.getElementById('theme-toggle');
  const rootEl = document.documentElement;
  const syncThemeBtn = () => {
    if (!themeBtn) return;
    const isLight = rootEl.getAttribute('data-theme') === 'light';
    themeBtn.setAttribute('aria-pressed', String(isLight));
    themeBtn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', isLight ? '#f6f7fa' : '#0b0d10');
  };
  syncThemeBtn();
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isLight = rootEl.getAttribute('data-theme') === 'light';
      if (isLight) {
        rootEl.removeAttribute('data-theme');
        localStorage.setItem('theme', 'dark');
      } else {
        rootEl.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
      }
      syncThemeBtn();
    });
  }

  // 1. Mobile navigation toggle
  const menuBtn = document.querySelector('.menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Subtle pointer glow on Bento cards (desktop pointers, motion allowed)
  const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (prefersMotion && finePointer) {
    document.querySelectorAll('.bento-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  // 3. Project category filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#projects article[data-category]');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });

  // 4. Active nav link tracking on scroll
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((a) => {
              a.setAttribute('aria-current', a.getAttribute('href') === `#${id}` ? 'true' : 'false');
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  // 5. Scroll reveal fallback when CSS scroll-driven animations are not supported
  const supportsScrollDriven =
    typeof CSS !== 'undefined' &&
    CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  if (!supportsScrollDriven && prefersMotion && 'IntersectionObserver' in window) {
    const revealEls = document.querySelectorAll('.reveal');
    revealEls.forEach((el) => el.classList.add('reveal-fallback'));
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // 6. Copy email button
  const copyBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-status');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Copied!';
        if (copyStatus) copyStatus.textContent = 'Email address copied to clipboard.';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 2000);
      } catch {
        window.open(
          `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`,
          '_blank',
          'noopener,noreferrer'
        );
      }
    });
  }

  // 7. Direct email form submission via Web3Forms
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit-btn');
  const formStatus = document.getElementById('form-status');
  if (contactForm && submitBtn && formStatus) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const accessKey = (formData.get('access_key') || '').toString().trim();
      const name = (formData.get('name') || '').toString().trim();
      const email = (formData.get('email') || '').toString().trim();
      const message = (formData.get('message') || '').toString().trim();

      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=lynaasma.etude@gmail.com&su=${subject}&body=${body}`;

      if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        formStatus.className = 'form-status is-error';
        formStatus.innerHTML = `Add your Web3Forms access key in index.html to enable direct send, or <a href="${gmailUrl}" target="_blank" rel="noopener noreferrer">Send via Gmail</a>.`;
        return;
      }

      submitBtn.disabled = true;
      const originalLabel = submitBtn.innerHTML;
      submitBtn.textContent = 'Sending...';
      formStatus.className = 'form-status';
      formStatus.textContent = '';

      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: 'New message from lyna-asma.github.io',
            from_name: name,
            name,
            email,
            message,
            botcheck: formData.get('botcheck') ? true : false
          })
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.success) {
          contactForm.reset();
          formStatus.className = 'form-status is-success';
          formStatus.textContent = 'Message sent! Thank you for reaching out.';
        } else {
          throw new Error(data.message || 'Could not send right now.');
        }
      } catch (err) {
        const reason = err && err.message ? err.message : 'Could not send right now.';
        formStatus.className = 'form-status is-error';
        formStatus.innerHTML = `${reason} <a href="${gmailUrl}" target="_blank" rel="noopener noreferrer">Send via Gmail</a>`;
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalLabel;
      }
    });
  }
})();
