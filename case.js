// Case studies: a card opens its full case in a <dialog> on the same page; the link still works without script
// (the panel shows by :target). Esc, the close button and a click outside the panel close it.
const dialogs = [...document.querySelectorAll('dialog.case-dialog')];
let opener = null;

function open(id, from) {
  const d = document.getElementById(id);
  if (!d || d.open) return;
  opener = from || null;
  d.showModal();
  history.replaceState(null, '', `#${id}`);
}

document.querySelectorAll('a[data-case]').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  open(a.hash.slice(1), a);
}));

dialogs.forEach((d) => {
  d.querySelector('[data-close]')?.addEventListener('click', (e) => { e.preventDefault(); d.close(); });
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => {
    history.replaceState(null, '', location.pathname + location.search);
    opener?.focus();
  });
});

const fromHash = () => { if (location.hash.startsWith('#case-')) open(location.hash.slice(1)); };
window.addEventListener('hashchange', fromHash);
fromHash();
