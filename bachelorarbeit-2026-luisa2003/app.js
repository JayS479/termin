/* BA-Wegweiser · Logik. Inhalte stehen in inhalte.js. Alles wird automatisch im Browser gespeichert (localStorage). */
(() => {
'use strict';

/* ---------- Speicher ---------- */
const KEY = 'ba-wegweiser-v1';
const LEER = () => ({ pkg: null, mode: 'b', tab: 'online', done: {}, setup: {}, latex: {}, gate: false, open: {}, notes: {}, q: {} });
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
const KPIL = { kosten: 'Günstig', aufwand: 'Bequem', qualitaet: 'Qualität', datenschutz: 'Datenschutz' };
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
    <span class="glas oben">Paket ${i + 1} · ${esc(P.sub)}</span>${k === 'p2' ? '<span class="empf">Empfehlung</span>' : ''}
    <div class="inh"><h3>${esc(P.name)}</h3><p>${esc(P.pitch)}</p>
      <div class="preis"><b>${esc(P.price)}</b><small>${esc(P.total)}</small></div>
      <div class="kpis">${Object.keys(KPIL).map(x => `<div><span>${KPIL[x]}</span>${dots(P.kpi[x])}</div>`).join('')}</div>
      <p class="tipp">${esc(P.tip)}</p>
      <button class="wahl" data-k="${k}">${S.pkg === k ? '✓ Gewählt' : 'Dieses Paket wählen →'}</button></div></article>`;
  }).join('');
  const pill = $('#paketpill');
  pill.textContent = S.pkg ? 'Paket: ' + PKG[S.pkg].name : 'Noch kein Paket gewählt';
  pill.style.background = S.pkg ? `var(--${S.pkg})` : '#fff'; pill.style.color = S.pkg ? '#fff' : ''; pill.style.borderColor = S.pkg ? `var(--${S.pkg})` : '';
}
function renderVgl() {
  const rows = [['Preis', k => PKG[k].price + ' · ' + PKG[k].total], ['Chat / Schreiben', k => PKG[k].tools.chat], ['Bücher auslesen', k => PKG[k].tools.books], ['Recherche', k => PKG[k].tools.search], ['Schreibstil', k => PKG[k].tools.style], ['LaTeX', k => PKG[k].tools.latex], ['Literatur', k => PKG[k].tools.ref], ['Tipp', k => PKG[k].tip]];
  $('#vgl').innerHTML = `<table><thead><tr><th></th>${['p1', 'p2', 'p3'].map(k => `<th style="color:var(--${k})">${esc(PKG[k].name)}</th>`).join('')}</tr></thead><tbody>${rows.map(([l, f]) => `<tr><th>${l}</th>${['p1', 'p2', 'p3'].map(k => `<td>${esc(f(k))}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="note">${esc(PRICE_NOTE)}</p>`;
}
function rat() { $$('.karte').forEach(c => c.classList.remove('rat')); }
function waehle(k) {
  S.pkg = k; S.klapp = Object.assign(S.klapp || {}, { latex: true }); save(); klappSync(); renderKarten(); renderLatex(); renderEinr(); renderStationen(); rat(); zeichneWege(); deko();
  toast('Paket „' + PKG[k].name + '“ gewählt');
  setTimeout(() => $('#knotenLatex').scrollIntoView({ behavior: 'smooth', block: 'center' }), 350);
}

/* ---------- Straße zur LaTeX-Station ---------- */
function zeichneWege() {
  const P = [['p1', 167], ['p2', 500], ['p3', 833]];
  const d = x => `M${x} 0 C${x} 110 500 100 500 210`;
  $('#wege3').innerHTML =
    P.map(([k, x]) => `<path d="${d(x)}" stroke="#e4d8bb" stroke-width="${S.pkg === k ? 46 : 30}" fill="none" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`).join('') +
    P.map(([k, x]) => S.pkg === k
      ? `<path d="${d(x)}" stroke="var(--${k})" stroke-width="8" fill="none" stroke-linecap="round" vector-effect="non-scaling-stroke"/><path class="mitte" d="${d(x)}" stroke="#fff" stroke-width="2.5" stroke-dasharray="10 10" fill="none" vector-effect="non-scaling-stroke"/>`
      : `<path d="${d(x)}" stroke="${S.pkg ? '#cbbd97' : 'var(--gold)'}" stroke-width="2.5" stroke-dasharray="10 10" fill="none" vector-effect="non-scaling-stroke" ${S.pkg ? '' : 'class="mitte"'}/>`).join('');
}

/* ---------- LaTeX ---------- */
function promptKarte(id, p, modusAnzeige) {
  return `<div class="prompt"><div class="prompt-k"><strong>🤖 ${esc(p.t)}${modusAnzeige && p.b ? ` <span class="note">(Modus ${S.mode.toUpperCase()})</span>` : ''}</strong><span class="bt"><button class="btn" data-p="${id}">Kopieren</button><button class="mini" data-zeig="${id}">ansehen ▾</button></span></div><pre id="pr-${id}" hidden>${esc(promptText(p))}</pre></div>`;
}
/* Welcher KI-Prompt passt zu welchem LaTeX-Schritt (Index in LATEX_PROMPTS) */
function kiPrompt(text) {
  if (/^Formvorgaben/.test(text)) return 3;
  if (/logo_uni/.test(text)) return 2;
  if (/einstellungen\.tex/.test(text)) return 1;
  return 0;
}
function renderLatexStatus() {
  const L = LATEX[S.tab]; if (!L || !$('#lp-0')) return;
  const erledigt = j => {
    const zu = L.steps.map((t, i) => i).filter(i => kiPrompt(L.steps[i]) === j || (j === 0 && kiPrompt(L.steps[i]) !== 3));
    return zu.length > 0 && zu.every(i => S.latex[S.tab + i]);
  };
  LATEX_PROMPTS.forEach((p, j) => { const el = $('#lp-' + j); if (el) el.classList.toggle('ok', erledigt(j)); });
}
function infoKnopf(key, titel) { return (typeof INFOS !== 'undefined' && INFOS[key]) ? `<button class="infoknopf" data-info="${esc(key)}" data-titel="${esc(titel || '')}" aria-haspopup="dialog">ⓘ Genau erklärt</button>` : ''; }
function renderLatex() {
  const lt = $('#ltabs');
  if (!lt.children.length) lt.innerHTML = '<span class="glider" aria-hidden="true"></span>' + Object.keys(LATEX).map(k => `<button role="tab" data-t="${k}">${esc(LATEX[k].label)}</button>`).join('');
  lt.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === S.tab));
  gleite(lt, lt.querySelector('[aria-selected=true]'));
  const L = LATEX[S.tab]; $('#lnote').textContent = L.note;
  const abo = ABO[S.pkg];
  $('#abo').hidden = !abo;
  if (abo) $('#aboListe').innerHTML = abo.map((s, i) => { const id = 'abo' + S.pkg + i, ok = S.latex[id]; return `<li class="${ok ? 'ok' : ''}"><button class="hak" data-l="${id}" aria-label="${esc(s.t)} abhaken" aria-pressed="${!!ok}">✓</button><div class="t"><strong>${esc(s.t)}</strong><span>${esc(s.d)}</span>${s.kopie ? `<div class="copyrow"><button class="btn" data-copy="${s.kopie}">${esc(s.kopieT || 'Kopieren')}</button></div>` : ''}${infoKnopf(s.t, s.t)}${s.link ? `<a class="kihilfe" href="${s.link}">${esc(s.linkT)}</a>` : ''}</div></li>`; }).join('');
  $('#lsteps').innerHTML = L.steps.map((s, i) => {
    const id = S.tab + i, ok = S.latex[id];
    return `<li class="${ok ? 'ok' : ''}"><button class="hak" data-l="${id}" aria-label="Schritt ${i + 1} abhaken" aria-pressed="${!!ok}">✓</button><div class="t"><strong>Schritt ${i + 1}</strong><span>${esc(s)}</span>${infoKnopf('latex-' + S.tab + '-' + i, 'Schritt ' + (i + 1))}<a class="kihilfe" href="#lp-${kiPrompt(s)}">🤖 Mit KI helfen lassen ↓</a></div>${s.startsWith('Vorlage herunterladen') ? `<a class="btn petrol dl" href="${VORLAGE_ZIP}" download>⬇ Download</a>` : ''}</li>`;
  }).join('');
  renderLatexStatus();
  const fertig = L.steps.every((s, i) => S.latex[S.tab + i]); $('#knotenLatex').classList.toggle('ok', fertig);
  $('#knotenLatex .dauer').textContent = fertig ? '✓ Eingerichtet' : 'Online · ca. 15 Min.';
}
function renderLatexFix() {
  $('#dateien').innerHTML = VORLAGE_DATEIEN.map(x => `<li><code>${esc(x.f)}</code><span>${esc(x.d)}</span></li>`).join('');
  $('#latexPrompts').innerHTML = LATEX_PROMPTS.map((p, j) => `<div class="lp" id="lp-${j}"><span class="lp-ok">✓ Bereits gemacht</span>${promptKarte('L-' + j, p)}</div>`).join('');
  renderLatexStatus();
}

/* ---------- Einrichtung ---------- */
function setupListe() {
  return [...SETUP_COMMON.map((x, i) => ({ ...x, id: 'c' + i, g: 'Für alle Pakete' })),
    ...(S.pkg ? SETUP[S.pkg].map((x, i) => ({ ...x, id: S.pkg + i, g: 'Für dein Paket: ' + PKG[S.pkg].name })) : [])];
}
function renderEinr() {
  const L = setupListe(); let g = '', h = '';
  L.forEach(x => {
    if (x.g !== g) { if (g) h += '</ol>'; g = x.g; h += `<div class="gruppe">${esc(g)}</div><ol class="check">`; }
    const ok = S.setup[x.id];
    h += `<li class="${ok ? 'ok' : ''}"><button class="hak" data-s="${x.id}" aria-label="${esc(x.t)} abhaken" aria-pressed="${!!ok}">✓</button><div class="t"><strong>${esc(x.t)}</strong><span>${esc(x.d)}</span>${infoKnopf(x.t, x.t)}${x.zip ? `<div class="copyrow"><a class="btn petrol" href="${x.zip}" download>⬇ ${esc(x.zipT || 'Herunterladen')}</a></div>` : ''}${x.kopie ? `<div class="copyrow"><button class="btn" data-copy="${x.kopie}">🤖 Team-Masterprompt kopieren</button></div>` : ''}${x.code ? `<div class="copyrow"><button class="btn hell" data-code="${x.id}">JSON kopieren</button></div><pre class="code">${esc(x.code)}</pre>` : ''}</div></li>`;
  });
  h += '</ol>'; if (!S.pkg) h += '<p class="note">Wähle oben ein Paket, dann erscheinen hier die passenden Schritte.</p>';
  $('#einrListe').innerHTML = h;
  const n = L.filter(x => S.setup[x.id]).length;
  $('#einrZ').textContent = n + ' / ' + L.length + ' eingerichtet'; $('#einrB').style.width = (L.length ? n / L.length * 100 : 0) + '%';
  $('#schrHinweis').textContent = S.gate ? 'Schranke ist offen. Gute Fahrt!' : (n < L.length ? 'Noch nicht alles abgehakt – du kannst trotzdem weiter.' : 'Alles bereit!');
  $('#schranke').textContent = S.gate ? '✓ Schranke offen – zum Arbeitsweg ↓' : 'Schranke öffnen →';
  $('#einrichtung').classList.toggle('offen', S.gate); $('#weg').classList.toggle('zu', !S.gate);
  $('#einrT').textContent = S.gate ? 'Freie Fahrt!' : 'Halt! Erst einrichten';
  $('#einrL').textContent = S.gate ? 'Die Ampel ist grün. Dein Arbeitsweg ist frei, unten geht es los.' : 'Hake ab, was erledigt ist. Wenn alles steht, öffnest du die Schranke und dein Arbeitsweg beginnt.';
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
const TOOLKEY = { master: 'chat', buecher: 'search', auslesen: 'books', stil: 'style', latexfinal: 'latex', rohtext: 'chat', gliederung1: 'chat', gliederung2: 'chat', pruefer: 'chat', expose: 'chat', regeln: 'chat', pruefen: 'ref', abgabe: 'chat' };
function promptText(p) { if (p.roh) return p.a; const t = (S.mode === 'a' || !p.b) ? p.a : p.b; return t.includes('DATEI-REGEL') ? t : t + DATEI_REGEL; }
function renderStationen() {
  const pk = S.pkg || 'p2';
  $('#uebersicht').innerHTML = STEPS.map((s, i) => `<a href="#st-${s.id}" class="${S.done[s.id] ? 'ok' : ''}" data-go="${s.id}" style="--c:${FARBEN[i]}"><b>${i + 1}</b><span>${esc(s.title)}<small>${esc(s.why.split('.')[0])}.</small></span></a>`).join('') +
    `<a href="#skills" class="ziel" style="--c:var(--gold)"><b>★</b><span>Bonus: Skills<small>Claude mit geprüften Zusatz-Anleitungen</small></span></a>`;
  $('#stationen').innerHTML = STEPS.map((s, i) => {
    const auf = S.open[s.id], ok = S.done[s.id], tk = TOOLKEY[s.id];
    return `<article class="st ${auf ? 'auf' : ''} ${ok ? 'ok' : ''}" id="st-${s.id}" style="--c:${FARBEN[i]}">
    <span class="nr" aria-hidden="true">${i + 1}</span>
    <div class="st-karte">
    <button class="st-kopf" data-auf="${s.id}" aria-expanded="${!!auf}"><span class="mnr">${ok ? '✓' : i + 1}</span><span><h3>${esc(s.title)} <span class="pfeil">▾</span></h3><p>${esc(s.why)}</p></span>${ikon(i)}</button>
    <div class="st-body">${auf ? szene(pk, i) : ''}
      ${infoKnopf('st-' + s.id, s.title).replace('infoknopf', 'infoknopf gross').replace('ⓘ Genau erklärt', 'ⓘ Genau so geht\'s, Schritt für Schritt')}
      <div>${tk ? `<span class="tool">🧰 Dein Tool: ${esc(PKG[pk].tools[tk])}</span>` : ''}${s.id === 'regeln' ? `<span class="tool">Modus jetzt: ${S.mode === 'a' ? 'A · Entwürfe erlaubt' : 'B · nur Recherche und Feedback'}</span>` : ''}${s.id === 'latexfinal' ? `<span class="tool">📄 Vorlage: <a href="#latex">oben bei LaTeX</a></span>` : ''}</div>
      <div class="boxen ${s.decision ? '' : 'eins'}"><div class="box"><h4>So geht's</h4><ol class="sogehts">${s.todo.map(t => `<li>${esc(t)}</li>`).join('')}</ol></div>
      ${s.decision ? `<div class="box"><h4>Deine Entscheidung</h4><div class="mwahl" style="grid-template-columns:1fr">${['a', 'b'].map(m => `<button data-m="${m}" aria-pressed="${S.mode === m}"><strong>${m === 'a' ? 'Modus A · KI-Entwürfe erlaubt' : 'Modus B · nur Recherche und Feedback'}</strong></button>`).join('')}</div></div>` : ''}</div>
      ${s.prompts.length ? `<h4 class="ph4">🤖 Prompts zum Kopieren</h4>` : ''}
      ${s.prompts.map((p, j) => promptKarte(i + '-' + j, p, true)).join('')}
      <div class="fuss"><button class="btn ${ok ? 'hell' : 'gruen'}" data-done="${s.id}">${ok ? '↺ Doch nicht erledigt' : '✓ Als erledigt markieren'}</button>
        <details class="notiz" ${S.notes[s.id] ? 'open' : ''}><summary>✎ Meine Notizen</summary><textarea id="n-${s.id}" data-n="${s.id}" placeholder="Was ist dir hier wichtig, was ist offen?">${esc(S.notes[s.id] || '')}</textarea><div class="gespeichert" id="g-${s.id}"></div></details></div>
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
  if (id.startsWith('L-')) return LATEX_PROMPTS[+id.slice(2)];
  const [i, j] = id.split('-'); return STEPS[i].prompts[j];
}

/* ---------- Skills ---------- */
function renderSkills() {
  $('#skillSteps').innerHTML = SKILL_STEPS.map((s, i) => `<li><span class="nrpunkt">${i + 1}</span><div class="t"><span>${esc(s)}</span></div></li>`).join('');
  $('#pr-skill').textContent = SKILL_PROMPT; $('#pr-regel').textContent = REGEL_CHECK;
  const farbe = { gruen: '#22b05a', gelb: '#e0a800', rot: '#e2493b' }, hg = { gruen: '#dff5e6', gelb: '#fff3c4', rot: '#fde0dc' }, txt = { gruen: '🟢 Empfohlen', gelb: '🟡 Mit Einschränkung', rot: '🔴 Nicht empfohlen' };
  $('#skgrid').innerHTML = SKILLS.map(s => `<article class="sk" style="--c:${farbe[s.ampel]}">
    <span class="ampel" style="background:${hg[s.ampel]}">${txt[s.ampel]}</span>
    <h3>${esc(s.name)}</h3><p>${esc(s.what)}</p><p class="note">Scan: ${esc(s.scan)}</p>
    <div class="pm"><b>👍 Vorteile</b>${esc(s.pro)}<b>👎 Nachteile</b>${esc(s.con)}<b>Für wen</b>${esc(s.fit)}</div>
    <div class="links">${s.zip ? `<a class="btn hell" href="${esc(s.zip)}" download>⬇ Geprüfte ZIP</a>` : ''}<a class="btn hell" href="${esc(s.url)}" target="_blank" rel="noopener">GitHub ↗</a></div></article>`).join('');
}

/* ---------- Landschaft + Deko beim Scrollen ---------- */
function deko() { if (window.BAWelt) { BAWelt.setze(S.pkg || 'p2'); BAWelt.groesse(); } }

/* ---------- Navigation markieren ---------- */
function navBeobachten() {}

/* ---------- Ereignisse ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('button,a'); if (!t) return;
  if (t.matches('.wahl')) return waehle(t.dataset.k);
  if (t.closest('.chips')) { const q = t.closest('.chips').dataset.q; S.q[q] = t.dataset.v; $$(`.chips[data-q=${q}] .chip`).forEach(c => c.setAttribute('aria-pressed', c === t)); save(); return rat(); }
  if (t.dataset.t) { S.tab = t.dataset.t; save(); return renderLatex(); }
  if (t.dataset.l) { S.latex[t.dataset.l] = !S.latex[t.dataset.l]; save(); return renderLatex(); }
  if (t.dataset.s) { S.setup[t.dataset.s] = !S.setup[t.dataset.s]; save(); return renderEinr(); }
  if (t.dataset.copy === 'proto') return kopiere(PROTO_TEMPLATE);
  if (t.dataset.copy === 'master') return kopiere(promptText({ a: MASTER_A, b: MASTER_B }));
  if (t.dataset.copy === 'skill') return kopiere(SKILL_PROMPT);
  if (t.dataset.copy === 'regel') return kopiere(REGEL_CHECK);
  if (t.dataset.code) { const x = setupListe().find(v => v.id === t.dataset.code); return kopiere(x.code); }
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
      S.gate = true; S.klapp = Object.assign(S.klapp || {}, { weg: true }); save(); klappSync(); renderEinr(); toast('🟢 Freie Fahrt – dein Arbeitsweg ist offen!');
      if (!STEPS.some(s => S.open[s.id])) { S.open.regeln = true; renderStationen(); }
      setTimeout(() => $('#weg').scrollIntoView({ behavior: 'smooth' }), 700);
    };
    requestAnimationFrame(schritt); return;
  }
  if (t.dataset.m) { S.mode = t.dataset.m; save(); renderStationen(); return toast('Modus ' + S.mode.toUpperCase() + ' aktiv – Prompts angepasst'); }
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
  if (t.id === 'export') {
    const blob = new Blob([JSON.stringify({ app: 'ba-wegweiser', version: 1, gesichert: new Date().toISOString(), stand: S }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'BA-Wegweiser-Stand-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); return toast('Stand gesichert ✓');
  }
  if (t.id === 'reset') {
    if (t.dataset.sicher) { S = LEER(); save(); location.reload(); }
    else { t.dataset.sicher = 1; t.textContent = 'Wirklich alles löschen? Nochmal klicken'; setTimeout(() => { delete t.dataset.sicher; t.textContent = 'Alles zurücksetzen'; }, 4000); }
  }
});
let tipp;
document.addEventListener('input', e => {
  const id = e.target.dataset.n; if (!id) return;
  S.notes[id] = e.target.value; save();
  const g = document.getElementById('g-' + id); if (g) { g.textContent = 'Gespeichert ✓'; clearTimeout(tipp); tipp = setTimeout(() => g.textContent = '', 1500); }
});
$('#import')?.addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const d = JSON.parse(await f.text()); const st = d.stand || d;
    if (typeof st !== 'object' || !('done' in st)) throw 0;
    S = Object.assign(LEER(), st); save(); toast('Stand geladen ✓'); setTimeout(() => location.reload(), 600);
  } catch (err) { toast('Diese Datei passt nicht'); }
  e.target.value = '';
});

let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { deko(); alleGleiter(); }, 250); });
document.fonts?.ready.then(alleGleiter);

/* ---------- Zugeklappte Abschnitte (wie Zielplanung, Jay 21.12.) ----------
   Anfangs sieht man nur Schritt 0 und die drei Karten. Jeder Abschnitt öffnet sich erst per Klick
   und bleibt offen (wird gespeichert). Links, Sprünge und „Zum letzten Stand“ klappen automatisch auf. */
const KLAPP = [
  { id: 'pakete', nr: '1', t: 'Paket wählen', d: () => S.pkg ? 'Gewählt: ' + PKG[S.pkg].name : 'Kostenlos, Bestwert oder Premium+' },
  { id: 'latex', nr: '2', t: 'LaTeX einrichten', d: () => 'Deine KI und die Vorlage in Overleaf · ca. 15 Min.' },
  { id: 'einrichtung', nr: '2b', t: 'Tools einrichten', d: () => S.gate ? 'Schranke offen ✓' : 'Grenzkontrolle: einmal alles bereitlegen' },
  { id: 'weg', nr: '3', t: 'Dein Arbeitsweg', d: () => '13 Stationen bis zur Abgabe' },
  { id: 'skills', nr: '★', t: 'Mehr zu den Skills', d: () => 'Was die geprüften Skills können (einrichten geht oben bei „Deine KI einrichten“)' }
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
  document.documentElement.classList.toggle('ba-pakete-zu', !S.klapp.pakete);
  allesZuKnopf();
  document.documentElement.classList.toggle('ba-einr-zu', !S.klapp.einrichtung);
  if (window.BAWelt) BAWelt.groesse();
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
    $('#infoT').textContent = I.t || ik.dataset.titel || 'So geht\'s';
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

renderKarten(); renderVgl(); zeichneWege(); renderLatex(); renderLatexFix(); renderEinr(); renderStationen(); renderSkills();
$$('.chips').forEach(c => { const v = S.q[c.dataset.q]; c.querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); }); rat();
navBeobachten();
if (location.hash.length > 1) { aufFuer(document.getElementById(location.hash.slice(1))); setTimeout(() => { const z = document.getElementById(location.hash.slice(1)); if (z) z.scrollIntoView(); }, 400); }

/* ---------- Immer oben starten, Knopf „Zum letzten Stand“ ---------- */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (location.hash.length <= 1) scrollTo(0, 0);
const POS_KEY = 'ba-wegweiser-pos';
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
/* ---------- Promptanleitung ---------- */
{
  const dlg = $('#ph'); if (!dlg) return;
  S.ph = S.ph || {};
  $('#phRegeln').innerHTML = PROMPT_HILFE.map(f => `<li><strong>${esc(f.t)}</strong> ${esc(f.d)}</li>`).join('');
  $('#phForm').innerHTML = PROMPT_HILFE.map(f => {
    const v = esc(S.ph[f.k] || '');
    const feld = f.typ === 'wahl'
      ? `<select id="ph-${f.k}" data-ph="${f.k}"><option value="">– bitte wählen –</option>${f.wahl.map(w => `<option ${S.ph[f.k] === w ? 'selected' : ''}>${esc(w)}</option>`).join('')}</select>`
      : f.gross ? `<textarea id="ph-${f.k}" data-ph="${f.k}" rows="3" placeholder="${esc(f.ph)}">${v}</textarea>`
      : `<input id="ph-${f.k}" data-ph="${f.k}" placeholder="${esc(f.ph)}" value="${v}">`;
    return `<label for="ph-${f.k}"><span>${esc(f.t)}</span>${feld}</label>`;
  }).join('');
  $('#phBsp').textContent = PROMPT_BEISPIEL;
  const text = () => {
    const v = k => (S.ph[k] || '').trim(), z = [];
    if (v('rolle')) z.push(`Du bist meine ${v('rolle')}.`);
    if (v('stelle')) z.push(`Stelle in meiner Arbeit: ${v('stelle')}.`);
    if (v('worum')) z.push(`Thema und Forschungsfrage: ${v('worum')}`);
    z.push(`Meine Frage: ${v('frage') || '[DEINE FRAGE]'}`);
    if (v('material')) z.push(`Mein Material:\n${v('material')}`);
    if (v('form')) z.push(`So soll die Antwort aussehen: ${v('form')}.`);
    z.push(`Regeln: ${PROMPT_GRENZEN[S.mode === 'a' ? 'a' : 'b']}${v('grenzen') ? ' ' + v('grenzen') : ''}`);
    z.push('Wenn dir etwas fehlt, frag mich zuerst nach, bevor du antwortest.');
    return z.join('\n') + DATEI_REGEL;
  };
  const zeige = () => {
    $('#phText').textContent = text();
    const fehlt = PROMPT_HILFE.filter(f => f.k !== 'grenzen' && f.k !== 'material' && !(S.ph[f.k] || '').trim()).length;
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

