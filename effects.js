// Transitions and scroll animations. Turned off for visitors whose device asks for less motion.
{
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
if (!calm) root.classList.add('fx');

// ---- title: every letter gets its own piece of metal ----
window.metalTitle = text => {
  let i = 0;
  const e = c => c.replace(/[&<>"]/g, x => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]));
  return `<h1 class="metal" aria-label="${e(text)}">${text.split(' ').map(w =>
    `<span class="w" aria-hidden="true">${[...w].map(c => `<span class="l" data-c="${e(c)}" style="--i:${i++}">${e(c)}</span>`).join('')}</span>`).join(' ')}</h1>`;
};

// ---- things slide, wipe or pop in as they come on screen ----
const seen = new IntersectionObserver(list => {
  for (const x of list) if (x.isIntersecting) { x.target.classList.add('in'); seen.unobserve(x.target); }
}, { rootMargin: '0px 0px -7% 0px' });
const RULES = [
  ['.welcome h2', 'wipe'], ['.welcome p', 'up'], ['.head', 'left'], ['.wrap > h1', 'left'], ['.sec > h2', 'left'],
  ['.mtop .wrap > div:not(.ban)', 'up'], ['.sec > p', 'up'], ['.grid > .card', 'up'], ['.changes > div', 'up'],
  ['.steps > li', 'right'], ['.box', 'right'], ['.credits > li', 'right'], ['.shots > img', 'right'],
  ['.giveband .wrap > div', 'left'], ['.giveband .btn', 'pop']
];
window.enterPage = view => {
  if (calm) return;
  seen.disconnect();
  for (const [sel, kind] of RULES) {
    const row = new Map();                       // neighbours follow each other in
    for (const el of view.querySelectorAll(sel)) {
      const n = row.get(el.parentNode) || 0; row.set(el.parentNode, n + 1);
      el.dataset.r = kind; el.style.setProperty('--d', Math.min(n, 5) * 90 + 'ms');
      seen.observe(el);
    }
  }
};

// ---- sword-slash wipe between pages ----
const wipe = document.getElementById('wipe');
let swap = 0, end = 0;
window.changePage = show => {
  if (calm || document.hidden) return show();
  clearTimeout(swap); clearTimeout(end);
  wipe.classList.remove('go'); void wipe.offsetWidth; wipe.classList.add('go');
  swap = setTimeout(show, 370);                  // the screen is covered here
  end = setTimeout(() => wipe.classList.remove('go'), 800);
};

// ---- mouse: cards tilt, the home picture has depth ----
if (!calm && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  addEventListener('pointermove', e => {
    const stage = document.querySelector('.stage');
    if (stage) { stage.style.setProperty('--px', (e.clientX / innerWidth * 2 - 1).toFixed(3)); stage.style.setProperty('--py', (e.clientY / innerHeight * 2 - 1).toFixed(3)); }
    const c = e.target.closest?.('.card');
    if (!c) return;
    const b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height, k = b.width > 600 ? 4 : 11;
    c.style.setProperty('--ry', ((x - .5) * k).toFixed(2) + 'deg'); c.style.setProperty('--rx', ((.5 - y) * k).toFixed(2) + 'deg');
    c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
  }, { passive: true });
  document.addEventListener('pointerout', e => {
    const c = e.target.closest?.('.card');
    if (c && !c.contains(e.relatedTarget)) { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); }
  });
}

// ---- hit sparks where you click ----
const hit = document.getElementById('hits'), hx = hit.getContext('2d');
let bits = [], run = 0, prev = 0;
function step(now) {
  const dt = Math.min(.04, (now - prev) / 1000); prev = now;
  hx.clearRect(0, 0, hit.width, hit.height);
  bits = bits.filter(b => (b.life -= dt) > 0);
  hx.lineCap = 'round';
  for (const b of bits) {
    b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 900 * dt;
    const a = Math.min(1, b.life / .25);
    hx.strokeStyle = `rgba(${b.c},${a})`; hx.lineWidth = b.w;
    hx.beginPath(); hx.moveTo(b.x, b.y); hx.lineTo(b.x - b.vx * .035, b.y - b.vy * .035); hx.stroke();
  }
  if (bits.length) run = requestAnimationFrame(step);
  else { run = 0; hx.clearRect(0, 0, hit.width, hit.height); }
}
if (!calm) addEventListener('pointerdown', e => {
  if (e.target.closest?.('input,textarea,select,pre')) return;
  if (hit.width !== innerWidth || hit.height !== innerHeight) { hit.width = innerWidth; hit.height = innerHeight; }
  for (let i = 0; i < 16; i++) {
    const a = Math.random() * 6.283, v = 160 + Math.random() * 420;
    bits.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, w: 1.5 + Math.random() * 2.5, life: .3 + Math.random() * .3, c: i % 3 ? '255,214,120' : '255,246,214' });
  }
  if (!run) { prev = performance.now(); run = requestAnimationFrame(step); }
}, { passive: true });
}
