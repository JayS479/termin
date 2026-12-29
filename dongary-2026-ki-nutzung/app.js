/* KI-Wegweiser · Logik. Inhalte stehen in inhalte.js. Alles wird automatisch im Browser gespeichert (localStorage). */
(() => {
'use strict';

/* ---------- Speicher ---------- */
const KEY = 'ki-wegweiser-v1';
const LEER = () => ({ pkg: null, mode: 'b', tab: 'win', done: {}, setup: {}, start: {}, quiz: {}, gate: false, open: {}, notes: {} });
let S = LEER();
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('an'); clearTimeout(t._x); t._x = setTimeout(() => t.classList.remove('an'), 1900); };
async function kopiere(text) {
  try { await navigator.clipboard.writeText(text); toast('Kopiert ✓'); return; } catch (e) {}
  const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); toast('Kopiert ✓'); } catch (e) { toast('Bitte markieren und Strg/Cmd + C'); }
  ta.remove();
}
const FARBEN = ['#e2493b', '#f07b22', '#d9a400', '#2f9e5b', '#139c9c', '#2f78d6', '#7b55d9', '#d6458f', '#e2493b', '#f07b22', '#2f9e5b', '#2f78d6', '#7b55d9'];

/* ---------- Gezeichnete Motive ---------- */
const THEMEN = {
  p1: { sky: ['#bfe4ff', '#fff3c9'], h1: '#b8dc9b', h2: '#8fc471' },
  p2: { sky: ['#ffc98a', '#fff1d6'], h1: '#f2c27e', h2: '#9cc884' },
  p3: { sky: ['#8f78d6', '#ffbf94'], h1: '#9f8ad8', h2: '#6f5fb0' }
};
const OBJ = {
  baum: x => `<g transform="translate(${x} 0)"><rect x="-6" y="112" width="12" height="40" fill="#7a5230"/><circle cy="96" r="34" fill="#3f9b4f"/><circle cx="-20" cy="108" r="22" fill="#4fae5c"/><circle cx="20" cy="106" r="24" fill="#57b864"/></g>`,
  blumen: x => `<g transform="translate(${x} 0)">${[0, 22, 44, 66].map((d, i) => `<path d="M${d} 152 V128" stroke="#3f8a3c" stroke-width="3"/><circle cx="${d}" cy="124" r="7" fill="${['#ff6b8a', '#ffd23f', '#ff8c42', '#c86bff'][i]}"/><circle cx="${d}" cy="124" r="3" fill="#fff"/>`).join('')}</g>`,
  see: x => `<g transform="translate(${x} 0)"><ellipse cx="0" cy="140" rx="90" ry="18" fill="#59b6e6"/><path d="M-40 140 h30 M10 146 h40" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/></g>`,
  boot: x => `<g transform="translate(${x} 0)"><ellipse cx="0" cy="142" rx="80" ry="14" fill="#59b6e6"/><path d="M-22 134 h44 l-8 10 h-28z" fill="#7a4a2a"/><path d="M0 132 V84 L26 128 Z" fill="#fff"/><path d="M-2 132 V96 L-20 128Z" fill="#ffe7b3"/></g>`,
  berg: x => `<g transform="translate(${x} 0)"><path d="M-90 152 L-10 60 L70 152Z" fill="#8f7bc4"/><path d="M-10 60 L-30 84 L-14 80 L-4 90 L8 76Z" fill="#fff"/><path d="M10 152 L70 92 L130 152Z" fill="#a593d6"/></g>`,
  zelt: x => `<g transform="translate(${x} 0)"><path d="M-40 152 L0 96 L40 152Z" fill="#f2b33d" stroke="#7a4a2a" stroke-width="3"/><path d="M0 96 L-10 152 H10Z" fill="#c9861a"/><circle cx="62" cy="146" r="9" fill="#ff7a2f"/><path d="M62 132 q8 8 0 18 q-8 -10 0 -18" fill="#ffd23f"/></g>`,
  schild: x => `<g transform="translate(${x} 0)"><rect x="-4" y="80" width="8" height="72" fill="#7a5230"/><path d="M4 84 h50 l10 9 -10 9 h-50z" fill="#ffd25e" stroke="#7a5230" stroke-width="2"/><path d="M-4 106 h-46 l-10 9 10 9 h46z" fill="#7fc3f0" stroke="#7a5230" stroke-width="2"/></g>`,
  ballon: x => `<g transform="translate(${x} 0)"><ellipse cx="0" cy="50" rx="30" ry="36" fill="#e2493b"/><path d="M-30 50 a30 36 0 0 0 60 0" fill="#ffd25e"/><path d="M-14 82 L-8 104 H8 L14 82" stroke="#7a5230" stroke-width="2" fill="none"/><rect x="-9" y="104" width="18" height="13" fill="#a8603a"/></g>`,
  flagge: x => `<g transform="translate(${x} 0)"><rect x="-3" y="66" width="6" height="86" fill="#5a4a3a"/><path d="M3 68 h50 l-12 14 12 14 h-50z" fill="#cc9b00"/><text x="24" y="88" text-anchor="middle" font-size="16" fill="#fff" font-weight="800">★</text></g>`,
  bank: x => `<g transform="translate(${x} 0)"><rect x="-36" y="124" width="72" height="9" rx="3" fill="#a8603a"/><rect x="-36" y="110" width="72" height="7" rx="3" fill="#a8603a"/><rect x="-30" y="133" width="6" height="19" fill="#6b4520"/><rect x="24" y="133" width="6" height="19" fill="#6b4520"/></g>`,
  buch: x => `<g transform="translate(${x} 0)"><path d="M-40 110 q20 -10 40 0 q20 -10 40 0 v36 q-20 -10 -40 0 q-20 -10 -40 0z" fill="#fff" stroke="#7a5230" stroke-width="3"/><path d="M0 110 v36" stroke="#7a5230" stroke-width="3"/><path d="M-30 120 h20 M-30 128 h20 M10 120 h20 M10 128 h20" stroke="#c9b48a" stroke-width="2"/></g>`,
  sonne: x => `<g transform="translate(${x} 0)"><circle cy="90" r="26" fill="#ffd864"/><g stroke="#ffd864" stroke-width="4" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M0 90 m${Math.cos(a * Math.PI / 180) * 34} ${Math.sin(a * Math.PI / 180) * 34} l${Math.cos(a * Math.PI / 180) * 10} ${Math.sin(a * Math.PI / 180) * 10}"/>`).join('')}</g></g>`
};
const OBJLISTE = {
  p1: ['schild', 'blumen', 'baum', 'buch', 'bank', 'baum', 'blumen', 'sonne', 'see', 'baum', 'blumen', 'buch', 'flagge'],
  p2: ['schild', 'see', 'boot', 'buch', 'sonne', 'ballon', 'boot', 'bank', 'see', 'baum', 'ballon', 'buch', 'flagge'],
  p3: ['schild', 'berg', 'zelt', 'buch', 'berg', 'ballon', 'zelt', 'bank', 'berg', 'baum', 'zelt', 'buch', 'flagge']
};
/* Kleines Symbol je Station (rechts in der Zeile) */
const IKON = ['schild', 'flagge', 'buch', 'buch', 'see', 'bank', 'baum', 'blumen', 'ballon', 'boot', 'berg', 'zelt', 'flagge'];
const ikon = i => `<svg class="ikon" viewBox="-75 40 150 120" aria-hidden="true">${OBJ[IKON[i]](0)}</svg>`;

function szene(pkg, i, w = 720, h = 160) {
  const T = THEMEN[pkg], L = OBJLISTE[pkg], id = 'g' + pkg + i;
  return `<svg class="banner" viewBox="0 0 ${w} ${h}" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.sky[0]}"/><stop offset="1" stop-color="${T.sky[1]}"/></linearGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#${id})"/>${i % 3 === 0 ? `<circle cx="${w - 90}" cy="44" r="22" fill="#fff6c9"/>` : ''}
  <path d="M0 ${h - 50} Q${w * .25} ${h - 90} ${w * .5} ${h - 55} T${w} ${h - 60} V${h} H0Z" fill="${T.h1}"/>
  <path d="M0 ${h - 24} Q${w * .3} ${h - 50} ${w * .6} ${h - 28} T${w} ${h - 30} V${h} H0Z" fill="${T.h2}"/>
  <path d="M${w * .42} ${h} Q${w * .5} ${h - 30} ${w * .56} ${h - 48}" stroke="#f1e4c3" stroke-width="18" fill="none" stroke-linecap="round"/>
  ${OBJ[L[i % 13]](i % 2 ? w * .22 : w * .74)}${OBJ[L[(i + 5) % 13]](i % 2 ? w * .8 : w * .18)}</svg>`;
}

/* ---------- Tab Pill Glide ---------- */
function gleite(box, ziel) {
  let g = box.querySelector(':scope > .glider');
  if (!g) { g = document.createElement('span'); g.className = 'glider'; g.setAttribute('aria-hidden', 'true'); box.prepend(g); }
  if (!ziel || !ziel.offsetWidth) { g.classList.remove('an'); return; }
  const erst = !g.classList.contains('an');
  if (erst) g.style.transition = 'none';
  g.style.width = ziel.offsetWidth + 'px'; g.style.height = ziel.offsetHeight + 'px';
  g.style.transform = `translate(${ziel.offsetLeft}px, ${ziel.offsetTop}px)`; g.style.top = '0';
  g.classList.add('an');
  if (erst) requestAnimationFrame(() => requestAnimationFrame(() => g.style.transition = ''));
}
function alleGleiter() {
  gleite($('#ltabs'), $('#ltabs [aria-selected=true]'));
  const mw = $('#mwahl'); mw.classList.add('gleit'); gleite(mw, mw.querySelector('[aria-pressed=true]'));
}

/* ---------- Pakete ---------- */
const KPIL = { kosten: 'Günstig', aufwand: 'Einfach', qualitaet: 'Können', datenschutz: 'Datenschutz' };
const dots = n => `<span class="dots">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'an' : ''}"></i>`).join('')}</span>`;
function kartenBG(k) {
  const T = THEMEN[k];
  const extra = {
    p1: OBJ.baum(80) + OBJ.blumen(220) + `<circle cx="290" cy="40" r="30" fill="#fff3b5"/>`,
    p2: `<circle cx="180" cy="150" r="46" fill="#fff3b5"/><circle cx="180" cy="150" r="34" fill="#ffd864"/>` + OBJ.boot(250) + OBJ.see(110),
    p3: OBJ.berg(110) + OBJ.berg(250) + OBJ.zelt(70) + `<circle cx="300" cy="30" r="22" fill="#ffd2a8"/>`
  }[k];
  return `<svg class="bg" viewBox="0 0 360 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="k${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.sky[0]}"/><stop offset="1" stop-color="${T.sky[1]}"/></linearGradient></defs><rect width="360" height="480" fill="url(#k${k})"/><g transform="translate(0 50)">${extra}</g><path d="M0 250 Q90 200 180 240 T360 230 V480 H0Z" fill="${T.h1}"/><path d="M0 290 Q120 250 240 285 T360 280 V480 H0Z" fill="${T.h2}"/><path d="M150 480 Q190 340 230 270" stroke="#f1e4c3" stroke-width="26" fill="none" stroke-linecap="round"/></svg>`;
}
function renderKarten() {
  $('#karten').innerHTML = ['p1', 'p2', 'p3'].map((k, i) => {
    const P = PKG[k];
    return `<article class="karte ${S.pkg === k ? 'gew' : ''}" data-k="${k}">${kartenBG(k)}
    <span class="glas oben">Weg ${i + 1} · ${esc(P.sub)}</span>${k === 'p1' ? '<span class="empf">Empfehlung</span>' : ''}
    <div class="inh"><h3>${esc(P.name)}</h3><p>${esc(P.pitch)}</p>
      <div class="preis"><b>${esc(P.price)}</b><small>${esc(P.total)}</small></div>
      <div class="kpis">${Object.keys(KPIL).map(x => `<div><span>${KPIL[x]}</span>${dots(P.kpi[x])}</div>`).join('')}</div>
      <p class="tipp">${esc(P.tip)}</p>
      <button class="wahl" data-k="${k}">${S.pkg === k ? '✓ Gewählt' : 'Diesen Weg wählen →'}</button></div></article>`;
  }).join('');
  const pill = $('#paketpill');
  pill.textContent = S.pkg ? 'Weg: ' + PKG[S.pkg].name : 'Noch kein Weg gewählt';
  pill.style.background = S.pkg ? `var(--${S.pkg})` : '#fff'; pill.style.color = S.pkg ? '#fff' : ''; pill.style.borderColor = S.pkg ? `var(--${S.pkg})` : '';
}
function renderVgl() {
  $('#vgl').innerHTML = `<table><thead><tr><th></th>${['p1', 'p2', 'p3'].map(k => `<th style="color:var(--${k})">${esc(PKG[k].name)}</th>`).join('')}</tr></thead><tbody>${VERGLEICH.map(([l, z]) => `<tr><th>${esc(l)}</th>${z.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="note">${esc(PRICE_NOTE)}</p>`;
}
function waehle(k) {
  S.pkg = k; S.klapp = Object.assign(S.klapp || {}, { 'erster-chat': true }); save(); klappSync(); renderKarten(); renderGeraet(); renderEinr(); renderStationen(); zeichneWege(); deko();
  toast('Weg „' + PKG[k].name + '“ gewählt');
  setTimeout(() => $('#knoten').scrollIntoView({ behavior: 'smooth', block: 'center' }), 350);
}

/* ---------- Straße zum ersten Chat ---------- */
function zeichneWege() {
  const P = [['p1', 167], ['p2', 500], ['p3', 833]];
  const d = x => `M${x} 0 C${x} 110 500 100 500 210`;
  $('#wege3').innerHTML =
    P.map(([k, x]) => `<path d="${d(x)}" stroke="#e4d8bb" stroke-width="${S.pkg === k ? 46 : 30}" fill="none" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`).join('') +
    P.map(([k, x]) => S.pkg === k
      ? `<path d="${d(x)}" stroke="var(--${k})" stroke-width="8" fill="none" stroke-linecap="round" vector-effect="non-scaling-stroke"/><path class="mitte" d="${d(x)}" stroke="#fff" stroke-width="2.5" stroke-dasharray="10 10" fill="none" vector-effect="non-scaling-stroke"/>`
      : `<path d="${d(x)}" stroke="${S.pkg ? '#cbbd97' : 'var(--gold)'}" stroke-width="2.5" stroke-dasharray="10 10" fill="none" vector-effect="non-scaling-stroke" ${S.pkg ? '' : 'class="mitte"'}/>`).join('');
}

/* ---------- Erster Chat ---------- */
function promptKarte(id, p) {
  return `<div class="prompt"><div class="prompt-k"><strong>🤖 ${esc(p.t)}</strong><span class="bt"><button class="btn" data-p="${id}" aria-label="${esc(p.t)} kopieren">Kopieren</button><button class="mini" data-zeig="${id}">ansehen ▾</button></span></div><pre id="pr-${id}" hidden>${esc(promptText(p))}</pre></div>`;
}
function infoKnopf(key, gross) { return key && INFOS[key] ? `<button class="infoknopf${gross ? ' gross' : ''}" data-info="${esc(key)}" aria-haspopup="dialog">ⓘ ${gross ? 'Genau so geht\'s, Klick für Klick' : 'Genau erklärt'}</button>` : ''; }
function renderGeraet() {
  const lt = $('#ltabs');
  if (!lt.children.length) lt.innerHTML = '<span class="glider" aria-hidden="true"></span>' + Object.keys(GERAET).map(k => `<button role="tab" data-t="${k}">${esc(GERAET[k].label)}</button>`).join('');
  lt.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === S.tab));
  gleite(lt, lt.querySelector('[aria-selected=true]'));
  const L = GERAET[S.tab]; $('#lnote').textContent = L.note;
  $('#lsteps').innerHTML = L.steps.map((s, i) => {
    const id = S.tab + i, ok = S.start[id];
    return `<li class="${ok ? 'ok' : ''}"><button class="hak" data-l="${id}" aria-label="${esc(s.t)} abhaken" aria-pressed="${!!ok}">✓</button><div class="t"><strong>${i + 1}. ${esc(s.t)}</strong><span>${esc(s.d)}</span><div>${infoKnopf(s.i)}</div></div></li>`;
  }).join('');
  const fertig = L.steps.every((s, i) => S.start[S.tab + i]); $('#knoten').classList.toggle('ok', fertig);
  $('#knoten .dauer').textContent = fertig ? '✓ Geschafft' : 'ca. 10 Min.';
}
function renderStart() { $('#startPrompts').innerHTML = START_PROMPTS.map((p, j) => promptKarte('L-' + j, p)).join(''); }

/* ---------- Einrichtung ---------- */
function setupListe() {
  return [...SETUP_COMMON.map((x, i) => ({ ...x, id: 'c' + i, g: 'Für alle Wege' })),
    ...(S.pkg ? SETUP[S.pkg].map((x, i) => ({ ...x, id: S.pkg + i, g: 'Für deinen Weg: ' + PKG[S.pkg].name })) : [])];
}
function renderEinr() {
  const L = setupListe(); let g = '', h = '';
  L.forEach(x => {
    if (x.g !== g) { if (g) h += '</ol>'; g = x.g; h += `<div class="gruppe">${esc(g)}</div><ol class="check">`; }
    const ok = S.setup[x.id];
    h += `<li class="${ok ? 'ok' : ''}"><button class="hak" data-s="${x.id}" aria-label="${esc(x.t)} abhaken" aria-pressed="${!!ok}">✓</button><div class="t"><strong>${esc(x.t)}</strong><span>${esc(x.d)}</span><div>${infoKnopf(x.i)}</div>${x.kopie ? `<div class="copyrow"><button class="btn" data-copy="${x.kopie}">${esc(x.kopieT)}</button><button class="mini" data-zeig="${x.kopie}">ansehen ▾</button></div><pre class="code" style="white-space:pre-wrap" id="pr-${x.kopie}" hidden>${esc(KOPIEN[x.kopie])}</pre>` : ''}</div></li>`;
  });
  h += '</ol>'; if (!S.pkg) h += '<p class="note">Wähle oben einen Weg, dann erscheinen hier die passenden Schritte.</p>';
  $('#einrListe').innerHTML = h;
  const n = L.filter(x => S.setup[x.id]).length;
  $('#einrZ').textContent = n + ' / ' + L.length + ' erledigt'; $('#einrB').style.width = (L.length ? n / L.length * 100 : 0) + '%';
  $('#schrHinweis').textContent = S.gate ? 'Schranke ist offen. Gute Fahrt!' : (n < L.length ? 'Noch nicht alles abgehakt. Zum Üben mit Grünem kannst du trotzdem weiter.' : 'Alles bereit!');
  $('#schranke').textContent = S.gate ? '✓ Schranke offen, zum Arbeitsweg ↓' : 'Schranke öffnen →';
  $('#einrichtung').classList.toggle('offen', S.gate); $('#weg').classList.toggle('zu', !S.gate);
  $('#einrT').textContent = S.gate ? 'Freie Fahrt!' : 'Halt! Erst absichern';
  $('#einrL').textContent = S.gate ? 'Die Ampel ist grün. Dein Arbeitsweg ist frei, unten geht es los.' : 'Ein paar Handgriffe, dann öffnest du die Schranke und dein Arbeitsweg beginnt.';
}

/* ---------- Stationen ---------- */
/* Station direkt unter die klebende Fortschrittsleiste schieben (wie in der Zielplanung) */
function unterLeiste(el, sanft) {
  if (!el) return;
  const hin = weich => {
    const kopf = ($('header.kopf') || {}).offsetHeight || 0, leiste = ($('#weg .sticky') || {}).offsetHeight || 0;
    scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + scrollY - kopf - leiste - 30), behavior: weich ? 'smooth' : 'auto' });
  };
  requestAnimationFrame(() => hin(sanft));
}
function promptText(p) { return p.roh ? p.a : p.a + SICHER[S.mode]; }
const AMPEL = { gruen: '🟢 Grün', gelb: '🟡 Gelb', rot: '🔴 Rot' };
function quiz() {
  const n = QUIZ.filter((q, i) => S.quiz[i] === q.a).length;
  return `<div class="quiz" id="quiz"><h4>Ampel-Spiel</h4><p class="note" style="margin:0">Du nutzt dein eigenes Konto. Darf das hinein? <b>${n} von ${QUIZ.length} richtig</b></p><ol>${QUIZ.map((q, i) => {
    const w = S.quiz[i], r = w === q.a;
    return `<li class="${w ? (r ? 'richtig' : 'falsch') : ''}"><strong>${esc(q.t)}</strong><div class="wahlen">${Object.keys(AMPEL).map(a => `<button data-quiz="${i}" data-antwort="${a}" aria-pressed="${w === a}">${AMPEL[a]}</button>`).join('')}</div>${w ? `<p class="warum"><b>${r ? 'Richtig.' : 'Nicht ganz, richtig ist ' + AMPEL[q.a] + '.'}</b> ${esc(q.w)}</p>` : ''}</li>`;
  }).join('')}</ol></div>`;
}
function renderStationen() {
  const pk = S.pkg || 'p1';
  $('#uebersicht').innerHTML = STEPS.map((s, i) => `<a href="#st-${s.id}" class="${S.done[s.id] ? 'ok' : ''}" data-go="${s.id}" style="--c:${FARBEN[i]}"><b>${i + 1}</b><span>${esc(s.title)}<small>${esc(s.zeit)}</small></span></a>`).join('') +
    `<a href="#woerterbuch" class="ziel" style="--c:var(--gold)"><b>★</b><span>Wörterbuch<small>KI-Begriffe auf Deutsch</small></span></a>`;
  $('#stationen').innerHTML = STEPS.map((s, i) => {
    const auf = S.open[s.id], ok = S.done[s.id];
    return `<article class="st ${auf ? 'auf' : ''} ${ok ? 'ok' : ''}" id="st-${s.id}" style="--c:${FARBEN[i]}">
    <span class="nr" aria-hidden="true">${i + 1}</span>
    <div class="st-karte">
    <button class="st-kopf" data-auf="${s.id}" aria-expanded="${!!auf}"><span class="mnr">${ok ? '✓' : i + 1}</span><span><h3>${esc(s.title)} <span class="pfeil">▾</span></h3><p>${esc(s.why)}</p></span>${ikon(i)}</button>
    <div class="st-body">${auf ? szene(pk, i) : ''}
      <div class="box"><h4>So geht's · ${esc(s.zeit)}</h4><ol class="sogehts">${s.todo.map(t => `<li>${esc(t)}</li>`).join('')}</ol>${infoKnopf(s.i, true)}</div>
      <div class="stimmen"><p class="dolm"><b>🗣️ Der Dolmetscher</b>${esc(s.deutsch)}</p><p class="bera"><b>🛠️ Der IT-Berater</b>${esc(s.berater)}</p></div>
      ${s.vergleich ? `<div class="vorher"><div class="schlecht"><b>So lieber nicht</b>„${esc(s.vergleich[0])}“</div><div class="gut"><b>So klappt es</b>„${esc(s.vergleich[1])}“</div></div>` : ''}
      ${s.quiz ? quiz() : ''}
      ${s.prompts.length ? `<h4 class="ph4">🤖 Texte zum Kopieren</h4>` : ''}
      ${s.prompts.map((p, j) => promptKarte(i + '-' + j, p)).join('')}
      <div class="fuss"><button class="btn ${ok ? 'hell' : 'gruen'}" data-done="${s.id}">${ok ? '↺ Doch nicht erledigt' : '✓ Als erledigt markieren'}</button>
        <details class="notiz" ${S.notes[s.id] ? 'open' : ''}><summary>✎ Meine Notizen</summary><textarea id="n-${s.id}" data-n="${s.id}" placeholder="Was hat gut geklappt? Bitte keine Bürgerdaten notieren.">${esc(S.notes[s.id] || '')}</textarea><div class="gespeichert" id="g-${s.id}"></div></details></div>
    </div></div></article>`;
  }).join('');
  const n = STEPS.filter(s => S.done[s.id]).length;
  $('#allezu').hidden = !STEPS.some(x => S.open[x.id]);
  if (typeof KLAPP !== 'undefined') allesZuKnopf();
  $('#stZ').textContent = n + ' von ' + STEPS.length + ' erledigt'; $('#stB').style.width = n / STEPS.length * 100 + '%';
  $$('#mwahl button').forEach(b => b.setAttribute('aria-pressed', S.mode === b.dataset.m));
  const mw = $('#mwahl'); mw.classList.add('gleit'); gleite(mw, mw.querySelector('[aria-pressed=true]'));
}
function findePrompt(id) {
  if (id.startsWith('L-')) return START_PROMPTS[+id.slice(2)];
  const [i, j] = id.split('-'); return STEPS[i].prompts[j];
}

/* ---------- Wörterbuch ---------- */
function renderWoerter() {
  $('#woerter').innerHTML = WOERTER.map((x, i) => `<article class="sk wort" style="--c:${FARBEN[i % 13]}"><h3>${esc(x.w)}</h3><p>${esc(x.d)}</p><p class="rathaus"><b>Im Rathaus:</b> ${esc(x.r)}</p></article>`).join('');
}

/* ---------- Landschaft + Deko beim Scrollen ---------- */
function deko() { if (window.KIWelt) { KIWelt.setze(S.pkg || 'p1'); KIWelt.groesse(); } }

/* ---------- Ereignisse ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('button,a'); if (!t) return;
  if (t.matches('.wahl')) return waehle(t.dataset.k);
  if (t.dataset.t) { S.tab = t.dataset.t; save(); return renderGeraet(); }
  if (t.dataset.l) { S.start[t.dataset.l] = !S.start[t.dataset.l]; save(); return renderGeraet(); }
  if (t.dataset.s) { S.setup[t.dataset.s] = !S.setup[t.dataset.s]; save(); return renderEinr(); }
  if (t.dataset.copy) return kopiere(KOPIEN[t.dataset.copy]);
  if (t.dataset.quiz) { S.quiz[t.dataset.quiz] = t.dataset.antwort; save(); const y = scrollY; renderStationen(); return scrollTo({ top: y, behavior: 'instant' }); }
  if (t.id === 'schranke') {
    if (S.gate) return $('#weg').scrollIntoView({ behavior: 'smooth' });
    if (t.classList.contains('laedt')) return;
    const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches, dauer = ruhig ? 300 : 2200, t0 = performance.now();
    t.classList.add('laedt'); t.setAttribute('aria-busy', 'true');
    $('#einrichtung').classList.add('offen');
    const schritt = jetzt => {
      const p = Math.min(1, (jetzt - t0) / dauer), e = 1 - Math.pow(1 - p, 3);
      t.style.setProperty('--p', (e * 100).toFixed(1) + '%');
      t.innerHTML = `${p < .5 ? 'Ampel schaltet auf Grün …' : 'Schranke geht auf …'} <span class="proz">${Math.round(e * 100)} %</span>`;
      if (p < 1) return requestAnimationFrame(schritt);
      t.classList.remove('laedt'); t.removeAttribute('aria-busy'); t.style.removeProperty('--p'); t.classList.add('fertig');
      S.gate = true; S.klapp = Object.assign(S.klapp || {}, { weg: true }); save(); klappSync(); renderEinr(); toast('🟢 Freie Fahrt, dein Arbeitsweg ist offen!');
      if (!STEPS.some(s => S.open[s.id])) { S.open.reden = true; renderStationen(); }
      setTimeout(() => $('#weg').scrollIntoView({ behavior: 'smooth' }), 700);
    };
    requestAnimationFrame(schritt); return;
  }
  if (t.dataset.m) { S.mode = t.dataset.m; save(); renderStationen(); return toast('Texte zum Kopieren angepasst'); }
  if (t.dataset.auf) {
    const id = t.dataset.auf; S.open[id] = !S.open[id]; save(); renderStationen();
    unterLeiste(document.getElementById('st-' + id), S.open[id]);
    return;
  }
  if (t.dataset.go) { e.preventDefault(); S.open[t.dataset.go] = true; save(); renderStationen(); unterLeiste(document.getElementById('st-' + t.dataset.go), true); return; }
  if (t.dataset.p) return kopiere(promptText(findePrompt(t.dataset.p)));
  if (t.dataset.zeig) { const p = document.getElementById('pr-' + t.dataset.zeig); p.hidden = !p.hidden; t.textContent = p.hidden ? 'ansehen ▾' : 'verbergen ▴'; return; }
  if (t.dataset.done) {
    const id = t.dataset.done; S.done[id] = !S.done[id];
    if (S.done[id]) {
      S.open[id] = false; const i = STEPS.findIndex(s => s.id === id), nx = STEPS[i + 1];
      if (nx && !S.done[nx.id]) S.open[nx.id] = true;
      save(); renderStationen(); toast('Station erledigt ✓');
      if (nx) unterLeiste(document.getElementById('st-' + nx.id), true);
    } else { save(); renderStationen(); }
    return;
  }
  const dz = e.target.closest('[data-ziel]');
  if (dz) { const z = document.getElementById(dz.dataset.ziel); if (z) { e.preventDefault(); z.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; } }
  if (t.id === 'allezu') { S.open = {}; save(); renderStationen(); return unterLeiste($('#uebersicht'), true); }
  if (t.id === 'naechste') { const nx = STEPS.find(x => !S.done[x.id]) || STEPS[STEPS.length - 1]; S.open[nx.id] = true; save(); renderStationen(); return unterLeiste(document.getElementById('st-' + nx.id), true); }
  if (t.id === 'nachOben') {
    if (t.classList.contains('weiter')) return zumStand();
    return scrollTo({ top: 0, behavior: 'smooth' });
  }
});
let tipp;
document.addEventListener('input', e => {
  const id = e.target.dataset.n; if (!id) return;
  S.notes[id] = e.target.value; save();
  const g = document.getElementById('g-' + id); if (g) { g.textContent = 'Gespeichert ✓'; clearTimeout(tipp); tipp = setTimeout(() => g.textContent = '', 1500); }
});
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { deko(); alleGleiter(); }, 250); });
document.fonts?.ready.then(alleGleiter);

/* ---------- Zugeklappte Abschnitte (wie Zielplanung, Jay 21.12.) ----------
   Anfangs sieht man nur Schritt 0 und die drei Karten. Jeder Abschnitt öffnet sich erst per Klick
   und bleibt offen (wird gespeichert). Links, Sprünge und „Zum letzten Stand“ klappen automatisch auf. */
const KLAPP = [
  { id: 'pakete', nr: '1', t: 'Weg wählen', d: () => S.pkg ? 'Gewählt: ' + PKG[S.pkg].name : 'Kostenlos, Claude Pro oder KI vom Rathaus' },
  { id: 'erster-chat', nr: '2', t: 'Dein erster Chat', d: () => 'Am PC oder Handy · ca. 10 Min.' },
  { id: 'einrichtung', nr: '2b', t: 'Sicher einrichten', d: () => S.gate ? 'Schranke offen ✓' : 'Grenzkontrolle: ein paar Handgriffe, einmalig' },
  { id: 'weg', nr: '3', t: 'Dein Arbeitsweg', d: () => STEPS.length + ' Stationen aus deinem Alltag' },
  { id: 'woerterbuch', nr: '★', t: 'KI-Deutsch, Deutsch-KI', d: () => 'Das Wörterbuch für alle Fachbegriffe' }
];
function klappSync() {
  if (!S.klapp) S.klapp = {};
  KLAPP.forEach(k => {
    const sec = document.getElementById(k.id); if (!sec) return;
    let kopf = sec.querySelector(':scope > .klappkopf');
    if (!kopf) { kopf = document.createElement('button'); kopf.className = 'klappkopf'; kopf.dataset.klapp = k.id; sec.prepend(kopf); }
    kopf.innerHTML = `<span class="kk-nr">${k.nr}</span><span class="kk-t"><strong>${esc(k.t)}</strong><small>${esc(k.d())}</small></span><span class="kk-auf">Aufklappen ▾</span>`;
    const zu = !S.klapp[k.id];
    sec.classList.add('klapp'); sec.classList.toggle('zu-geklappt', zu); kopf.hidden = !zu;
  });
  document.documentElement.classList.toggle('ki-pakete-zu', !S.klapp.pakete);
  allesZuKnopf();
  document.documentElement.classList.toggle('ki-einr-zu', !S.klapp.einrichtung);
  if (window.KIWelt) KIWelt.groesse();
}
function allesZuKnopf() {
  const b = document.getElementById('allesZu'); if (!b) return;
  b.hidden = !(KLAPP.some(k => S.klapp && S.klapp[k.id]) || STEPS.some(x => S.open[x.id]) || document.querySelector('main details[open]'));
}
function allesZu() {
  S.klapp = {}; S.open = {}; save();
  $$('main details[open]').forEach(d => d.open = false);
  $$('main pre[id^="pr-"]').forEach(p => p.hidden = true); $$('[data-zeig]').forEach(b => b.textContent = 'ansehen ▾');
  renderStationen(); klappSync();
  scrollTo({ top: 0, behavior: 'smooth' }); toast('Alles eingeklappt');
}
function aufFuer(el) {
  const sec = el && el.closest && el.closest(KLAPP.map(k => '#' + k.id).join(','));
  if (sec && !(S.klapp || {})[sec.id]) { S.klapp = S.klapp || {}; S.klapp[sec.id] = true; save(); klappSync(); }
}
document.addEventListener('click', e => {
  if (e.target.closest('.marke')) { e.preventDefault(); history.replaceState(null, '', location.pathname); scrollTo({ top: 0, behavior: 'smooth' }); return; }
  const ik = e.target.closest('[data-info]');
  if (ik) { const I = INFOS[ik.dataset.info]; if (!I) return; e.stopPropagation();
    $('#infoT').textContent = I.t;
    $('#infoS').innerHTML = I.s.map(x => `<li>${esc(x)}</li>`).join('');
    $('#infoTipp').hidden = !I.tipp; $('#infoTipp').textContent = I.tipp ? '💡 Wenn\'s hakt: ' + I.tipp : '';
    $('#infoDlg').showModal(); return; }
  if (e.target.closest('#allesZu')) { allesZu(); return; }
  const kk = e.target.closest('.klappkopf');
  if (kk) { S.klapp = S.klapp || {}; S.klapp[kk.dataset.klapp] = true; save(); const sec = document.getElementById(kk.dataset.klapp); klappSync(); requestAnimationFrame(() => { const kopf = ($('header.kopf') || {}).offsetHeight || 0; scrollTo({ top: Math.max(0, sec.getBoundingClientRect().top + scrollY - kopf - 16), behavior: 'smooth' }); }); return; }
  const a = e.target.closest('a[href^="#"], [data-ziel], [data-go]');
  if (!a) return;
  const id = a.dataset.ziel || (a.dataset.go ? 'st-' + a.dataset.go : (a.getAttribute('href') || '').slice(1));
  const z = id && document.getElementById(id); if (z) aufFuer(z);
}, true);
klappSync();
document.addEventListener('toggle', allesZuKnopf, true);
$('#infoZu').addEventListener('click', () => $('#infoDlg').close());
$('#infoOk').addEventListener('click', () => $('#infoDlg').close());
$('#infoDlg').addEventListener('click', e => { if (e.target.id === 'infoDlg') $('#infoDlg').close(); });

renderKarten(); renderVgl(); zeichneWege(); renderGeraet(); renderStart(); renderEinr(); renderStationen(); renderWoerter();
if (location.hash.length > 1) { aufFuer(document.getElementById(location.hash.slice(1))); setTimeout(() => { const z = document.getElementById(location.hash.slice(1)); if (z) z.scrollIntoView(); }, 400); }

/* ---------- Immer oben starten, Knopf „Zum letzten Stand“ ---------- */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (location.hash.length <= 1) scrollTo(0, 0);
const POS_KEY = 'ki-wegweiser-pos';
function merkeStand(el) {
  if (!el || el.closest('.kopf, header, .reiterzeile, .topbtn, dialog')) return;
  const box = el.closest('article[id], section[id], li, .lp') || el;
  const anker = el.closest('[id]');
  if (!anker) return;
  const y = box.getBoundingClientRect().top + scrollY;
  const ay = anker.getBoundingClientRect().top + scrollY;
  try { localStorage.setItem(POS_KEY, JSON.stringify({ id: anker.id, dy: Math.round(y - ay) })); } catch (e) {}
}
function zumStand() {
  let p; try { p = JSON.parse(localStorage.getItem(POS_KEY)); } catch (e) {}
  const a = p && document.getElementById(p.id); if (!a) return; aufFuer(a);
  const kopf = (document.querySelector('header')?.offsetHeight || 70) + 20;
  scrollTo({ top: Math.max(0, a.getBoundingClientRect().top + scrollY + (p.dy || 0) - kopf), behavior: 'smooth' });
}
document.addEventListener('click', e => { const el = e.target.closest('main button, main a, main summary, main input'); if (el && !el.matches('[data-ziel]')) merkeStand(el); }, true);
document.addEventListener('input', e => merkeStand(e.target), true);
function topKnopf() {
  const b = document.getElementById('nachOben'); if (!b) return;
  const hatStand = !!localStorage.getItem(POS_KEY);
  const oben = scrollY < 300 && hatStand;
  if (b.classList.contains('weiter') === oben) return;
  b.classList.toggle('weiter', oben);
  b.innerHTML = oben ? '<i>↓</i>Zum letzten Stand' : '<i>↑</i>Nach oben';
}
addEventListener('scroll', topKnopf, { passive: true }); topKnopf();
setTimeout(deko, 100);
new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(deko, 300); }).observe(document.body);
/* ---------- Auftrags-Baukasten ---------- */
{
  const dlg = $('#ph'); if (!dlg) return;
  S.ph = S.ph || {};
  $('#phForm').innerHTML = PROMPT_HILFE.map(f => {
    const v = esc(S.ph[f.k] || '');
    const feld = f.typ === 'wahl'
      ? `<select id="ph-${f.k}" data-ph="${f.k}"><option value="">– bitte wählen –</option>${f.wahl.map(w => `<option ${S.ph[f.k] === w ? 'selected' : ''}>${esc(w)}</option>`).join('')}</select>`
      : f.gross ? `<textarea id="ph-${f.k}" data-ph="${f.k}" rows="3" placeholder="${esc(f.ph)}">${v}</textarea>`
      : `<input id="ph-${f.k}" data-ph="${f.k}" placeholder="${esc(f.ph)}" value="${v}">`;
    return `<label for="ph-${f.k}"><span>${esc(f.t)} <small style="font-weight:500;color:var(--grau)">${esc(f.d)}</small></span>${feld}</label>`;
  }).join('');
  $('#phBsp').textContent = PROMPT_BEISPIEL;
  const text = () => {
    const v = k => (S.ph[k] || '').trim(), z = [];
    [['rolle', 'Deine Rolle'], ['lage', 'Lage'], ['frage', 'Das brauche ich'], ['ziel', 'Für wen'], ['form', 'Form'], ['ton', 'Ton']]
      .forEach(([k, l]) => { const x = v(k) || (k === 'frage' ? '[WAS BRAUCHST DU?]' : ''); if (x) z.push(`${l}: ${x}${/[.!?\]]$/.test(x) ? '' : '.'}`); });
    return z.join('\n') + SICHER[S.mode];
  };
  const zeige = () => {
    $('#phText').textContent = text();
    const fehlt = PROMPT_HILFE.filter(f => f.k !== 'ton' && !(S.ph[f.k] || '').trim()).length;
    $('#phFehlt').textContent = fehlt ? `Noch ${fehlt} Frage${fehlt > 1 ? 'n' : ''} offen` : 'Alles drin ✓';
  };
  dlg.addEventListener('input', e => { const k = e.target.dataset.ph; if (k) { S.ph[k] = e.target.value; save(); zeige(); } });
  $('#phOeffnen').addEventListener('click', () => { zeige(); dlg.showModal(); });
  $('#phZu').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  $('#phKopie').addEventListener('click', () => kopiere(text()));
  $('#phLeer').addEventListener('click', () => { S.ph = {}; save(); $$('#phForm [data-ph]').forEach(x => { x.value = ''; }); zeige(); });
}
})();

