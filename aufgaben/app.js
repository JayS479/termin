/* Aufgabenseiten · gemeinsame Logik.
   Die Inhalte stehen je Seite in inhalte.js (window.AUFGABEN). Der Stand wird automatisch
   im Browser gespeichert (localStorage, ein eigener Schlüssel je Seite). Es wird nichts versendet.

   AUFGABEN = {
     key, fragen?: [{ t, ja: ZIEL, nein: ZIEL }],   ZIEL = Nummer der nächsten Frage (0, 1, 2 …) oder { start, ohne: [ids], antwort }
     fotos?: { name: { datei, alt } },              leere datei = Platz ist vorgesehen, sichtbar nur mit ?plaetze=1 in der Adresse
     stationen: [{ id, titel, kurz, bild, farbe, intro?, bloecke: [{ titel?, text?, foto?, teile?: [{ t, d?, kopie?, foto?, download?: { datei, t } }], html?, art? }],
                   quellen?, notiz?, spaeter? }]   spaeter = kommt nach dem Ziel, zählt nicht zum Fortschritt
   }
   Erweiterungen (optional) hängen sich an window.AufgabenApp: bloecke[art], gesperrt(st), vor(st), nachRender(). */
(() => {
'use strict';
const A = window.AUFGABEN, $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Speicher ---------- */
let S = { antwort: {}, hak: {}, auf: null, notiz: {} };
try { Object.assign(S, JSON.parse(localStorage.getItem(A.key) || '{}')); } catch (e) { /* ohne Speicher nutzbar */ }
const sichern = () => { try { localStorage.setItem(A.key, JSON.stringify(S)); } catch (e) { /* egal */ } };

const App = window.AufgabenApp = { A, S, esc, sichern, bloecke: {}, gesperrt: () => false, vor: () => '', nachRender: () => {} };

/* ---------- Stand berechnen ---------- */
const teile = st => st.bloecke.flatMap((b, bi) => (b.teile || Array.from({ length: b.anzahl || 0 }, () => ({}))).map((t, i) => `${st.id}-${bi}-${i}`));
/* Fragen am Anfang: der Reihe nach folgen, bis ein Startschritt feststeht */
const pfad = () => {
  const reihe = []; let i = 0;
  while (typeof i === 'number') { reihe.push(i); const a = S.antwort[i]; if (!a) return { reihe, ergebnis: null }; i = A.fragen[i][a]; }
  return { reihe, ergebnis: i };
};
const einstieg = () => A.fragen ? pfad().ergebnis : null;
const egal = st => { const e = einstieg(); return !!(e && e.ohne && e.ohne.includes(st.id)); };
const offen = st => teile(st).filter(k => !S.hak[k]).length;
const fertig = st => offen(st) === 0;
const aktive = () => A.stationen.filter(st => !egal(st) && !st.spaeter);
const naechste = () => aktive().find(st => !fertig(st) && !App.gesperrt(st));
Object.assign(App, { teile, offen, fertig, egal, aktive, naechste });

/* ---------- Anzeige ---------- */
const bild = n => `/bilder/ziele/deko-${n}.svg`;
const banner = st => `<svg class="banner" viewBox="0 0 900 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <rect width="900" height="150" fill="color-mix(in srgb, ${st.farbe} 24%, #fff6dc)"/><circle cx="730" cy="42" r="22" fill="#fff6c9"/>
  <path d="M0 96Q220 40 450 88T900 78V150H0Z" fill="#b5d19b"/><path d="M0 128Q260 92 520 122T900 114V150H0Z" fill="#8fb173"/>
  <path d="M420 150Q470 122 540 104" stroke="#f1e4c3" stroke-width="16" fill="none" stroke-linecap="round"/>
  <image href="${bild(st.bild)}" x="560" y="28" width="106" height="106"/><image href="${bild('baum')}" x="230" y="44" width="86" height="86"/></svg>`;

const plaetze = /[?&]plaetze=1/.test(location.search);
function foto(n) {
  const f = A.fotos[n]; if (f.datei) return `<img class="foto" src="${f.datei}" alt="${esc(f.alt)}" loading="lazy">`;
  return plaetze ? `<span class="foto platz">Platz für Screenshot „${n}“: ${esc(f.alt)}</span>` : '';
}
function blockHtml(st, b, bi, jetzt) {
  let h = (b.titel ? `<h4>${b.titel}</h4>` : '') + (b.text ? `<p>${b.text}</p>` : '') + (b.foto ? foto(b.foto) : '');
  if (b.art) h += App.bloecke[b.art](st, b, bi);
  else if (b.teile) h += `<ul class="haken">${b.teile.map((t, i) => {
    const k = `${st.id}-${bi}-${i}`, ok = !!S.hak[k];
    return `<li class="${ok ? 'ok' : k === jetzt ? 'jetzt' : ''}"><label><input type="checkbox" data-hak="${k}" ${ok ? 'checked' : ''}><span>${t.t}${t.d ? `<span class="d">${t.d}</span>` : ''}</span></label>${t.download && t.download.datei ? `<a class="mini" href="${t.download.datei}" download>${t.download.t}</a>` : ''}${t.kopie ? `<button class="mini" data-kopie="${esc(t.kopie)}" aria-label="Namen „${esc(t.kopie)}“ kopieren">Name kopieren</button>` : ''}${t.foto ? foto(t.foto) : ''}</li>`;
  }).join('')}</ul>`;
  return h + (b.html || '');
}
function stationHtml(st, i, neu) {
  const zu = App.gesperrt(st), auf = S.auf === st.id && !zu, e = egal(st), ok = fertig(st), n = teile(st).length, o = offen(st);
  const jetzt = teile(st).find(k => !S.hak[k]);
  const stand = zu ? 'Noch gesperrt' : ok ? 'Erledigt' : e ? 'Hast du schon, kannst du überspringen' : o < n ? `${n - o} von ${n} erledigt` : st.kurz;
  const danach = st.spaeter ? null : aktive().filter(x => x !== st && !fertig(x))[0];
  return App.vor(st) + `<article class="st ${auf ? 'auf' : ''} ${auf && neu ? 'neu' : ''} ${ok ? 'ok' : e ? 'egal' : ''} ${zu ? 'zu' : ''}" id="st-${st.id}" style="--c:${st.farbe}">
  <button class="st-kopf" data-auf="${st.id}" aria-expanded="${auf}" ${zu ? 'disabled' : ''}><span class="nr">${ok ? '✓' : i + 1}</span>
    <span><h3>${st.titel}</h3><small>${stand}</small></span><img src="${bild(st.bild)}" alt=""><span class="pf"></span></button>
  ${auf ? `<div class="st-innen">${banner(st)}${st.intro ? `<p>${st.intro}</p>` : ''}${st.bloecke.map((b, bi) => blockHtml(st, b, bi, jetzt)).join('')}
    ${st.notiz ? `<div class="notiz"><label for="n-${st.id}">${st.notiz}</label><textarea id="n-${st.id}" data-notiz="${st.id}">${esc(S.notiz[st.id] || '')}</textarea></div>` : ''}
    ${st.quellen ? `<p class="quellen">Quellen: ${st.quellen}</p>` : ''}
    <div class="fuss">${ok ? (danach ? `<button class="btn gruen" data-weiter="${danach.id}">Weiter: ${danach.titel}</button>` : `<button class="btn gruen" data-weiter="ziel">Zum Ziel</button>`)
      : `<span>Noch ${o} offen</span>`}</div></div>` : ''}</article>`;
}
let letzteAuf = null;
function render() {
  const f = document.activeElement, merk = f && (f.dataset.hak ? `[data-hak="${f.dataset.hak}"]` : f.dataset.auf ? `[data-auf="${f.dataset.auf}"]` : f.dataset.frage ? `[data-frage="${f.dataset.frage}"][data-antwort="${f.dataset.antwort}"]` : f.dataset.karte ? `[data-karte="${f.dataset.karte}"]` : '');
  if (A.fragen) {
    const { reihe, ergebnis: e } = pfad();
    $('#fragen').innerHTML = reihe.map(i => `<div class="frage" role="group" aria-labelledby="fr-${i}"><b id="fr-${i}">${A.fragen[i].t}</b><div class="janein">${[['ja', 'Ja'], ['nein', 'Nein']].map(([k, t]) => `<button data-frage="${i}" data-antwort="${k}" aria-pressed="${S.antwort[i] === k}">${t}</button>`).join('')}</div></div>`).join('');
    $('#antwort').innerHTML = e ? `<div class="antwort"><p>${e.antwort}</p><button class="btn" data-weiter="${e.start}">Zu Schritt ${A.stationen.findIndex(s => s.id === e.start) + 1}</button></div>` : '';
  }
  $('#stationen').innerHTML = A.stationen.map((st, i) => stationHtml(st, i, letzteAuf !== S.auf)).join('');
  letzteAuf = S.auf;
  const L = aktive(), n = L.filter(fertig).length, alle = L.flatMap(teile), hak = alle.filter(k => S.hak[k]).length;
  $('#stand').textContent = `${n} von ${L.length} ${A.wort || 'Schritten'} erledigt`;
  if ($('#standPille')) $('#standPille').textContent = `${Math.round(hak / alle.length * 100)} %`;
  $('#balken').style.width = hak / alle.length * 100 + '%';
  $('#ziel').hidden = n < L.length;
  $('#weiter').textContent = n === L.length ? 'Zum Ziel' : hak ? 'Weitermachen' : (A.startKnopf || 'Loslegen');
  App.nachRender();
  if (merk) { const el = document.querySelector(merk); if (el) el.focus({ preventScroll: true }); }
}
App.render = render;

/* ---------- Bewegen ---------- */
function hin(el) {
  if (!el) return;
  const l = $('.leiste').offsetHeight, k = $('.kopf').offsetHeight;
  scrollTo({ top: el.getBoundingClientRect().top + scrollY - k - l - 24 });
}
function oeffne(id) {
  if (id === 'ziel') return hin($('#ziel'));
  S.auf = id; sichern(); render();
  const el = document.getElementById('st-' + id); hin(el);
  el.querySelector('.st-kopf').focus({ preventScroll: true });
}
App.oeffne = oeffne;
let tt, sprung;
const toast = App.toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('an'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('an'), 2000); };
async function kopiere(text) {
  try { await navigator.clipboard.writeText(text); toast('Kopiert'); }
  catch (e) { toast('Kopieren ging nicht. Bitte abtippen: ' + text); }
}

/* ---------- Ereignisse ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  const d = t.dataset;
  if (t.id === 'weiter') {
    const nx = naechste();
    if (A.fragen && !einstieg() && nx) return hin($('#einstieg'));
    return oeffne(nx ? nx.id : 'ziel');
  }
  if (d.frage) {
    S.antwort[d.frage] = d.antwort; sichern(); render();
    const e = einstieg(); clearTimeout(sprung); if (e) sprung = setTimeout(() => oeffne(e.start), 900);   // kurz lesen lassen, dann zum passenden Schritt
    return;
  }
  if (d.auf) { if (S.auf === d.auf) { S.auf = null; sichern(); return render(); } return oeffne(d.auf); }
  if (d.weiter) return oeffne(d.weiter);
  if (d.kopie) return kopiere(d.kopie);
});
document.addEventListener('change', e => {
  const k = e.target.dataset.hak; if (!k) return;
  App.setze(k, e.target.checked);
});
App.setze = (k, an) => {
  if (an) S.hak[k] = true; else delete S.hak[k];
  sichern(); render();
};
document.addEventListener('input', e => { const id = e.target.dataset.notiz; if (id) { S.notiz[id] = e.target.value; sichern(); } });

/* ---------- Landschaft ---------- */
(() => {
  const land = document.createElement('div'); land.id = 'land'; land.setAttribute('aria-hidden', 'true');
  land.innerHTML = '<div class="boden"></div><div class="licht"></div>'; document.body.prepend(land);
  const boden = land.firstChild, licht = land.lastChild, D = ['wegweiser', 'baum', 'muehle', 'kirschbaum', 'ballon', 'schloss', 'leuchtturm', 'haus', 'lagerfeuer', 'gipfel'];
  let hoehe = 0, warte = 0;
  const malen = () => {
    warte = 0; boden.style.transform = `translate3d(0,${-scrollY}px,0)`;
    const t = Math.min(1, scrollY / Math.max(1, hoehe - innerHeight)); licht.style.background = `rgba(240,140,70,${(t * .28).toFixed(3)})`;
  };
  const messen = () => {
    const h = document.documentElement.scrollHeight; if (h === hoehe) return; hoehe = h; boden.style.height = h + 'px';
    boden.innerHTML = Array.from({ length: Math.max(3, Math.floor(h / 620)) }, (_, i) => `<img class="${i % 2 ? 'r' : 'l'}" src="${bild(D[i % D.length])}" alt="" style="top:${130 + i * 620}px">`).join(''); malen();
  };
  addEventListener('scroll', () => { if (!warte) warte = requestAnimationFrame(malen); }, { passive: true });
  new ResizeObserver(messen).observe(document.body); messen();
})();

addEventListener('DOMContentLoaded', render);
})();
