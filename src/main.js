import { API, proyectos, servicios } from './datos.js';
import { intro } from './intro.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const guarda = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const sis = matchMedia('(prefers-reduced-motion: reduce)').matches;
let mueve = guarda('om-mov') ? guarda('om-mov') === '1' : !sis;
const raiz = document.documentElement;
raiz.classList.toggle('quieto', !mueve);

// ---------- contenido
$('#anillo').innerHTML = proyectos.map((p, i) => `<div style="--i:${i};--n:${proyectos.length}"><img src="/img/${p.id}-m.webp" width="380" height="791" alt=""><img src="/img/iphone-atras.webp" width="380" height="791" alt=""></div>`).join('');
$('#lista-serv').innerHTML = servicios.map(([t, d]) => `<li><div><h3>${t}</h3><p>${d}</p></div></li>`).join('');
$('#ops').innerHTML = ['Página web', 'Tienda', 'Sistema', 'Otra cosa'].map((o, i) => `<label><input type="radio" name="servicio" value="${o}" ${i ? '' : 'checked'}><span>${o}</span></label>`).join('');
const cora = 'M12 20.6C5.2 15.6 2.5 12.3 2.5 8.6 2.5 5.7 4.7 3.6 7.4 3.6c1.9 0 3.6 1 4.6 2.7 1-1.7 2.7-2.7 4.6-2.7 2.7 0 4.9 2.1 4.9 5 0 3.7-2.7 7-9.5 12Z';
$('#grid').innerHTML = proyectos.map(p => `<li data-c="${p.c.join('|')}" data-q="${(p.n + ' ' + p.t + ' ' + p.c.join(' ') + ' ' + p.d).toLowerCase()}"><div class="disp">${p.u ? `<a class="foto" href="${p.u}" target="_blank" rel="noopener" aria-label="Abrir ${p.n}">` : '<div class="foto">'}<img src="/img/${p.id}.webp" width="1280" height="800" loading="lazy" alt="Pantalla de ${p.n}">${p.u ? '</a>' : '</div>'}<img class="fon" src="/img/${p.id}-m.webp" width="380" height="791" loading="lazy" alt="${p.n} en iPhone"></div><div class="pie"><div><h3>${p.n}</h3><p class="tipo">${p.t}</p><p>${p.d}</p></div>
<button class="cor" data-id="${p.id}" aria-pressed="false" aria-label="Me gusta ${p.n}"><svg viewBox="0 0 24 24" aria-hidden="true"><clipPath id="c-${p.id}"><path d="${cora}"/></clipPath><g clip-path="url(#c-${p.id})"><path class="liq" d="M-24 4q3-2.4 6 0t6 0 6 0 6 0 6 0 6 0 6 0 6 0V30H-24Z"/></g><path class="bor" d="${cora}"/></svg><span></span></button></div></li>`).join('');

// ---------- esqueleto que revela
const vis = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; vis.unobserve(e.target);
  const im = $('img', e.target); im.loading = 'eager'; (im.complete ? Promise.resolve() : im.decode().catch(() => {})).then(() => e.target.parentNode.classList.add('lista')); }), { rootMargin: '0px 0px -8% 0px' });
$$('.foto').forEach(f => vis.observe(f));

// ---------- pestaña deslizante + búsqueda
const cats = ['Todos', 'Páginas', 'Tiendas', 'Sistemas'], tabs = $('#tabs'), pild = $('.pild'); let cat = 'Todos';
cats.forEach(c => tabs.insertAdjacentHTML('beforeend', `<button aria-pressed="${c === cat}">${c}</button>`));
const mide = () => { const b = $('[aria-pressed=true]', tabs); pild.style.cssText = `width:${b.offsetWidth}px;transform:translateX(${b.offsetLeft}px)`; };
const filtra = () => { const q = $('#q').value.trim().toLowerCase(); let n = 0;
  const hacer = () => { $$('#grid>li').forEach(l => { const s = (cat === 'Todos' || l.dataset.c.split('|').includes(cat)) && l.dataset.q.includes(q); l.hidden = !s; n += s; }); $('#vacio').hidden = n > 0; };
  mueve && document.startViewTransition ? document.startViewTransition(hacer) : hacer(); };
tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; cat = b.textContent; $$('button', tabs).forEach(x => x.setAttribute('aria-pressed', x === b)); mide(); filtra(); });
document.fonts.ready.then(mide); addEventListener('resize', mide);
const bus = $('#busca'), q = $('#q'), bb = $('button', bus);
const abre = s => { bus.classList.toggle('on', s); bb.setAttribute('aria-expanded', s); bb.setAttribute('aria-label', s ? 'Cerrar búsqueda' : 'Abrir búsqueda'); q.tabIndex = s ? 0 : -1; if (s) q.focus(); else if (q.value) { q.value = ''; filtra(); } };
bb.onclick = () => abre(!bus.classList.contains('on')); q.oninput = filtra; q.onkeydown = e => { if (e.key === 'Escape') { abre(false); bb.focus(); } };

// ---------- menú desde el botón
const menu = $('#menu'), mb = $('.menu-btn'), ml = $('#menu-lista');
const am = s => { menu.classList.toggle('on', s); mb.setAttribute('aria-expanded', s); $('.t', mb).textContent = s ? 'Cerrar' : 'Menú'; ml.inert = !s; };
mb.onclick = () => am(!menu.classList.contains('on'));
ml.addEventListener('click', e => e.target.closest('a') && am(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('on')) { am(false); mb.focus(); } });
document.addEventListener('pointerdown', e => !menu.contains(e.target) && am(false));

// ---------- interruptor elástico
const mov = $('#mov'); mov.checked = mueve;
mov.onchange = () => { mueve = mov.checked; guarda('om-mov', mueve ? '1' : '0'); raiz.classList.toggle('quieto', !mueve); if (mueve) requestAnimationFrame(cuadro); };

// ---------- botón magnético
if (matchMedia('(hover:hover)').matches) $$('.iman').forEach(b => {
  b.onpointermove = e => { if (!mueve) return; const r = b.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; b.style.transform = `translate(${x * .22}px,${y * .35}px)`; b.firstElementChild.style.transform = `translate(${x * .1}px,${y * .15}px)`; };
  b.onpointerleave = () => { b.style.transform = b.firstElementChild.style.transform = ''; };
});

// ---------- vidrio: el brillo sigue al puntero
$$('.vidrio').forEach(v => v.addEventListener('pointermove', e => { const r = v.getBoundingClientRect(); v.style.setProperty('--mx', e.clientX - r.left + 'px'); v.style.setProperty('--my', e.clientY - r.top + 'px'); }));

// ---------- palabras que se encienden
const pal = $('#palabras'); pal.innerHTML = pal.textContent.split(' ').map(w => `<span>${w}</span>`).join(' '); const ws = $$('span', pal);

// ---------- servicios colgados
const tira = $('#tira'), cu = $('.cuerda'), lis = $$('li', tira);
const cuerda = () => { const W = $('#lista-serv').scrollWidth; cu.setAttribute('width', W); cu.setAttribute('height', 110);
  const pts = lis.map(l => [l.offsetLeft + l.offsetWidth / 2, l.offsetTop]); let d = `M-40 -10Q${pts[0][0] / 2} 60 ${pts[0]}`;
  pts.slice(1).forEach((p, i) => { const a = pts[i]; d += `Q${(a[0] + p[0]) / 2} ${Math.max(a[1], p[1]) + 46} ${p}`; }); const u = pts.at(-1); d += `Q${(u[0] + W) / 2} 60 ${W + 40} -10`; $('path', cu).setAttribute('d', d); };
document.fonts.ready.then(cuerda); addEventListener('resize', cuerda);
let ag = null; tira.onpointerdown = e => { if (e.pointerType === 'mouse') { ag = { x: e.clientX, s: tira.scrollLeft }; tira.setPointerCapture(e.pointerId); tira.classList.add('ag'); } };
tira.onpointermove = e => ag && (tira.scrollLeft = ag.s - (e.clientX - ag.x)); tira.onpointerup = tira.onpointercancel = () => { ag = null; tira.classList.remove('ag'); };

// ---------- bucle: anillo 3D e inclinación por velocidad
const an = $('#anillo'), hero = $('.hero'), grid = $('#grid');
let giro = 0, vg = .1, uy = scrollY, inc = 0, us = 0, bal = 0, px = 0, py = 0, ex = 0, ey = 0, corre = false, arr = null;
hero.addEventListener('pointermove', e => { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; if (arr !== null) { vg = (e.clientX - arr) * .09; giro += vg; arr = e.clientX; } });
hero.addEventListener('pointerdown', e => { if (!e.target.closest('a')) arr = e.clientX; }); ['pointerup', 'pointercancel'].forEach(t => addEventListener(t, () => arr = null));
const lim = (v, m) => Math.max(-m, Math.min(m, v));
function palabras() { const r = pal.getBoundingClientRect(), p = (innerHeight * .82 - r.top) / (r.height + innerHeight * .25); ws.forEach((w, i) => w.classList.toggle('on', p > i / ws.length)); }
function cuadro() {
  if (!mueve) { corre = false; an.style.transform = 'rotateX(-7deg) rotateY(14deg)'; grid.style.removeProperty('--inc'); tira.style.removeProperty('--bal'); return; }
  corre = true;
  const y = scrollY, v = y - uy; uy = y;
  if (y < innerHeight) { if (arr === null) { vg += (.1 + Math.abs(v) * .03 - vg) * .06; giro += vg; } ex += (px - ex) * .06; ey += (py - ey) * .06; an.style.transform = `rotateX(${-7 - ey * 10}deg) rotateY(${giro + ex * 14}deg)`; }
  inc += (lim(v * .09, 4) - inc) * .14; grid.style.setProperty('--inc', (Math.abs(inc) < .01 ? 0 : inc).toFixed(2) + 'deg');
  const s = tira.scrollLeft, vs = s - us; us = s; bal += (lim(vs * .5 + v * .06, 9) - bal) * .1; tira.style.setProperty('--bal', bal.toFixed(2) + 'deg');
  requestAnimationFrame(cuadro);
}
addEventListener('scroll', palabras, { passive: true }); palabras();

// ---------- corazón líquido
let mios = []; try { mios = JSON.parse(guarda('om-likes')) || []; } catch {}
const num = (id, n) => { $(`.cor[data-id="${id}"] span`).textContent = n > 0 ? n : ''; };
$$('.cor').forEach(b => { const id = b.dataset.id; b.setAttribute('aria-pressed', mios.includes(id));
  b.onclick = async () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on);
    mios = on ? [...mios, id] : mios.filter(x => x !== id); guarda('om-likes', JSON.stringify(mios));
    try { const r = await fetch(API + '/likes', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ proyecto: id, on }) }); if (r.ok) num(id, (await r.json()).n); } catch {} }; });
fetch(API + '/likes').then(r => r.json()).then(l => l.forEach(x => num(x.proyecto, x.n))).catch(() => {});

// ---------- formulario: botón a progreso y mantener para borrar
const f = $('#form'), env = $('#env'), est = $('#estado'), espera = ms => new Promise(r => setTimeout(r, ms));
const msj = { nombre: 'Escribí tu nombre.', contacto: 'Dejá un WhatsApp o un correo.', mensaje: 'Contame un poco de lo que necesitás.' };
f.oninput = e => { e.target.removeAttribute('aria-invalid'); est.textContent = ''; };
f.onsubmit = async e => { e.preventDefault(); if (env.dataset.e) return;
  const d = Object.fromEntries(new FormData(f)), mal = $$('input[required],textarea', f).filter(c => c.value.trim().length < c.minLength);
  mal.forEach(c => c.setAttribute('aria-invalid', 'true')); if (mal[0]) { mal[0].focus(); est.textContent = msj[mal[0].name]; return; }
  env.dataset.e = 'va'; est.textContent = 'Enviando…'; let st = 0;
  try { const [r] = await Promise.all([fetch(API + '/mensajes', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(d) }), espera(1100)]); st = r.status; } catch {}
  if (st === 201) { env.dataset.e = 'ok'; est.textContent = 'Mensaje recibido. Te respondo pronto.'; f.reset(); await espera(2600); }
  else est.textContent = st === 429 ? 'Ya enviaste varios mensajes. Probá de nuevo en una hora.' : 'No se pudo enviar. Revisá tu conexión y volvé a intentar.';
  delete env.dataset.e; };
const bo = $('#borrar'); let tm; const ini = e => { if (e.type === 'keydown' && (e.repeat || ![' ', 'Enter'].includes(e.key))) return; bo.classList.add('on'); clearTimeout(tm); tm = setTimeout(() => { f.reset(); $$('[aria-invalid]', f).forEach(c => c.removeAttribute('aria-invalid')); bo.classList.remove('on'); est.textContent = 'Formulario borrado.'; }, 1100); }, sue = () => { clearTimeout(tm); bo.classList.remove('on'); };
bo.addEventListener('pointerdown', ini); bo.addEventListener('keydown', ini); ['pointerup', 'pointerleave', 'pointercancel', 'keyup', 'blur'].forEach(t => bo.addEventListener(t, sue)); bo.oncontextmenu = e => e.preventDefault();

intro(!mueve).then(() => { document.body.classList.add('lista'); if (!corre) cuadro(); });
