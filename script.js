/* =============================================
   PREM PORTFOLIO — SCRIPT.JS
   ============================================= */

// ====== LOADER ======
(function () {
  const fill = document.getElementById('loader-fill');
  const pct = document.getElementById('loader-pct');
  const status = document.getElementById('loader-status');

  const statuses = [
    'Initializing...',
    'Loading assets...',
    'Setting up UI...',
    'Almost ready...',
    'Welcome! 🚀',
  ];

  // Canvas particle effect on loader
  const canvas = document.getElementById('loader-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = Array.from({ length: 60 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5 + 0.5,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    a: Math.random(),
  }));

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 200, 255, ${p.a * 0.3})`;
      ctx.fill();
    });
    requestAnimationFrame(drawParticles);
  }
  drawParticles();

  let current = 0;
  const duration = 3000;
  const step = duration / 100;

  const interval = setInterval(() => {
    current++;
    if (fill) fill.style.width = current + '%';
    if (pct) pct.textContent = current + '%';

    const si = Math.floor((current / 100) * (statuses.length - 1));
    if (status) status.textContent = statuses[si];

    if (current >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        const loader = document.getElementById('loader');
        const site = document.getElementById('site');
        loader.classList.add('loader-exit');
        setTimeout(() => {
          loader.style.display = 'none';
          site.style.display = 'block';
          initSite();
        }, 700);
      }, 300);
    }
  }, step);
})();

// ====== TYPED TEXT ======
function initTyped() {
  const el = document.getElementById('typed');
  if (!el) return;
  const words = [
    'build Flutter apps',
    'explore Data Science',
    'learn Machine Learning',
    'craft clean UI',
    'solve problems',
  ];
  let wi = 0, ci = 0, deleting = false;

  function type() {
    const word = words[wi];
    if (!deleting) {
      el.textContent = word.slice(0, ci + 1);
      ci++;
      if (ci === word.length) {
        deleting = true;
        setTimeout(type, 1600);
        return;
      }
    } else {
      el.textContent = word.slice(0, ci - 1);
      ci--;
      if (ci === 0) {
        deleting = false;
        wi = (wi + 1) % words.length;
      }
    }
    setTimeout(type, deleting ? 50 : 90);
  }
  type();
}

// ====== CUSTOM CURSOR ======
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  let fx = 0, fy = 0, cx = 0, cy = 0;

  document.addEventListener('mousemove', (e) => {
    cx = e.clientX;
    cy = e.clientY;
    cursor.style.left = cx + 'px';
    cursor.style.top = cy + 'px';
  });

  function animateFollower() {
    fx += (cx - fx) * 0.12;
    fy += (cy - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top = fy + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Scale on hover
  document.querySelectorAll('a, button, .proj-card, .skill-group, .cc-item').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      follower.style.width = '56px';
      follower.style.height = '56px';
      follower.style.borderColor = 'rgba(0,200,255,0.6)';
    });
    el.addEventListener('mouseleave', () => {
      follower.style.width = '36px';
      follower.style.height = '36px';
      follower.style.borderColor = 'rgba(0,200,255,0.4)';
    });
  });
}

// ====== REVEAL OBSERVER ======
function initReveal() {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          // Also animate skill bars inside
          const bars = e.target.querySelectorAll('.si-bar div');
          bars.forEach((b) => (b.style.transitionDelay = '0.2s'));
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  // Immediately check viewport
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add('visible');
    } else {
      obs.observe(el);
    }
  });

  // Skill groups use data-reveal="up"
  document.querySelectorAll('.skill-group').forEach((el) => obs.observe(el));
}

// ====== NAV HIGHLIGHT ======
function initNav() {
  const navbar = document.getElementById('nav');
  const links = document.querySelectorAll('.nl');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    // Scrolled shadow
    navbar.classList.toggle('scrolled', window.scrollY > 20);

    // Active link
    let current = '';
    sections.forEach((s) => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
  });
}

// ====== SMOOTH SCROLL ======
function initScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 68, behavior: 'smooth' });
    });
  });
}

// ====== HAMBURGER ======
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobile-menu');
  if (!btn) return;

  btn.addEventListener('click', () => {
    menu.classList.toggle('open');
  });

  document.querySelectorAll('.mm-link').forEach((link) => {
    link.addEventListener('click', () => menu.classList.remove('open'));
  });
}

// ====== CONTACT FORM ======
function initForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.innerHTML = '✓ Sent! I\'ll get back to you soon.';
    btn.style.background = '#00e676';
    btn.style.color = '#050b18';
    setTimeout(() => {
      btn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
      btn.style.background = '';
      btn.style.color = '';
      form.reset();
    }, 3500);
  });
}

// ====== SKILL BAR ANIMATION on scroll ======
function initSkillBars() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.si-bar div').forEach((bar, i) => {
          bar.style.transitionDelay = `${i * 0.08 + 0.2}s`;
        });
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.skill-group').forEach((g) => obs.observe(g));
}

// ====== MAIN INIT ======
function initSite() {
  initTyped();
  initCursor();
  initReveal();
  initNav();
  initScroll();
  initHamburger();
  initForm();
  initSkillBars();
}