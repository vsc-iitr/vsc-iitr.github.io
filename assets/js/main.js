// Vivekananda Student Circle · small progressive enhancements.
// The page is fully readable without this file.
(() => {
  const nav = document.querySelector('[data-nav]');
  const toggle = nav && nav.querySelector('.nav__toggle');
  const links = document.getElementById('nav-links');

  // Nav: border once the page scrolls
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Nav: mobile menu
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  links.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Reveal sections as they scroll into view
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  // "Self → Samaj → Rashtra": highlight the matching ring
  const circles = document.querySelector('[data-circles]');
  const stepList = document.querySelector('[data-steps]');
  if (circles && stepList) {
    const steps = stepList.querySelectorAll('[data-step]');
    const activate = (li) => {
      circles.dataset.active = li.dataset.step;
      steps.forEach((s) => s.classList.toggle('is-active', s === li));
    };
    steps.forEach((li) => {
      li.addEventListener('mouseenter', () => activate(li));
      li.addEventListener('click', () => activate(li));
    });
    stepList.addEventListener('mouseleave', () => {
      delete circles.dataset.active;
      steps.forEach((s) => s.classList.remove('is-active'));
    });
  }

  // Footer year
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
