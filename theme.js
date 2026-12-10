/* Light and dark theme: follows the device until the visitor picks one with the switch in the menu, then remembers it. */
(function () {
  var key = 'dr-theme', root = document.documentElement, saved = null;
  try { saved = localStorage.getItem(key); } catch (e) { /* storage off */ }
  var theme = saved || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.theme = theme;
  function label() {
    document.querySelectorAll('.theme-toggle').forEach(function (b) {
      b.setAttribute('aria-pressed', String(theme === 'dark'));
      b.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    });
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('.theme-toggle')) return;
    theme = theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = theme;
    try { localStorage.setItem(key, theme); } catch (err) { /* storage off */ }
    label();
  });
  document.addEventListener('DOMContentLoaded', label);
})();
