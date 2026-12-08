/**
 * Carlos Stefan (Stefan Oliveira) — Portfolio Engine
 * Multi-layer SVG Parallax, Bioluminescent Particle Network, Workflow Simulator & Filters
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------
     1. HEADER SCROLL STATE, PROGRESS BAR & MOBILE NAV
  ------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------
     2. MULTI-LAYER SCROLL & MOUSE PARALLAX ENGINE
  ------------------------------------------------------------------ */
  const parallaxLayers = document.querySelectorAll('[data-parallax-speed]');
  const tiltCard = document.getElementById('hero-tilt-card');
  let mouseX = 0;
  let mouseY = 0;
  let targetMouseX = 0;
  let targetMouseY = 0;

  window.addEventListener('mousemove', (e) => {
    targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;

    if (tiltCard && window.innerWidth > 900) {
      const rect = tiltCard.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / (rect.width / 2);
        const dy = (e.clientY - cy) / (rect.height / 2);
        const rotX = Math.max(-9, Math.min(9, -dy * 6));
        const rotY = Math.max(-9, Math.min(9, dx * 6));
        tiltCard.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      }
    }
  });

  if (tiltCard) {
    tiltCard.addEventListener('mouseleave', () => {
      tiltCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  function updateScrollEffects() {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    }

    if (header) {
      header.classList.toggle('scrolled', scrollY > 24);
    }

    mouseX += (targetMouseX - mouseX) * 0.08;
    mouseY += (targetMouseY - mouseY) * 0.08;

    parallaxLayers.forEach((layer) => {
      const speed = parseFloat(layer.getAttribute('data-parallax-speed') || '0');
      const mouseDepth = parseFloat(layer.getAttribute('data-mouse-depth') || '0');
      const yOffset = scrollY * speed;
      const xOffset = mouseX * mouseDepth;
      layer.style.transform = `translate3d(${xOffset.toFixed(1)}px, ${yOffset.toFixed(1)}px, 0)`;
    });

    requestAnimationFrame(updateScrollEffects);
  }
  requestAnimationFrame(updateScrollEffects);

  /* ------------------------------------------------------------------
     3. REVEAL ON SCROLL & METRIC COUNTERS
  ------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  const counters = document.querySelectorAll('[data-counter-target]');
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-counter-target') || '0', 10);
        const prefix = el.getAttribute('data-counter-prefix') || '';
        const suffix = el.getAttribute('data-counter-suffix') || '';
        const duration = 1400;
        const start = performance.now();

        function tick(now) {
          const elapsed = now - start;
          const progress = Math.min(1, elapsed / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(target * eased);
          el.textContent = `${prefix}${current}${suffix}`;
          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        }
        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  counters.forEach((c) => counterObserver.observe(c));

  /* ------------------------------------------------------------------
     4. INTERACTIVE AUTONOMOUS WORKFLOW SIMULATOR (n8n + AI + ERP + AWS)
  ------------------------------------------------------------------ */
  const wfNodes = document.querySelectorAll('.wf-node');
  const wfConsole = document.getElementById('workflow-console');
  const wfRunBtn = document.getElementById('run-workflow-btn');

  const wfLogs = [
    '[01/05] POST /webhook/event recebido -> Payload autenticado via HMAC (14ms)',
    '[02/05] n8n + Node.js Runtime -> Normalizando schema JSON e enriquecendo contexto REST...',
    '[03/05] AI Agent (Claude / Gemini / GPT) -> Classificação semântica + política LGPD validada (99.4% conf.)',
    '[04/05] Oracle NetSuite (SuiteScript) & Jira JSM -> Registro atualizado + ticket vinculado automaticamente',
    '[05/05] AWS CloudWatch & Notificação -> Execução concluída com zero intervenção manual! Status: 200 OK'
  ];

  let wfRunning = false;

  function triggerWorkflowSimulation() {
    if (wfRunning || wfNodes.length === 0) return;
    wfRunning = true;
    if (wfRunBtn) wfRunBtn.disabled = true;

    wfNodes.forEach((n) => n.classList.remove('active-pulse'));

    wfNodes.forEach((node, idx) => {
      setTimeout(() => {
        wfNodes.forEach((n) => n.classList.remove('active-pulse'));
        node.classList.add('active-pulse');
        if (wfConsole && wfLogs[idx]) {
          wfConsole.textContent = `> ${wfLogs[idx]}`;
        }

        if (idx === wfNodes.length - 1) {
          setTimeout(() => {
            node.classList.remove('active-pulse');
            wfRunning = false;
            if (wfRunBtn) wfRunBtn.disabled = false;
          }, 1100);
        }
      }, idx * 850);
    });
  }

  if (wfRunBtn) {
    wfRunBtn.addEventListener('click', triggerWorkflowSimulation);
  }

  const wfSection = document.getElementById('automacao-live');
  if (wfSection) {
    const wfAutoObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          triggerWorkflowSimulation();
          wfAutoObserver.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    wfAutoObserver.observe(wfSection);
  }

  /* ------------------------------------------------------------------
     5. FILTERABLE TECH ARSENAL
  ------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const arsenalCards = document.querySelectorAll('.hex-card[data-category]');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      arsenalCards.forEach((card) => {
        const cats = (card.getAttribute('data-category') || '').split(' ');
        if (filter === 'all' || cats.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ------------------------------------------------------------------
     6. PORTAL BIO AVATAR DIMENSION SWITCHER (REAL PHOTO <-> SVG CHARACTER)
  ------------------------------------------------------------------ */
  const dimSwitchBtn = document.getElementById('dimension-switch-btn');
  const portalPhotoMask = document.getElementById('portal-photo-mask');

  if (dimSwitchBtn && portalPhotoMask) {
    dimSwitchBtn.addEventListener('click', () => {
      const isSvg = portalPhotoMask.classList.toggle('show-svg');
      dimSwitchBtn.textContent = isSvg
        ? '⚡ Voltar para Foto Real'
        : '🌀 Alternar Dimensão: Avatar SVG';
    });
  }

  /* ------------------------------------------------------------------
     7. BIOLUMINESCENT SPORES & CYBER NODE CANVAS
  ------------------------------------------------------------------ */
  const canvas = document.getElementById('portal-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const colors = ['#37fd76', '#00b7d7', '#b7ff00'];
    const count = Math.min(52, Math.floor(width / 28));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: Math.random() * 2.1 + 0.9,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    function drawParticles() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(55, 253, 118, ${(1 - dist / 130) * 0.16})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(drawParticles);
    }

    drawParticles();
  }
});
