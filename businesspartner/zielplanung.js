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
  var callKasten = function (titel, text) { return '<div class="zp-call zeigen"><div><h4>' + titel + '</h4><p>' + text + '</p></div><a class="knopf dunkel" data-call href="/buchen/">1-Stunde-Call anfragen <span class="pfeil">→</span></a></div>'; };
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

  function schritt(s, i) {
    var id = 'a' + (i + 1), h = '';
    if (R.von && i === R.von - 1) h += '<div class="zp-roots zeigen"><span aria-hidden="true">🌳</span><div><b>' + esc(R.text) + '</b><small>Ziel der Schritte ' + R.von + ' bis ' + R.bis + '</small></div></div>';
    h += '<article class="zp-schritt anim" id="zp-' + id + '" data-schritt="' + id + '"><div class="nr">' + (i + 1) + '</div>';
    h += '<h3>' + esc(s.t) + '</h3><p class="unter">' + esc(s.k) + '</p>';
    if (s.bild) h += '<div class="zp-bilder">' + s.bild.map(function (b) { return '<figure>' + bild(b, '') + '</figure>'; }).join('') + '</div>';
    if (s.szene) h += '<div class="zp-szene">' + bild(s.szene, 'Strand bei Sonnenuntergang') + '<blockquote>„Ist es nicht wundervoll? Danke.“</blockquote></div>';
    if (s.sinne) h += symbole(SINNE);
    if (s.gez) h += symbole(GEZ);
    h += '<div class="zp-kern"><h4>Was zu tun ist</h4>' + liste(s.tun) + '</div>';
    if (s.timeline) h += '<div class="zp-zeit">' + s.timeline.map(function (t, j) { return '<span style="--i:' + j + '">' + esc(t) + '</span>'; }).join('') + '</div><p class="zp-hilfe">Jede Leitfrage für jede Lebensphase beantworten. Varianten nebeneinander aufschreiben.</p>';
    (s.gruppen || []).forEach(function (g, j) { h += '<details class="zp-lf"' + (j === 0 ? ' open' : '') + '><summary>Leitfragen: ' + esc(g.g) + '</summary>' + liste(g.q) + '</details>'; });
    var r = [];
    if (s.fragen && s.fragen.length) r.push(karte('Leitfragen', liste(s.fragen)));
    if (s.bsp && s.bsp.length) r.push(karte('Beispiele', liste(s.bsp)));
    r.push(karte('Fertig, wenn …', '<p>' + esc(s.fertig) + '</p>', 'ok'));
    h += '<div class="zp-raster">' + r.join('') + '</div>';
    if (s.pakete) h += '<h4 class="zp-pakete-titel">Beispielpakete</h4><div class="zp-pakete karussell">' + s.pakete.map(function (k) {
      return '<article class="zp-paket">' + (k.bild ? '<figure>' + bild(k.bild, k.n) + '</figure>' : '') + '<div><small>' + esc(k.w) + '</small><h5>' + esc(k.n) + '</h5><p>' + esc(k.x) + '</p><dl><dt>Allein</dt><dd>' + esc(k.a) + '</dd><dt>Familie (4)</dt><dd>' + esc(k.f) + '</dd></dl></div></article>';
    }).join('') + '</div>';
    if (s.bspnote) h += '<p class="zp-notiz">' + esc(s.bspnote) + '</p>';
    h += auftrag(s.prompt) + tunLeiste(id) + '</article>';
    return h;
  }

  var lp = document.getElementById('zp-lebensplanung-inhalt');
  lp.innerHTML =
    '<div class="zp-fortschritt" data-fortschritt><b></b><div class="balken"><i></i></div><button type="button" data-zuruecksetzen>Zurücksetzen</button></div>' +
    '<div class="zp-hinweise">' +
      '<div class="zeigen"><span class="sym" aria-hidden="true">⚠️</span><h4>Hinweis</h4><p>' + esc(A.hinweis) + '</p></div>' +
      '<div class="zeigen" style="--v:.1s"><span class="sym" aria-hidden="true">⏳</span><h4>Zeit</h4><p>' + esc(A.zeit) + '</p></div>' +
      '<div class="zeigen" style="--v:.2s"><span class="sym" aria-hidden="true">📖</span><h4>Tipp</h4><p>' + esc(A.tipp) + '</p></div>' +
    '</div>' +
    '<div class="zp-glas"><div class="augenbraue">Teil 1 · Zielausarbeitung</div><h2 style="margin-bottom:10px">Dreizehn Schritte, von oben nach unten.</h2>' +
    '<p class="lead" style="margin-bottom:26px">Vom ersten Wunsch bis zum Gespräch mit anderen. Wo eine KI hilft, steht der Auftrag zum Kopieren dabei. Hak ab, was erledigt ist.</p></div>' +
    '<nav class="zp-uebersicht" aria-label="Schritte der Lebensplanung">' + A.t1.map(function (s, i) {
      return '<a href="#zp-a' + (i + 1) + '" data-zu="a' + (i + 1) + '"><b>' + (i + 1) + '</b><div><span>' + esc(s.t) + '</span><small>' + esc(s.k) + '</small>' + (R.von && i >= R.von - 1 && i <= R.bis - 1 ? '<span class="rt">🌳 Roots</span>' : '') + '</div></a>';
    }).join('') +
      '<a class="x" href="#zp-zwischen"><b>★</b><div><span>Zwischenziel</span><small>Ziele ausgearbeitet</small></div></a>' +
      '<a class="x" href="#zp-realitaet"><b>→</b><div><span>Realitätscheck</span><small>' + A.t2.map(function (x) { return esc(x.t); }).join(' · ') + '</small></div></a>' +
    '</nav>' +
    '<div class="zp-schritte" style="margin-top:56px"><span class="fuellung" aria-hidden="true"></span>' + A.t1.map(schritt).join('') + '</div>' +
    '<div class="zp-zwischen zeigen" id="zp-zwischen"><b>★</b><p>' + esc(A.zwischen) + '</p></div>' +
    callKasten('Ziele ausgearbeitet? Lass uns drüber sprechen.', 'In einem Call schauen wir gemeinsam auf dein Lebens-Exposé, deinen Stundenwert und den Weg dorthin.');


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
  var rc = document.getElementById('zp-realitaet-inhalt'), rsel = 0;
  // Weiter/Zurück zwischen den Bereichen (Jay 18.12.): nach Tägliche Aktivitäten geht es blau „Zu Paket ganzheitlich“ weiter
  function weiterLeiste(i) {
    var t = function (k) { return esc(A.t2[k].t); }, h = '';
    if (i > 0) h += '<button type="button" class="zp-gehe zurueck" data-gehe="' + (i - 1) + '"><span class="pf">←</span><span><small>Zurück zu</small>' + t(i - 1) + '</span></button>';
    else h += '<span></span>';
    if (i === 1) h += '<button type="button" class="zp-gehe vor ganz" data-gehe="2"><span><small>Weiter zu</small>Paket ganzheitlich</span><span class="pf">→</span></button>';
    else if (i < A.t2.length - 1) h += '<button type="button" class="zp-gehe vor' + (i === 0 ? ' kompakt' : '') + '" data-gehe="' + (i + 1) + '"><span><small>Weiter zu</small>' + t(i + 1) + '</span><span class="pf">→</span></button>';
    return '<nav class="zp-weiterleiste" aria-label="Bereiche">' + h + '</nav>';
  }
  function realitaet() {
    var s = A.t2[rsel], id = 'r' + (rsel + 1);
    var knopf = function (x, i) {
      return '<button type="button" data-bereich="' + i + '" aria-pressed="' + (i === rsel) + '"><span class="em" aria-hidden="true">' + esc(x.e) + '</span><b>' + esc(x.t) + '</b><small>' + esc(x.k) + (stand.erledigt['r' + (i + 1)] ? ' · ✓ erledigt' : '') + '</small></button>';
    };
    // Paket ganzheitlich = alle vier, darin Paket kompakt = die ersten zwei (Jay 18.12.)
    rc.innerHTML = '<div class="zp-rpaket ganz"><div class="etikett"><b>Paket ganzheitlich</b><span>alle vier Bereiche</span></div>' +
      '<div class="zp-bereiche">' +
        '<div class="zp-rpaket kompakt"><div class="etikett"><b>Paket kompakt</b><span>Dauer: <b>30 Min.</b></span></div><div class="reihe">' + A.t2.slice(0, 2).map(knopf).join('') + '</div></div>' +
        '<div class="reihe rest">' + A.t2.slice(2).map(function (x, i) { return knopf(x, i + 2); }).join('') + '</div>' +
      '</div></div>' +
      '<div class="zp-detail" data-schritt="' + id + '"><h3>' + esc(s.e) + ' ' + esc(s.t) + '</h3><p class="unter">' + esc(s.k) + '</p>' +
      '<div class="zp-kern"><h4>Was zu tun ist</h4>' + liste(s.tun) + '</div>' +
      (s.spalten ? '<h4 class="zp-fotos-titel">So kann deine Seite oben aussehen</h4>' + fotoSpalten(s.spalten) : '') +
      '<div class="zp-raster">' + karte('Leitfragen', liste(s.fragen)) + karte('Beispiele', liste(s.bsp)) + '</div>' +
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
  function oeffnen(name, scrollen) {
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
    if (ziel && scrollen !== false) setTimeout(function () { ziel.scrollIntoView({ behavior: ruhig ? 'auto' : 'smooth', block: 'start' }); }, 30);
    fuellen();
  }
  window.sfZielOeffnen = oeffnen;
  window.sfZielKapitel = function () { var k = wurzel.querySelector('.zp-kapitel:not([hidden])'); return k ? k.getAttribute('data-kapitel-name').split(' ')[0] : ''; };
  function springe(id) {
    var el = document.getElementById(id); if (!el) return;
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
    land.className = 'zp-land'; land.setAttribute('aria-hidden', 'true');
    land.innerHTML = '<div class="himmel"></div><i class="sonne"></i><img class="berge" src="/bilder/ziele/land-berge.svg" alt="">' +
      '<img class="huegel" src="/bilder/ziele/land-huegel.svg" alt=""><div class="kachel"></div><img class="wiese" src="/bilder/ziele/land-wiese.svg" alt="">' +
      '<div class="deko"></div><div class="kuehl"></div>';
    document.body.insertBefore(land, document.body.firstChild);
    // Traumwelt am Wegesrand: eigene Zeichnungen, abwechselnd links/rechts (Jay 18.12.)
    var DEKO = ['schloss', 'ballon', 'muehle', 'insel', 'regenbogen', 'leuchtturm'];
    var deko = land.querySelector('.deko'), wiese = land.querySelector('.wiese'), kachel = land.querySelector('.kachel');
    for (var n = 0; n < 24; n++) {
      var d = document.createElement('img');
      d.src = '/bilder/ziele/deko-' + DEKO[n % DEKO.length] + '.svg'; d.alt = '';
      d.className = 'deko-' + DEKO[n % DEKO.length] + (n % 2 ? ' rechts' : ' links');
      d.style.setProperty('--n', n);
      deko.appendChild(d);
    }
    var ebenen = [['sonne', .05], ['berge', .14], ['huegel', .32]].map(function (e) { return [land.querySelector('.' + e[0]), e[1]]; });
    var kuehl = land.querySelector('.kuehl'), still = window.matchMedia('(prefers-reduced-motion: reduce)').matches, wartet = false;
    var WIESE = .62;
    function bewegen() {
      wartet = false;
      if (document.body.getAttribute('data-bp') !== 'zielplanung') return;
      var y = still ? 0 : window.scrollY, vh = window.innerHeight;
      ebenen.forEach(function (e) { e[0].style.transform = 'translate3d(0,' + (-y * e[1]).toFixed(1) + 'px,0)'; });
      // Wiese: Anfangsstück (mit Horizont) + endlos wiederholte Kachel darunter, beide im selben Tempo
      var oben = .64 * vh - y * WIESE, startH = 5.2 * vh, kachelOben = oben + startH;
      wiese.style.transform = 'translate3d(0,' + (oben - .64 * vh).toFixed(1) + 'px,0)';
      kachel.style.top = Math.max(0, kachelOben).toFixed(1) + 'px';
      kachel.style.backgroundPositionY = (Math.min(0, kachelOben) % startH).toFixed(1) + 'px';
      deko.style.transform = 'translate3d(0,' + oben.toFixed(1) + 'px,0)';
      kuehl.style.opacity = Math.max(0, Math.min(.85, (window.scrollY - 150) / 1500)).toFixed(3);
    }
    window.addEventListener('scroll', function () { if (!wartet) { wartet = true; requestAnimationFrame(bewegen); } }, { passive: true });
    window.addEventListener('resize', bewegen);
    new MutationObserver(bewegen).observe(document.body, { attributes: true, attributeFilter: ['data-bp'] });
    bewegen();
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
    var gh = e.target.closest('[data-gehe]');
    if (gh) { rsel = +gh.getAttribute('data-gehe'); realitaet(); fortschritt(); springe('zp-realitaet'); return; }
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
