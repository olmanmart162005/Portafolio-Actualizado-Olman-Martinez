// El logo original se revela con una máscara SVG: cada trazo "dibuja" una parte.
const T = [ // [trazo, grosor, inicio ms, duración ms]
  ['M500 412 440 459 500 506',52,150,380],['M584 412 644 459 584 506',52,300,380],['M574 380 512 535',44,520,300],
  ['M356 430V400Q356 314 442 314H640Q725 314 725 400V500Q725 586 640 586H442Q356 586 356 500V425',96,650,850],
  ['M788 630V400L760 285 946 500 1090 300 1122 285V630',128,1050,850],
  ['M745 276C900 190 1060 165 1150 185 1290 208 1318 300 1250 380 1190 460 1100 540 1015 578',96,1500,700],
  ['M306 492C235 560 245 640 400 636 550 632 700 590 825 550',92,1500,700],
  ['M395 742H1155',150,1950,650],['M265 850H1275',70,2250,650]];
export function intro(quieto) {
  const el = document.getElementById('intro'), body = document.body;
  return new Promise(fin => {
    let listo = false;
    const salir = () => { if (listo) return; listo = true;
      const a = el.querySelector('svg')?.getBoundingClientRect(), b = document.querySelector('.marca img').getBoundingClientRect();
      body.classList.remove('cargando'); fin();
      if (quieto || !a) return el.remove();
      // vuela hasta la barra: la zona "OM" del logo coincide con la marca
      const s = b.width / (a.width * 1070 / 1536), ox = a.left + a.width * 245 / 1536, oy = a.top + a.height * 160 / 1024;
      el.classList.add('sale'); const g = el.querySelector('svg');
      g.style.transformOrigin = '0 0';
      g.animate([{ transform: 'none' }, { transform: `translate(${b.left - a.left - (ox - a.left) * s}px,${b.top - a.top - (oy - a.top) * s}px) scale(${s})` }], { duration: 850, easing: 'cubic-bezier(.76,0,.18,1)', fill: 'forwards' });
      setTimeout(() => el.remove(), 900);
    };
    if (quieto) return salir();
    el.innerHTML = `<svg viewBox="0 0 1536 1024"><defs><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="1536" height="1024">${T.map(([d, w]) => `<path d="${d}" stroke-width="${w}" pathLength="1"/>`).join('')}<rect width="1536" height="1024" fill="#fff" opacity="0"/></mask></defs><image href="/img/logo.webp" width="1536" height="1024" mask="url(#m)"/></svg><button type="button">Saltar</button>`;
    const img = new Image(); img.src = '/img/logo.webp';
    const go = () => {
      el.querySelectorAll('path').forEach((p, i) => p.animate([{ strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }], { delay: T[i][2], duration: T[i][3], easing: 'cubic-bezier(.65,0,.2,1)', fill: 'forwards' }));
      el.querySelector('rect').animate([{ opacity: 0 }, { opacity: 1 }], { delay: 2600, duration: 500, fill: 'forwards' });
      setTimeout(salir, 3700);
    };
    img.decode().then(go, salir);
    el.addEventListener('click', salir); addEventListener('keydown', e => e.key === 'Escape' && salir(), { once: true });
  });
}
