(() => {
  const input = document.getElementById('search-input');
  const search = document.getElementById('search-trigger');
  const cancel = document.getElementById('search-cancel');
  const menu = document.getElementById('sidebar-trigger');
  const mask = document.getElementById('mask');
  const closeMenu = document.querySelector('.menu-close');
  const main = document.getElementById('main-wrapper');

  // Chirpy handles the drawer and its backdrop. Move focus with it.
  menu.addEventListener('click', () => {
    if (!document.body.hasAttribute('sidebar-display')) return;
    menu.setAttribute('aria-expanded', 'true');
    main.inert = true;
    closeMenu.focus();
  });
  closeMenu.addEventListener('click', () => mask.click());
  mask.addEventListener('click', () => {
    main.inert = false;
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  });
  matchMedia('(min-width: 481px)').addEventListener('change', () => {
    if (main.inert) mask.click();
  });

  cancel.addEventListener('click', () => {
    input.value = '';
    search.focus();
  });

  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
    if (main.inert) {
      if (event.key === 'Escape') mask.click();
      return;
    }

    if (event.key === 'Escape') {
      if (cancel.offsetWidth) {
        cancel.click();
      } else if (input.value || document.activeElement === input) {
        input.value = '';
        input.dispatchEvent(new Event('input'));
        input.blur();
      }
    }

    if (event.key === '/' && !event.target.matches('input, textarea, select, [contenteditable]')) {
      event.preventDefault();
      if (!input.offsetWidth) search.click();
      input.focus();
    }
  });
})();
