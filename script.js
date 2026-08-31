document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  /* ---- Header background on scroll ---- */
  const toggleHeaderBg = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  };
  toggleHeaderBg();
  window.addEventListener('scroll', toggleHeaderBg);

  /* ---- Mobile nav toggle ---- */
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  /* ---- Smooth scroll for in-page links + close mobile nav ---- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });

      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ---- Active nav link highlighting based on scroll position ---- */
  const setActiveLink = () => {
    const scrollPos = window.scrollY + window.innerHeight * 0.35;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (!link) return;

      if (scrollPos >= top && scrollPos < bottom) {
        links.forEach((l) => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  };
  setActiveLink();
  window.addEventListener('scroll', setActiveLink);

  /* ---- Menu tabs (Drink / Food) ---- */
  const tabs = document.querySelectorAll('.menu-tab');
  const panels = document.querySelectorAll('.menu-panel');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      panels.forEach((p) => p.classList.remove('active'));

      tab.classList.add('active');
      document.getElementById(`panel-${tab.dataset.tab}`).classList.add('active');
    });
  });

  /* ---- Scroll reveal animation ---- */
  const revealTargets = document.querySelectorAll(
    '.concept-text, .concept-visual, .menu-card, .access-info, .access-map'
  );
  revealTargets.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealTargets.forEach((el) => observer.observe(el));
});
