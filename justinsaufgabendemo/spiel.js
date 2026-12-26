/* Spiel-Schicht über den Aufgabenseiten: Level, Punkte, Spielwelt mit Figur, Karten und Stempel. */
(() => {
'use strict';
const App = window.AufgabenApp, { S, A, esc } = App, L = window.LEVEL, $ = s => document.querySelector(s);
const FARBEN = [['#d6472f', 'Rot'], ['#2f6fde', 'Blau'], ['#1d8f49', 'Grün'], ['#7347b8', 'Lila']];
const XP = 100;                                   // Punkte je Aufgabe
S.figur = S.figur || { name: '', farbe: 0 }; S.karten = S.karten || {}; S.gefeiert = S.gefeiert || 1;
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Level und Punkte ---------- */
const imLevel = l => A.stationen.filter(s => s.level === l);
const level = () => { let l = 1; while (l < L.length && imLevel(l).every(App.fertig)) l++; return l; };
const anteil = st => 1 - App.offen(st) / App.teile(st).length;
const punkte = l => Math.round(imLevel(l).reduce((n, s) => n + anteil(s) * XP, 0));
App.gesperrt = st => st.level > level();

App.vor = st => {
  if (imLevel(st.level)[0] !== st) return '';
  const zu = App.gesperrt(st), l = L[st.level - 1];
  return `<div class="level-kopf ${zu ? 'zu' : ''}"><b>${st.level}</b><div><h2>${l.name}</h2><p>${zu ? `Öffnet sich, sobald du Level ${st.level} erreichst.` : l.satz}</p></div></div>`;
};
// Leben/Business und der Bezug zueinander stehen in jeder Aufgabe
A.stationen.forEach(st => {
  st.intro = `<span class="art ${st.art === 'Business' ? 'business' : ''}">${st.art}</span>${st.intro ? '<br>' + st.intro : ''}`;
  const b = st.bloecke[st.bloecke.length - 1];
  b.html = (b.html || '') + `<p class="tipp" style="max-width:none"><b>${st.art === 'Leben' ? 'Was dir das im Business bringt' : 'Was dir das im Leben bringt'}:</b> ${st.transfer}</p>`;
});

/* ---------- Karten und Stempel ---------- */
const FARBE = [['♥', '#c0282d'], ['♠', '#1b1d3c'], ['♦', '#c0282d'], ['♣', '#1b1d3c']], WERT = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
let frisch = null, offeneKarte = null;
App.bloecke.karten = (st, b, bi) => `<div class="karten">${Array.from({ length: b.anzahl }, (_, i) => {
  const k = `${st.id}-${bi}-${i}`, d = S.karten[k], [f, c] = FARBE[i % 4];
  if (!S.hak[k]) return `<button data-karte="${k}" data-nr="${i + 1}" aria-label="Karte ${i + 1} von ${b.anzahl} einsammeln"><span class="plus">+</span>Person ${i + 1}</button>`;
  const e = `${WERT[i]}<br>${f}`;
  return `<button class="da ${frisch === k ? 'frisch' : ''}" style="--k:${c}" data-karte="${k}" data-nr="${i + 1}" aria-label="Karte ${i + 1}, ${esc(d ? d.n : 'eingesammelt')}, ansehen"><span class="ecke">${e}</span><span class="gross">${f}</span><span class="wer">${esc(d ? d.n : 'Person ' + (i + 1))}</span><span class="ecke u">${e}</span></button>`;
}).join('')}</div>`;
App.bloecke.stempel = (st, b, bi) => `<div class="stempel">${Array.from({ length: b.anzahl }, (_, i) => {
  const k = `${st.id}-${bi}-${i}`; return `<button data-stempel="${k}" aria-pressed="${!!S.hak[k]}"><b>${S.hak[k] ? '✓' : i + 1}</b>${b.wort}</button>`;
}).join('')}</div>`;

document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.stempel) { const k = t.dataset.stempel; App.setze(k, !S.hak[k]); const n = document.querySelector(`[data-stempel="${k}"]`); if (n) n.focus({ preventScroll: true }); return; }
  if (t.dataset.karte) {
    offeneKarte = t.dataset.karte; const d = S.karten[offeneKarte] || { n: '', g: '' };
    $('#karteT').textContent = 'Karte ' + t.dataset.nr; $('#kName').value = d.n; $('#kStory').value = d.g; $('#kWeg').hidden = !S.hak[offeneKarte];
    return $('#karteDlg').showModal();
  }
  if (t.id === 'kZu') return $('#karteDlg').close();
  if (t.id === 'kWeg') { delete S.karten[offeneKarte]; $('#karteDlg').close(); return App.setze(offeneKarte, false); }
  if (t.dataset.farbe) { S.figur.farbe = +t.dataset.farbe; App.sichern(); return figurZeigen(); }
  if (t.id === 'feierOk') return $('#feier').close();
  if (t.id === 'vorspulen') { const st = App.naechste(); if (!st) return App.toast('Alles erledigt'); App.teile(st).forEach(k => { S.hak[k] = true; }); S.auf = null; App.sichern(); App.render(); return nachOben(); }
  if (t.id === 'neustart') { try { localStorage.removeItem(A.key); } catch (x) { /* egal */ } scrollTo({ top: 0, behavior: 'instant' }); return location.reload(); }
});
$('#karteForm').addEventListener('submit', () => {
  const n = $('#kName').value.trim() || 'Ohne Namen'; S.karten[offeneKarte] = { n, g: $('#kStory').value.trim() };
  frisch = S.hak[offeneKarte] ? null : offeneKarte; App.setze(offeneKarte, true); frisch = null;
});
const nachOben = () => scrollTo({ top: 0 });
$('#feier').addEventListener('close', () => { const nx = App.naechste(); S.auf = nx ? nx.id : null; App.sichern(); App.render(); nachOben(); setTimeout(laufen, ruhig ? 0 : 500); });

/* ---------- Spielwelt ---------- */
const WEG = 'M70 372 C170 330 250 404 350 372 S520 300 640 338 S850 408 960 344 S1130 292 1220 300 S1290 214 1390 196 S1450 120 1500 104';
const PUNKTE = [.02, .24, .5, .76, 1];            // Lage der Level auf dem Weg
const DEKO = [['wegweiser', 40, 236, 84], ['baum', 190, 252, 96], ['lagerfeuer', 226, 372, 66], ['muehle', 420, 218, 112], ['haus', 520, 214, 92], ['kirschbaum', 700, 232, 100], ['kaffee', 560, 372, 60],
  ['laufschuh', 790, 268, 62], ['wecker', 1010, 384, 62], ['leuchtturm', 1040, 176, 112], ['baum', 850, 236, 78], ['waage', 1310, 330, 72], ['fernglas', 1180, 216, 56]];
$('#welt').innerHTML = `<title id="weltTitel">Dein Weg durch fünf Level bis zum Gipfel</title>
  <defs><linearGradient id="hi" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#bfe3ee"/><stop offset=".5" stop-color="#ffe3b0"/><stop offset=".78" stop-color="#f3b79b"/><stop offset="1" stop-color="#8f8cc4"/></linearGradient></defs>
  <rect width="1600" height="460" fill="url(#hi)"/><circle cx="800" cy="110" r="42" fill="#fff4cf"/>
  <g fill="#fff" opacity=".8"><path d="M150 96q12 -30 44 -22q14 -28 46 -14q30 -8 34 22q22 2 20 14z"/><path d="M560 74q10 -24 36 -18q12 -22 38 -10q24 -6 28 18q16 2 16 10z"/></g>
  <path d="M0 262Q200 196 420 242T860 226T1240 250V460H0Z" fill="#b7d3a2"/>
  <path d="M1080 460L1300 226L1360 250L1500 104L1600 190V460Z" fill="#7d86b0"/><path d="M1500 104L1450 158L1476 152L1498 172L1522 148L1556 156Z" fill="#fff"/><path d="M1300 226L1230 300L1290 330L1360 250Z" fill="#949cc4"/>
  <path d="M0 312Q260 262 520 296T1000 280T1330 330T1600 350V460H0Z" fill="#93b878"/><path d="M0 420Q400 392 800 424T1600 410V460H0Z" fill="#7fa663"/>
  ${DEKO.map(([n, x, y, g]) => `<image href="/bilder/ziele/deko-${n}.svg" x="${x}" y="${y}" width="${g}" height="${g}"/>`).join('')}
  <path id="weg" d="${WEG}" fill="none" stroke="#f3e5c2" stroke-width="26" stroke-linecap="round"/><path d="${WEG}" fill="none" stroke="#c9a24a" stroke-width="3" stroke-dasharray="4 14" stroke-linecap="round"/>
  <g id="knoten"></g>
  <defs><linearGradient id="ne" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#f4f1e8" stop-opacity="0"/><stop offset=".3" stop-color="#f4f1e8" stop-opacity=".62"/><stop offset="1" stop-color="#f4f1e8" stop-opacity=".62"/></linearGradient></defs>
  <rect class="nebel" id="nebel" height="460" fill="url(#ne)"/>
  <g id="figur"><ellipse cy="2" rx="17" ry="5" fill="#000" opacity=".22"/>
    <rect class="bein a" x="-9" y="-22" width="7" height="22" rx="3.5" fill="#2b2f45"/><rect class="bein b" x="2" y="-22" width="7" height="22" rx="3.5" fill="#2b2f45"/>
    <g class="koerper"><rect x="-19" y="-49" width="11" height="22" rx="5" fill="#8a5a2c"/><rect id="jacke" x="-13" y="-52" width="26" height="33" rx="11"/><circle cy="-64" r="14" fill="#f2c9a0"/><path id="muetze" d="M-15 -66a15 15 0 0 1 30 0z"/><circle cx="5" cy="-62" r="2" fill="#2b2f45"/><circle cx="11" cy="-62" r="2" fill="#2b2f45"/></g></g>`;
const weg = $('#weg'), lang = weg.getTotalLength(), figur = $('#figur');
let pos = null, raf = 0;
const ort = () => { const l = level(); return l === L.length ? 1 : PUNKTE[l - 1] + (PUNKTE[l] - PUNKTE[l - 1]) * punkte(l) / (imLevel(l).length * XP) * .86; };
function stelle(p, folgen) {
  const q = weg.getPointAtLength(p * lang); figur.setAttribute('transform', `translate(${q.x} ${q.y})`);
  const box = $('#weltLauf'); if (folgen && box.scrollWidth > box.clientWidth) box.scrollLeft = q.x / 1600 * box.scrollWidth - box.clientWidth / 2;
}
function laufen() {
  const z = ort(), v = pos === null ? z : pos; cancelAnimationFrame(raf);
  if (pos === null || ruhig || Math.abs(z - v) < .001) { pos = z; figur.classList.remove('geht'); return stelle(z, true); }
  const t0 = performance.now(), dauer = 700 + Math.abs(z - v) * 9000; figur.classList.add('geht');
  const schritt = t => {
    const u = Math.min(1, Math.max(0, (t - t0) / dauer)), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
    pos = v + (z - v) * e; stelle(pos, true);
    if (u < 1) raf = requestAnimationFrame(schritt); else figur.classList.remove('geht');
  };
  raf = requestAnimationFrame(schritt);
}
function figurZeigen() {
  const f = FARBEN[S.figur.farbe][0]; $('#jacke').setAttribute('fill', f); $('#muetze').setAttribute('fill', f);
  $('#farben').innerHTML = FARBEN.map(([c, n], i) => `<button type="button" data-farbe="${i}" aria-label="${n}" aria-pressed="${S.figur.farbe === i}" style="--f:${c}"></button>`).join('');
  $('#hudName').textContent = (S.figur.name ? S.figur.name + ' · ' : '') + L[level() - 1].name;
}
$('#spielname').value = S.figur.name;
$('#spielname').addEventListener('input', e => { S.figur.name = e.target.value.trim(); App.sichern(); figurZeigen(); });

/* ---------- Anzeige nach jeder Änderung ---------- */
App.nachRender = () => {
  const l = level(), ende = l === L.length, soll = imLevel(l).length * XP, hat = punkte(l);
  $('#levelPille').textContent = 'Level ' + l; $('#hudLevel').textContent = 'Level ' + l; figurZeigen();
  $('#xpBalken').style.width = (ende ? 100 : hat / soll * 100) + '%';
  $('#xpText').textContent = ende ? 'Alle Aufgaben geschafft' : `${hat} von ${soll} Punkten bis Level ${l + 1}`;
  $('#figurwahl').hidden = l > 1;
  const nx = App.naechste(); $('#weiter').textContent = nx ? (anteil(nx) ? 'Weiterspielen' : 'Zur Aufgabe') : 'Zum Ziel';
  $('#knoten').innerHTML = PUNKTE.map((p, i) => { const q = weg.getPointAtLength(p * lang), da = i < l;
    return `<g transform="translate(${q.x} ${q.y})"><circle r="21" fill="${da ? '#1b1d3c' : '#8b8474'}" stroke="${da ? '#e3b93c' : '#fff'}" stroke-width="4"/><text y="7" text-anchor="middle" font-size="20" fill="#fff">${i + 1}</text></g>`; }).join('');
  const nebel = $('#nebel');
  if (l >= L.length - 1) nebel.style.opacity = 0; else { const x = weg.getPointAtLength(PUNKTE[l] * lang).x + 10; nebel.setAttribute('x', x); nebel.setAttribute('width', 1600 - x); nebel.style.opacity = 1; }
  if (l > S.gefeiert) { S.gefeiert = l; App.sichern(); feiern(l); }
  else if (!$('#feier').open) laufen();
};
function feiern(l) {
  $('#feierNr').textContent = l; $('#feierT').textContent = l === L.length ? 'Du bist oben!' : `Level ${l} erreicht`;
  $('#feierP').textContent = l === L.length ? L[l - 1].satz : `${L[l - 1].name}: ${L[l - 1].satz}`;
  $('.konfetti').innerHTML = Array.from({ length: 36 }, (_, i) => `<i style="left:${(i * 29) % 100}%;background:${['#cc9b00', '#d6472f', '#2f6fde', '#1d8f49'][i % 4]};animation-delay:${(i % 9) * .11}s"></i>`).join('');
  $('#feier').showModal();
}
})();
