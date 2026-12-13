import { idioma } from '../i18n.js';

const MARGEM = 62;

const PARTES = ['pack', 'braco-e', 'braco-d', 'perna-e', 'perna-d', 'tronco', 'peito', 'capacete', 'visor', 'brilho'];

export function astronauta() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const el = document.createElement('div');
  el.className = 'astro';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<div class="astro__corpo">${PARTES.map((p) => `<i class="astro__${p}"></i>`).join('')}<span class="astro__balao">${idioma === 'en' ? 'Bye!' : 'Tchau!'}</span></div>`;
  document.body.append(el);

  const braco = el.querySelector('.astro__braco-d');
  const balao = el.querySelector('.astro__balao');

  let ax, ay, tx, ty, dist, fase, saiEm, acenaAte, borda;
  let ultimo = performance.now();

  const contorno = (d) => {
    const W = innerWidth, H = innerHeight;
    const a = Math.max(80, W - 2 * MARGEM), b = Math.max(80, H - 2 * MARGEM);
    const per = 2 * (a + b);
    d = ((d % per) + per) % per;
    if (d < a) return { x: MARGEM + d, y: MARGEM };
    d -= a;
    if (d < b) return { x: W - MARGEM, y: MARGEM + d };
    d -= b;
    if (d < a) return { x: W - MARGEM - d, y: H - MARGEM };
    d -= a;
    return { x: MARGEM, y: H - MARGEM - d };
  };

  const acena = (agora) => {
    fase = 'acena';
    acenaAte = agora + 1500;
    tx = ax;
    ty = ay;
    braco.classList.add('acenando');
    balao.classList.add('visivel');
  };

  const sai = () => {
    fase = 'sai';
    braco.classList.remove('acenando');
    balao.classList.remove('visivel');
    const W = innerWidth, H = innerHeight;
    const perto = { esq: ax, dir: W - ax, cima: ay, baixo: H - ay };
    borda = Object.keys(perto).reduce((x, y) => (perto[x] < perto[y] ? x : y));
    if (borda === 'esq') { tx = -180; ty = ay; }
    else if (borda === 'dir') { tx = W + 180; ty = ay; }
    else if (borda === 'cima') { tx = ax; ty = -180; }
    else { tx = ax; ty = H + 180; }
  };

  const volta = () => {
    const W = innerWidth, H = innerHeight;
    const a = Math.max(80, W - 2 * MARGEM), b = Math.max(80, H - 2 * MARGEM);
    const opcoes = {
      esq: ['dir', 'cima'],
      dir: ['esq', 'cima'],
      cima: ['baixo', 'esq', 'dir'],
      baixo: ['cima', 'esq', 'dir'],
    }[borda];
    const lado = opcoes[Math.floor(Math.random() * opcoes.length)];
    if (lado === 'cima') dist = Math.random() * a;
    else if (lado === 'dir') dist = a + Math.random() * b;
    else if (lado === 'baixo') dist = a + b + Math.random() * a;
    else dist = 2 * a + b + Math.random() * b;

    const p = contorno(dist);
    if (lado === 'cima') { ax = p.x; ay = -140; }
    else if (lado === 'dir') { ax = W + 140; ay = p.y; }
    else if (lado === 'baixo') { ax = p.x; ay = H + 140; }
    else { ax = -140; ay = p.y; }
    tx = p.x;
    ty = p.y;
    fase = 'ronda';
    saiEm = performance.now() + 7000 + Math.random() * 7000;
  };

  {
    const b = Math.max(80, innerHeight - 2 * MARGEM);
    dist = Math.max(80, innerWidth - 2 * MARGEM) + b * 0.35;
    const p = contorno(dist);
    ax = tx = p.x;
    ay = ty = p.y;
    fase = 'ronda';
    saiEm = performance.now() + 6000 + Math.random() * 6000;
  }

  const quadro = () => {
    const agora = performance.now();
    const dt = Math.min(40, agora - ultimo);
    ultimo = agora;

    if (fase === 'ronda') {
      dist += dt * 0.16;
      const p = contorno(dist);
      tx = p.x;
      ty = p.y;
      ax += (tx - ax) * 0.085;
      ay += (ty - ay) * 0.085;
      if (agora >= saiEm) acena(agora);
    } else if (fase === 'acena') {
      ax += (tx - ax) * 0.05;
      ay += (ty - ay) * 0.05;
      if (agora >= acenaAte) sai();
    } else {
      ax += (tx - ax) * 0.11;
      ay += (ty - ay) * 0.11;
      if (ax < -120 || ax > innerWidth + 120 || ay < -120 || ay > innerHeight + 120) volta();
    }

    const balanco = fase === 'sai' ? 0 : Math.sin(agora / 620) * 6;
    const giro = Math.max(-22, Math.min(22, (tx - ax) * 0.05));
    el.style.transform = `translate(${ax - 32}px, ${ay + balanco - 39}px) rotate(${giro}deg)`;
    requestAnimationFrame(quadro);
  };
  requestAnimationFrame(quadro);
}
