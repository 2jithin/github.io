/* Progressive enhancement: the HTML is the source of readable portfolio content. */
(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  function setTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.textContent = dark ? 'Light mode' : 'Dark mode';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#101b2d' : '#f5f7fb');
  }
  if (themeButton) {
    let saved = 'light';
    try { saved = localStorage.getItem('portfolio-theme') || 'light'; } catch { /* Storage is optional. */ }
    setTheme(saved === 'dark');
    themeButton.hidden = false;
    themeButton.addEventListener('click', () => {
      setTheme(root.dataset.theme !== 'dark');
      try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch { /* Keep the current page usable. */ }
    });
  }

  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (menu && nav) {
    menu.hidden = false;
    root.classList.add('navigation-ready');
    menu.addEventListener('click', () => {
      const expanded = menu.getAttribute('aria-expanded') !== 'true';
      menu.setAttribute('aria-expanded', String(expanded));
      nav.classList.toggle('is-open', expanded);
    });
    nav.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        menu.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        menu.focus();
      }
    });
  }

  const filters = document.querySelector('.project-filters');
  if (filters) {
    const cards = [...document.querySelectorAll('[data-category]')];
    const status = document.querySelector('.filter-status');
    filters.hidden = false;
    status.hidden = false;
    function filter(button) {
      let count = 0;
      cards.forEach(card => {
        card.hidden = button.dataset.filter !== 'all' && !card.dataset.category.split(' ').includes(button.dataset.filter);
        if (!card.hidden) count++;
      });
      filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      status.textContent = `${count} ${count === 1 ? 'project' : 'projects'} · ${button.textContent}`;
    }
    filters.addEventListener('click', event => {
      const button = event.target.closest('button[data-filter]');
      if (button) filter(button);
    });
    filter(filters.querySelector('[data-filter="all"]'));
  }

  const printButton = document.querySelector('.print-button');
  if (printButton) {
    printButton.hidden = false;
    printButton.addEventListener('click', () => window.print());
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Content is never made invisible; reveals are a decorative entrance only.
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('entered-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.card, .timeline li').forEach(card => observer.observe(card));
  }
})();
