(() => {
  // 0. Language switcher (EN default / FR)
  const TRANSLATIONS = {
    en: {
      pageTitle: "Adjal Lyna Asma — Full-Stack Developer & Networks and Distributed Systems Master's Student",
      metaDescription: "Portfolio of Adjal Lyna Asma — Computer Science Master's Student in Networks & Distributed Systems at USTHB, Full-Stack Developer, and Security/Infrastructure Enthusiast.",
      skipLink: 'Skip to main content',
      navAria: 'Primary navigation',
      navProjects: 'Projects',
      navSkills: 'Skills',
      navEducation: 'Education',
      navContact: 'Contact',
      githubAria: 'GitHub profile (opens in new tab)',
      menuToggleAria: 'Toggle navigation menu',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      themeTitle: 'Toggle light / dark theme',
      langBtnLabel: 'FR',
      langBtnAria: 'Passer en français',
      langBtnTitle: 'Passer en français',

      heroAria: 'Introduction',
      heroStatus: 'M. Networks & Distributed Systems · USTHB',
      heroRole: 'Full-Stack Developer <span>&amp;</span> Security / Infrastructure Enthusiast',
      heroBio: "Computer Science Master's student at USTHB (Algiers) building reliable full-stack platforms, security-oriented backends, and virtualized lab infrastructures. Focused on clean architecture, automated real-database testing, CI/CD pipelines, and structured agentic engineering workflows.",
      ctaProjects: 'Explore Projects',
      ctaGithub: 'GitHub Profile',
      ctaContact: 'Get in Touch',

      snapshotTitle: 'Profile Snapshot',
      metaLocation: 'Location',
      metaLocationVal: 'Algiers, Algeria',
      metaUniversity: 'University',
      metaTrack: 'Track',
      metaTrackVal: 'Networks & Distributed Systems',
      metaFocus: 'Focus',
      metaFocusVal: 'Full-Stack Development · Backend Security',

      stackTitle: 'Core Stack & Availability',
      metaOpenTo: 'Open To',
      metaOpenToVal: 'Internships · Collaborations',
      metaLanguages: 'Languages',
      metaLanguagesVal: 'AR Native · EN B2/C1 · FR B1/B2',

      projectsKicker: 'Selected Work',
      projectsHeading: 'Featured Projects',
      filterAria: 'Filter projects by category',
      filterAll: 'All',
      filterFullstack: 'Full-Stack',
      filterSecurity: 'Security & Infra',
      filterPractice: 'Practice',

      blendinarBadge1: 'Featured Full-Stack Platform',
      blendinarBadge2: 'Simulated-Money Demo',
      blendinarDesc: 'End-to-end cash-to-online payment platform designed for tourists and expats in Algeria. Users load DZD cash through verified agents, pay local websites online seamlessly, and cash out any remaining balance before departure. Engineered as a complete full-stack system with strict database integrity, containerized services, CI pipelines, and a structured multi-agent development workflow.',
      viewRepo: 'View Repository on GitHub',
      blendinarFlowLabel: 'Platform Flow',
      blendinarStep1Num: '01 · LOAD',
      blendinarStep1Title: 'DZD cash-in via agents',
      blendinarStep2Num: '02 · PAY',
      blendinarStep2Title: 'Online checkout locally',
      blendinarStep3Num: '03 · EXIT',
      blendinarStep3Title: 'Cash-out before departure',
      blendinarProofLabel: 'Engineering Proof',
      blendinarProof1: '<strong>214 automated tests</strong> running against a real PostgreSQL database',
      blendinarProof2: 'Containerized with <strong>Docker</strong> &amp; continuous integration via <strong>GitHub Actions</strong>',
      blendinarProof3: 'Built with a structured <strong>5-agent workflow</strong> (<code>AGENTS.md</code>, Google Antigravity)',

      siemBadge: 'PFE / Internship',
      dpworldAria: 'DP World Djazair official website',
      siemTitle: 'AI-Enhanced Mini-SIEM Dashboard Backend',
      siemDesc: 'Security operations backend built on top of the Wazuh SIEM API as its primary telemetry source. Implements FastAPI with RBAC/JWT authentication, SQLite persistence for SOC analyst notes and IOCs, and local Ollama LLM integration for single-alert triage and analysis — deployed across a virtualized Proxmox and OPNsense network infrastructure.',
      siemFooter: "Bachelor's Final-Year Project · Internal Infrastructure",

      wearlynBadge: 'Course Exam',
      wearlynTitle: 'Wearlyn Platform',
      wearlynDesc: 'End-to-end e-commerce web application developed as a full-stack introductory bootcamp final exam. Includes product catalog management, persistent shopping cart workflows, and authenticated user accounts backed by a relational schema.',

      practiceBadge: 'Academic Practice',
      practice1Title: 'Movie Library',
      practice1Desc: 'Terminal based API for browsing, filtering, and managing movie entries.',
      practice2Title: 'Puzzle Solver',
      practice2Desc: 'Simple puzzle interface combining visual grid state with structured solving logic.',
      practice3Title: 'Calculator',
      practice3Desc: 'Built for OOP practice with no UI, terminal based.',
      pillOop: 'OOP',

      skillsKicker: 'Technical Stack',
      skillsHeading: '4-Pillar Engineering Skills',
      pillar1Title: 'Backend & Databases',
      pillar1Sub: 'APIs, relational modeling & server architectures',
      pillar2Title: 'Frontend',
      pillar2Sub: 'Component UI, state management & modern CSS',
      pillar3Title: 'Security & Virtual Infrastructure',
      pillar3Sub: 'SIEM telemetry, virtualization & network design',
      pillNetworkArch: 'Network Architecture',
      pillar4Title: 'Testing, DevOps & AI Workflows',
      pillar4Sub: 'Automated verification, containers & agentic dev',
      pillAgentic: 'Agentic Workflows (Google Antigravity)',

      eduKicker: 'Background',
      eduHeading: 'Education, Training & Languages',
      timelineLabel: 'Chronological Timeline',
      edu1Title: "Master's in Networks & Distributed Systems",
      edu1Date: '2026 – present',
      orgUsthb: 'USTHB — Houari Boumediene University of Science & Technology, Algiers',
      edu2Title: 'Bachelor of Computer Science (Systems & Software Engineering)',
      certAria: 'View certificate on LinkedIn',
      viewCert: 'View Certificate',
      statusCompleted: 'Completed',
      statusInProgress: 'In progress',
      orgHelsinki: 'University of Helsinki',
      edu4Note: 'First 8 parts completed; Docker & CI/CD in progress',
      statusEnrolled: 'Enrolled',
      edu5Note: 'Enrolled through USTHB',
      edu6Title: 'Full-Stack Web Development Bootcamp',
      edu6Date: 'July – Nov 2025',
      edu7Title: 'English Language Proficiency — B2 Certified',
      orgBritishCouncil: 'British Council Algiers',

      languagesLabel: 'Languages',
      langArabic: 'Arabic',
      langArabicLevel: 'Native',
      langArabicAria: 'Arabic proficiency: Native',
      langEnglish: 'English',
      langEnglishLevel: 'C1 — B2 Certified',
      langEnglishAria: 'English proficiency: C1, B2 Certified',
      langFrench: 'French',
      langFrenchAria: 'French proficiency: B1/B2',

      focusLabel: 'Currently Building & Learning',
      focus1: 'Distributed systems & network architecture at USTHB',
      focus2: 'Docker & CI/CD modules in Full Stack Open',
      focus3: 'AI-assisted development & multi-agent engineering workflows',

      contactKicker: 'Contact',
      contactHeading: "Let's build something reliable.",
      contactLead: 'Open to internships, full-stack engineering roles, and security or infrastructure collaborations. Send a message directly from here or reach out via email and LinkedIn.',
      contactEmailLabel: 'Email',
      copyBtn: 'Copy',
      copyBtnAria: 'Copy email address',
      copiedBtn: 'Copied!',
      copiedStatus: 'Email address copied to clipboard.',
      formTitle: 'Send a Direct Message',
      formNameLabel: 'Name',
      formNamePlaceholder: 'Your name',
      formEmailLabel: 'Email',
      formEmailPlaceholder: 'you@example.com',
      formMessageLabel: 'Message',
      formMessagePlaceholder: 'Tell me about the opportunity, project, or question...',
      formSubmit: 'Send Message',
      formSending: 'Sending...',
      formSuccess: 'Message sent! Thank you for reaching out.',
      formErrorFallback: 'Could not send right now.',
      formSendViaGmail: 'Send via Gmail',
      formMissingKey: 'Add your Web3Forms access key in index.html to enable direct send, or',

      footerCopy: '© 2026 Adjal Lyna Asma · Algiers',
      footerTop: 'Top'
    },
    fr: {
      pageTitle: 'Adjal Lyna Asma — Développeuse Full-Stack & Étudiante en Master Réseaux et Systèmes Distribués',
      metaDescription: "Portfolio d'Adjal Lyna Asma — Étudiante en Master Informatique (Réseaux et Systèmes Distribués) à l'USTHB, Développeuse Full-Stack et passionnée de sécurité et d'infrastructure.",
      skipLink: 'Aller au contenu principal',
      navAria: 'Navigation principale',
      navProjects: 'Projets',
      navSkills: 'Compétences',
      navEducation: 'Formation',
      navContact: 'Contact',
      githubAria: 'Profil GitHub (ouvre dans un nouvel onglet)',
      menuToggleAria: 'Ouvrir ou fermer le menu de navigation',
      themeToLight: 'Passer en mode clair',
      themeToDark: 'Passer en mode sombre',
      themeTitle: 'Basculer entre thème clair et sombre',
      langBtnLabel: 'EN',
      langBtnAria: 'Switch to English',
      langBtnTitle: 'Switch to English',

      heroAria: 'Introduction',
      heroStatus: 'Master Réseaux & Systèmes Distribués · USTHB',
      heroRole: 'Développeuse Full-Stack <span>&amp;</span> Passionnée de Sécurité / Infrastructure',
      heroBio: "Étudiante en Master d'informatique à l'USTHB (Alger), je conçois des plateformes full-stack fiables, des backends orientés sécurité et des infrastructures de laboratoire virtualisées. Axée sur l'architecture propre, les tests automatisés sur base de données réelle, les pipelines CI/CD et les workflows d'ingénierie agentique structurés.",
      ctaProjects: 'Explorer les projets',
      ctaGithub: 'Profil GitHub',
      ctaContact: 'Me contacter',

      snapshotTitle: 'Aperçu du profil',
      metaLocation: 'Localisation',
      metaLocationVal: 'Alger, Algérie',
      metaUniversity: 'Université',
      metaTrack: 'Spécialité',
      metaTrackVal: 'Réseaux & Systèmes Distribués',
      metaFocus: 'Domaine',
      metaFocusVal: 'Développement Full-Stack · Sécurité Backend',

      stackTitle: 'Stack principale & Disponibilité',
      metaOpenTo: 'Disponible pour',
      metaOpenToVal: 'Stages · Collaborations',
      metaLanguages: 'Langues',
      metaLanguagesVal: 'AR Natif · EN B2/C1 · FR B1/B2',

      projectsKicker: 'Travaux sélectionnés',
      projectsHeading: 'Projets phares',
      filterAria: 'Filtrer les projets par catégorie',
      filterAll: 'Tous',
      filterFullstack: 'Full-Stack',
      filterSecurity: 'Sécurité & Infra',
      filterPractice: 'Pratique',

      blendinarBadge1: 'Plateforme Full-Stack phare',
      blendinarBadge2: 'Démo à monnaie simulée',
      blendinarDesc: "Plateforme de paiement cash-vers-en-ligne de bout en bout conçue pour les touristes et expatriés en Algérie. Les utilisateurs déposent des espèces en DZD via des agents vérifiés, paient en ligne sur des sites locaux en toute simplicité et retirent le solde restant avant leur départ. Conçue comme un système full-stack complet avec une intégrité stricte de la base de données, des services conteneurisés, des pipelines CI et un workflow de développement multi-agents structuré.",
      viewRepo: 'Voir le dépôt sur GitHub',
      blendinarFlowLabel: 'Flux de la plateforme',
      blendinarStep1Num: '01 · DÉPÔT',
      blendinarStep1Title: 'Dépôt DZD via agents',
      blendinarStep2Num: '02 · PAIEMENT',
      blendinarStep2Title: 'Paiement en ligne local',
      blendinarStep3Num: '03 · RETRAIT',
      blendinarStep3Title: 'Retrait avant le départ',
      blendinarProofLabel: "Preuves d'ingénierie",
      blendinarProof1: '<strong>214 tests automatisés</strong> exécutés sur une vraie base PostgreSQL',
      blendinarProof2: 'Conteneurisé avec <strong>Docker</strong> &amp; intégration continue via <strong>GitHub Actions</strong>',
      blendinarProof3: 'Développé avec un <strong>workflow structuré à 5 agents</strong> (<code>AGENTS.md</code>, Google Antigravity)',

      siemBadge: 'PFE / Stage',
      dpworldAria: 'Site officiel de DP World Djazair',
      siemTitle: 'Backend de tableau de bord Mini-SIEM enrichi par IA',
      siemDesc: "Backend d'opérations de sécurité bâti sur l'API Wazuh SIEM comme source principale de télémétrie. Implémente FastAPI avec authentification RBAC/JWT, persistance SQLite pour les notes d'analystes SOC et les IOCs, et intégration locale d'un LLM Ollama pour le triage et l'analyse d'alertes — déployé sur une infrastructure réseau virtualisée Proxmox et OPNsense.",
      siemFooter: "Projet de fin d'études (Licence) · Infrastructure interne",

      wearlynBadge: 'Examen de formation',
      wearlynTitle: 'Plateforme Wearlyn',
      wearlynDesc: "Application web e-commerce de bout en bout développée comme examen final d'un bootcamp d'introduction full-stack. Inclut la gestion du catalogue produits, un panier persistant et des comptes utilisateurs authentifiés reposant sur un schéma relationnel.",

      practiceBadge: 'Pratique académique',
      practice1Title: 'Bibliothèque de films',
      practice1Desc: 'API en ligne de commande pour parcourir, filtrer et gérer des films.',
      practice2Title: 'Solveur de puzzle',
      practice2Desc: 'Interface de puzzle simple combinant état visuel en grille et logique de résolution structurée.',
      practice3Title: 'Calculatrice',
      practice3Desc: 'Développée pour pratiquer la POO sans interface graphique, en ligne de commande.',
      pillOop: 'POO',

      skillsKicker: 'Stack technique',
      skillsHeading: "Compétences d'ingénierie en 4 piliers",
      pillar1Title: 'Backend & Bases de données',
      pillar1Sub: 'APIs, modélisation relationnelle & architectures serveur',
      pillar2Title: 'Frontend',
      pillar2Sub: "Interfaces en composants, gestion d'état & CSS moderne",
      pillar3Title: 'Sécurité & Infrastructure virtuelle',
      pillar3Sub: 'Télémétrie SIEM, virtualisation & conception réseau',
      pillNetworkArch: 'Architecture réseau',
      pillar4Title: 'Tests, DevOps & Workflows IA',
      pillar4Sub: 'Vérification automatisée, conteneurs & dev agentique',
      pillAgentic: 'Workflows agentiques (Google Antigravity)',

      eduKicker: 'Parcours',
      eduHeading: 'Formation, Certifications & Langues',
      timelineLabel: 'Parcours chronologique',
      edu1Title: 'Master en Réseaux & Systèmes Distribués',
      edu1Date: '2026 – présent',
      orgUsthb: 'USTHB — Université des Sciences et de la Technologie Houari Boumediene, Alger',
      edu2Title: "Licence en Informatique (Ingénierie des Systèmes d'Information et des Logiciels)",
      certAria: 'Voir le certificat sur LinkedIn',
      viewCert: 'Voir le certificat',
      statusCompleted: 'Terminé',
      statusInProgress: 'En cours',
      orgHelsinki: "Université d'Helsinki",
      edu4Note: '8 premières parties terminées ; Docker & CI/CD en cours',
      statusEnrolled: 'Inscrite',
      edu5Note: "Inscrite via l'USTHB",
      edu6Title: 'Bootcamp Développement Web Full-Stack',
      edu6Date: 'Juil. – Nov. 2025',
      edu7Title: 'Maîtrise de la langue anglaise — Certifiée B2',
      orgBritishCouncil: 'British Council Alger',

      languagesLabel: 'Langues',
      langArabic: 'Arabe',
      langArabicLevel: 'Langue maternelle',
      langArabicAria: 'Niveau en arabe : langue maternelle',
      langEnglish: 'Anglais',
      langEnglishLevel: 'C1 — Certifiée B2',
      langEnglishAria: 'Niveau en anglais : C1, certifiée B2',
      langFrench: 'Français',
      langFrenchAria: 'Niveau en français : B1/B2',

      focusLabel: "En cours d'apprentissage & de réalisation",
      focus1: "Systèmes distribués & architecture réseau à l'USTHB",
      focus2: 'Modules Docker & CI/CD dans Full Stack Open',
      focus3: "Développement assisté par IA & workflows d'ingénierie multi-agents",

      contactKicker: 'Contact',
      contactHeading: 'Construisons quelque chose de fiable.',
      contactLead: "Ouverte aux stages, postes d'ingénieure full-stack et collaborations en sécurité ou infrastructure. Envoyez un message directement ici ou contactez-moi par e-mail et LinkedIn.",
      contactEmailLabel: 'E-mail',
      copyBtn: 'Copier',
      copyBtnAria: "Copier l'adresse e-mail",
      copiedBtn: 'Copié !',
      copiedStatus: 'Adresse e-mail copiée dans le presse-papiers.',
      formTitle: 'Envoyer un message direct',
      formNameLabel: 'Nom',
      formNamePlaceholder: 'Votre nom',
      formEmailLabel: 'E-mail',
      formEmailPlaceholder: 'vous@exemple.com',
      formMessageLabel: 'Message',
      formMessagePlaceholder: "Parlez-moi de l'opportunité, du projet ou de votre question...",
      formSubmit: 'Envoyer le message',
      formSending: 'Envoi en cours...',
      formSuccess: 'Message envoyé ! Merci de m’avoir contactée.',
      formErrorFallback: "Impossible d'envoyer pour le moment.",
      formSendViaGmail: 'Envoyer via Gmail',
      formMissingKey: "Ajoutez votre clé d'accès Web3Forms dans index.html pour activer l'envoi direct, ou",

      footerCopy: '© 2026 Adjal Lyna Asma · Alger',
      footerTop: 'Haut'
    }
  };

  const rootEl = document.documentElement;
  const langBtn = document.getElementById('lang-toggle');
  const themeBtn = document.getElementById('theme-toggle');

  let currentLang = localStorage.getItem('lang') === 'fr' ? 'fr' : 'en';
  const t = (key) => (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || '';

  const syncThemeBtn = () => {
    if (!themeBtn) return;
    const isLight = rootEl.getAttribute('data-theme') === 'light';
    themeBtn.setAttribute('aria-pressed', String(isLight));
    themeBtn.setAttribute('aria-label', isLight ? t('themeToDark') : t('themeToLight'));
    themeBtn.setAttribute('title', t('themeTitle'));
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', isLight ? '#f6f7fa' : '#0b0d10');
  };

  const applyLanguage = (lang) => {
    currentLang = lang === 'fr' ? 'fr' : 'en';
    rootEl.lang = currentLang;
    document.title = t('pageTitle');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('metaDescription'));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = t(el.dataset.i18n);
      if (val) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const val = t(el.dataset.i18nHtml);
      if (val) el.innerHTML = val;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const val = t(el.dataset.i18nPlaceholder);
      if (val) el.setAttribute('placeholder', val);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const val = t(el.dataset.i18nAria);
      if (val) el.setAttribute('aria-label', val);
    });

    if (langBtn) {
      langBtn.textContent = t('langBtnLabel');
      langBtn.setAttribute('aria-label', t('langBtnAria'));
      langBtn.setAttribute('title', t('langBtnTitle'));
    }
    syncThemeBtn();
  };

  applyLanguage(currentLang);

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const next = currentLang === 'fr' ? 'en' : 'fr';
      localStorage.setItem('lang', next);
      applyLanguage(next);
    });
  }

  // 1. Theme toggle (dark default / light mode)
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

  // 2. Mobile navigation toggle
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

  // 3. Subtle pointer glow on Bento cards (desktop pointers, motion allowed)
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

  // 4. Project category filter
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

  // 5. Active nav link tracking on scroll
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

  // 6. Scroll reveal fallback when CSS scroll-driven animations are not supported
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

  // 7. Copy email button
  const copyBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-status');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = t('copiedBtn');
        if (copyStatus) copyStatus.textContent = t('copiedStatus');
        setTimeout(() => {
          copyBtn.textContent = t('copyBtn');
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

  // 8. Direct email form submission via Web3Forms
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
        formStatus.innerHTML = `${t('formMissingKey')} <a href="${gmailUrl}" target="_blank" rel="noopener noreferrer">${t('formSendViaGmail')}</a>.`;
        return;
      }

      submitBtn.disabled = true;
      const submitLabelEl = submitBtn.querySelector('[data-i18n="formSubmit"]');
      if (submitLabelEl) submitLabelEl.textContent = t('formSending');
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
          formStatus.textContent = t('formSuccess');
        } else {
          throw new Error(data.message || t('formErrorFallback'));
        }
      } catch (err) {
        const reason = err && err.message ? err.message : t('formErrorFallback');
        formStatus.className = 'form-status is-error';
        formStatus.innerHTML = `${reason} <a href="${gmailUrl}" target="_blank" rel="noopener noreferrer">${t('formSendViaGmail')}</a>`;
      } finally {
        submitBtn.disabled = false;
        if (submitLabelEl) submitLabelEl.textContent = t('formSubmit');
      }
    });
  }
})();
