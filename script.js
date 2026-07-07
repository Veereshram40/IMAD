// ── Navbar: sticky + scroll class ──────────────
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  // Sticky highlight
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    highlightActiveLink();
  });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close menu on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });

  // Active nav link based on scroll position
  function highlightActiveLink() {
    const sections = ['home', 'services', 'about', 'contact'];
    const scrollY = window.scrollY + 120;

    sections.forEach(id => {
      const sec = document.getElementById(id);
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (!sec || !link) return;
      if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }
})();


// ── Background Image Slider ─────────────────────
(function initSlider() {
  const slides = document.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.dot');
  let current  = 0;
  let timer    = null;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function next() { goTo(current + 1); }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(next, 5000);
  }

  // Dot clicks
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goTo(parseInt(dot.dataset.index, 10));
      startAuto(); // reset timer after manual click
    });
  });

  // Pause on hover
  const hero = document.querySelector('.hero');
  hero.addEventListener('mouseenter', () => clearInterval(timer));
  hero.addEventListener('mouseleave', startAuto);

  startAuto();
})();


// ── Scroll Reveal ───────────────────────────────
(function initReveal() {
  const elements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger children in same parent
          const siblings = entry.target.parentElement.querySelectorAll('.reveal');
          let delay = 0;
          siblings.forEach((el, idx) => {
            if (el === entry.target) delay = idx * 80;
          });
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach(el => observer.observe(el));
})();


// ── Animated Counters ───────────────────────────
(function initCounters() {
  const counters = document.querySelectorAll('.counter');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(c => observer.observe(c));

  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1600; // ms
    const steps    = 60;
    const increment = target / steps;
    let current    = 0;
    let step       = 0;

    const tick = setInterval(() => {
      step++;
      current += increment;
      el.textContent = Math.min(Math.round(current), target);
      if (step >= steps) {
        el.textContent = target;
        clearInterval(tick);
      }
    }, duration / steps);
  }
})();


// ── Contact Form ────────────────────────────────
function handleSubmit() {
  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const phone   = document.getElementById('phone').value.trim();
  const message = document.getElementById('message').value.trim();
  const success = document.getElementById('formSuccess');
  const btn     = document.getElementById('submitBtn');

  if (!name || !email || !message) {
    shakeBtn(btn);
    return;
  }

  // Simple email validation
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    shakeBtn(btn);
    return;
  }

  // Show success
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
  btn.style.background = '#00cc88';
  btn.style.borderColor = '#00cc88';
  success.style.display = 'block';

  // Reset after 4 s
  setTimeout(() => {
    document.getElementById('name').value    = '';
    document.getElementById('email').value   = '';
    document.getElementById('phone').value   = '';
    document.getElementById('message').value = '';
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    btn.style.background = '';
    btn.style.borderColor = '';
    success.style.display = 'none';
  }, 4000);
}

function shakeBtn(btn) {
  btn.style.animation = 'none';
  btn.offsetHeight; // reflow
  btn.style.animation = 'shake 0.4s ease';
  btn.addEventListener('animationend', () => { btn.style.animation = ''; }, { once: true });
}

// Inject shake keyframe dynamically
(function addShakeKeyframe() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%,100%{ transform:translateX(0); }
      20%    { transform:translateX(-6px); }
      40%    { transform:translateX(6px); }
      60%    { transform:translateX(-4px); }
      80%    { transform:translateX(4px); }
    }
  `;
  document.head.appendChild(style);
})();


// ── Smooth scroll for all anchor links ──────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});