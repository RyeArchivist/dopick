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
  const desktop = window.matchMedia('(min-width: 961px)');
  desktop.addEventListener('change', () => { menu.open = false; });
})();
