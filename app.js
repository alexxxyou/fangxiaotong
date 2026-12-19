(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const themeColor = document.getElementById('themeColor');
  const storageKey = 'fangxiaotong-theme';

  const readStoredTheme = () => {
    try {
      return localStorage.getItem(storageKey);
    } catch (_) {
      return null;
    }
  };

  const storeTheme = (theme) => {
    try {
      localStorage.setItem(storageKey, theme);
    } catch (_) {
      // 浏览器禁用本地存储时，主题仍可在当前页面内切换。
    }
  };

  const preferredTheme = () => {
    const stored = readStoredTheme();
    if (stored === 'light' || stored === 'dark') return stored;
    return window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  };

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    if (themeColor) {
      themeColor.setAttribute(
        'content',
        theme === 'dark' ? '#0b1716' : '#f4f8f7',
      );
    }
    if (toggle) {
      const next = theme === 'dark' ? '浅色' : '深色';
      toggle.setAttribute('aria-label', `切换到${next}主题`);
      toggle.setAttribute('title', `切换到${next}主题`);
    }
  };

  applyTheme(preferredTheme());

  if (toggle) {
    toggle.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      storeTheme(next);
    });
  }
})();
