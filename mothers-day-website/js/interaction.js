const $ = s => document.querySelector(s);
document.addEventListener('click', e => {
  const b = e.target.closest('.btn');
  if (b) { const r = b.getBoundingClientRect(), s = document.createElement('span');
    s.className = 'ripple'; s.style.left = e.clientX - r.left + 'px'; s.style.top = e.clientY - r.top + 'px';
    b.append(s); setTimeout(() => s.remove(), 600); }
  const love = e.target.closest('[data-love], #love');
  if (love) { const big = love.dataset.love === 'big'; burst(big ? 70 : 20);
    if (big) $('#msg').textContent = 'Mama, sayangku lebih besar daripada yang bisa diungkapkan kata-kata! ❤️'; }
});
if ($('#env')) {
  const set = open => { $('#env').classList.toggle('open', open); $('#paper').hidden = !open;
    if (open) $('#paper').querySelectorAll('.reveal').forEach(p => p.classList.add('in')); };
  $('#open').onclick = () => set(true);
  $('#close').onclick = () => set(false);
  $('#again').onclick = () => { set(false); setTimeout(() => { set(true); $('#paper').scrollIntoView({ behavior: 'smooth' }); }, 500); };
}
const shots = [...document.querySelectorAll('figure img')];
let cur = 0;
const show = i => { cur = (i + shots.length) % shots.length; const b = $('#box'), im = shots[cur];
  b.querySelector('img').src = im.src; b.querySelector('img').alt = im.alt;
  b.querySelector('p').textContent = im.alt + '  ·  ' + (cur + 1) + '/' + shots.length; };
if ($('#box')) {
  shots.forEach((im, i) => im.closest('button').onclick = () => { show(i); $('#box').showModal(); });
  $('#tutup').onclick = () => $('#box').close();
  document.querySelectorAll('#box [data-d]').forEach(b => b.onclick = () => show(cur + +b.dataset.d));
  addEventListener('keydown', e => { if ($('#box').open && e.key === 'ArrowRight') show(cur + 1); if ($('#box').open && e.key === 'ArrowLeft') show(cur - 1); });
}
