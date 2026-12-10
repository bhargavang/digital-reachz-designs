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

/* Preview only: a thin strip above the menu bar to switch between design directions A, B and C.
   The class goes on <html> at once so the taller header is there from the first paint. */
(function () {
  var page = location.pathname.split('/').pop() || 'index.html';
  var designs = [['A', 'index.html'], ['B', 'concept-b.html'], ['C', 'concept-c.html']];
  if (!designs.some(function (d) { return d[1] === page; })) return;
  document.documentElement.classList.add('has-preview');
  document.addEventListener('DOMContentLoaded', function () {
    var header = document.querySelector('header.nav');
    if (!header) return;
    var bar = document.createElement('nav');
    bar.className = 'preview-bar';
    bar.setAttribute('aria-label', 'Design directions');
    bar.innerHTML = '<span>Design preview</span>' + designs.map(function (d) {
      return '<a href="' + d[1] + '" aria-label="Design ' + d[0] + '"' + (d[1] === page ? ' aria-current="page"' : '') + '>' + d[0] + '</a>';
    }).join('');
    header.insertBefore(bar, header.firstChild);
  });
})();
