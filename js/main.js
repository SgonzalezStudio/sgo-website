/* ============================================================
   S·GONZÁLEZ — Main JavaScript
   Navbar, morphing text, i18n, video modal, legal modals, form
   ============================================================ */

(() => {
  'use strict';

  /* ========== i18n — Bilingual ES/EN (Freelancer tone) ========== */

  const translations = {
    es: {
      navPortfolio: 'Portafolio',
      navServices: 'Servicios',
      navContact: 'Contacto',
      heroPrefix: 'Historias que se',
      heroSub: 'Fotografía profesional y video cinematográfico que eleva tu marca, captura momentos irrepetibles y conecta con tu audiencia. Trabajo directo conmigo, sin intermediarios.',
      heroCta1: 'Ver mi Trabajo',
      heroCta2: 'Hablemos',
      heroScroll: 'Scroll',

      portfolioLabel: 'Portafolio',
      portfolioTitle: 'Instantes & Historias <em style="color: var(--color-primary); font-style: italic;">Reales</em>',
      portfolioSubtitle: 'Trabajos realizados para clientes reales. Cada proyecto es una colaboración donde la luz, la emoción y la dirección cinematográfica se unen para contar su historia.',
      p1Title: 'Luz Natural & Emoción', p1Cat: 'Retrato',
      p2Title: 'Mirada Artística', p2Cat: 'Sesión',
      p3Title: 'Fe & Celebración', p3Cat: 'Evento',
      p4Title: 'Identidad de Marca', p4Cat: 'Producto',
      p5Title: 'Reel Cinematográfico', p5Cat: 'Video',
      p6Title: 'Momentos que Importan', p6Cat: 'Evento',

      personalLabel: 'Personal',
      personalTitle: 'Mi Lente <em style="color: var(--color-primary); font-style: italic;">Libre</em>',
      personalSubtitle: 'Más allá de los encargos. Estos son pedazos de mi vida, mi curiosidad y mi pasión por capturar lo que veo cuando nadie me encarga nada. Mi verdadera personalidad detrás de la cámara.',
      pp1Title: 'Curiosidad Diaria', pp1Cat: 'Exploración',
      pp2Title: 'Lo Inesperado', pp2Cat: 'Calle',
      pp3Title: 'Respiro & Calma', pp3Cat: 'Naturaleza',
      pp4Title: 'Conexiones Reales', pp4Cat: 'Retrato',
      pp5Title: 'Pedazos de Vida', pp5Cat: 'Instante',
      pp6Title: 'Sin Guion', pp6Cat: 'Libre',

      servicesLabel: 'Servicios',
      servicesTitle: 'Lo que <em style="color: var(--color-primary); font-style: italic;">hago</em>',
      servicesSubtitle: 'Trabajo contigo directamente, de principio a fin. Sin intermediarios, sin equipos gigantes. Solo mi experiencia, mi ojo y mi compromiso total con tu proyecto.',
      s1Title: 'Dirección & Producción de Video',
      s1Desc: 'Creo reels, cortometrajes y piezas audiovisuales con enfoque cinematográfico. Desde el concepto hasta la entrega final, cada frame está pensado para contar tu historia con intención y belleza.',
      s2Title: 'Fotografía & Retrato con Propósito',
      s2Desc: 'Sesiones personalizadas que van más allá de la pose. Capturo la esencia genuina de personas, marcas y proyectos con una mirada auténtica y composiciones que comunican.',
      s3Title: 'Edición & Dirección Creativa',
      s3Desc: 'Postproducción meticulosa, colorización cinematográfica y dirección del concepto visual. Me aseguro de que cada pieza cuente una historia coherente y se sienta premium de principio a fin.',

      contactLabel: 'Contacto',
      contactTitle: '¿Listo para contar <em style="color: var(--color-primary);">tu historia</em>?',
      contactText: 'Cada proyecto comienza con una conversación. Cuéntame sobre tu visión y juntos crearemos algo extraordinario. Trabajo directamente contigo — sin intermediarios, sin complicaciones.',
      contactWhatsapp: '(+506) 7297-3053',
      whatsappBtn: 'Escríbeme por WhatsApp',
      formName: 'Nombre',
      formEmail: 'Email',
      formMessage: 'Mensaje',
      formNamePh: 'Tu nombre completo',
      formEmailPh: 'tu@email.com',
      formMsgPh: 'Cuéntame sobre tu proyecto...',
      formSubmit: 'Enviar Mensaje',
      formSuccess: '¡Mensaje enviado! Te responderé pronto.',
      formError: 'Hubo un error. Intenta de nuevo.',

      footerCopy: '© 2026 S·González. Todos los derechos reservados.',
      footerPrivacy: 'Privacidad',
      footerTerms: 'Términos',

      privacyTitle: 'Política de Privacidad',
      privacyIntro: 'Tu privacidad es importante para mí. Esta política describe cómo manejo los datos personales que compartes conmigo a través de este sitio web.',
      privacyCollectionTitle: 'Datos que Recopilo',
      privacyCollection: 'A través del formulario de contacto, recopilo únicamente tu nombre, correo electrónico y el mensaje que me envíes. Estos datos se utilizan exclusivamente para responder a tu consulta o solicitud de cotización.',
      privacySharingTitle: 'Uso y Compartición',
      privacySharing: 'Tu información personal <strong>nunca se comparte, vende ni distribuye a terceros</strong>. Los datos enviados por el formulario de contacto se utilizan únicamente para comunicarme directamente contigo sobre cotizaciones y proyectos.',
      privacyCookiesTitle: 'Cookies',
      privacyCookies: 'Este sitio web no utiliza cookies de rastreo ni herramientas de análisis de terceros. Tu navegación aquí es completamente privada.',
      privacyContactTitle: 'Contacto',
      privacyContact: 'Si tienes preguntas sobre esta política, puedes escribirme a <a href="mailto:info@sgonzalez.online" style="color: var(--color-primary);">info@sgonzalez.online</a>.',
      termsTitle: 'Términos de Servicio',
      termsIntro: 'Al utilizar este sitio web y contratar mis servicios, aceptas los siguientes términos y condiciones.',
      termsCopyrightTitle: 'Derechos de Autor',
      termsCopyright: 'Todas las fotografías, videos y contenido visual expuesto en este portafolio son propiedad intelectual de S·González. Su uso, reproducción o distribución sin autorización escrita está prohibido.',
      termsSessionsTitle: 'Sesiones y Proyectos',
      termsSessions: 'Las sesiones de fotografía y producción de video se agendan bajo contrato previo. Antes de iniciar cualquier proyecto, se firma un acuerdo que detalla alcance, entregables, plazos y condiciones de pago.',
      termsPaymentsTitle: 'Pagos y Cancelaciones',
      termsPayments: 'Los proyectos requieren un anticipo para confirmar la fecha. Las cancelaciones con menos de 48 horas de anticipación pueden estar sujetas a un cargo parcial según lo establecido en el contrato.',
      termsUsageTitle: 'Uso del Material',
      termsUsage: 'El material entregado al cliente puede ser utilizado para sus fines acordados en el contrato. Me reservo el derecho de utilizar una selección de las imágenes y videos para mi portafolio y redes sociales, salvo acuerdo de confidencialidad.',
      termsContactTitle: 'Contacto',
      termsContact: 'Para cualquier duda sobre estos términos, escríbeme a <a href="mailto:info@sgonzalez.online" style="color: var(--color-primary);">info@sgonzalez.online</a>.',
    },
    en: {
      navPortfolio: 'Portfolio',
      navServices: 'Services',
      navContact: 'Contact',
      heroPrefix: 'Stories that are',
      heroSub: 'Professional photography and cinematic video that elevates your brand, captures unrepeatable moments, and connects with your audience. Work directly with me — no middlemen.',
      heroCta1: 'See My Work',
      heroCta2: "Let's Talk",
      heroScroll: 'Scroll',

      portfolioLabel: 'Portfolio',
      portfolioTitle: 'Real Moments & <em style="color: var(--color-primary); font-style: italic;">Stories</em>',
      portfolioSubtitle: 'Work created for real clients. Each project is a collaboration where light, emotion, and cinematic direction come together to tell their story.',
      p1Title: 'Natural Light & Emotion', p1Cat: 'Portrait',
      p2Title: 'Artistic Gaze', p2Cat: 'Session',
      p3Title: 'Faith & Celebration', p3Cat: 'Event',
      p4Title: 'Brand Identity', p4Cat: 'Product',
      p5Title: 'Cinematic Reel', p5Cat: 'Video',
      p6Title: 'Moments That Matter', p6Cat: 'Event',

      personalLabel: 'Personal',
      personalTitle: 'My <em style="color: var(--color-primary); font-style: italic;">Free</em> Lens',
      personalSubtitle: 'Beyond commissions. These are pieces of my life, my curiosity, and my passion for capturing what I see when no one is hiring me. My true personality behind the camera.',
      pp1Title: 'Daily Curiosity', pp1Cat: 'Exploration',
      pp2Title: 'The Unexpected', pp2Cat: 'Street',
      pp3Title: 'Breath & Calm', pp3Cat: 'Nature',
      pp4Title: 'Real Connections', pp4Cat: 'Portrait',
      pp5Title: 'Pieces of Life', pp5Cat: 'Moment',
      pp6Title: 'Unscripted', pp6Cat: 'Free',

      servicesLabel: 'Services',
      servicesTitle: 'What I <em style="color: var(--color-primary); font-style: italic;">do</em>',
      servicesSubtitle: 'I work with you directly, from start to finish. No middlemen, no huge teams. Just my experience, my eye, and my total commitment to your project.',
      s1Title: 'Video Direction & Production',
      s1Desc: 'I create reels, short films, and audiovisual pieces with a cinematic approach. From concept to final delivery, every frame is crafted to tell your story with intention and beauty.',
      s2Title: 'Photography & Purposeful Portraiture',
      s2Desc: 'Personalized sessions that go beyond the pose. I capture the genuine essence of people, brands, and projects with an authentic gaze and compositions that communicate.',
      s3Title: 'Editing & Creative Direction',
      s3Desc: 'Meticulous post-production, cinematic color grading, and visual concept direction. I ensure every piece tells a coherent story and feels premium from beginning to end.',

      contactLabel: 'Contact',
      contactTitle: 'Ready to tell <em style="color: var(--color-primary);">your story</em>?',
      contactText: 'Every project starts with a conversation. Tell me about your vision and together we\'ll create something extraordinary. I work directly with you — no middlemen, no complications.',
      contactWhatsapp: '(+506) 7297-3053',
      whatsappBtn: 'Message me on WhatsApp',
      formName: 'Name',
      formEmail: 'Email',
      formMessage: 'Message',
      formNamePh: 'Your full name',
      formEmailPh: 'you@email.com',
      formMsgPh: 'Tell me about your project...',
      formSubmit: 'Send Message',
      formSuccess: 'Message sent! I\'ll get back to you soon.',
      formError: 'There was an error. Please try again.',

      footerCopy: '© 2026 S·González. All rights reserved.',
      footerPrivacy: 'Privacy',
      footerTerms: 'Terms',

      privacyTitle: 'Privacy Policy',
      privacyIntro: 'Your privacy matters to me. This policy describes how I handle personal data you share through this website.',
      privacyCollectionTitle: 'Data I Collect',
      privacyCollection: 'Through the contact form, I only collect your name, email address, and your message. This data is used exclusively to respond to your inquiry or quote request.',
      privacySharingTitle: 'Use & Sharing',
      privacySharing: 'Your personal information is <strong>never shared, sold, or distributed to third parties</strong>. Data submitted through the contact form is used solely to communicate directly with you about quotes and projects.',
      privacyCookiesTitle: 'Cookies',
      privacyCookies: 'This website does not use tracking cookies or third-party analytics tools. Your browsing here is completely private.',
      privacyContactTitle: 'Contact',
      privacyContact: 'If you have questions about this policy, you can write to me at <a href="mailto:info@sgonzalez.online" style="color: var(--color-primary);">info@sgonzalez.online</a>.',
      termsTitle: 'Terms of Service',
      termsIntro: 'By using this website and hiring my services, you agree to the following terms and conditions.',
      termsCopyrightTitle: 'Copyright',
      termsCopyright: 'All photographs, videos, and visual content displayed in this portfolio are the intellectual property of S·González. Their use, reproduction, or distribution without written authorization is prohibited.',
      termsSessionsTitle: 'Sessions & Projects',
      termsSessions: 'Photography sessions and video productions are scheduled under a prior contract. Before starting any project, an agreement is signed detailing scope, deliverables, timelines, and payment terms.',
      termsPaymentsTitle: 'Payments & Cancellations',
      termsPayments: 'Projects require a deposit to confirm the date. Cancellations with less than 48 hours notice may be subject to a partial charge as established in the contract.',
      termsUsageTitle: 'Material Usage',
      termsUsage: 'Material delivered to the client may be used for purposes agreed upon in the contract. I reserve the right to use a selection of images and videos for my portfolio and social media, unless a confidentiality agreement is in place.',
      termsContactTitle: 'Contact',
      termsContact: 'For any questions about these terms, write to me at <a href="mailto:info@sgonzalez.online" style="color: var(--color-primary);">info@sgonzalez.online</a>.',
    }
  };

  let currentLang = 'es';

  function setLanguage(lang) {
    currentLang = lang;
    const t = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          // skip — handled by data-i18n-ph
        } else {
          // Use innerHTML for keys that contain HTML
          el.innerHTML = t[key];
        }
      }
    });

    // Handle placeholders separately
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      if (t[key] !== undefined) {
        el.placeholder = t[key];
      }
    });

    // Update morphing text words
    document.querySelectorAll('.morph-word').forEach(word => {
      const text = word.getAttribute(`data-morph-${lang}`);
      if (text) word.textContent = text;
    });

    document.documentElement.lang = lang;
    const toggle = document.getElementById('lang-toggle');
    if (toggle) toggle.textContent = lang === 'es' ? 'EN' : 'ES';
  }


  /* ========== Morphing Text ========== */

  function initMorphingText() {
    const container = document.getElementById('morph-container');
    if (!container) return;

    const words = container.querySelectorAll('.morph-word');
    if (words.length < 2) return;

    let current = 0;
    const interval = 2800;

    setInterval(() => {
      words[current].classList.remove('is-active');
      current = (current + 1) % words.length;
      words[current].classList.add('is-active');
    }, interval);
  }


  /* ========== Navbar Scroll ========== */

  function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hero = document.getElementById('hero');
    if (!navbar || !hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        navbar.classList.toggle('navbar--solid', !entry.isIntersecting);
      },
      { threshold: 0, rootMargin: '-72px 0px 0px 0px' }
    );

    observer.observe(hero);
  }


  /* ========== Mobile Menu ========== */

  function initMobileMenu() {
    const hamburger = document.getElementById('nav-hamburger');
    const links = document.getElementById('nav-links');
    if (!hamburger || !links) return;

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('is-active');
      links.classList.toggle('is-open');
    });

    links.querySelectorAll('.navbar__link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('is-active');
        links.classList.remove('is-open');
      });
    });
  }


  /* ========== Smooth Scroll ========== */

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }


  /* ========== Scroll Animation Fallback ========== */

  function initScrollFallback() {
    if (CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
      return;
    }

    const elements = document.querySelectorAll(
      '.scroll-reveal, .scroll-reveal--scale, .scroll-reveal--left, .scroll-reveal--right, .bento-grid__item, .personal-grid__item, .service-card'
    );

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    elements.forEach(el => observer.observe(el));
  }


  /* ========== Hero Video ========== */

  function initHeroVideo() {
    const video = document.getElementById('hero-video');
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(video);
  }


  /* ========== Video Modal ========== */

  function initVideoModal() {
    const modal = document.getElementById('video-modal');
    const player = document.getElementById('video-modal-player');
    const closeBtn = document.getElementById('video-modal-close');
    if (!modal || !player) return;

    // Attach to all video cards
    document.querySelectorAll('.portfolio-card--video').forEach(card => {
      card.addEventListener('click', () => {
        const src = card.getAttribute('data-video-src');
        if (src) {
          player.querySelector('source').src = src;
          player.load();
          modal.classList.add('is-open');
          modal.setAttribute('aria-hidden', 'false');
          player.play().catch(() => {});
        }
      });
    });

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      player.pause();
      player.currentTime = 0;
    }

    closeBtn?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }


  /* ========== Legal Modals ========== */

  function initLegalModals() {
    const privacyModal = document.getElementById('modal-privacy');
    const termsModal = document.getElementById('modal-terms');

    // Open buttons
    document.getElementById('btn-privacy')?.addEventListener('click', () => {
      privacyModal?.classList.add('is-open');
      privacyModal?.setAttribute('aria-hidden', 'false');
    });

    document.getElementById('btn-terms')?.addEventListener('click', () => {
      termsModal?.classList.add('is-open');
      termsModal?.setAttribute('aria-hidden', 'false');
    });

    // Close buttons
    document.querySelectorAll('[data-close-legal]').forEach(btn => {
      btn.addEventListener('click', () => {
        const modal = btn.closest('.legal-modal');
        modal?.classList.remove('is-open');
        modal?.setAttribute('aria-hidden', 'true');
      });
    });

    // Close on backdrop click
    [privacyModal, termsModal].forEach(modal => {
      modal?.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.remove('is-open');
          modal.setAttribute('aria-hidden', 'true');
        }
      });
    });

    // Close on ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        [privacyModal, termsModal].forEach(modal => {
          if (modal?.classList.contains('is-open')) {
            modal.classList.remove('is-open');
            modal.setAttribute('aria-hidden', 'true');
          }
        });
      }
    });
  }


  /* ========== Contact Form (Formspree) ========== */

  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const btn = form.querySelector('button[type="submit"]');
      const statusEl = document.getElementById('form-status');
      const t = translations[currentLang];

      btn.disabled = true;
      btn.textContent = '...';

      try {
        const res = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { 'Accept': 'application/json' }
        });

        if (res.ok) {
          statusEl.className = 'form-status form-status--success';
          statusEl.textContent = t.formSuccess;
          form.reset();
        } else {
          throw new Error('fail');
        }
      } catch {
        statusEl.className = 'form-status form-status--error';
        statusEl.textContent = t.formError;
      } finally {
        btn.disabled = false;
        btn.textContent = t.formSubmit;
      }
    });
  }


  /* ========== Init ========== */

  function init() {
    initNavbar();
    initMobileMenu();
    initSmoothScroll();
    initScrollFallback();
    initHeroVideo();
    initMorphingText();
    initVideoModal();
    initLegalModals();
    initContactForm();

    // Language toggle
    const toggle = document.getElementById('lang-toggle');
    if (toggle) {
      toggle.addEventListener('click', () => {
        setLanguage(currentLang === 'es' ? 'en' : 'es');
      });
    }

    // Set initial language
    setLanguage('es');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
