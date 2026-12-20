/* BA-Wegweiser · Welten im Hintergrund, eine je Paket (Stil wie die Zielplanung).
   p1 Kostenlos = Strandweg am Meer, p2 Bestwert = Weg in den Sonnenuntergang, p3 Premium+ = Goldener Boulevard durch die Stadt.
   Der Himmel ändert beim Runterscrollen seine Farbe, Boden + Deko laufen mit dem Inhalt mit. */
(() => {
  'use strict';
  const BASIS = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/welt\.js.*$/, '') : '';
  const B = n => BASIS + 'bilder/' + n;

  const STERNE = Array.from({ length: 46 }, (_, i) => `<i style="left:${(i * 37) % 100}%;top:${(i * 53) % 100}%;--d:${(i % 7) * .45}s;--g:${1 + (i % 3) * .6}px"></i>`).join('');

  const WELTEN = {
    p1: {
      boden: 'land-kueste-kachel.svg',
      // [Fortschritt, Himmel oben, Himmel unten]
      himmel: [[0, '#6cc3ee', '#dff4ff'], [.45, '#7fcbec', '#fff1c9'], [.78, '#ffb48a', '#ffe1b5'], [1, '#e98c96', '#ffcf9f']],
      licht: [[0, [255, 255, 255, 0]], [.55, [255, 196, 120, .1]], [1, [235, 120, 120, .2]]],
      sonne: { oben: [7, 22], farbe: ['#fff7d6', '#ffb36b'], schein: [.75, .9] },
      sterne: [1, 0],
      fern: `<svg viewBox="0 0 1600 200" preserveAspectRatio="none"><defs><linearGradient id="m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f8fb0"/><stop offset="1" stop-color="#4f9db3"/></linearGradient></defs>
        <path d="M0 96 q120 -34 240 -8 q60 -26 120 -6 q40 4 60 14 z" fill="#5f8c7a" opacity=".75"/><path d="M1080 96 q70 -60 160 -40 q60 -40 120 -6 q60 10 110 46 z" fill="#5f8c7a" opacity=".8"/>
        <path d="M1260 62 l-6 34 h12z" fill="#fff8ea"/><rect y="94" width="1600" height="106" fill="url(#m1)"/>
        <g stroke="#e8f6f4" stroke-width="3" stroke-linecap="round" opacity=".5" fill="none"><path d="M120 130q14 -8 28 0q14 8 28 0"/><path d="M620 118q14 -8 28 0q14 8 28 0"/><path d="M980 150q14 -8 28 0q14 8 28 0"/><path d="M1400 126q14 -8 28 0q14 8 28 0"/></g>
        <g transform="translate(760 70)"><path d="M0 26 h46 l-8 10 h-30z" fill="#8a6440"/><path d="M22 24 V-14 L44 22Z" fill="#fff"/><path d="M20 24 V-4 L4 22Z" fill="#ffe7a8"/></g></svg>`,
      deko: ['palme', 'segelboot', 'surfbrett', 'leuchtturm', 'fisch', 'insel', 'steine', 'kaffee', 'regenbogen', 'kompass', 'palme', 'segelboot']
    },
    p2: {
      boden: 'land-wiese-kachel.svg',
      himmel: [[0, '#fdf3dc', '#f7dcb0'], [.35, '#ffe1a0', '#ffc07a'], [.62, '#ff9a64', '#e8708a'], [.82, '#7b5a9e', '#e88a7a'], [1, '#1d2452', '#5a4a8e']],
      licht: [[0, [255, 255, 255, 0]], [.35, [255, 190, 90, .1]], [.62, [240, 110, 90, .18]], [.82, [110, 80, 150, .28]], [1, [28, 34, 84, .45]]],
      sonne: { oben: [9, 30], farbe: ['#fff6d8', '#ff7a4a'], schein: [.75, 1] },
      sterne: [.72, 1],
      fern: `<svg viewBox="0 0 1600 200" preserveAspectRatio="none">
        <path d="M0 120 L110 70 L200 104 L330 38 L440 96 L520 66 L640 118 L760 54 L880 100 L1000 30 L1120 92 L1240 58 L1360 110 L1480 62 L1600 96 V200 H0Z" fill="#6c5a92" opacity=".38"/>
        <path d="M330 38 l-22 18 l16 -3 l-6 12 M1000 30 l-24 20 l18 -4 l-8 13 M760 54 l-18 15 l14 -3" fill="#fff" opacity=".55"/>
        <path d="M0 140 L150 104 L290 128 L420 92 L560 126 L700 100 L850 132 L990 96 L1140 128 L1290 102 L1450 130 L1600 112 V200 H0Z" fill="#8a77a8" opacity=".35"/>
        <path d="M0 150 C160 118 300 128 430 142 C560 156 650 118 800 114 C950 110 1050 146 1200 138 C1340 130 1460 108 1600 122 V200 H0Z" fill="#acc793"/>
        <g fill="#7fa36a">${[[220, 134], [262, 140], [1380, 120], [1418, 126], [900, 130], [600, 138]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="22"/>`).join('')}</g>
        <path d="M0 176 C200 160 420 168 640 176 C860 184 1060 164 1280 170 C1420 174 1520 170 1600 172 V200 H0Z" fill="#a3c48b"/>
        <rect y="190" width="1600" height="10" fill="#9ec08a"/></svg>`,
      deko: ['wegweiser', 'baum', 'muehle', 'kirschbaum', 'ballon', 'schloss', 'buch', 'haus', 'gipfel', 'checkliste', 'kalender', 'lagerfeuer']
    },
    p3: {
      boden: 'land-stadt-kachel.svg',
      himmel: [[0, '#5b3f8f', '#f2a68a'], [.4, '#3a2c74', '#c0679a'], [.75, '#1d1a4a', '#6a3f8f'], [1, '#0c0d26', '#2c2a62']],
      licht: [[0, [255, 255, 255, 0]], [.5, [80, 50, 140, .12]], [1, [12, 14, 40, .3]]],
      sonne: { oben: [8, 12], farbe: ['#fff1c2', '#fff4cf'], schein: [.6, .8], mond: true },
      sterne: [0, 1],
      fern: `<svg viewBox="0 0 1600 200" preserveAspectRatio="none">
        <g fill="#5d4f97" opacity=".75">${[[0, 70], [70, 40], [120, 90], [200, 56], [260, 110], [340, 64], [400, 30], [450, 84], [530, 52], [600, 100], [680, 44], [740, 76], [820, 20], [870, 66], [950, 96], [1020, 48], [1090, 80], [1160, 36], [1220, 92], [1300, 58], [1370, 104], [1440, 50], [1510, 86], [1570, 60]].map(([x, y]) => `<rect x="${x}" y="${y}" width="66" height="${200 - y}"/>`).join('')}</g>
        <g fill="#3b3470">${[[20, 120], [110, 96], [170, 130], [250, 84], [330, 118], [420, 70], [500, 112], [580, 90], [660, 126], [720, 60], [800, 104], [880, 86], [960, 124], [1030, 74], [1110, 110], [1190, 92], [1260, 128], [1330, 66], [1410, 108], [1490, 88], [1550, 120]].map(([x, y]) => `<rect x="${x}" y="${y}" width="58" height="${200 - y}"/>`).join('')}
        <path d="M748 60 L749 30 L751 60Z M1358 66 L1359 34 L1361 66Z"/></g>
        <rect y="192" width="1600" height="8" fill="#3a3a63"/><g fill="#ffd877">${Array.from({ length: 90 }, (_, i) => `<rect x="${(i * 173) % 1580 + 10}" y="${130 + (i * 29) % 64}" width="6" height="5" opacity="${.5 + (i % 4) * .12}"/>`).join('')}</g></svg>`,
      deko: ['hochhaus', 'cabrio', 'wolkenkratzer', 'laterne', 'kran', 'schatz', 'koffer', 'hochhaus', 'laterne', 'wolkenkratzer', 'cabrio', 'kompass']
    }
  };

  const land = document.createElement('div');
  land.id = 'land'; land.setAttribute('aria-hidden', 'true');
  land.innerHTML = Object.keys(WELTEN).map(k => `<div class="w" data-w="${k}"><div class="h"></div><div class="st">${STERNE}</div><i class="so"></i>
    <div class="fe">${WELTEN[k].fern}</div><div class="bw"><div class="bi"><div class="bk" style="background-image:url('${B(WELTEN[k].boden)}')"></div><div class="de"></div></div><div class="li"></div></div></div>`).join('');
  document.body.prepend(land);

  const mische = (a, b, t) => a + (b - a) * t;
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const rgb = (a, b, t) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(mische(v, y[i], t))).join(',')})`; };
  function stufe(liste, t) {
    let i = 0; while (i < liste.length - 2 && t > liste[i + 1][0]) i++;
    const a = liste[i], b = liste[i + 1], u = Math.max(0, Math.min(1, (t - a[0]) / ((b[0] - a[0]) || 1)));
    return [a, b, u];
  }

  let aktiv = null, hoehe = 0;
  function dekoSetzen(k) {
    const W = WELTEN[k], de = land.querySelector(`.w[data-w="${k}"] .de`), vh = innerHeight;
    const n = Math.max(4, Math.ceil((hoehe - .3 * vh) / (.95 * vh)));
    de.innerHTML = Array.from({ length: n }, (_, i) => `<img src="${B('deko-' + W.deko[i % W.deko.length] + '.svg')}" alt="" loading="lazy" class="${i % 2 ? 'rechts' : 'links'} deko-${W.deko[i % W.deko.length]}" style="top:${Math.round((.38 + i * .95) * vh)}px">`).join('');
  }
  function groesse() {
    hoehe = document.documentElement.scrollHeight;
    land.querySelectorAll('.bi').forEach(b => { b.style.height = hoehe + 'px'; });
    Object.keys(WELTEN).forEach(dekoSetzen);
    malen();
  }
  function malen() {
    if (!aktiv) return;
    const W = WELTEN[aktiv], el = land.querySelector(`.w[data-w="${aktiv}"]`), y = scrollY, vh = innerHeight;
    const t = Math.max(0, Math.min(1, y / Math.max(1, hoehe - vh)));
    const [a, b, u] = stufe(W.himmel, t);
    el.style.setProperty('--h1', rgb(a[1], b[1], u)); el.style.setProperty('--h2', rgb(a[2], b[2], u));
    const [la, lb, lu] = stufe(W.licht, t);
    el.style.setProperty('--li', `rgba(${la[1].slice(0, 3).map((v, i) => Math.round(mische(v, lb[1][i], lu))).join(',')},${mische(la[1][3], lb[1][3], lu).toFixed(3)})`);
    const s = W.sonne;
    el.style.setProperty('--so-top', mische(s.oben[0], s.oben[1], t).toFixed(2) + 'vh');
    el.style.setProperty('--so-farbe', rgb(s.farbe[0], s.farbe[1], t));
    el.style.setProperty('--so-schein', mische(s.schein[0], s.schein[1], t).toFixed(2));
    const st = W.sterne;
    el.style.setProperty('--st', Math.max(0, Math.min(1, (t - st[0]) / Math.max(.01, st[1] - st[0]))).toFixed(3));
    el.querySelector('.bi').style.transform = `translate3d(0,${-y}px,0)`;
    const dunkel = mische(la[1][3], lb[1][3], lu);
    el.querySelector('.fe').style.filter = `brightness(${(1 - dunkel * .85).toFixed(3)}) saturate(${(1 - dunkel * .4).toFixed(3)})`;
  }
  let rq = 0;
  addEventListener('scroll', () => { if (!rq) rq = requestAnimationFrame(() => { rq = 0; malen(); }); }, { passive: true });
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(groesse, 200); });
  new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(groesse, 200); }).observe(document.body);

  function setze(k) {
    k = WELTEN[k] ? k : 'p2';
    if (k === aktiv) return;
    aktiv = k; land.dataset.welt = k; document.documentElement.dataset.welt = k;
    malen();
  }
  let start = 'p2';
  try { start = (JSON.parse(localStorage.getItem('ba-wegweiser-v1')) || {}).pkg || 'p2'; } catch (e) {}
  setze(start); groesse();
  window.BAWelt = { setze, groesse };
})();
