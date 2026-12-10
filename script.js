const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

// Reveal sections as they enter the viewport. The page remains visible if this
// script or IntersectionObserver is unavailable.
const revealTargets = document.querySelectorAll(
  '.intro-label, .intro-main, .proof-intro, .proof-item, .section-heading, .service-card, .statement-image, .statement-panel, .principle, .feature-project, .work-note, .sectors-grid > div, .sector-tile, .quote-inner, .contact-intro, .contact-form'
);

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('has-motion');
  revealTargets.forEach((element) => element.classList.add('reveal-on-scroll'));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -45px 0px' });

  revealTargets.forEach((element) => revealObserver.observe(element));
}

// A quiet progress line in the sticky header gives a sense of movement through
// the long-form page without taking attention from the content.
let scrollFrame = 0;
window.addEventListener('scroll', () => {
  if (scrollFrame) return;
  scrollFrame = window.requestAnimationFrame(() => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    document.documentElement.style.setProperty('--scroll-progress', `${Math.min(progress, 1) * 100}%`);
    scrollFrame = 0;
  });
}, { passive: true });

menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  mainNav.classList.toggle('open', !expanded);
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    mainNav.classList.remove('open');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    mainNav.classList.remove('open');
    menuButton.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 760 && menuButton.getAttribute('aria-expanded') === 'true') {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    mainNav.classList.remove('open');
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelector('#project-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get('name').trim();
  const email = form.get('email').trim();
  const project = form.get('project');
  const message = form.get('message').trim() || 'I would like to discuss a project.';
  const subject = encodeURIComponent(`Project enquiry: ${project}`);
  const body = encodeURIComponent(`Hello Yikusasa,\n\n${message}\n\nProject type: ${project}\nName: ${name}\nEmail: ${email}`);
  window.location.href = `mailto:yikusasa@telkomsa.net?subject=${subject}&body=${body}`;
});
