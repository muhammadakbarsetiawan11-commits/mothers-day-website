let busy = false;
const main = document.querySelector('main');
document.querySelectorAll('a[href$=".html"]').forEach(a => a.addEventListener('click', e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  if (busy) return;
  busy = true;
  if ('gift' in a.dataset) burst(40);
  setTimeout(() => location.href = a.href, move(main, true));
}));
addEventListener('pageshow', () => { busy = false; reset(main); move(main, false); });
