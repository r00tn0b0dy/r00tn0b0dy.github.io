(() => {
  const mode = document.getElementById('mode-toggle');
  if (mode) {
    // Chirpy handles the switch itself, including system theme changes.
    const updateLabel = () => {
      const next = Theme.visualState === 'dark' ? 'light' : 'dark';
      mode.title = `Switch to ${next} theme`;
      mode.setAttribute('aria-label', mode.title);
    };
    updateLabel();
    mode.addEventListener('click', updateLabel);
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', updateLabel);
  }

  const input = document.getElementById('search-input');
  const search = document.getElementById('search-trigger');
  const cancel = document.getElementById('search-cancel');
  const results = document.getElementById('search-results');
  const status = document.getElementById('search-status');
  const shortcut = document.querySelector('#search kbd');
  if (/Mac|iPhone|iPad/.test(navigator.platform)) shortcut.textContent = '⌘ K';
  search.title = `Search posts (${shortcut.textContent})`;

  // Announce just the count or empty state, never the full result list.
  new MutationObserver(() => {
    const count = results.querySelectorAll('article').length;
    status.textContent = count
      ? `${count} ${count === 1 ? 'result' : 'results'}`
      : results.textContent.trim();
  }).observe(results, { childList: true });

  let returnTo;
  search.addEventListener('click', () => search.setAttribute('aria-expanded', 'true'));
  cancel.addEventListener('click', () => {
    input.value = '';
    search.setAttribute('aria-expanded', 'false');
    restoreFocus();
  });

  function restoreFocus() {
    const target = returnTo?.offsetWidth ? returnTo : (search.offsetWidth ? search : input);
    returnTo = null;
    target.focus();
  }

  // A focused inline search on Home becomes a compact search on small screens.
  if (search.closest('.post-toolbar')) {
    matchMedia('(max-width: 440px)').addEventListener('change', ({ matches }) => {
      if (matches && !cancel.offsetWidth && (input.value || document.activeElement === input)) {
        search.click();
        input.dispatchEvent(new Event('input'));
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.shiftKey || event.isComposing || event.defaultPrevented) return;
    if (event.ctrlKey || event.metaKey) {
      if (event.key.toLowerCase() !== 'k') return;
      event.preventDefault();
      if (document.activeElement !== input && document.activeElement !== document.body) {
        returnTo = document.activeElement;
      }
      if (!input.offsetWidth) search.click();
      input.focus();
      return;
    }

    if (event.key !== 'Escape') return;
    if (cancel.offsetWidth) {
      cancel.click();
    } else if (input.value || document.activeElement === input) {
      input.value = '';
      input.dispatchEvent(new Event('input'));
      restoreFocus();
    }
  });
})();
