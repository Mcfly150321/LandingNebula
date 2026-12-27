/* ==========================================================================
   NEBULA NEWSROOM — Bilingual ES/EN, Filters & One-Click Share
   Synced with main landing language key ("nebula_p8_lang")
   ========================================================================== */
(() => {
  let lang = localStorage.getItem('nebula_p8_lang') === 'en' ? 'en' : 'es';

  const dict = {
    es: {
      nav_ctx: 'Comunicados',
      nav_home: 'Inicio',
      nav_news: 'Comunicados',
      nav_contact: 'Contacto',
      back_home: '← Volver a Inicio',
      back_news: '← Todos los comunicados',

      // Index
      idx_kicker: 'Sala de prensa · Nebula',
      idx_h1: 'Comunicados oficiales',
      idx_h2: 'y anuncios institucionales.',
      idx_lead: 'Registro oficial de alianzas comerciales, despliegues en producción y avances de Nebula | Systems y Nebula | Research.',
      f_all: 'Todos',
      f_empty: 'Próximamente publicaremos nuevos comunicados oficiales en esta categoría.',
      read_more: 'Leer comunicado oficial →',

      // Crea Imagen Card & Article
      ci_badge: 'Comunicado Oficial',
      ci_date: '28 de diciembre de 2026',
      ci_place_date: '28 de diciembre de 2026 · Guatemala',
      ci_card_t: 'Alianza comercial: Nebula y Academia Profesional Crea Imagen',
      ci_card_p: 'Formalizamos sociedad comercial para la operación de su plataforma administrativa integral, adecuación de oficina principal y desarrollo de infraestructura local de monitoreo y videovigilancia ONVIF.',
      ci_h1: 'Nebula y Academia Profesional Crea Imagen formalizan alianza comercial de transformación digital e infraestructura',
      ci_lead: 'A través de su división Nebula | Systems, Nebula concreta una sociedad de carácter comercial con la Academia Profesional Crea Imagen, integrando la entrega operativa de su plataforma administrativa, la puesta a punto de su oficina principal y el desarrollo de un nuevo sistema local de monitoreo y videovigilancia.',
      ci_banner_cap: 'Alianza comercial · Nebula | Systems × Academia Profesional Crea Imagen · Guatemala',

      ci_p1: 'Con fecha 28 de diciembre de 2026, <strong>Nebula</strong> (a través de su división comercial <strong>Nebula | Systems</strong>) y la <strong>Academia Profesional Crea Imagen</strong> formalizan una alianza comercial orientada a modernizar de forma integral su operación académica, administrativa y de infraestructura tecnológica.',
      ci_s1_h: 'Plataforma operativa entregada en producción',
      ci_s1_p: 'Como primer bloque ya desplegado y verificado en producción, Nebula diseñó y entregó una plataforma web modular a medida, accesible desde computadora, tablet y celular:',
      ci_s1_l1: '<strong>Gestión académica y operativa unificada:</strong> administración de alumnas, inscripciones con encargados legales, control de módulos, talleres, paquetes y tarifas por ciclo.',
      ci_s1_l2: '<strong>Asistencia, pagos y bodega con Kardex:</strong> registro de asistencia mediante código QR, control de pagos y solvencias, y libro inmutable de inventario con trazabilidad continua.',
      ci_s1_l3: '<strong>Automatización documental en la nube:</strong> integración directa con almacenamiento institucional y Google Workspace para la generación automatizada de carnets PDF, fichas y diplomas.',
      ci_s1_l4: '<strong>Arquitectura segura y auditable:</strong> base de datos relacional normalizada, control de acceso por roles (RBAC), sesiones cifradas revocables, HTTPS obligatorio y bitácora de auditoría.',

      ci_s2_h: 'Oficina principal y continuidad operativa 24/7',
      ci_s2_p: 'El acuerdo trasciende el software e incluye la infraestructura administrativa y el respaldo técnico permanente:',
      ci_s2_l1: '<strong>Migración y puesta a punto física:</strong> sustitución, mantenimiento preventivo e instalación de un sistema operativo ligero y optimizado en el equipo de cómputo de la oficina principal.',
      ci_s2_l2: '<strong>Migración ordenada de archivos históricos:</strong> respaldo íntegro y estructuración limpia de la documentación institucional.',
      ci_s2_l3: '<strong>Operación y soporte continuo 24/7:</strong> administración de servidor, parches de seguridad, respaldos progresivos diarios de base de datos y soporte técnico directo.',

      ci_s3_h: 'Siguiente fase sellada en desarrollo: monitoreo y videovigilancia',
      ci_s3_p: 'Dentro del mismo marco de sociedad comercial, ambas partes sellaron el inicio del desarrollo e implementación de una solución propia de seguridad y monitoreo local:',
      ci_s3_l1: '<strong>Infraestructura física y red:</strong> despliegue de cableado físico estructurado y enrutamiento dedicado en red local.',
      ci_s3_l2: '<strong>Servidor local ONVIF de videovigilancia:</strong> arquitectura autónoma en red local (RTSP / ONVIF) para monitoreo continuo de alta definición y control de cámaras sin dependencia obligatoria de nubes de terceros.',

      fact_client_l: 'Institución aliada',
      fact_client_v: 'Academia Profesional Crea Imagen',
      fact_div_l: 'División ejecutora',
      fact_div_v: 'Nebula | Systems',
      fact_date_l: 'Fecha del comunicado',
      fact_date_v: '28 de diciembre de 2026 · Guatemala',
      fact_scope_l: 'Alcance integral',
      fact_scope_v: 'Plataforma web · Oficina principal · Servidor ONVIF',

      press_label: 'Contacto institucional:',
      share_btn: 'Copiar enlace del comunicado',
      share_done: 'Enlace copiado ✓',
      footer_copy: '© 2026 Nebula. Ingeniería de software e investigación espacial.'
    },
    en: {
      nav_ctx: 'Newsroom',
      nav_home: 'Home',
      nav_news: 'Newsroom',
      nav_contact: 'Contact',
      back_home: '← Back to Home',
      back_news: '← All statements',

      idx_kicker: 'Press & Announcements · Nebula',
      idx_h1: 'Official statements',
      idx_h2: 'and institutional news.',
      idx_lead: 'Official record of commercial partnerships, production deployments, and milestones across Nebula | Systems and Nebula | Research.',
      f_all: 'All',
      f_empty: 'Upcoming official statements in this category will be published here.',
      read_more: 'Read official statement →',

      ci_badge: 'Official Statement',
      ci_date: 'December 28, 2026',
      ci_place_date: 'December 28, 2026 · Guatemala',
      ci_card_t: 'Commercial Partnership: Nebula and Academia Profesional Crea Imagen',
      ci_card_p: 'Formalizing our commercial alliance covering their custom administrative platform in production, main office infrastructure modernization, and upcoming local ONVIF monitoring and surveillance deployment.',
      ci_h1: 'Nebula and Academia Profesional Crea Imagen formalize commercial partnership for digital transformation and infrastructure',
      ci_lead: 'Through its commercial division Nebula | Systems, Nebula establishes a commercial partnership with Academia Profesional Crea Imagen, combining the live production delivery of their administrative platform, main office IT modernization, and the development of a local ONVIF surveillance infrastructure.',
      ci_banner_cap: 'Commercial Partnership · Nebula | Systems × Academia Profesional Crea Imagen · Guatemala',

      ci_p1: 'On December 28, 2026, <strong>Nebula</strong> (through its commercial division <strong>Nebula | Systems</strong>) and <strong>Academia Profesional Crea Imagen</strong> formalized a commercial partnership dedicated to comprehensively modernizing the institution’s academic operations, administrative workflows, and on-site technology infrastructure.',
      ci_s1_h: 'Operational platform delivered in production',
      ci_s1_p: 'As the first phase already deployed and verified in active production, Nebula engineered and delivered a custom modular web platform accessible across desktop, tablet, and mobile devices:',
      ci_s1_l1: '<strong>Unified academic & operational management:</strong> student lifecycle, enrollments with legal guardians, course modules, workshops, packages, and cycle fee structures.',
      ci_s1_l2: '<strong>QR attendance, billing & Kardex inventory:</strong> QR-code attendance tracking, payments and account standing, plus an auditable inventory ledger (Kardex) with continuous stock traceability.',
      ci_s1_l3: '<strong>Automated cloud documentation:</strong> direct cloud storage and Google Workspace integration for automated generation of PDF student IDs, records, and diplomas.',
      ci_s1_l4: '<strong>Secure, auditable architecture:</strong> normalized relational database, role-based access control (RBAC), encrypted revocable sessions, enforced HTTPS, and full audit logging.',

      ci_s2_h: 'Main office modernization & 24/7 operational continuity',
      ci_s2_p: 'The partnership extends beyond software to cover physical workstation readiness and ongoing technical continuity:',
      ci_s2_l1: '<strong>Physical workstation migration & tuning:</strong> replacement, preventive maintenance, and installation of a lightweight, optimized operating system on the main administrative computer.',
      ci_s2_l2: '<strong>Structured institutional file migration:</strong> full backup and organized directory migration of historical administrative documentation.',
      ci_s2_l3: '<strong>24/7 operations & progressive backups:</strong> server administration, security patching, automated daily database backups, and direct technical support.',

      ci_s3_h: 'Next sealed phase in development: local monitoring & surveillance',
      ci_s3_p: 'Under the same commercial partnership, both parties sealed the launch of an in-house local monitoring and security infrastructure project:',
      ci_s3_l1: '<strong>Physical cabling & network routing:</strong> structured physical cabling and dedicated local network routing.',
      ci_s3_l2: '<strong>Local ONVIF surveillance server:</strong> autonomous local-network architecture (RTSP / ONVIF) for continuous high-definition monitoring and camera control without forced reliance on third-party clouds.',

      fact_client_l: 'Partner institution',
      fact_client_v: 'Academia Profesional Crea Imagen',
      fact_div_l: 'Executing division',
      fact_div_v: 'Nebula | Systems',
      fact_date_l: 'Release date',
      fact_date_v: 'December 28, 2026 · Guatemala',
      fact_scope_l: 'Full scope',
      fact_scope_v: 'Web platform · Main office IT · Local ONVIF server',

      press_label: 'Institutional contact:',
      share_btn: 'Copy statement link',
      share_done: 'Link copied ✓',
      footer_copy: '© 2026 Nebula. Software engineering and space research.'
    }
  };

  const htmlKeys = new Set([
    'ci_p1', 'ci_s1_l1', 'ci_s1_l2', 'ci_s1_l3', 'ci_s1_l4',
    'ci_s2_l1', 'ci_s2_l2', 'ci_s2_l3', 'ci_s3_l1', 'ci_s3_l2'
  ]);

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE_IN_OUT = 'cubic-bezier(0.76, 0, 0.24, 1)';

  function applyLang(next, animateBtn = false) {
    lang = dict[next] ? next : 'es';
    localStorage.setItem('nebula_p8_lang', lang);
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      const val = dict[lang][key];
      if (!val) return;
      if (htmlKeys.has(key)) el.innerHTML = val;
      else el.textContent = val;
    });
    const lw = document.getElementById('langWord');
    if (lw) {
      lw.textContent = lang === 'es' ? 'EN' : 'ES';
      if (animateBtn && !reduceMotion && lw.animate) {
        lw.animate(
          [{ transform: 'translate3d(0, 115%, 0)', opacity: 0 }, { transform: 'translate3d(0, 0, 0)', opacity: 1 }],
          { duration: 240, easing: EASE_IN_OUT }
        );
      }
    }
  }

  document.getElementById('langToggle')?.addEventListener('click', () => {
    applyLang(lang === 'es' ? 'en' : 'es', true);
  });

  // Category filter on /news/ with smooth micro-entrance
  const filterBtns = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('.news-card[data-cat]');
  const emptyBox = document.getElementById('newsEmpty');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      let visible = 0;
      cards.forEach((c) => {
        const show = cat === 'all' || c.dataset.cat === cat;
        c.hidden = !show;
        if (show) {
          visible++;
          if (!reduceMotion && c.animate) {
            c.animate(
              [{ opacity: 0, transform: 'translate3d(0, 12px, 0)' }, { opacity: 1, transform: 'translate3d(0, 0, 0)' }],
              { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
            );
          }
        }
      });
      if (emptyBox) {
        emptyBox.hidden = visible > 0;
        if (visible === 0 && !reduceMotion && emptyBox.animate) {
          emptyBox.animate(
            [{ opacity: 0, transform: 'translate3d(0, 10px, 0)' }, { opacity: 1, transform: 'translate3d(0, 0, 0)' }],
            { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          );
        }
      }
    });
  });

  // Copy canonical statement URL
  const shareBtn = document.getElementById('shareLinkBtn');
  shareBtn?.addEventListener('click', async () => {
    const url = shareBtn.dataset.shareUrl || window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      shareBtn.textContent = dict[lang].share_done;
      setTimeout(() => { shareBtn.textContent = dict[lang].share_btn; }, 2000);
    } catch { /* noop */ }
  });

  // Scroll reading progress axis
  const scrollAxis = document.getElementById('scrollAxis');
  if (scrollAxis) {
    let sRaf = 0;
    const syncAxis = () => {
      sRaf = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollAxis.style.transform = `scaleX(${Math.min(Math.max(window.scrollY / max, 0), 1)})`;
    };
    window.addEventListener('scroll', () => { if (!sRaf) sRaf = requestAnimationFrame(syncAxis); }, { passive: true });
    syncAxis();
  }

  // Masked baseline + stagger reveals
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const ioReveal = new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -16px 0px' });
    document.querySelectorAll('.reveal, .mask-reveal').forEach((el) => ioReveal.observe(el));

    const ioPrism = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle('is-in-view', e.isIntersecting));
    }, { rootMargin: '80px 0px' });
    document.querySelectorAll('.prism-card').forEach((el) => ioPrism.observe(el));
  } else {
    document.querySelectorAll('.reveal, .mask-reveal').forEach((el) => el.classList.add('is-visible'));
  }

  // Living 8-strand Nebula ribbon canvas on /news index (exact landing aesthetic, 30fps mobile/TV optimized)
  const canvas = document.getElementById('newsWorldCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const STRANDS = 8;
    let lockedW = 0, lockedH = 0, cachedSpan = 0, cachedGrads = [], cachedWash = null;
    let px = 0.5, py = 0.45;
    if (!isCoarse) {
      window.addEventListener('pointermove', (e) => {
        px = e.clientX / Math.max(window.innerWidth, 1);
        py = e.clientY / Math.max(window.innerHeight, 1);
      }, { passive: true });
    }

    function fitNewsCanvas() {
      const r = canvas.getBoundingClientRect();
      const mw = Math.max(1, Math.round(r.width));
      const mh = Math.max(1, Math.round(r.height));
      if (!lockedW || !isCoarse || Math.abs(mw - lockedW) > 2) { lockedW = mw; lockedH = mh; }
      const scale = isCoarse ? 0.75 : Math.min(window.devicePixelRatio || 1, 1.5);
      const cw = Math.max(1, Math.round(lockedW * scale));
      const ch = Math.max(1, Math.round(lockedH * scale));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw; canvas.height = ch;
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        cachedSpan = Math.min(lockedW * 0.62, 740);
        cachedGrads = [];
        for (let i = 0; i < STRANDS; i++) {
          const f = i / (STRANDS - 1);
          const a = 0.20 + Math.sin(f * Math.PI) * 0.34;
          const rg = ctx.createLinearGradient(lockedW * 0.5 - cachedSpan, lockedH * 0.25, lockedW * 0.5 + cachedSpan, lockedH * 0.75);
          rg.addColorStop(0, `rgba(192,143,177,${a})`);
          rg.addColorStop(0.5, `rgba(142,122,185,${a + 0.08})`);
          rg.addColorStop(1, `rgba(79,96,196,${a})`);
          cachedGrads.push(rg);
        }
        const rad = Math.max(lockedW, lockedH) * 0.72;
        cachedWash = ctx.createRadialGradient(lockedW * 0.32, lockedH * 0.34, 10, lockedW * 0.5, lockedH * 0.5, rad);
        cachedWash.addColorStop(0, 'rgba(192,143,177,0.16)');
        cachedWash.addColorStop(0.5, 'rgba(142,122,185,0.088)');
        cachedWash.addColorStop(1, 'rgba(79,96,196,0)');
      }
    }

    function drawRibbon(t) {
      if (!lockedW) fitNewsCanvas();
      const w = lockedW, h = lockedH;
      if (!w || !h) return;
      ctx.fillStyle = '#F4F2FA';
      ctx.fillRect(0, 0, w, h);
      if (cachedWash) { ctx.fillStyle = cachedWash; ctx.fillRect(0, 0, w, h); }

      const cx = w * 0.5 + (isCoarse ? 0 : (px - 0.5) * 16);
      const cy = h * 0.54 + (isCoarse ? 0 : (py - 0.5) * 10);
      const span = cachedSpan || Math.min(w * 0.62, 740);
      const baseAmp = Math.min(h * 0.24, 195);

      ctx.save();
      ctx.globalAlpha = 0.84;
      ctx.lineCap = 'round';
      for (let i = 0; i < STRANDS; i++) {
        const f = i / (STRANDS - 1);
        const shift = (f - 0.5) * 96;
        const phase = t * 0.00036 + f * 0.34;
        ctx.beginPath();
        for (let s = 0; s <= 28; s++) {
          const u = s / 28;
          const x = cx - span * 1.2 + u * span * 2.4;
          const y = cy
            + (u - 0.5) * h * 0.08
            + Math.sin(u * Math.PI * 1.55 + phase) * baseAmp
            + Math.cos(u * Math.PI * 0.9 - phase * 0.6) * (baseAmp * 0.22)
            + shift * (0.45 + 0.55 * Math.sin(u * Math.PI * 1.3 + phase * 0.5));
          if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = cachedGrads[i];
        ctx.lineWidth = i === 4 ? 2.2 : 20;
        ctx.stroke();
        if (i === 4) {
          ctx.strokeStyle = 'rgba(255,255,255,0.72)';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    let rafId = 0, lastDraw = 0;
    const minInterval = isCoarse ? 33 : 0;
    const tick = (t) => {
      if (!document.hidden && (minInterval === 0 || t - lastDraw >= minInterval)) {
        lastDraw = t;
        drawRibbon(t);
      }
      if (!reduceMotion) rafId = requestAnimationFrame(tick);
    };
    window.addEventListener('resize', fitNewsCanvas, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      else if (!document.hidden && !reduceMotion && !rafId) rafId = requestAnimationFrame(tick);
    });
    fitNewsCanvas();
    drawRibbon(0);
    if (!reduceMotion) rafId = requestAnimationFrame(tick);
  }

  applyLang(lang);
})();
