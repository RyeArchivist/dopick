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

/* A stable desktop menu layer: no close/reopen between adjacent tabs. */
(() => {
  const nav = document.querySelector('.portal-nav');
  if (!nav) return;
  const tabs = [...nav.querySelectorAll('.portal-tab')];
  const desktop = window.matchMedia('(min-width: 961px) and (hover: hover)');
  let opened = null;
  let keyboard = false;
  function show(tab) {
    if (opened === tab) return;
    if (opened) opened.classList.remove('is-open');
    opened = tab;
    if (tab) {
      nav.style.setProperty('--hover-panel', getComputedStyle(tab).getPropertyValue('--tab-panel').trim());
      tab.classList.add('is-open');
      nav.classList.add('has-subnav');
    } else {
      nav.classList.remove('has-subnav');
    }
  }
  nav.classList.add('nav-ready');
  tabs.forEach(tab => {
    tab.addEventListener('pointerenter', () => {
      if (!desktop.matches) return;
      keyboard = false;
      show(tab);
    });
    tab.addEventListener('focusin', event => {
      if (!desktop.matches) return;
      if (event.target.matches(':focus-visible')) keyboard = true;
      show(tab);
    });
    tab.querySelector('.portal-subnav').addEventListener('click', event => {
      if (event.target.closest('a')) { keyboard = false; show(null); }
    });
  });
  nav.addEventListener('pointerleave', () => {
    if (!keyboard || !nav.contains(document.activeElement)) show(null);
  });
  nav.addEventListener('focusout', event => {
    if (!nav.contains(event.relatedTarget)) {
      keyboard = false;
      if (!nav.matches(':hover')) show(null);
    }
  });
  nav.addEventListener('keydown', event => {
    keyboard = true;
    if (event.key === 'Escape' && opened) {
      event.preventDefault();
      const tab = opened;
      tab.querySelector('.portal-tab-link').focus();
      show(null);
    }
  });
  document.addEventListener('pointerdown', event => {
    keyboard = false;
    if (!nav.contains(event.target)) show(null);
  });
  desktop.addEventListener('change', () => { keyboard = false; show(null); });
})();
