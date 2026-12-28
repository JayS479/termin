/*
 * Zielplanung (Businesspartner → Zielplanung): baut „Lebensplanung“ und „Shortcut“ aus zielplanung-daten.js.
 * Haken „Erledigt“ und Notizen bleiben nur in diesem Browser (localStorage), es wird nichts gesendet.
 */
(function () {
  var D = window.SF_ZIELPLANUNG;
  var wurzel = document.getElementById('zielplanung');
  if (!D || !wurzel) return;

  var SPEICHER = 'sf_zielplanung_v1';
  var stand = { erledigt: {}, notizen: {} };
  try { var s = JSON.parse(localStorage.getItem(SPEICHER) || 'null'); if (s) { stand.erledigt = s.erledigt || {}; stand.notizen = s.notizen || {}; stand.rv = s.rv; } } catch (e) { /* privat / gesperrt */ }
  // Realitätscheck neu sortiert (Jay 18.12.): 6-Monats-Strategie + Tägliche Aktivitäten zuerst → alte Haken/Notizen mitnehmen
  if (stand.rv !== 2) {
    var alt = { r1: 'r3', r2: 'r4', r3: 'r1', r4: 'r2' };
    ['erledigt', 'notizen'].forEach(function (f) {
      var neu = {};
      Object.keys(stand[f]).forEach(function (k) { neu[alt[k] || k] = stand[f][k]; });
      stand[f] = neu;
    });
    stand.rv = 2;
  }
  function sichern() { try { localStorage.setItem(SPEICHER, JSON.stringify(stand)); } catch (e) { /* egal */ } }

  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var bild = function (n, alt) { return '<img src="/bilder/ziele/' + esc(n) + '.webp" alt="' + esc(alt || '') + '" loading="lazy" decoding="async">'; };
  // „Lebensplanung Punkt 8“ im Text wird zum Knopf, der genau dorthin springt
  var verlinken = function (t) { return esc(t).replace(/Lebensplanung Punkt (\d+)/g, function (m, n) { return '<a class="zp-sprung" href="#zp-a' + n + '">Lebensplanung Punkt ' + n + ' →</a>'; }); };
  var liste = function (a) { return '<ul>' + (a || []).map(function (x) { return '<li>' + verlinken(x) + '</li>'; }).join('') + '</ul>'; };
  var karte = function (titel, inhalt, extra) { return '<div class="zp-karte' + (extra ? ' ' + extra : '') + '"><h4>' + titel + '</h4>' + inhalt + '</div>'; };
  var AUFTRAEGE = [];
  function auftrag(text) {
    if (!text) return '';
    AUFTRAEGE.push(text);
    return '<div class="zp-auftrag"><div class="kopfz"><h4>KI-Auftrag</h4><button type="button" class="zp-kopieren" data-auftrag="' + (AUFTRAEGE.length - 1) + '">Kopieren</button></div><p>' + esc(text) + '</p></div>';
  }
  function tunLeiste(id) {
    var fertig = !!stand.erledigt[id];
    return '<div class="zp-tun"><button type="button" class="zp-haken" data-erledigt="' + id + '" aria-pressed="' + fertig + '">' + (fertig ? 'Erledigt' : 'Als erledigt markieren') + '</button>' +
      '<details class="zp-notizen"' + (stand.notizen[id] ? ' open' : '') + '><summary>✎ Meine Notizen</summary><textarea data-notiz="' + id + '" rows="4" placeholder="Deine Gedanken zu diesem Schritt …">' + esc(stand.notizen[id] || '') + '</textarea><small>Bleibt nur in diesem Browser gespeichert.</small></details></div>';
  }

  // ---------- Lebensplanung ----------
  var A = D.anp, R = A.roots || {};
  var SINNE = [['👅', 'Schmecken'], ['🎧', 'Hören'], ['👃', 'Riechen'], ['👁️', 'Sehen'], ['✋', 'Fühlen']];
  var GEZ = [['💶', 'Geld'], ['⚡', 'Energie'], ['⏳', 'Zeit']];
  var symbole = function (a) { return '<div class="zp-symbole">' + a.map(function (s, i) { return '<span style="--i:' + i + '"><i aria-hidden="true">' + s[0] + '</i>' + s[1] + '</span>'; }).join('') + '</div>'; };

  // Jeder Schritt hat eigene Farbe + eigene Zeichnung (Traumwelt, Jay 18.12.): Sonnenaufgang → Meer → Abendrot
  var FARBEN = [['#ef7d57', '#b8482a', '#fff0e9'], ['#f29b38', '#a85c0a', '#fff3e4'], ['#e9b730', '#8a6600', '#fff8df'], ['#9cc23f', '#56740f', '#f4f9e4'],
    ['#4cb07a', '#21714a', '#e8f6ee'], ['#2fb3a3', '#126e62', '#e4f6f3'], ['#3aa5dd', '#166594', '#e5f3fb'], ['#5b86e5', '#2b53a8', '#e9effc'],
    ['#7a6ee0', '#473ca8', '#eeecfb'], ['#a768d8', '#6a3199', '#f4ecfb'], ['#d763b0', '#952a73', '#fbecf6'], ['#ec6a86', '#ab3250', '#fdecf0'], ['#e0a030', '#8c5d08', '#fdf4e2']];
  var IKONEN = ['ballon', 'haus', 'koffer', 'baum', 'schatz', 'schloss', 'leuchtturm', 'muehle', 'insel', 'kirschbaum', 'portal', 'steine', 'lagerfeuer'];
  function farbe(i) { var f = FARBEN[i % FARBEN.length]; return '--f:' + f[0] + ';--fd:' + f[1] + ';--fh:' + f[2]; }

  function schritt(s, i) {
    var id = 'a' + (i + 1), h = '';
    if (R.von && i === R.von - 1) h += '<div class="zp-roots zeigen"><span aria-hidden="true">🌳</span><div><b>' + esc(R.text) + '</b><small>Ziel der Schritte ' + R.von + ' bis ' + R.bis + '</small></div></div>';
    // Schritte starten zugeklappt (Jay 18.12.: Seite kompakter), Klick auf den Kopf klappt auf; Backup v1 bleibt offen
    var zu = true;
    h += '<article class="zp-schritt anim farbig' + (zu ? ' zu' : '') + '" id="zp-' + id + '" data-schritt="' + id + '" style="' + farbe(i) + '"><div class="nr">' + (i + 1) + '</div>' +
      '<img class="zp-bildikon" src="/bilder/ziele/deko-' + IKONEN[i % IKONEN.length] + '.svg" alt="" loading="lazy">';
    h += '<h3><button type="button" class="zp-auf" data-auf="' + id + '" aria-expanded="' + !zu + '" aria-controls="zp-' + id + '-inhalt">' + esc(s.t) + '<span class="zp-auf-pf" aria-hidden="true">▾</span></button></h3><p class="unter">' + esc(s.k) + '</p>';
    h += '<div class="zp-schritt-inhalt" id="zp-' + id + '-inhalt">';
    h += '<div class="zp-kern"><h4>Was zu tun ist</h4>' + liste(s.tun) + '</div>';
    if (s.bild) h += '<div class="zp-bilder">' + s.bild.map(function (b) { return '<figure>' + bild(b, '') + '</figure>'; }).join('') + '</div>';
    if (s.szene) h += '<div class="zp-szene">' + bild(s.szene, 'Strand bei Sonnenuntergang') + '<blockquote>„Ist es nicht wundervoll? Danke.“</blockquote></div>';
    if (s.sinne) h += symbole(SINNE);
    if (s.gez) h += symbole(GEZ);
    if (s.timeline) h += '<div class="zp-zeit">' + s.timeline.map(function (t, j) { return '<span style="--i:' + j + '">' + esc(t) + '</span>'; }).join('') + '</div><p class="zp-hilfe">Jede Leitfrage für jede Lebensphase beantworten. Varianten nebeneinander aufschreiben.</p>';
    (s.gruppen || []).forEach(function (g, j) { h += '<details class="zp-lf"' + (j === 0 ? ' open' : '') + '><summary>Leitfragen: ' + esc(g.g) + '</summary>' + liste(g.q) + '</details>'; });
    var r = [];
    if (s.bsp && s.bsp.length) r.push(karte('Beispiele', liste(s.bsp)));
    r.push(karte('Fertig, wenn …', '<p>' + esc(s.fertig) + '</p>', 'ok'));
    h += '<div class="zp-raster zwei">' + r.join('') + '</div>';
    if (s.fragen && s.fragen.length) h += '<button type="button" class="zp-mehrknopf" data-mehr aria-expanded="false">Leitfragen zeigen <span aria-hidden="true">▾</span></button>' +
      '<div class="zp-raster leitfragen">' + karte('Leitfragen', liste(s.fragen)) + '</div>';
    if (s.pakete) h += '<h4 class="zp-pakete-titel">Bereits fertig gepackte <span>(Inspiration)</span></h4><div class="zp-pakete karussell">' + s.pakete.map(function (k) {
      return '<article class="zp-paket">' + (k.bild ? '<figure>' + bild(k.bild, k.n) + '</figure>' : '') + '<div><small>' + esc(k.w) + '</small><h5>' + esc(k.n) + '</h5><p>' + esc(k.x) + '</p><dl><dt>Allein</dt><dd>' + esc(k.a) + '</dd><dt>Familie (4)</dt><dd>' + esc(k.f) + '</dd></dl></div></article>';
    }).join('') + '</div>';
    if (s.bspnote) h += '<p class="zp-notiz">' + esc(s.bspnote) + '</p>';
    h += auftrag(s.prompt) + tunLeiste(id) + '</div></article>';
    return h;
  }

  var lp = document.getElementById('zp-lebensplanung-inhalt');
  lp.innerHTML =
    '<div class="zp-fortschritt" data-fortschritt><button type="button" class="zp-naechster" data-naechster title="Weiter, wo du warst"><b></b><span aria-hidden="true">→</span></button><div class="balken"><i></i></div><button type="button" class="zp-alle-zu" data-alle-zu hidden><span aria-hidden="true">▴</span> Alle einklappen</button><button type="button" data-zuruecksetzen>Zurücksetzen</button></div>' +
    '<div class="zp-hinweise">' +
      '<div class="zeigen breit"><span class="sym" aria-hidden="true">⚠️</span><h4>Hinweis</h4><p>' + esc(A.hinweis) + '</p></div>' +
      '<div class="zeigen" style="--v:.1s"><span class="sym" aria-hidden="true">⏳</span><h4>Zeit</h4><p>' + esc(A.zeit) + '</p></div>' +
      '<div class="zeigen" style="--v:.2s"><span class="sym" aria-hidden="true">📖</span><h4>Tipp</h4><p>' + esc(A.tipp) + '</p></div>' +
    '</div>' +
    // Jay 21.12.: Häppchenweise (ADHS). Erst nur Fortschritt + Hinweis/Zeit/Tipp → „Gelesen“ → Übersicht 1–13 + „Start“ → Schritte, Schritt 1 offen
    (window.ZP_AUSFUEHRLICH ? '' : '<div class="zp-stufe-knopf zp-gelesen"><button type="button" class="knopf" data-zp-gelesen>Gelesen <span class="pfeil">✓</span></button></div>') +
    // Ausführliche Version 1.0 (Backup /zielplanung/v1/): Intro-Text bleibt
    (window.ZP_AUSFUEHRLICH ? '<div class="zp-glas"><div class="augenbraue">Teil 1 · Zielausarbeitung</div><h2 style="margin-bottom:10px">Dreizehn Schritte, von oben nach unten.</h2>' +
      '<p class="lead" style="margin-bottom:26px">Vom ersten Wunsch bis zum Gespräch mit anderen. Wo eine KI hilft, steht der Auftrag zum Kopieren dabei. Hak ab, was erledigt ist.</p></div>' : '') +
    '<nav class="zp-uebersicht" aria-label="Schritte der Lebensplanung">' + A.t1.map(function (s, i) {
      return '<a href="#zp-a' + (i + 1) + '" data-zu="a' + (i + 1) + '" class="farbig" style="' + farbe(i) + '"><b>' + (i + 1) + '</b><div><span>' + esc(s.t) + '</span><small>' + esc(s.k) + '</small>' + (R.von && i >= R.von - 1 && i <= R.bis - 1 ? '<span class="rt">🌳 Roots</span>' : '') + '</div></a>';
    }).join('') +
      '<a class="x" href="#zp-zwischen"><b>★</b><div><span>Zwischenziel</span><small>Ziele ausgearbeitet</small></div></a>' +
      '<a class="x" href="#zp-realitaet"><b>→</b><div><span>Realitätscheck</span><small>' + A.t2.map(function (x) { return esc(x.t); }).join(' · ') + '</small></div></a>' +
    '</nav>' +
    (window.ZP_AUSFUEHRLICH ? '' : '<div class="zp-stufe-knopf zp-start-feld"><button type="button" class="knopf" data-zp-start>Start <span class="pfeil">→</span></button><small>Los geht es mit Schritt 1: ' + esc(A.t1[0].t) + '</small></div>') +
    '<div class="zp-schritte" style="margin-top:56px"><span class="fuellung" aria-hidden="true"></span>' + A.t1.map(schritt).join('') + '</div>' +
    '<div class="zp-zwischen zeigen" id="zp-zwischen"><img class="zp-bildikon" src="/bilder/ziele/deko-gipfel.svg" alt="" loading="lazy"><b>★</b><p>' + esc(A.zwischen) + '</p></div>' +
    // Statt Call-Kasten (Jay 18.12.): bei Fragen einfach eine E-Mail
    '<div class="zp-call zp-fragen zeigen"><div><h4>Hast du Fragen?</h4><p>Dann schreib mir gerne eine E-Mail.</p></div><a class="knopf hell ziel-mail" href="mailto:' + ((window.SF && SF.MAIL) || 'justin.sabo@koenigswege.com') + '">✉ ' + ((window.SF && SF.MAIL) || 'justin.sabo@koenigswege.com') + '</a></div>';


  // ---------- Stufen der Lebensplanung (Jay 21.12.): 0 = nur Hinweise, 1 = Übersicht + Start, 2 = Schritte ----------
  var lpStufe = window.ZP_AUSFUEHRLICH ? 2 : 0;
  function stufeSetzen(n) {
    if (window.zpSeiten) { lpStufe = 2; return; }   // Seiten-Modus (Jay 21.12.): jede Station ist eine eigene Seite
    lpStufe = Math.max(lpStufe, n);
    lp.classList.remove('zp-stufe-0', 'zp-stufe-1', 'zp-stufe-2'); lp.classList.add('zp-stufe-' + lpStufe);
    document.documentElement.classList.toggle('zp-lp-vor', lpStufe < 2);
    window.sfAnimieren && window.sfAnimieren(lp);
    window.sfZielLand && window.sfZielLand();
  }
  stufeSetzen(lpStufe);
  window.sfZielLpStufe = function () { return lpStufe; };

  // Gezeichnete Platzhalter für die Foto-Kästchen der 6-Monats-Strategie
  var ZP_SKIZZE = {
    body: '<svg viewBox="0 0 160 130" aria-hidden="true"><defs><linearGradient id="zpgB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf3df"/><stop offset="1" stop-color="#f1e2bb"/></linearGradient></defs><rect width="160" height="130" fill="url(#zpgB)"/><g fill="none" stroke="#8a6a12" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="80" cy="26" r="12" fill="#fffaf0"/><path d="M75 31q5 4 10 0"/><path d="M75 24h.1M85 24h.1" stroke-width="3.2"/><path d="M74 38v5M86 38v5"/>' +
      '<path d="M74 43q-16 1-28 9q-9 6-10 18q-1 12 4 22" /><path d="M86 43q16 1 28 9q9 6 10 18q1 12-4 22"/>' +
      '<path d="M40 92q-4 6 0 11q5 2 8-3" /><path d="M120 92q4 6 0 11q-5 2-8-3"/>' +
      '<path d="M57 56q-2 30 9 52h28q11-22 9-52"/><path d="M80 58v40"/><path d="M62 66q9 7 18 1q9 6 18-1"/>' +
      '<path d="M70 80h20M71 89h18M72 98h16"/><path d="M57 56q6 10 4 20M103 56q-6 10-4 20"/></g></svg>',
    business: '<svg viewBox="0 0 160 130" aria-hidden="true"><defs><linearGradient id="zpgS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f1e6"/><stop offset="1" stop-color="#e9dcc0"/></linearGradient></defs><rect width="160" height="130" fill="url(#zpgS)"/><path d="M0 108h160v22H0z" fill="#e2d2ad"/>' +
      '<g fill="none" stroke="#4a3b17" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="56" cy="30" r="11" fill="#fffaf0"/><path d="M45 26q2-11 11-11q10 0 11 10q-6-4-14-2" fill="#4a3b17"/><path d="M52 34q4 3 8 0"/>' +
      '<path d="M50 42q-14 3-17 14l-4 52h54l-4-52q-3-11-17-14" fill="#2f3a4f"/><path d="M50 42l6 22l6-22" fill="#fffaf0"/><path d="M56 47l-2 6l2 14l2-14z" fill="#cc9b00"/><path d="M50 42l-3 12l9 10M62 42l3 12l-9 10"/>' +
      '<circle cx="104" cy="30" r="11" fill="#fffaf0"/><path d="M93 27q1-12 11-12q11 0 12 12q-4-6-11-5q-7 0-12 5" fill="#4a3b17"/><path d="M100 34q4 3 8 0"/>' +
      '<path d="M98 42q-14 3-17 14l-4 52h54l-4-52q-3-11-17-14" fill="#1f2633"/><path d="M98 42l6 22l6-22" fill="#fffaf0"/><path d="M104 47l-2 6l2 14l2-14z" fill="#9c2f2f"/><path d="M98 42l-3 12l9 10M110 42l3 12l-9 10"/>' +
      '</g></svg>',
    balance: '<svg viewBox="0 0 160 130" aria-hidden="true"><defs><linearGradient id="zpgH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a8"/><stop offset=".55" stop-color="#ffeccc"/><stop offset="1" stop-color="#f6e2b5"/></linearGradient></defs><rect width="160" height="130" fill="url(#zpgH)"/>' +
      '<circle cx="122" cy="34" r="15" fill="#ffc35a" opacity=".85"/><path d="M0 98q30-20 60-8t60-6t40 4v42H0z" fill="#b8cf9a"/><path d="M0 110q40-12 80-2t80-2v24H0z" fill="#93b67a"/>' +
      '<g fill="#e0567a"><circle cx="18" cy="112" r="2.4"/><circle cx="138" cy="116" r="2.4"/><circle cx="30" cy="120" r="2"/><circle cx="148" cy="106" r="2"/></g><g fill="#cc9b00"><path d="M34 36l2 5l5 2l-5 2l-2 5l-2-5l-5-2l5-2z"/><path d="M128 64l1.5 3.5l3.5 1.5l-3.5 1.5l-1.5 3.5l-1.5-3.5l-3.5-1.5l3.5-1.5z"/></g>' +
      '<g fill="none" stroke="#5a3416" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="76" cy="26" r="10" fill="#ffe9d2"/><path d="M66 22q4-12 15-8q6 3 4 9" fill="#7a3f12"/><path d="M72 29q4 4 8 0"/><path d="M71 24h.1M79 24h.1" stroke-width="3"/>' +
      '<path d="M77 36l-1 6"/><path d="M76 42q-14-4-22-22M77 42q14-2 24-16"/><path d="M98 27l4-4M53 19l-3-4"/>' +
      '<path d="M72 44q-2 12 2 22q-16 18-20 34q20 6 46-2q-8-18-20-32q4-10 0-22z" fill="#e0567a"/><path d="M60 96q14-4 34 0" stroke="#fff3f6"/>' +
      '<path d="M70 102l-6 16l-6 2M84 102l10 12l6-2"/></g></svg>'
  };
  function fotoSpalten(sp) {
    return '<div class="zp-fotos">' + sp.map(function (x) {
      return '<figure class="zp-foto"><div class="rahmen">' + (ZP_SKIZZE[x.bild] || '') + '<span class="plus" aria-hidden="true">＋ Bild von dir</span></div><figcaption><b>' + esc(x.t) + '</b><small>' + esc(x.foto) + '</small></figcaption></figure>';
    }).join('') + '</div>';
  }

  // Realitätscheck (eigener dunkler Abschnitt)
  var rc = document.getElementById('zp-realitaet-inhalt'), rsel = 0, rmodus = 'ganz'; // rmodus: 'kompakt' = nur die ersten 2 Bereiche (Jay 18.12.)
  // Weiter/Zurück zwischen den Bereichen (Jay 18.12.): nach Tägliche Aktivitäten geht es blau „Zu Paket ganzheitlich“ weiter
  function weiterLeiste(i) {
    var t = function (k) { return esc(A.t2[k].t); }, h = '';
    if (i > 0) h += '<button type="button" class="zp-gehe zurueck" data-gehe="' + (i - 1) + '"><span class="pf">←</span><span><small>Zurück zu</small>' + t(i - 1) + '</span></button>';
    else h += '<span></span>';
    if (i === 1) h += '<button type="button" class="zp-gehe vor ganz" data-gehe="2"><span><small>Weiter zu</small>Paket ganzheitlich</span><span class="pf">→</span></button>';
    else if (i < A.t2.length - 1) h += '<button type="button" class="zp-gehe vor' + (i === 0 ? ' kompakt' : '') + '" data-gehe="' + (i + 1) + '"><span><small>Weiter zu</small>' + t(i + 1) + '</span><span class="pf">→</span></button>';
    return '<nav class="zp-weiterleiste" aria-label="Bereiche">' + h + '</nav>';
  }
  // Jeder Realitätscheck-Bereich hat eigene Farbe + eigene Zeichnungen (Jay 18.12.)
  var RWELT = [
    { b: 'gipfel', z: ['kompass', 'gipfel', 'sonnenaufgang'], f: farbe(7), g: 'linear-gradient(160deg, #cfe0ff, #fff1d6)' },
    { b: 'wecker', z: ['wecker', 'kaffee', 'laufschuh', 'checkliste'], f: farbe(5), g: 'linear-gradient(160deg, #ffe0c4, #e4f6f3)' },
    { b: 'muelltonne', z: ['koffer', 'muelltonne', 'baum'], f: farbe(4), g: 'linear-gradient(160deg, #dff3e4, #fdf6dc)' },
    { b: 'waage', z: ['fernglas', 'waage', 'wegweiser'], f: farbe(8), g: 'linear-gradient(160deg, #e6e3fb, #fdf0e2)' }
  ];
  // Seiten-Modus (Jay 21.12.): jeder Bereich eine eigene Seite → Bereich von außen setzen
  window.sfZielRc = function (i) {
    var sek = document.getElementById('zp-realitaet');
    if (sek.classList.contains('zu')) { sek.classList.remove('zu'); sek.classList.add('offen'); document.documentElement.classList.add('zp-rc-offen'); }
    rsel = i; rmodus = 'ganz'; realitaet(); fortschritt();
  };
  var dekoBild = function (n, k) { return '<img class="' + (k || '') + '" src="/bilder/ziele/deko-' + n + '.svg" alt="" loading="lazy">'; };
  function realitaet() {
    var s = A.t2[rsel], id = 'r' + (rsel + 1), w = RWELT[rsel] || RWELT[0];
    var knopf = function (x, i) {
      return '<button type="button" data-bereich="' + i + '" aria-pressed="' + (i === rsel) + '"><span class="em" aria-hidden="true">' + dekoBild((RWELT[i] || RWELT[0]).b) + '</span><b>' + esc(x.t) + '</b><small>' + esc(x.k) + (stand.erledigt['r' + (i + 1)] ? ' · ✓ erledigt' : '') + '</small></button>';
    };
    if (rmodus === 'kompakt' && rsel > 1) rsel = 0;
    document.querySelectorAll('[data-rmodus]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-rmodus') === rmodus); });
    var kompaktBox = '<div class="zp-rpaket kompakt"><div class="etikett"><b>Paket kompakt</b><span>Dauer: <b>30 Min.</b></span></div><div class="reihe">' + A.t2.slice(0, 2).map(knopf).join('') + '</div></div>';
    // Paket ganzheitlich = alle vier, darin Paket kompakt = die ersten zwei (Jay 18.12.); bei „kompakt“ nur die zwei
    rc.innerHTML = (rmodus === 'kompakt' ? '<div class="zp-bereiche zp-nur-kompakt">' + kompaktBox + '</div>' : '<div class="zp-rpaket ganz"><div class="etikett"><b>Paket ganzheitlich</b><span>alle vier Bereiche</span></div>' +
      '<div class="zp-bereiche">' +
        kompaktBox +
        '<div class="reihe rest">' + A.t2.slice(2).map(function (x, i) { return knopf(x, i + 2); }).join('') + '</div>' +
      '</div></div>') +
      '<div class="zp-detail farbig" id="zp-rdetail" data-schritt="' + id + '" style="' + w.f + '">' +
      '<div class="zp-rszene" style="background:' + w.g + '" aria-hidden="true">' + w.z.map(function (n, j) { return dekoBild(n, 'z' + j); }).join('') + '</div>' +
      '<h3>' + esc(s.t) + '</h3><p class="unter">' + esc(s.k) + '</p>' +
      '<div class="zp-kern"><h4>Was zu tun ist</h4>' + liste(s.tun) + '</div>' +
      (s.spalten ? '<h4 class="zp-fotos-titel">So kann deine Seite oben aussehen</h4>' + fotoSpalten(s.spalten) : '') +
      '<div class="zp-raster">' + karte('Beispiele', liste(s.bsp)) + karte('Leitfragen', liste(s.fragen)) + '</div>' +
      auftrag(s.prompt) + tunLeiste(id) + weiterLeiste(rsel) + '</div>' +
      '<p class="zp-parallel">Parallel statt nacheinander: Alle Bereiche wirken aufeinander zurück.</p>';
  }
  realitaet();

  // ---------- Shortcut ----------
  var S = D.shortcut;
  document.getElementById('zp-shortcut-inhalt').innerHTML =
    '<div class="zp-warnung zeigen"><span aria-hidden="true">⚠️</span><p>' + esc(S.warn) + '</p></div>' +
    '<div class="zp-auftragskiste zeigen"><div class="etikett"><b>Dein Auftrag</b><span>einmal kurz runterpacken · Dauer: 1 Std.</span></div>' +
    '<article class="zp-schritt anim" style="padding-bottom:0" data-schritt="s1"><h3><span class="zp-blitz" aria-hidden="true">⚡</span> ' + esc(S.t) + '</h3><p class="unter">' + esc(S.k) + '</p>' +
    '<div class="zp-kern"><h4>So gehst du vor</h4>' + liste(S.tun) + '</div>' +
    '<div class="zp-raster">' + karte('Was dabei fehlt', liste(S.fehlt)) + karte('Fertig, wenn …', '<p>' + esc(S.fertig) + '</p>', 'ok') + '</div>' +
    auftrag(S.prompt) + tunLeiste('s1') + '</article></div>' +
    '<div class="zp-weiter"><p style="margin:0;color:var(--grau)">Mehr Wirkung? Geh den ausführlichen Weg und nutze deinen Entwurf als Startpunkt.</p><button type="button" class="knopf hell" data-zp-oeffnen="lebensplanung">Zur Lebensplanung <span class="pfeil">→</span></button></div>';

  // ---------- Fortschritt ----------
  function fortschritt() {
    var n = A.t1.length, fertig = 0;
    A.t1.forEach(function (_, i) { if (stand.erledigt['a' + (i + 1)]) fertig++; });
    var leiste = wurzel.querySelector('[data-fortschritt]');
    leiste.querySelector('b').textContent = fertig === n ? '★ Alle ' + n + ' Schritte erledigt' : fertig + ' von ' + n + ' Schritten erledigt';
    leiste.querySelector('i').style.width = (fertig / n * 100) + '%';
    leiste.querySelector('[data-zuruecksetzen]').hidden = !fertig && !Object.keys(stand.notizen).length;
    wurzel.querySelectorAll('[data-zu]').forEach(function (a) { a.classList.toggle('fertig', !!stand.erledigt[a.getAttribute('data-zu')]); });
    wurzel.querySelectorAll('[data-schritt]').forEach(function (el) { el.classList.toggle('erledigt', !!stand.erledigt[el.getAttribute('data-schritt')]); });
  }
  fortschritt();

  // ---------- Kapitel öffnen / schließen ----------
  var ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Jay 21.12.: Anfangs ist nur die Anleitung sichtbar (html.zp-start). Jeder Weg in die Inhalte klappt den Rest auf.
  function zpAufklappen() {
    var h = document.documentElement;
    if (!h.classList.contains('zp-start')) return;
    h.classList.remove('zp-start');
    window.sfAnimieren && document.querySelectorAll('.zp-wege-oben, .zp-strasse, .zp-ein-prompt, #zielplanung').forEach(function (el) { window.sfAnimieren(el); });
    window.sfSprung && window.sfSprung();
    window.sfZielLand && window.sfZielLand();
    window.dispatchEvent(new Event('resize'));
  }
  window.sfZielAufklappen = zpAufklappen;
  function oeffnen(name, scrollen) {
    if (window.zpSeiten && window.zpSeiten.oeffnen(name, scrollen)) return;
    zpAufklappen();
    var ziel = null;
    wurzel.querySelectorAll('.zp-kapitel').forEach(function (k) {
      // data-kapitel-name kann mehrere Namen haben: Realitätscheck gehört zu beiden Wegen
      var an = !!name && k.getAttribute('data-kapitel-name').split(' ').indexOf(name) >= 0;
      if (an && k.hidden) { k.hidden = false; window.sfAnimieren && window.sfAnimieren(k); }
      if (!an) k.hidden = true;
      if (an && !ziel) ziel = k;
    });
    document.querySelectorAll('.zp-weg').forEach(function (b) { b.setAttribute('aria-expanded', b.getAttribute('data-zp-oeffnen') === name); });
    window.sfSprung && window.sfSprung();
    window.sfZielLand && window.sfZielLand();
    if (ziel && scrollen !== false) setTimeout(function () { ziel.scrollIntoView({ behavior: ruhig ? 'auto' : 'smooth', block: 'start' }); }, 30);
    fuellen();
  }
  window.sfZielOeffnen = oeffnen;
  window.sfZielKapitel = function () { var k = wurzel.querySelector('.zp-kapitel:not([hidden])'); return k ? k.getAttribute('data-kapitel-name').split(' ')[0] : ''; };
  // Neuladen (Jay 21.12.): man landet dort, wo man stehen geblieben ist. index.html speichert diesen Stand mit (sf_bp_stand.z)
  // und stellt ihn beim Laden wieder her: aufgeklappt?, offene Schritte, Grenze passiert?
  window.sfZielStand = function () {
    var rcs = document.getElementById('zp-realitaet');
    return {
      a: !document.documentElement.classList.contains('zp-start'),
      s: [].map.call(wurzel.querySelectorAll('.zp-schritt[id]:not(.zu)'), function (a) { return a.id; }),
      g: !!(rcs && !rcs.classList.contains('zu')),
      m: rmodus,
      l: lpStufe
    };
  };
  window.sfZielStandSetzen = function (z) {
    if (!z) return;
    if (z.a) zpAufklappen();
    if (z.l) stufeSetzen(z.l);
    (z.s || []).forEach(function (id) { var a = document.getElementById(id); if (a && a.classList.contains('zu')) schrittAuf(a, true, true); });
    var rcs = document.getElementById('zp-realitaet');
    if (z.g && rcs && rcs.classList.contains('zu')) {
      rcs.classList.add('offen'); rcs.classList.remove('zu'); document.documentElement.classList.add('zp-rc-offen');
      rsel = 0; rmodus = z.m || (document.querySelector('[data-rmodus]') ? 'kompakt' : 'ganz'); realitaet(); fortschritt();
    }
    window.sfZielLand && window.sfZielLand();
  };
  function schrittAuf(art, auf, still) {
    if (!art || !art.classList.contains('zp-schritt')) return;
    // Der angeklickte Schritt bleibt beim Umklappen an seiner Stelle am Bildschirm (Jay 18.12.): Schließt sich ein Schritt
    // darüber, wird die Seite sofort um genau diese Höhe verschoben. So springt der Weg im Hintergrund nicht erst hoch,
    // sondern läuft von 7 nach 8 nur nach unten und von 8 nach 7 nur nach oben.
    var vorher = art.getBoundingClientRect().top;
    art.classList.toggle('zu', !auf);
    var b = art.querySelector('.zp-auf'); b && b.setAttribute('aria-expanded', auf);
    if (auf) window.sfZielZuletzt = art.id;
    alleZuKnopf();
    if (still) return;
    var versatz = art.getBoundingClientRect().top - vorher;
    if (Math.abs(versatz) > 1) window.scrollTo({ top: window.scrollY + versatz, behavior: 'auto' });
    window.sfZielLandGleiten && window.sfZielLandGleiten();
  }
  function alleZuKnopf() {
    var k = wurzel.querySelector('[data-alle-zu]');
    if (k) k.hidden = !wurzel.querySelector('.zp-schritte > .zp-schritt:not(.zu)');
  }
  // „Alle einklappen“ (Jay 18.12.): alle Schritte zu, der Schritt oben am Bildschirm bleibt an seiner Stelle
  function alleZu() {
    var alle = [].slice.call(wurzel.querySelectorAll('.zp-schritte > .zp-schritt')), kopf = (document.getElementById('kopf') || {}).offsetHeight || 0;
    var anker = alle.filter(function (a) { return a.getBoundingClientRect().bottom > kopf + 80; })[0] || alle[0];
    var vorher = anker.getBoundingClientRect().top;
    alle.forEach(function (a) { schrittAuf(a, false, true); });
    var nachher = anker.getBoundingClientRect().top;
    window.scrollTo({ top: Math.max(0, window.scrollY + Math.min(nachher - vorher, nachher - kopf - 160)), behavior: 'auto' });
    window.sfZielLandGleiten && window.sfZielLandGleiten();
    // Jay 19.12.: danach hoch zur Übersicht 1 bis 13 (Handy ohne Übersicht: zum ersten Schritt)
    var ueb = wurzel.querySelector('.zp-uebersicht');
    var ziel = ueb && ueb.offsetHeight && getComputedStyle(ueb).display !== 'none' ? ueb : alle[0];
    if (ziel) window.scrollTo({ top: Math.max(0, ziel.getBoundingClientRect().top + window.scrollY - kopf - (ziel === ueb ? ((wurzel.querySelector('.zp-fortschritt') || {}).offsetHeight || 0) + 34 : 150)), behavior: ruhig ? 'auto' : 'smooth' });
  }
  function springe(id) {
    var el = document.getElementById(id); if (!el) return;
    if (window.zpSeiten && window.zpSeiten.springe(id)) return;
    zpAufklappen();
    // Sprung in die Schritte (oder bei offener Lebensplanung weiter nach unten, z. B. Kachel Realitätscheck) = Paket 1 gestartet
    if (!el.closest('.zp-hinweise, [data-fortschritt]') && (lp.contains(el) || (!document.getElementById('zp-lebensplanung').hidden && el.closest('#zp-realitaet-kapitel, .zp-ki')))) stufeSetzen(2);
    if (el.classList.contains('zp-schritt') && el.classList.contains('zu')) schrittAuf(el, true);
    var k = el.closest('.zp-kapitel');
    if (k && k.hidden) oeffnen(k.getAttribute('data-kapitel-name').split(' ')[0], false);
    if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
    // Abstand für Kopfzeile + Fortschrittsleiste selbst rechnen (zuverlässiger als scroll-margin, auch direkt nach dem Laden)
    var hin = function (sanft) {
      var kopf = (document.getElementById('kopf') || {}).offsetHeight || 0, sprung = document.querySelector('.sprung');
      var y = el.getBoundingClientRect().top + window.scrollY - kopf - (sprung ? sprung.offsetHeight : 0) - 84;
      window.scrollTo({ top: Math.max(0, y), behavior: sanft && !ruhig ? 'smooth' : 'auto' });
    };
    setTimeout(function () { hin(document.readyState === 'complete'); el.classList.add('blitz'); setTimeout(function () { el.classList.remove('blitz'); }, 1800); }, 60);
    if (document.readyState !== 'complete') window.addEventListener('load', function () { setTimeout(function () { hin(false); }, 50); }, { once: true });
  }
  window.sfZielSprung = springe;

  // ---------- Landschaft mit Parallax hinter Kopf + Überblick (Jay 18.12.) ----------
  // Himmel steht, Berge wandern langsam, Hügel mittel, Wiese mit Weg am schnellsten → man „geht“ den Weg beim Scrollen.
  // Je weiter unten, desto kühler (warm → kalt).
  (function () {
    var land = document.createElement('div');
    land.className = 'zp-land'; land.setAttribute('aria-hidden', 'true'); land.setAttribute('data-welt', 'leben');
    // Drei Welten (Jay 18.12.): Lebensplanung = grüner Weg am Tag, Shortcut = Küstenweg in den Sonnenuntergang,
    // Realitätscheck = Blaue Stunde mit Sternen. Gewechselt wird weich beim Scrollen, je nachdem, welches Kapitel gerade oben ist.
    var welt = function (name, extra) {
      return '<div class="zp-welt" data-welt="' + name + '"><div class="wh"></div><i class="ws"></i>' + extra +
        '<div class="wb"></div><div class="wg"></div><div class="wd"></div></div>';
    };
    var STERNE = '';
    for (var st = 0; st < 46; st++) STERNE += '<i style="left:' + ((st * 37.3) % 100).toFixed(1) + '%;top:' + ((st * 53.7) % 92).toFixed(1) + '%;--d:' + ((st % 7) * .6).toFixed(1) + 's"></i>';
    land.innerHTML = '<div class="himmel"></div><i class="sonne"></i><img class="berge" src="/bilder/ziele/land-berge.svg" alt="">' +
      '<img class="huegel" src="/bilder/ziele/land-huegel.svg" alt=""><div class="kachel"></div><img class="wiese" src="/bilder/ziele/land-wiese.svg" alt="">' +
      '<div class="deko"></div><div class="kuehl"></div>' +
      welt('shortcut', '<svg class="wf" viewBox="0 0 1600 120" preserveAspectRatio="none"><path d="M0 120V96q90-30 180-8q60-40 150-22q70 10 120 34zM980 120q40-46 110-52q50-30 96-4q60-6 96 30q60-20 120 0q60 4 198 8v20z" fill="#3b2f5e" opacity=".55"/><path d="M0 116h1600v4H0z" fill="#fff" opacity=".35"/></svg>') +
      welt('alltag', '<svg class="wf" viewBox="0 0 1600 120" preserveAspectRatio="none"><path d="M0 120V84q120-40 260-16q140-34 300 4q160-36 320-2q150-30 300 6q140-26 420-6v50z" fill="#9cc27a"/><path d="M0 120V100q200-20 420-4q220-18 420 2q220-16 760-6v28z" fill="#86b468"/></svg>') +
      welt('realitaet', '<div class="wst">' + STERNE + '</div><svg class="wf" viewBox="0 0 1600 120" preserveAspectRatio="none"><path d="M0 120V70l90-34l70 26l110-50l120 54l80-22l130 46l90-30l140-48l120 50l90-18l120 44l110-56l130 48l90-20l100 30v54z" fill="#2a2d5c"/><path d="M0 120V92l140-18l120 20l160-26l150 24l170-14l130 18l160-22l150 20l120-12l100 10v28z" fill="#3c3f72"/></svg>');
    document.body.insertBefore(land, document.body.firstChild);

    // Zeichnungen am Wegesrand, je Welt eigene Akzente, abwechselnd links/rechts (eigene Zeichnungen, nichts nachgebaut)
    function streuen(ziel, liste, anzahl) {
      for (var n = 0; n < anzahl; n++) {
        var d = document.createElement('img'), name = liste[n % liste.length];
        d.src = '/bilder/ziele/deko-' + name + '.svg'; d.alt = ''; d.loading = 'lazy';
        d.className = 'deko-' + name + (n % 2 ? ' rechts' : ' links');
        d.style.setProperty('--n', n);
        ziel.appendChild(d);
      }
    }
    var deko = land.querySelector('.deko'), wiese = land.querySelector('.wiese'), kachel = land.querySelector('.kachel');
    // Seiten-Modus (Jay 21.12.): jede Seite ein Stück weiter → mehr Zeichnungen, damit der Weg nie leer wird
    streuen(deko, ['schloss', 'ballon', 'haus', 'kamera', 'muehle', 'kirschbaum', 'gitarre', 'insel', 'baum', 'kompass', 'regenbogen', 'koffer', 'polarlicht', 'schatz', 'buch', 'portal', 'fernglas', 'leuchtturm'].concat(document.documentElement.classList.contains('zp-assistent') ? ['gipfel', 'lagerfeuer', 'wegweiser', 'segelboot', 'kalender', 'sonnenaufgang', 'laufschuh', 'kaffee'] : []), document.documentElement.classList.contains('zp-assistent') ? 90 : 36);
    var W = {};
    [['shortcut', ['segelboot', 'palme', 'fisch', 'surfbrett', 'insel', 'leuchtturm', 'ballon', 'fisch', 'palme', 'kamera']], ['alltag', ['wecker', 'kaffee', 'laufschuh', 'checkliste', 'sonnenaufgang', 'hantel', 'buch', 'kompass']], ['realitaet', ['wegweiser', 'lagerfeuer', 'fernglas', 'gipfel', 'kompass', 'steine', 'polarlicht', 'buch', 'portal', 'schatz']]].forEach(function (w) {
      var el = land.querySelector('.zp-welt[data-welt="' + w[0] + '"]');
      W[w[0]] = { el: el, h: el.querySelector('.wh'), s: el.querySelector('.ws'), b: el.querySelector('.wb'), g: el.querySelector('.wg'), d: el.querySelector('.wd') };
      streuen(W[w[0]].d, w[1], 16);
    });

    // Himmel im Shortcut: golden → Abendrot → Blau/Lila (Farben werden beim Scrollen gemischt)
    var ABEND = [
      { p: 0, h: ['#ffe7b8', '#ffd59a', '#ffc98a'], s: '#fff3cc', y: 5, t: [255, 200, 140, .12] },
      { p: .5, h: ['#ee6f5c', '#ff9a5a', '#ffc46c'], s: '#ffd27a', y: 15, t: [255, 120, 90, .26] },
      { p: 1, h: ['#26336d', '#6a4c99', '#f08a8c'], s: '#ff7f5a', y: 27, t: [28, 36, 96, .4] }
    ];
    var hex = function (c) { return [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)]; };
    var mische = function (a, b, t) { a = hex(a); b = hex(b); return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }).join(',') + ')'; };
    function abend(p) {
      var i = p < .5 ? 0 : 1, a = ABEND[i], b = ABEND[i + 1], t = (p - a.p) / (b.p - a.p), w = W.shortcut;
      w.h.style.background = 'linear-gradient(180deg,' + mische(a.h[0], b.h[0], t) + ' 0%,' + mische(a.h[1], b.h[1], t) + ' 55%,' + mische(a.h[2], b.h[2], t) + ' 100%)';
      w.s.style.background = mische(a.s, b.s, t);
      w.s.style.boxShadow = '0 0 70px 34px ' + mische(a.s, b.s, t).replace('rgb', 'rgba').replace(')', ',.55)');
      w.s.style.top = (a.y + (b.y - a.y) * t).toFixed(2) + 'vh';
      var c = a.t.map(function (v, k) { return v + (b.t[k] - v) * t; });
      w.g.style.background = 'linear-gradient(180deg, rgba(' + c.slice(0, 3).map(Math.round).join(',') + ',' + Math.min(.75, c[3] * 2.2).toFixed(2) + ') 0%, rgba(' + c.slice(0, 3).map(Math.round).join(',') + ',' + c[3].toFixed(2) + ') 30%, rgba(' + c.slice(0, 3).map(Math.round).join(',') + ',' + (c[3] * .6).toFixed(2) + ') 100%)';
    }

    var ebenen = [['sonne', .05], ['berge', .14], ['huegel', .32]].map(function (e) { return [land.querySelector('.' + e[0]), e[1]]; });
    var kuehl = land.querySelector('.kuehl'), still = window.matchMedia('(prefers-reduced-motion: reduce)').matches, wartet = false;
    var scK = document.getElementById('zp-shortcut'), rcK = document.getElementById('zp-realitaet-kapitel'), rcSek = document.getElementById('zp-realitaet'), rcIn = document.getElementById('zp-realitaet-inhalt');
    var WIESE = .62, jetzt = 'leben', letzteP = -1;
    // Zugeklappte Schritte (Jay 18.12.): Der Weg im Hintergrund läuft so weiter, als wären alle Schritte offen.
    // Dazu zählt jeder zugeklappte Schritt, an dem man schon vorbei ist, mit seiner vollen (aufgeklappten) Höhe.
    var vollH = {}, zuletzt = -1;
    // Höhe inkl. Abstand nach unten (aufgeklappt ist der Abstand viel größer als zugeklappt)
    var platz = function (a) { return a.offsetHeight + (parseFloat(getComputedStyle(a).marginBottom) || 0); };
    function messen() {
      wurzel.querySelectorAll('.zp-schritte > .zp-schritt').forEach(function (a) {
        if (vollH[a.id] > 400) return;
        var war = a.classList.contains('zu');
        if (war) a.classList.remove('zu');
        var h = platz(a);
        if (war) a.classList.add('zu');
        if (h > 400) vollH[a.id] = h;
      });
    }
    // Bilder laden nach und machen Schritte höher → neu messen
    wurzel.addEventListener('load', function (e) { if (e.target.tagName === 'IMG' && e.target.closest('.zp-schritte')) vollH = {}; }, true);
    window.addEventListener('load', function () { vollH = {}; });
    function wegExtra(vh) {
      var spur = wurzel.querySelector('.zp-schritte');
      if (!spur || !spur.offsetParent) return 0;
      messen();
      // Nur die Schritte VOR dem geöffneten (oder zuletzt geöffneten) zählen voll, so läuft der Weg beim Scrollen normal
      // und springt beim Öffnen eines Schritts an die Stelle, an der man wäre, wenn alle davor offen wären.
      var alle = [].slice.call(spur.querySelectorAll(':scope > .zp-schritt')), z = window.sfZielZuletzt && document.getElementById(window.sfZielZuletzt);
      if (z) zuletzt = alle.indexOf(z);
      var extra = 0;
      alle.forEach(function (a, i) { if (i < zuletzt && a.classList.contains('zu')) extra += Math.max(0, (vollH[a.id] || 0) - platz(a)); });
      return extra;
    }
    function bewegen() {
      wartet = false;
      if (document.body.getAttribute('data-bp') !== 'zielplanung') return;
      var vh = window.innerHeight, y = still ? 0 : window.zpSeiten ? window.zpSeiten.y() : window.scrollY + wegExtra(vh);
      ebenen.forEach(function (e) { e[0].style.transform = 'translate3d(0,' + (-y * e[1]).toFixed(1) + 'px,0)'; });
      // Wiese: Anfangsstück (mit Horizont) + endlos wiederholte Kachel darunter, beide im selben Tempo
      var oben = .64 * vh - y * WIESE, startH = 5.2 * vh, kachelOben = oben + startH;
      wiese.style.transform = 'translate3d(0,' + (oben - .64 * vh).toFixed(1) + 'px,0)';
      kachel.style.top = Math.max(0, kachelOben).toFixed(1) + 'px';
      kachel.style.backgroundPositionY = (Math.min(0, kachelOben) % startH).toFixed(1) + 'px';
      deko.style.transform = 'translate3d(0,' + oben.toFixed(1) + 'px,0)';
      kuehl.style.opacity = Math.max(0, Math.min(.45, (window.scrollY - 150) / 2500)).toFixed(3);

      // Welche Welt? Das Kapitel, das gerade die obere Bildhälfte füllt
      var neu = 'leben', p = 0, sc = scK && !scK.hidden ? scK.getBoundingClientRect() : null, rc = rcK && !rcK.hidden ? rcK.getBoundingClientRect() : null;
      if (sc && sc.top < vh * .55 && sc.bottom > vh * .3) { neu = 'shortcut'; p = Math.max(0, Math.min(1, (vh * .55 - sc.top) / Math.max(1, sc.height - vh * .5))); }
      if (rc && rc.top < vh * .55) { neu = 'realitaet'; p = 1; }
      // Nach der Grenzkontrolle: ein neuer Tag beginnt, ab morgen tägliches Doing
      var ar = rc && !rcSek.classList.contains('zu') ? rcSek.querySelector('.kopfzeile').getBoundingClientRect() : null;
      if (ar && ar.top < vh * .6) neu = 'alltag';
      if (window.zpSeiten && window.zpSeiten.station() === 'business') neu = 'alltag';   // Seiten-Modus: Business = neuer Tag
      if (neu !== jetzt) { jetzt = neu; land.setAttribute('data-welt', neu); }
      if (scK && !scK.hidden && Math.abs(p - letzteP) > .002) { letzteP = p; abend(p); }
      ['shortcut', 'realitaet', 'alltag'].forEach(function (n) {
        var w = W[n], k = n === 'shortcut' ? sc : n === 'alltag' ? ar : rc;
        if (!k) return;
        var weg = (vh - (k.top)) * WIESE;   // ab dem Moment, wo das Kapitel unten auftaucht
        w.b.style.backgroundPositionY = (-(y * WIESE) % (5.2 * vh)).toFixed(1) + 'px';
        w.d.style.transform = 'translate3d(0,' + (-weg).toFixed(1) + 'px,0)';
      });
    }
    window.addEventListener('scroll', function () { if (!wartet) { wartet = true; requestAnimationFrame(bewegen); } }, { passive: true });
    window.addEventListener('resize', bewegen);
    window.sfZielLand = bewegen;
    // Beim Auf-/Zuklappen springt die Seite; der Weg gleitet dann weich an die neue Stelle
    window.sfZielLandGleiten = function () { land.classList.add('gleiten'); clearTimeout(land._g); land._g = setTimeout(function () { land.classList.remove('gleiten'); }, 1600); bewegen(); };
    new MutationObserver(bewegen).observe(document.body, { attributes: true, attributeFilter: ['data-bp'] });
    abend(0); bewegen();
  })();

  // ---------- „Nach oben“-Pfeil links (Jay 18.12.: langes Scrollen in der Lebensplanung) ----------
  (function () {
    var k = document.createElement('button');
    k.type = 'button'; k.className = 'zp-nachoben'; k.setAttribute('aria-label', 'Zurück nach oben');
    k.innerHTML = '<span aria-hidden="true">↑</span> Nach oben';
    document.body.appendChild(k);
    var pruefen = function () { k.classList.toggle('an', document.body.getAttribute('data-bp') === 'zielplanung' && window.scrollY > 900); };
    window.addEventListener('scroll', pruefen, { passive: true });
    new MutationObserver(pruefen).observe(document.body, { attributes: true, attributeFilter: ['data-bp'] });
    k.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: ruhig ? 'auto' : 'smooth' }); });
    pruefen();
  })();

  // ---------- Logo „Sabo Finanzen“ (Jay 18.12.): in der Zielplanung erst ganz nach oben, erst von oben aus zur Startseite ----------
  document.addEventListener('click', function (e) {
    var logo = e.target.closest('.kopf a.marke, header a.marke');
    if (!logo || document.body.getAttribute('data-bp') !== 'zielplanung' || window.scrollY < 40) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: ruhig ? 'auto' : 'smooth' });
  });

  // ---------- Zeitleiste füllt sich beim Scrollen ----------
  var spur = wurzel.querySelector('.zp-schritte'), fuellung = spur.querySelector('.fuellung'), wartet = false;
  function fuellen() {
    if (!spur.offsetParent) return;
    var r = spur.getBoundingClientRect(), max = r.height - 60;
    var h = Math.max(0, Math.min(max, window.innerHeight * 0.55 - r.top - 30));
    fuellung.style.height = h + 'px';
  }
  window.addEventListener('scroll', function () { if (wartet) return; wartet = true; requestAnimationFrame(function () { wartet = false; fuellen(); }); }, { passive: true });
  window.addEventListener('resize', fuellen);

  // ---------- Klicks + Eingaben ----------
  // Wege-Karten im Kopf liegen außerhalb von #zielplanung → am Dokument lauschen.
  // data-zp-sprung = Feld springt direkt zu einer Stelle (z. B. Realitätscheck).
  document.addEventListener('click', function (e) {
    var sp = e.target.closest('[data-zp-sprung]');
    if (sp) { springe(sp.getAttribute('data-zp-sprung')); return; }
    // Anleitung Schritt 1 (Jay 19.12.): runter, bis Paket 1 (und am Laptop Paket 2) oben am Bildschirmrand steht, Realitätscheck darunter
    if (e.target.closest('[data-zp-wege]') && window.zpSeiten) { window.zpSeiten.geh('wege'); return; }
    if (e.target.closest('[data-zp-wege]')) {
      zpAufklappen();
      var wg = document.getElementById('zp-wege');
      if (wg) {
        // Handy: Kopfzeile verschwindet beim Runterscrollen → nur kleiner Abstand
        var kh = window.matchMedia('(max-width: 760px)').matches ? 0 : ((document.getElementById('kopf') || {}).offsetHeight || 0);
        window.scrollTo({ top: Math.max(0, wg.getBoundingClientRect().top + window.scrollY - kh - 12), behavior: ruhig ? 'auto' : 'smooth' });
        wg.classList.remove('blitz'); void wg.offsetWidth; wg.classList.add('blitz'); setTimeout(function () { wg.classList.remove('blitz'); }, 1800);
      }
      return;
    }
    if (e.target.closest('[data-zp-kopieren]')) return;   // „oder Prompt kopieren“ auf der Paket-1-Karte öffnet nicht
    var b = e.target.closest('[data-zp-oeffnen]');
    if (!b || wurzel.contains(b)) return;
    oeffnen(b.getAttribute('data-zp-oeffnen'));
  });
  wurzel.addEventListener('click', function (e) {
    var sp = e.target.closest('a[href^="#zp-"]');
    if (sp) { e.preventDefault(); springe(sp.getAttribute('href').slice(1)); return; }
    if (e.target.closest('[data-zp-sprung]')) return;
    var b = e.target.closest('[data-zp-oeffnen]');
    if (b) { oeffnen(b.getAttribute('data-zp-oeffnen')); return; }
    var k = e.target.closest('[data-auftrag]');
    if (k) {
      var text = AUFTRAEGE[+k.getAttribute('data-auftrag')];
      var ok = function () { k.textContent = 'Kopiert ✓'; k.classList.add('ok'); setTimeout(function () { k.textContent = 'Kopieren'; k.classList.remove('ok'); }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(ok, function () { k.textContent = 'Bitte markieren und kopieren'; });
      else k.textContent = 'Bitte markieren und kopieren';
      return;
    }
    var h = e.target.closest('[data-erledigt]');
    if (h) {
      var id = h.getAttribute('data-erledigt');
      if (stand.erledigt[id]) delete stand.erledigt[id]; else stand.erledigt[id] = 1;
      sichern();
      var an = !!stand.erledigt[id];
      h.setAttribute('aria-pressed', an); h.textContent = an ? 'Erledigt' : 'Als erledigt markieren';
      if (an) { h.classList.remove('puls'); void h.offsetWidth; h.classList.add('puls'); }
      if (id.charAt(0) === 'r') { var offen = document.activeElement === h; realitaet(); if (offen) { var neu = rc.querySelector('[data-erledigt]'); neu && neu.focus(); } }
      fortschritt();
      return;
    }
    var rb = e.target.closest('[data-bereich]');
    if (rb) { rsel = +rb.getAttribute('data-bereich'); realitaet(); fortschritt(); return; }
    var au = e.target.closest('[data-auf]') || (e.target.closest('.zp-schritt.zu') && !e.target.closest('a, button:not([data-auf])') ? e.target.closest('.zp-schritt.zu').querySelector('[data-auf]') : null);
    if (au) {
      var art = document.getElementById('zp-' + au.getAttribute('data-auf'));
      if (art.classList.contains('zu')) springe(art.id); else schrittAuf(art, false);
      return;
    }
    if (e.target.closest('[data-alle-zu]')) { alleZu(); return; }
    var rm = e.target.closest('[data-rmodus]');
    if (rm) { rmodus = rm.getAttribute('data-rmodus'); realitaet(); fortschritt(); return; }
    var gh = e.target.closest('[data-gehe]');
    if (gh) { rsel = +gh.getAttribute('data-gehe'); if (rsel > 1) rmodus = 'ganz'; realitaet(); fortschritt(); springe('zp-rdetail'); return; }
    // Fortschritt antippen → zum ersten Schritt, der noch nicht erledigt ist (Jay 18.12.)
    if (e.target.closest('[data-naechster]')) {
      // Jay 21.12.: weiter dort, wo man war = Schritt nach dem letzten (höchsten) erledigten; alle erledigt → Schritt 13
      var letzter = 0;
      A.t1.forEach(function (_, i) { if (stand.erledigt['a' + (i + 1)]) letzter = i + 1; });
      var nr = Math.min(letzter + 1, A.t1.length);
      stufeSetzen(2);
      springe('zp-a' + nr);
      return;
    }
    if (e.target.closest('[data-zp-gelesen]') && window.zpSeiten) { window.zpSeiten.geh('lp-uebersicht'); return; }
    if (e.target.closest('[data-zp-gelesen]')) {
      stufeSetzen(1);
      var ziel1 = lp.querySelector(window.matchMedia('(max-width: 760px)').matches ? '.zp-start-feld' : '.zp-uebersicht');
      var kopf1 = (document.getElementById('kopf') || {}).offsetHeight || 0, fs1 = lp.querySelector('[data-fortschritt]');
      setTimeout(function () { window.scrollTo({ top: Math.max(0, ziel1.getBoundingClientRect().top + window.scrollY - kopf1 - (fs1 ? fs1.offsetHeight : 0) - 36), behavior: ruhig ? 'auto' : 'smooth' }); }, 30);
      return;
    }
    if (e.target.closest('[data-zp-start]')) { stufeSetzen(2); springe('zp-a1'); return; }
    var mk = e.target.closest('[data-mehr]');
    if (mk) { var ar = mk.closest('.zp-schritt'); var auf = !ar.classList.contains('mehr-offen'); ar.classList.toggle('mehr-offen', auf); mk.setAttribute('aria-expanded', auf); mk.firstChild.textContent = auf ? 'Leitfragen ausblenden ' : 'Leitfragen zeigen '; return; }
    // Grenzkontrolle: Schranke hoch, Ampel grün, dann geht der Weg weiter (Paket kompakt, 6-Monats-Strategie)
    var gk = e.target.closest('[data-grenze]');
    if (gk) {
      if (gk.classList.contains('laedt')) return;
      var sek = document.getElementById('zp-realitaet');
      // Button to Progress (Jay 20.12.): Knopf wird zum Ladebalken, Schranke geht hoch, dann ✓ und weiter
      if (!gk.querySelector('.btp-roh')) { var roh = document.createElement('span'); roh.className = 'btp-roh'; while (gk.firstChild) roh.appendChild(gk.firstChild); gk.appendChild(roh); }
      if (!gk.querySelector('.btp-balken')) gk.insertAdjacentHTML('beforeend', '<i class="btp-balken" aria-hidden="true"></i><span class="btp-text" aria-live="polite"><i class="btp-kreis" aria-hidden="true"></i><span>Grenze wird geöffnet …</span></span>');
      var txt = gk.querySelector('.btp-text > span');
      txt.textContent = 'Grenze wird geöffnet …';
      gk.style.minWidth = gk.offsetWidth + 'px'; gk.classList.remove('fertig'); void gk.offsetWidth; gk.classList.add('laedt');
      var dauer = ruhig ? 0 : 1600;
      setTimeout(function () { sek.classList.add('offen'); }, ruhig ? 0 : 700);
      setTimeout(function () { gk.classList.add('fertig'); txt.textContent = '✓ Frei, Paket kompakt startet'; }, dauer);
      setTimeout(function () {
        gk.classList.remove('laedt', 'fertig');
        if (window.zpSeiten) { sek.classList.remove('zu'); document.documentElement.classList.add('zp-rc-offen'); window.zpSeiten.geh('rc'); return; }   // Seiten-Modus (Jay 28.12.: erst Übersicht mit Paketen): nach der Grenze Seite für Seite in die Tiefe
        sek.classList.remove('zu'); document.documentElement.classList.add('zp-rc-offen'); rsel = 0; rmodus = document.querySelector('[data-rmodus]') ? 'kompakt' : 'ganz'; realitaet(); fortschritt();
        window.sfAnimieren && window.sfAnimieren(sek);
        window.sfZielLand && window.sfZielLand();
        var ziel = sek.querySelector('.kopfzeile') || document.getElementById('zp-realitaet-inhalt');
        var kopf = (document.getElementById('kopf') || {}).offsetHeight || 0, sprung = document.querySelector('.sprung');
        window.scrollTo({ top: ziel.getBoundingClientRect().top + window.scrollY - kopf - (sprung ? sprung.offsetHeight : 0) - 20, behavior: ruhig ? 'auto' : 'smooth' });
      }, ruhig ? 0 : dauer + 700);
      return;
    }
    var z = e.target.closest('[data-zuruecksetzen]');
    if (z) { stand = { erledigt: {}, notizen: {} }; sichern(); wurzel.querySelectorAll('[data-notiz]').forEach(function (t) { t.value = ''; }); wurzel.querySelectorAll('[data-erledigt]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); x.textContent = 'Als erledigt markieren'; }); realitaet(); fortschritt(); }
  });
  wurzel.addEventListener('input', function (e) {
    var t = e.target.closest('[data-notiz]'); if (!t) return;
    var id = t.getAttribute('data-notiz');
    if (t.value.trim()) stand.notizen[id] = t.value; else delete stand.notizen[id];
    sichern(); fortschritt();
  });
})();

/* KI-Leitfaden: ganzen Text kopieren (Knopf data-zp-kopieren, Text steht statisch im HTML) */
document.addEventListener('click', function (e) {
  var k = e.target.closest('[data-zp-kopieren]');
  if (!k) return;
  var quelle = document.getElementById(k.getAttribute('data-zp-kopieren'));
  var status = k.parentNode.querySelector('.zp-ki-status');
  if (!quelle) return;
  var text = quelle.textContent;
  var melden = function (t, ok) { if (status) status.textContent = t; k.classList.toggle('ok', !!ok); if (ok) setTimeout(function () { k.classList.remove('ok'); if (status) status.textContent = ''; }, 4000); };
  var notfall = function () {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (x) {}
    document.body.removeChild(ta);
    if (ok) melden('Kopiert ✓ Jetzt in deine KI einfügen.', true);
    else { var d = quelle.closest('details'); if (d) d.open = true; melden('Bitte den Text unten markieren und kopieren.'); }
  };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { melden('Kopiert ✓ Jetzt in deine KI einfügen.', true); }, notfall);
  else notfall();
});
