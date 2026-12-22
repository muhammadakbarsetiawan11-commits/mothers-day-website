setTimeout(() => document.querySelector('#loader').classList.add('done'), 700);
const audio = document.querySelector('#music'), play = document.querySelector('#play');
const store = { get: k => { try { return sessionStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} } };
audio.volume = +(store.get('vol') ?? .5); document.querySelector('#vol').value = audio.volume;
audio.currentTime = +(store.get('time') || 0);
const start = () => audio.play().catch(() => {});
audio.onplay = () => play.textContent = '⏸'; audio.onpause = () => play.textContent = '▶';
play.onclick = () => { store.set('on', audio.paused ? '1' : ''); audio.paused ? start() : audio.pause(); };
document.querySelector('#mute').onclick = e => { audio.muted = !audio.muted; e.target.textContent = audio.muted ? '🔇' : '🔊'; };
document.querySelector('#vol').oninput = e => { audio.volume = e.target.value; store.set('vol', e.target.value); };
if (store.get('on')) start();
addEventListener('pagehide', () => store.set('time', audio.currentTime));
const top_ = document.querySelector('#top');
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.querySelector('#progress').style.width = (max ? scrollY / max * 100 : 0) + '%';
  top_.classList.toggle('show', scrollY > 300);
}, { passive: true });
top_.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
