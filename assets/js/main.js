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

  // Reveal blocks as they scroll into view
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

  // "This is for you if…" checklist. Nothing is stored or sent anywhere.
  const checks = document.querySelector('[data-checks]');
  if (checks) {
    const buttons = checks.querySelectorAll('button');
    const countEl = document.querySelector('[data-count]');
    const verdictEl = document.querySelector('[data-verdict]');
    const bars = document.querySelectorAll('.meter__bar i');
    const verdicts = [
      'Go on, be honest.',
      'Okay, we see you.',
      'Sounds like you’d fit right in.',
      'You’re basically one of us already.',
      'Seriously, come say hi.',
      'You should probably be running this.'
    ];
    const update = () => {
      const n = checks.querySelectorAll('[aria-pressed="true"]').length;
      countEl.textContent = n;
      verdictEl.textContent = verdicts[n];
      bars.forEach((b, i) => b.classList.toggle('on', i < n));
    };
    buttons.forEach((btn) => btn.addEventListener('click', () => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('aria-pressed') !== 'true'));
      update();
    }));
  }

  // Footer year
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
