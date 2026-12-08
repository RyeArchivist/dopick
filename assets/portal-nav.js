/* Close the native disclosure when navigating, clicking outside, or pressing Escape. */
(() => {
  const menu = document.querySelector('.portal-menu');
  if (!menu) return;
  const summary = menu.querySelector('summary');
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) menu.open = false;
  });
  document.addEventListener('click', (event) => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      summary.focus();
    }
  });
  const desktop = window.matchMedia('(min-width: 961px) and (hover: hover)');
  desktop.addEventListener('change', () => { menu.open = false; });
})();

/* Desktop contextual navigation. No layout reflow; keyboard and pointer support. */
(() => {
  const nav = document.querySelector('.portal-nav');
  if (!nav) return;
  const tabs = Array.from(nav.querySelectorAll('.portal-tab'));
  const desktop = window.matchMedia('(min-width: 961px) and (hover: hover)');
  let opened = null;
  function show(tab) {
    if (opened === tab) return;
    if (opened) opened.classList.remove('is-open');
    opened = tab;
    if (opened) opened.classList.add('is-open');
  }
  nav.classList.add('nav-ready');
  tabs.forEach(tab => {
    tab.addEventListener('pointerenter', () => { if (desktop.matches) show(tab); });
    tab.addEventListener('pointerleave', () => {
      if (opened === tab && !tab.contains(document.activeElement)) show(null);
    });
    tab.addEventListener('focusin', () => { if (desktop.matches) show(tab); });
    tab.addEventListener('focusout', event => {
      if (opened === tab && !tab.contains(event.relatedTarget) && !tab.matches(':hover')) show(null);
    });
    tab.querySelector('.portal-subnav').addEventListener('click', event => {
      if (event.target.closest('a')) show(null);
    });
  });
  nav.addEventListener('keydown', event => {
    if (event.key === 'Escape' && opened) {
      event.preventDefault();
      const tab = opened;
      tab.querySelector('.portal-tab-link').focus();
      show(null);
    }
  });
  document.addEventListener('pointerdown', event => {
    if (!nav.contains(event.target)) show(null);
  });
  desktop.addEventListener('change', () => show(null));
})();
