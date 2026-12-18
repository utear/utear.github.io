(function () {
  const root = document.documentElement;
  const storageKey = 'glow-theme';
  let theme = 'light';
  try {
    theme = localStorage.getItem(storageKey) === 'dark' ? 'dark' : 'light';
  } catch (error) {}

  function paint() {
    root.dataset.theme = theme;
    const button = document.querySelector('.theme-toggle');
    if (!button) return;
    const darkIcon = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.7"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
    const lightIcon = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';
    button.innerHTML = theme === 'dark' ? darkIcon : lightIcon;
    button.setAttribute('aria-label', theme === 'dark' ? '切换到白天主题' : '切换到黑夜主题');
    button.title = button.getAttribute('aria-label');
  }

  function mount() {
    const header = document.querySelector('header');
    if (!header || header.querySelector('.theme-toggle')) return;
    const button = document.createElement('button');
    button.className = 'theme-toggle';
    button.type = 'button';
    button.addEventListener('click', function () {
      theme = theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(storageKey, theme); } catch (error) {}
      paint();
    });
    if (header.classList.contains('top')) {
      const actions = document.createElement('div');
      actions.className = 'header-actions';
      const settings = header.querySelector('#settings');
      if (settings) actions.appendChild(settings);
      actions.appendChild(button);
      header.appendChild(actions);
    } else {
      header.appendChild(button);
    }
    paint();
  }

  paint();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
