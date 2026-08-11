/* =========================================================
   Nourhan Elshami — Portfolio
   main.js : navbar, typing effect, reveal, skills, filters,
             contact form validation, back-to-top
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
  /* ---------- 1. Sticky navbar on scroll ---------- */
  const navbar = document.getElementById('mainNav');
  const backToTop = document.querySelector('.back-to-top');

  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 40);
    backToTop.classList.toggle('show', y > 400);
    highlightActiveLink();
  }
  window.addEventListener('scroll', onScroll);

  /* ---------- 2. Active nav link based on section in view ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar .nav-link');

  function highlightActiveLink() {
    let current = '';
    sections.forEach(function (section) {
      if (window.scrollY >= section.offsetTop - 120) current = section.id;
    });
    navLinks.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }

  /* ---------- 3. Close mobile menu after clicking a link ---------- */
  const collapseEl = document.getElementById('navbarNav');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (collapseEl.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
      }
    });
  });

  /* ---------- 4. Typing effect in the hero ---------- */
  const typedEl = document.getElementById('typed');
  const roles = [
    'Programming Instructor',
    'Full-Stack Developer',
    'Vue.js & React Developer',
    'PHP & MySQL Developer'
  ];
  let roleIndex = 0, charIndex = 0, deleting = false;

  function type() {
    const word = roles[roleIndex];
    typedEl.textContent = word.substring(0, charIndex);

    if (!deleting && charIndex < word.length) {
      charIndex++;
      setTimeout(type, 80);
    } else if (!deleting) {
      deleting = true;
      setTimeout(type, 1600);
    } else if (charIndex > 0) {
      charIndex--;
      setTimeout(type, 40);
    } else {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(type, 300);
    }
  }
  if (typedEl) type();

  /* ---------- 5. Reveal on scroll + animate skill bars ---------- */
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');

      // Fill progress bars when the skills section appears
      entry.target.querySelectorAll('.progress-bar').forEach(function (bar) {
        bar.style.width = bar.getAttribute('data-value') + '%';
      });

      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(function (el) {
    observer.observe(el);
  });

  /* ---------- 6. Project filtering ---------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      projectItems.forEach(function (item) {
        const match = filter === 'all' || item.getAttribute('data-category').includes(filter);
        item.style.display = match ? '' : 'none';
      });
    });
  });

  /* ---------- 7. Contact form (front-end validation only) ---------- */
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !emailOk || message.length < 10) {
        feedback.className = 'alert mt-3';
        feedback.style.background = 'rgba(239,68,68,.12)';
        feedback.style.color = '#fca5a5';
        feedback.textContent = 'Please enter your name, a valid email and a message of at least 10 characters.';
        feedback.classList.remove('d-none');
        return;
      }

      // No backend in this static project: open the visitor's mail client.
      const subject = encodeURIComponent('Portfolio contact from ' + name);
      const body = encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')');
      window.location.href = 'mailto:nourhan.elshami@example.com?subject=' + subject + '&body=' + body;

      feedback.className = 'alert mt-3';
      feedback.style.background = 'rgba(34,211,238,.12)';
      feedback.style.color = '#67e8f9';
      feedback.textContent = 'Thanks ' + name + '! Your mail app is opening with the message ready to send.';
      feedback.classList.remove('d-none');
      form.reset();
    });
  }

  /* ---------- 8. Back to top ---------- */
  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 9. Initial state (runs after all declarations) ---------- */
  onScroll();

  /* ---------- 10. Current year in footer ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
});
