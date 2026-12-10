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

/* Preview only: a switcher between the three design directions on their home pages. */
document.addEventListener('DOMContentLoaded', function () {
  var page = location.pathname.split('/').pop() || 'index.html';
  var designs = [['A', 'index.html'], ['B', 'concept-b.html'], ['C', 'concept-c.html']];
  if (!designs.some(function (d) { return d[1] === page; })) return;
  var nav = document.createElement('nav');
  nav.className = 'design-switch';
  nav.setAttribute('aria-label', 'Design directions');
  nav.innerHTML = '<span>Design</span>' + designs.map(function (d) {
    return '<a href="' + d[1] + '"' + (d[1] === page ? ' aria-current="page"' : '') + '>' + d[0] + '</a>';
  }).join('');
  document.body.appendChild(nav);
});
