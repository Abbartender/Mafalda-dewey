/* Pensar el Mundo · revista de Primer Grado 2026 */
const SECTIONS = [
  { title: 'Animarnos a preguntar', short: 'Preguntar', color: '#D7262B', doodle: 'question', kids: [
    ['leon', 'León', '¿Alguna vez se preguntaron por qué los grandes siempre tienen respuestas?'],
    ['lolo', 'Lorenzo', '¿Y si los chicos y chicas también podemos hacernos preguntas importantes?'],
    ['fede', 'Federica', '¿Hace falta saber todas las respuestas para empezar a pensar?'],
    ['emilia', 'Emilia', '¿Aprender es solamente saber cosas o también animarse a preguntar?'] ] },
  { title: 'Descubrir el mundo: Ciencias', short: 'Ciencias', color: '#3B9A4A', doodle: 'plant', kids: [
    ['mateo', 'Mateo', '¿Cómo puede una semilla tan pequeña convertirse en una planta?'],
    ['pauli', 'Paulina', '¿Qué necesitan los seres vivos para crecer y desarrollarse?'],
    ['elian', 'Elian', '¿Todos los animales deberían vivir en el mismo lugar?'],
    ['bruno_e', 'Bruno Gael', '¿Qué pasaría si los seres humanos dejáramos de cuidar la naturaleza?'],
    ['bruno_f', 'Bruno', '¿Podemos descubrir cosas nuevas simplemente observando lo que nos rodea?'] ] },
  { title: 'Las palabras y las historias', short: 'Lengua', color: '#2F6FB5', doodle: 'book', kids: [
    ['beni', 'Benicio', '¿Las palabras sirven solamente para decir lo que pensamos?'],
    ['jaz', 'Jazmín', '¿Una historia puede cambiar cuando la contamos desde otro lugar?'],
    ['pia', 'Pia', '¿Qué pasaría si nadie pudiera leer ni escribir?'],
    ['fausti', 'Faustina', '¿Podemos viajar a otros mundos sin salir de un libro?'],
    ['anastasia', 'Anastasia', '¿Por qué cada persona puede imaginar una historia de una manera diferente?'] ] },
  { title: 'Los números también cuentan historias', short: 'Matemática', color: '#E8892B', doodle: 'numbers', kids: [
    ['juli', 'Julia', '¿Para qué sirven los números si no estamos en la escuela?'],
    ['jose', 'Josefina', '¿Un mismo problema puede tener diferentes maneras de resolverse?'],
    ['regina', 'Regina', '¿Equivocarnos significa que no sabemos o que todavía estamos aprendiendo?'],
    ['alfon', 'Alfonso', '¿Dónde encontramos matemática en nuestra vida cotidiana?'] ],
    after: '¡Cuántas cosas descubrimos! Pero ¿de qué sirve aprender si no usamos lo que sabemos para comprender y mejorar el mundo?' },
  { title: 'Vivir con otros/as', short: 'Convivencia', color: '#C2408A', doodle: 'hearts', kids: [
    ['noa', 'Noa', '¿Todas las familias son iguales?'],
    ['joaco', 'Joaquín', '¿Ser diferentes significa que somos menos importantes?'],
    ['luchi', 'Luciano', '¿Qué podemos aprender de alguien que piensa diferente?'],
    ['lucca', 'Lucca', '¿Por qué es importante escuchar y respetar las ideas de los y las demás?'],
    ['ana', 'Ana', '¿Cómo podemos construir un mundo donde todas las personas tengan las mismas oportunidades?'] ] },
  { title: 'La gran pregunta: ¿qué mundo queremos?', short: '¿Qué mundo queremos?', color: '#7A4FB0', doodle: 'globe', kids: [
    ['tomas', 'Tomás', '¿Por qué hay personas que no tienen las mismas oportunidades?'],
    ['theo', 'Theo', '¿Qué podemos hacer para ayudar a quienes nos necesitan?'],
    ['nacho', 'Ignacio', '¿Y si cambiar el mundo empezara por cambiar nuestras propias acciones?'] ] },
  { title: 'Seguimos pensando', short: 'Cierre', color: '#2F6FB5', doodle: 'question', kids: [
    ['lisa', 'Lisa', '¿Y si crecer no significara dejar de preguntar, sino tener cada vez más preguntas para descubrir?'] ],
    after: 'Creo que este año aprendimos algo muy importante: pensar, preguntar, escuchar y descubrir también son formas de cambiar el mundo.' },
];
const INTRO = '¡Un momento! ¿Y si en lugar de buscar todas las respuestas empezamos por hacernos buenas preguntas?';
const FINAL = '¡No se trata solamente de aprender a responder, sino también de animarnos a preguntar!';
const ALL = SECTIONS.flatMap(s => s.kids.map(k => ({ id: k[0], name: k[1], color: s.color })));

/* ---------- tiny seeded random + hand-drawn helpers ---------- */
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function wob(pts, j, r, closed = true) {
  const p = pts.map(([x, y]) => [x + (r() * 2 - 1) * j, y + (r() * 2 - 1) * j]);
  return 'M' + p.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' L') + (closed ? ' Z' : '');
}
function wrect(x, y, w, h, j, r) {
  const n = 8, p = [];
  for (let i = 0; i < n; i++) p.push([x + w * i / n, y]);
  for (let i = 0; i < n; i++) p.push([x + w, y + h * i / n]);
  for (let i = 0; i < n; i++) p.push([x + w - w * i / n, y + h]);
  for (let i = 0; i < n; i++) p.push([x, y + h - h * i / n]);
  return wob(p, j, r);
}
function skyline(seed) {
  const r = rng(seed); let s = '', x = -10; const base = 300;
  while (x < 610) {
    const w = 50 + r() * 60, h = 90 + r() * 170;
    s += `<path d="${wrect(x, base - h, w, h, 1.4, r)}" fill="#EFE6CB" stroke="#2a2a2a" stroke-width="2.2" stroke-linejoin="round"/>`;
    for (let wy = base - h + 14; wy < base - 18; wy += 26)
      for (let wx = x + 9; wx < x + w - 18; wx += 21)
        if (r() < .8) s += `<path d="${wrect(wx, wy, 11, 14, .7, r)}" fill="${r() < .7 ? '#CFE3EE' : '#F4D58D'}" stroke="#2a2a2a" stroke-width="1.4"/>`;
    if (r() < .35) { const cx = x + w / 2; s += `<path d="M${cx} ${base - h} V${base - h - 24} M${cx - 10} ${base - h - 17} H${cx + 10}" stroke="#2a2a2a" stroke-width="2.2"/>`; }
    x += w + r() * 8 - 3;
  }
  const c = (cx, cy, k) => `<path transform="translate(${cx},${cy}) scale(${k})" d="M-60 14 Q-64 -12 -37 -14 Q-30 -40 -3 -33 Q14 -50 37 -30 Q67 -33 63 -7 Q80 10 57 19 Z" fill="#FFFDF5" stroke="#2a2a2a" stroke-width="2.6"/>`;
  return `<svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMax slice"><g opacity=".6">${s}</g>${c(70 + r() * 80, 70 + r() * 30, .7)}${c(420 + r() * 120, 40 + r() * 30, .55)}</svg>`;
}
function doodle(kind, ac) {
  const st = 'stroke="#1d1d1d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"';
  const T = (x, y, fs, c, rot, t) => `<text x="${x}" y="${y}" font-family="Gochi Hand" font-size="${fs}" fill="${c}" stroke-width="2.5" transform="rotate(${rot} ${x} ${y})">${t}</text>`;
  let g = '';
  if (kind === 'globe') g = `<ellipse cx="0" cy="-10" rx="62" ry="62" fill="#8EC5E8"/><path d="M-40 -40 Q-20 -55 -5 -40 Q5 -20 -15 -10 Q-35 0 -30 20 Q-45 5 -48 -15 Z" fill="#7DBB5E"/><path d="M15 -58 Q40 -50 45 -25 Q30 -20 20 -5 Q35 15 20 35 Q5 20 10 0 Q0 -20 15 -58Z" fill="#7DBB5E"/><path d="M-75 -20 A80 80 0 0 1 60 -70" fill="none" stroke-width="5"/><path d="M0 52 V80 M-35 84 H35" fill="none" stroke-width="7"/>`;
  else if (kind === 'question') g = T(-50, 60, 190, ac, -8, '?') + T(30, 0, 110, '#F4D58D', 18, '?');
  else if (kind === 'plant') { g = `<path d="M-45 30 H45 L35 90 H-35 Z" fill="#C9744A"/><path d="M0 30 Q-5 -10 0 -50" fill="none"/><path d="M0 -10 Q-50 -20 -55 -65 Q-10 -60 0 -10Z" fill="#7DBB5E"/><path d="M0 -30 Q45 -40 55 -85 Q10 -80 0 -30Z" fill="#7DBB5E"/><circle cx="60" cy="-75" r="0"/>`; }
  else if (kind === 'book') g = `<path d="M-90 -20 Q-45 -40 0 -18 V70 Q-45 50 -90 70 Z" fill="#FFFDF5"/><path d="M90 -20 Q45 -40 0 -18 V70 Q45 50 90 70 Z" fill="#FFFDF5"/><path d="M-75 0 Q-45 -12 -15 2 M-75 20 Q-45 8 -15 22 M15 2 Q45 -12 75 0 M15 22 Q45 8 75 20" fill="none" stroke-width="3"/>` + T(-60, -45, 64, ac, -8, 'A') + T(30, -55, 58, '#D7262B', 10, 'b');
  else if (kind === 'numbers') g = T(-85, 10, 110, ac, -10, '1') + T(-20, -20, 100, '#2F6FB5', 8, '2') + T(45, 20, 110, '#3B9A4A', -6, '3') + T(-55, 90, 80, '#D7262B', 0, '+') + T(25, 90, 80, '#7A4FB0', 0, '=');
  else if (kind === 'hearts') [[0, 20, 1, '#D7262B'], [70, -40, .6, ac], [-70, -35, .5, '#E8892B']].forEach(([x, y, k, c]) =>
    g += `<path transform="translate(${x},${y}) scale(${k})" d="M0 40 C-70 -10 -45 -70 0 -35 C45 -70 70 -10 0 40Z" fill="${c}"/>`);
  else if (kind === 'star') g = `<path d="${starPath()}" fill="#F4C842"/>`;
  return `<svg viewBox="-100 -100 200 200" overflow="visible"><g ${st}>${g}</g></svg>`;
}
function starPath() { let p = []; for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, R = i % 2 ? 72 : 96; p.push((Math.cos(a) * R).toFixed(1) + ' ' + (Math.sin(a) * R).toFixed(1)); } return 'M' + p.join(' L') + 'Z'; }
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const fsFor = q => q.length < 45 ? 8.2 : q.length < 65 ? 7.2 : q.length < 85 ? 6.5 : q.length < 105 ? 6 : 5.6;

/* ---------- page builders (each returns inner HTML of .pg) ---------- */
const P = [];   // {cls, html, hard}
const scene = (seed, inner, ac, extra = '') => `<div class="sky">${skyline(seed)}<div class="ground"></div></div>${inner}<div class="frame"></div>${extra}`;

function kidPage(k, sec, i, label, opts = {}) {
  const [id, name, q] = k; const r = rng(i * 97 + 3);
  const shift = (r() * 2 - 1) * 9;                     // kid a bit off-center
  const tx = 50 + shift * 0.9;
  const ac = opts.color || sec.color;
  const inner = `
    <div class="run" style="--ac:${ac}">${esc(label)}</div>
    <div class="bub" style="--ac:${ac};--tx:${tx}%;--tip:${shift > 0 ? 62 : 38}%;font-size:${opts.fs || fsFor(q)}cqw">
      <span class="who">${esc(name)}</span><span class="q">${esc(q)}</span></div>
    <img class="kid${q.length > 95 ? ' sm' : ''}" src="img/${id}.webp" alt="${esc(name)}" style="left:${50 + shift}%" loading="lazy">
    ${opts.doodle ? `<div class="doodle" style="right:6cqw;bottom:9cqh;width:22cqw;height:22cqw">${doodle(opts.doodle, ac)}</div>` : ''}`;
  P.push({ cls: '', html: scene(i * 13 + 7, inner, ac) });
}

function cover() {
  const crowd = ['leon', 'fede', 'mateo', 'jaz', 'beni', 'noa', 'theo', 'lisa', 'alfon', 'ana', 'tomas']
    .map((id, i) => `<img src="img/${id}.webp" alt="" style="left:${i * 9.6 - 2}%;z-index:${i % 2 ? 1 : 2}">`).join('');
  P.push({ hard: true, cls: 'cover', html: `
    <div class="dots"></div>
    <div class="mast"><span class="flow a">MAFALDA:</span><span class="flow b">PENSAR EL MUNDO</span></div>
    <div class="issue"><span>N° 1</span><span>Primer Grado</span><span>2026</span></div>
    <img class="hero" src="img/jose.webp" alt="Josefina">
    <div class="globe">${doodle('globe')}</div>
    <div class="star">${doodle('star')}<span>¡27 preguntas para cambiar el mundo!</span></div>
    <div class="crowd">${crowd}</div>` });
}
function introPage() {
  kidPage(['jose', 'Josefina · Mafalda', INTRO], { color: '#D7262B' }, 1, 'Para empezar…', { doodle: 'globe', fs: 7 });
}
function tocPage(map) {
  const rows = SECTIONS.map((s, i) => `<div class="row" style="--ac:${s.color}"><i>${i + 1}</i><span>${esc(s.short)}</span><b>${map[i]}</b></div>`).join('');
  P.push({ cls: 'textpage', html: `<div class="title">En este <em>número</em></div><div class="toc">${rows}</div>
    <div class="note">Cada chico y cada chica de Primer Grado nos deja una pregunta para seguir pensando.</div>` });
}
function opener(s, n) {
  P.push({ cls: 'opener', html: `<div class="dots"></div><div class="panel" style="--ac:${s.color}">
    <div class="num" style="--ac:${s.color}">${n}</div><div class="kicker">CAPÍTULO</div>
    <h2>${esc(s.title)}</h2>
    <div class="doodle">${doodle(s.doodle, s.color)}</div>
    <div class="names"><b>PREGUNTAN</b>${s.kids.map(k => esc(k[1])).join(' · ')}</div></div>`, style: `--ac:${s.color}` });
}
function togetherPage() {
  const rows = [ALL.slice(0, 9), ALL.slice(9, 18), ALL.slice(18)];
  let imgs = '';
  rows.forEach((row, ri) => row.forEach((k, i) => {
    const left = (i + .5) / row.length * 100;
    imgs += `<img src="img/${k.id}.webp" alt="${esc(k.name)}" style="left:${left}%;bottom:${(2 - ri) * 15}cqh;transform:translateX(-50%);z-index:${ri}">`;
  }));
  P.push({ cls: '', html: scene(999, `<div class="bigq"><span class="who">TODOS JUNTOS</span>${esc(FINAL)}</div><div class="crowd27">${imgs}</div>`, '#D7262B') });
}
function castPage() {
  const cards = ALL.map(k => `<div style="--ac:${k.color}"><img src="img/${k.id}.webp" alt="" loading="lazy"><span>${esc(k.name)}</span></div>`).join('');
  P.push({ cls: 'textpage', html: `<div class="title">Los que <em>preguntan</em></div><div class="cast">${cards}</div>` });
}
function backCover() {
  P.push({ hard: true, cls: 'back', html: `<div class="end">…y seguimos preguntando.</div><div class="globe">${doodle('globe')}</div><div class="small">Primer Grado · 2026</div>` });
}

/* ---------- assemble ---------- */
function build() {
  cover();
  introPage();
  const tocIndex = P.length; P.push(null);           // placeholder, filled once page numbers are known
  const map = [];
  let seed = 10;
  SECTIONS.forEach((s, si) => {
    map.push(P.length + 1);
    opener(s, si + 1);
    s.kids.forEach(k => kidPage(k, s, seed++, `${si + 1} · ${s.short}`));
    if (s.after) kidPage(['jose', 'Josefina · Mafalda', s.after], s, seed++, `${si + 1} · ${s.short}`, { color: '#D7262B', doodle: 'globe' });
  });
  togetherPage();
  castPage();
  const save = P.splice(tocIndex, 1); tocPage(map); const toc = P.pop(); P.splice(tocIndex, 0, toc);
  if (P.length % 2 === 0) P.push({ cls: 'textpage', html: `<div class="title" style="top:40cqh">Notas para<br><em>seguir pensando</em></div>` });
  backCover();

  const book = document.getElementById('book');
  P.forEach((p, i) => {
    const d = document.createElement('div');
    d.className = 'page'; d.dataset.density = p.hard ? 'hard' : 'soft';
    const side = i === 0 || p.hard ? '' : (i % 2 ? 'spine-r' : 'spine-l');
    d.innerHTML = `<div class="pg ${p.cls} ${side}" style="${p.style || ''}">${p.html}${!p.hard ? `<div class="folio">${i + 1}</div>` : ''}<div class="grain"></div></div>`;
    book.appendChild(d);
  });
}
build();

/* ---------- flip ---------- */
const flip = new St.PageFlip(document.getElementById('book'), {
  width: 600, height: 850, size: 'stretch', minWidth: 260, maxWidth: 1200, minHeight: 368, maxHeight: 1700,
  showCover: true, maxShadowOpacity: .55, mobileScrollSupport: false, usePortrait: true, flippingTime: 900, drawShadow: true,
});
flip.loadFromHTML(document.querySelectorAll('#book .page'));
const total = P.length, counter = document.getElementById('counter'), hint = document.getElementById('hint');
function label(i) {
  if (i === 0) return 'Tapa';
  if (i === total - 1) return 'Contratapa';
  const portrait = flip.getOrientation() === 'portrait';
  return portrait || i + 1 >= total - 1 ? `Página ${i + 1} de ${total}` : `Páginas ${i + 1}–${i + 2} de ${total}`;
}
flip.on('flip', e => { counter.textContent = label(e.data); hint.classList.add('gone'); });
flip.on('changeOrientation', () => counter.textContent = label(flip.getCurrentPageIndex()));
document.getElementById('prev').onclick = () => flip.flipPrev();
document.getElementById('next').onclick = () => flip.flipNext();
document.addEventListener('keydown', e => { if (e.key === 'ArrowRight') flip.flipNext(); if (e.key === 'ArrowLeft') flip.flipPrev(); });
const fsBtn = document.getElementById('fs');
if (!document.fullscreenEnabled) fsBtn.hidden = true;
fsBtn.onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
setTimeout(() => hint.classList.add('gone'), 7000);
