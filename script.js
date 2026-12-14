
const $ = (selector, root = document) =>
  root.querySelector(selector);

const $$ = (selector, root = document) =>
  [...root.querySelectorAll(selector)];

const root = document.documentElement;

// ============================
// DARK / LIGHT MODE
// ============================

const themeToggle = $('#themeToggle');

const savedTheme = localStorage.getItem('bm-theme');

if (savedTheme) {
  root.dataset.theme = savedTheme;
  themeToggle.textContent =
    savedTheme === 'light' ? '☾' : '☼';
}

themeToggle.addEventListener('click', () => {
  const next =
    root.dataset.theme === 'light' ? 'dark' : 'light';

  root.dataset.theme = next;

  localStorage.setItem('bm-theme', next);

  themeToggle.textContent =
    next === 'light' ? '☾' : '☼';
});

// ============================
// MOBILE MENU
// ============================

const menuToggle = $('#menuToggle');
const navLinks = $('#navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

$$('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ============================
// SCROLL PROGRESS
// ============================

const progress = $('#scrollProgress');
const backTop = $('#backTop');

window.addEventListener('scroll', () => {

  const max =
    document.documentElement.scrollHeight - innerHeight;

  progress.style.width =
    `${max > 0 ? scrollY / max * 100 : 0}%`;

  backTop.classList.toggle('show', scrollY > 500);

}, { passive: true });

backTop.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// ============================
// CURSOR GLOW
// ============================

const glow = $('.cursor-glow');

window.addEventListener('pointermove', event => {

  if (!glow) return;

  if (!matchMedia('(pointer:fine)').matches) return;

  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;

});

// ============================
// HERO INTERACTION
// ============================

const heroVisual = $('#heroVisual');

heroVisual.addEventListener('pointermove', event => {

  if (!matchMedia('(pointer:fine)').matches) return;

  const rect = heroVisual.getBoundingClientRect();

  const x = (event.clientX - rect.left) / rect.width - .5;
  const y = (event.clientY - rect.top) / rect.height - .5;

  heroVisual.style.transform =
    `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;

});

heroVisual.addEventListener('pointerleave', () => {
  heroVisual.style.transform = '';
});

// ============================
// SCROLL REVEAL
// ============================

const revealObserver = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add('visible');

      revealObserver.unobserve(entry.target);

    }

  });

}, {
  threshold: .12
});

$$('.reveal').forEach(element => {
  revealObserver.observe(element);
});

// ============================
// PROJECT FILTER
// ============================

$$('.filter-button').forEach(button => {

  button.addEventListener('click', () => {

    $$('.filter-button').forEach(item => {
      item.classList.remove('active');
    });

    button.classList.add('active');

    const filter = button.dataset.filter;

    $$('.project-card').forEach(card => {

      const show =
        filter === 'all' ||
        card.dataset.category === filter;

      card.classList.toggle('is-hidden', !show);

    });

  });

});

// ============================
// PROJECT MODAL
// ============================

const projects = {

  website: {
    category: 'WEB DEVELOPMENT',
    title: 'Digital Playground',
    description:
      'Website personal sebagai ruang digital untuk mengumpulkan ide, menampilkan eksperimen, dan mendokumentasikan proses kreatif.',
    tags: ['HTML', 'CSS', 'JAVASCRIPT', 'RESPONSIVE']
  },

  security: {
    category: 'CYBERSECURITY',
    title: 'Security Playground',
    description:
      'Ruang belajar untuk memahami fondasi keamanan digital, jaringan, dan praktik keamanan yang bertanggung jawab.',
    tags: ['NETWORKING', 'SECURITY BASICS', 'ETHICAL PRACTICE']
  },

  linux: {
    category: 'LEARNING LOG',
    title: 'Terminal Diaries',
    description:
      'Dokumentasi perjalanan belajar Linux dan jaringan: perintah terminal, manajemen file, permission, dan eksplorasi tools.',
    tags: ['LINUX', 'TERMINAL', 'WIRESHARK']
  }

};

const modal = $('#projectModal');

function openProject(key) {

  const data = projects[key];

  if (!data) return;

  $('#modalCategory').textContent = data.category;
  $('#modalTitle').textContent = data.title;
  $('#modalDescription').textContent = data.description;

  const tags = $('#modalTags');

  tags.replaceChildren();

  data.tags.forEach(tag => {

    const span = document.createElement('span');

    span.textContent = tag;

    tags.appendChild(span);

  });

  modal.classList.add('open');

  document.body.style.overflow = 'hidden';

}

function closeModal() {

  modal.classList.remove('open');

  document.body.style.overflow = '';

}

$$('.project-card').forEach(card => {

  card.addEventListener('click', () => {
    openProject(card.dataset.project);
  });

  card.addEventListener('keydown', event => {

    if (event.key === 'Enter' || event.key === ' ') {

      event.preventDefault();

      openProject(card.dataset.project);

    }

  });

});

$('#modalClose').addEventListener('click', closeModal);

$('.modal-backdrop').addEventListener('click', closeModal);

document.addEventListener('keydown', event => {

  if (event.key === 'Escape') {
    closeModal();
  }

});

// ============================
// INTERACTIVE TIMELINE
// ============================

$$('.timeline-item').forEach(button => {

  button.addEventListener('click', () => {

    const detail = button.nextElementSibling;

    const wasOpen = detail.classList.contains('open');

    $$('.timeline-item').forEach(item => {

      item.classList.remove('active');

      item.nextElementSibling.classList.remove('open');

    });

    if (!wasOpen) {

      button.classList.add('active');

      detail.classList.add('open');

    }

  });

});

// ============================
// ANIMATED COUNTERS
// ============================

const counterObserver = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (!entry.isIntersecting) return;

    const element = entry.target;

    const target = Number(element.dataset.count);

    const start = performance.now();

    const duration = 1100;

    function animate(now) {

      const progress = Math.min(
        (now - start) / duration,
        1
      );

      const value = Math.round(
        target * (1 - Math.pow(1 - progress, 3))
      );

      element.textContent =
        String(value).padStart(2, '0');

      if (progress < 1) {
        requestAnimationFrame(animate);
      }

    }

    requestAnimationFrame(animate);

    counterObserver.unobserve(element);

  });

}, {
  threshold: .6
});

$$('[data-count]').forEach(element => {
  counterObserver.observe(element);
});

// ============================
// CURRENT YEAR
// ============================

$('#year').textContent = new Date().getFullYear();

console.log(
  '%c BIJI MELEDAK ',
  'background:#c5ff55;color:#080b12;padding:10px;font-weight:bold'
);

console.log('Welcome to the digital playground.');