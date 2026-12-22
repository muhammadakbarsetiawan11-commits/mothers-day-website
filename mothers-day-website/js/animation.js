const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
function particle(char, css, anim) {
  if (calm || document.querySelectorAll('.float').length > 80) return;
  const el = document.createElement('span');
  el.className = 'float'; el.textContent = char; el.style.cssText = css + ';animation:' + anim;
  el.setAttribute('aria-hidden', 'true'); el.onanimationend = () => el.remove();
  document.body.append(el);
}
function burst(n = 24, x = innerWidth / 2, y = innerHeight / 2) {
  for (let i = 0; i < n; i++) particle(['❤️','💖','🌹','✨'][i % 4],
    `left:${x}px;top:${y}px;--x:${(Math.random()-.5)*600}px;--y:${(Math.random()-.5)*600}px`, 'burst 1.6s ease-out forwards');
}
setInterval(() => {
  if (document.hidden) return;
  const up = Math.random() < .5;
  particle(up ? '💗' : ['🌸','🌹','✨'][Math.random()*3|0], `left:${Math.random()*95}vw;${up ? 'bottom' : 'top'}:-20px`, `${up ? 'rise' : 'fall'} ${7+Math.random()*5}s linear forwards`);
}, 2800);
const seen = new IntersectionObserver(list => list.filter(e => e.isIntersecting).forEach((e, i) => {
  setTimeout(() => e.target.classList.add('in'), i * 180); seen.unobserve(e.target);
}));
document.querySelectorAll('.reveal').forEach(el => seen.observe(el));
document.querySelectorAll('[data-type]').forEach(el => {
  if (calm) return;
  const chars = [...el.textContent]; let i = 0; el.setAttribute('aria-label', el.textContent); el.textContent = '';
  const t = setInterval(() => { el.textContent += chars[i++]; if (i >= chars.length) clearInterval(t); }, 90);
});
document.querySelectorAll('.tilt').forEach(el => {
  el.onpointermove = e => { if (calm) return; const r = el.getBoundingClientRect();
    el.style.transform = `perspective(700px) rotateY(${((e.clientX-r.left)/r.width-.5)*10}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*10}deg)`; };
  el.onpointerleave = () => el.style.transform = '';
});

// Animasi masuk dan keluar: elemen bergerak berurutan
function move(root, out) {
  if (calm) return 0;
  const els = [...root.querySelectorAll('.hero, .card, h1, h2, p, .deco, .bigheart, #env, figure, .btn')];
  const hidden = { opacity: 0, transform: 'translateY(' + (out ? -30 : 40) + 'px) scale(.94)' };
  const shown = { opacity: 1, transform: 'none' };
  const time = out ? 350 : 650, gap = out ? 25 : 80;
  const anims = els.map((el, i) => el.animate(out ? [shown, hidden] : [hidden, shown],
    { duration: time, delay: Math.min(i, 12) * gap, easing: 'ease', fill: out ? 'forwards' : 'backwards' }));
  const total = time + Math.min(els.length, 12) * gap;
  if (out) setTimeout(() => anims.forEach(a => a.cancel()), total + 500);
  return total;
}
const reset = root => root.getAnimations({ subtree: true }).filter(a => !(a instanceof CSSAnimation) && !(a instanceof CSSTransition)).forEach(a => a.cancel());
