/* =============================================
   OCEAN PORTFOLIO - SCRIPT.JS
   ============================================= */

/* ─── 1. Ocean Canvas Background ─── */
(function () {
  const canvas = document.getElementById('oceanCanvas');
  const ctx    = canvas.getContext('2d');
  let W, H, tick = 0;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const WAVES = [
    { amp: 60,  speed: 0.012, freq: 0.008, yBase: 0.62, alpha: 0.08, color: '#0d3b6e' },
    { amp: 45,  speed: 0.018, freq: 0.011, yBase: 0.70, alpha: 0.06, color: '#1a6fa8' },
    { amp: 30,  speed: 0.024, freq: 0.016, yBase: 0.78, alpha: 0.05, color: '#00b4d8' },
    { amp: 20,  speed: 0.030, freq: 0.022, yBase: 0.86, alpha: 0.04, color: '#90e0ef' },
  ];

  function drawWave(wave, t) {
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 4) {
      const y = wave.yBase * H + Math.sin(x * wave.freq + t * wave.speed * 100) * wave.amp;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fillStyle = wave.color;
    ctx.globalAlpha = wave.alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  function drawOcean() {
    ctx.clearRect(0, 0, W, H);

    // Sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#f0f8ff');
    sky.addColorStop(0.5, '#e8f4fd');
    sky.addColorStop(1, '#caf0f8');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Light rays
    ctx.save();
    for (let i = 0; i < 6; i++) {
      const x = (i * W / 5);
      const grad = ctx.createLinearGradient(x, 0, x + 80, H * 0.6);
      grad.addColorStop(0, 'rgba(0,180,216,0.04)');
      grad.addColorStop(1, 'rgba(0,180,216,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(x - 40, 0);
      ctx.lineTo(x + 40, 0);
      ctx.lineTo(x + 120, H * 0.6);
      ctx.lineTo(x - 80, H * 0.6);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    WAVES.forEach(w => drawWave(w, tick));
    tick++;
    requestAnimationFrame(drawOcean);
  }
  drawOcean();
})();


/* ─── 2. Floating Bubbles ─── */
(function () {
  const container = document.getElementById('bubbles');
  const BUBBLE_COUNT = 18;

  function createBubble() {
    const b = document.createElement('div');
    b.className = 'bubble';
    const size = Math.random() * 20 + 6;
    b.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 12 + 8}s;
      animation-delay: ${Math.random() * 10}s;
    `;
    container.appendChild(b);
  }
  for (let i = 0; i < BUBBLE_COUNT; i++) createBubble();
})();


/* ─── 3. Navbar Scroll + Active Link ─── */
(function () {
  const navbar  = document.getElementById('navbar');
  const links   = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);

    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    links.forEach(l => {
      l.classList.remove('active');
      if (l.getAttribute('href') === '#' + current) l.classList.add('active');
    });
  });
})();


/* ─── 4. Hamburger Mobile Menu ─── */
(function () {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  const mobLinks = document.querySelectorAll('.mob-link');

  btn.addEventListener('click', () => {
    menu.classList.toggle('open');
  });
  mobLinks.forEach(l => {
    l.addEventListener('click', () => menu.classList.remove('open'));
  });
})();


/* ─── 5. Typed Text Effect ─── */
(function () {
  const el     = document.getElementById('typedText');
  const roles  = [
    'Software Developer',
    'Web Developer',
    'App Developer',
    'CSE Student',
    'Java Programmer',
    'Problem Solver',
  ];
  let ri = 0, ci = 0, deleting = false;

  function type() {
    const word = roles[ri];
    if (!deleting) {
      el.textContent = word.slice(0, ++ci);
      if (ci === word.length) { deleting = true; setTimeout(type, 1800); return; }
    } else {
      el.textContent = word.slice(0, --ci);
      if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
    }
    setTimeout(type, deleting ? 50 : 90);
  }
  type();
})();


/* ─── 6. Intersection Observer – AOS + Skill Bars ─── */
(function () {
  // Animate elements on scroll
  const items = document.querySelectorAll('[data-aos]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(el => observer.observe(el));

  // Animate skill bars
  const fills  = document.querySelectorAll('.skill-fill');
  const skObs  = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        setTimeout(() => {
          bar.style.width = bar.dataset.width + '%';
        }, 200);
        skObs.unobserve(bar);
      }
    });
  }, { threshold: 0.4 });
  fills.forEach(f => skObs.observe(f));
})();


/* ─── 7. Counter Animation (Hero Stats) ─── */
(function () {
  const nums = document.querySelectorAll('.stat-num');
  let animated = false;

  function animateCounters() {
    if (animated) return;
    animated = true;
    nums.forEach(el => {
      const target = parseFloat(el.textContent);
      const isDecimal = el.textContent.includes('.');
      const isPlus    = el.textContent.includes('+');
      const isPercent = el.textContent.includes('%');
      let current = 0;
      const step  = target / 60;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = (isDecimal ? current.toFixed(2) : Math.floor(current))
          + (isPlus ? '+' : '') + (isPercent ? '%' : '');
      }, 25);
    });
  }

  const heroObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) animateCounters();
  }, { threshold: 0.5 });
  const statsEl = document.querySelector('.hero-stats');
  if (statsEl) heroObs.observe(statsEl);
})();


/* ─── 8. Contact Form ─── */
(function () {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');

  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…';
    btn.disabled = true;
    setTimeout(() => {
      form.reset();
      success.classList.add('show');
      btn.textContent = '✉ Message Sent!';
      btn.style.background = 'linear-gradient(135deg, #0d3b6e, #00b4d8)';
      setTimeout(() => {
        success.classList.remove('show');
        btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        btn.disabled = false;
        btn.style.background = '';
      }, 4000);
    }, 1200);
  });
})();


/* ─── 9. Smooth Scroll for all anchor links ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});