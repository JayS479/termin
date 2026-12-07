/*
 * Bearbeiten-Stift für Muster und Demo (nur Justin, nur Desktop).
 * Muster: Texte direkt bearbeiten, Blöcke ausblenden oder verschieben. Jede Änderung ist zuerst ein Entwurf
 *   im Reiter links. Haken → „Änderung prüfen“, „Änderung löschen“, „In Demo mergen“.
 *   Erst beim Mergen wird die Änderung Teil von Muster UND Demo (Jays Entscheidung 05.12.).
 * Demo: kein Bearbeiten, nur die Liste der Änderungen, die Live noch fehlen → prüfen, löschen, „In Live mergen“.
 * Speichern und Mergen macht der Dienst „Bearbeiten“ (Apps Script, nur Justin) über eine unsichtbare Verbindung.
 * Ohne Dienst (SF.BEARBEITEN leer) läuft alles im Testmodus nur in diesem Browser.
 * Braucht /inhalte/anwenden.js (SF_INHALTE_WERKZEUG).
 */
(function () {
  var W = window.SF_INHALTE_WERKZEUG;
  var SYSTEM = (window.SF && SF.SYSTEM) || '';
  if (!W || (SYSTEM !== 'muster' && SYSTEM !== 'demo')) return;
  if (document.documentElement.hasAttribute('data-rahmen')) return;

  var TEXTE = 'h1,h2,h3,h4,h5,p,li,a,button,td,th,label,dt,dd,figcaption,blockquote,small,strong,span,div';
  var INLINE = /^(B|STRONG|I|EM|BR|A|SPAN|SMALL|U|IMG|SVG)$/;
  var BLOECKE = 'section, .karte, [data-kapitel], .karussell > *';
  var OFFEN_KEY = 'sf_stift_offen';

  // ---------- Verbindung zum Dienst „Bearbeiten“ ----------
  var dienst = (function () {
    var url = window.SF && SF.BEARBEITEN;
    if (!url) return testDienst();
    var rahmen, bereit, warte = [], offen = {}, nr = 0, quelle = null, herkunft = null;
    var GOOGLE = /^https:\/\/[a-z0-9-]+\.googleusercontent\.com$|^https:\/\/script\.google\.com$/;
    window.addEventListener('message', function (e) {
      if (!GOOGLE.test(e.origin)) return;
      if (e.data === 'sf-geladen' || (e.data && e.data.sfBereit)) {
        quelle = e.source; herkunft = e.origin; bereit = true;
        warte.splice(0).forEach(function (f) { f(); });
        return;
      }
      var d = e.data || {};
      if (d.sfAntwort && offen[d.sfAntwort]) { offen[d.sfAntwort](d); delete offen[d.sfAntwort]; }
    });
    function start() {
      if (rahmen) return;
      rahmen = document.createElement('iframe');
      rahmen.id = 'sf-dienst'; rahmen.title = 'Dienst Bearbeiten'; rahmen.style.cssText = 'position:fixed;width:1px;height:1px;left:-9px;top:-9px;border:0;opacity:0';
      rahmen.src = url + (url.indexOf('?') === -1 ? '?' : '&') + 'bruecke=1';
      document.body.appendChild(rahmen);
    }
    return {
      echt: true,
      rufe: function (aktion, daten) {
        start();
        return new Promise(function (ok, nein) {
          var los = function () {
            var id = 'a' + (++nr);
            offen[id] = function (d) { d.fehler ? nein(new Error(d.fehler)) : ok(d.ergebnis); };
            quelle.postMessage({ sfAufruf: id, aktion: aktion, daten: daten || {}, seite: location.pathname }, herkunft);
          };
          bereit ? los() : warte.push(los);
          setTimeout(function () { nein(new Error('Dienst „Bearbeiten“ antwortet nicht. Bist du mit dem Königswege-Konto angemeldet?')); }, 30000);
        });
      }
    };
  })();
  window.SF_DIENST = dienst;

  // Testmodus: dieselben Aktionen, gespeichert nur in diesem Browser (localStorage).
  function testDienst() {
    var KEY = 'sf_bearbeiten_test';
    function lesen() {
      var z; try { z = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { z = null; }
      return z || { entwuerfe: [], muster: [], demo: [], live: [] };
    }
    function schreiben(z) { localStorage.setItem(KEY, JSON.stringify(z)); }
    return {
      echt: false,
      rufe: function (aktion, d) {
        return new Promise(function (ok) { ok(logik(aktion, d || {}, lesen, schreiben)); });
      }
    };
  }
  // Gleiche Regeln wie im Dienst (Apps Script Bearbeiten.js) – dort maßgeblich.
  function logik(aktion, d, lesen, schreiben) {
    var z = lesen();
    var ids = d.ids || [];
    var drin = function (liste, id) { return liste.some(function (a) { return a.id === id; }); };
    var ohne = function (liste) { return liste.filter(function (a) { return ids.indexOf(a.id) === -1; }); };
    if (aktion === 'laden') return z;
    if (aktion === 'entwuerfe') { z.entwuerfe = d.liste || []; schreiben(z); return z; }
    if (aktion === 'inDemo') {
      z.entwuerfe.concat(z.muster).forEach(function (a) {
        if (ids.indexOf(a.id) === -1) return;
        if (!drin(z.muster, a.id)) z.muster.push(a);
        if (!drin(z.demo, a.id)) z.demo.push(a);
      });
      z.entwuerfe = ohne(z.entwuerfe); schreiben(z); return z;
    }
    if (aktion === 'loeschenMuster') { z.entwuerfe = ohne(z.entwuerfe); z.muster = z.muster.filter(function (a) { return ids.indexOf(a.id) === -1 || drin(z.demo, a.id); }); schreiben(z); return z; }
    if (aktion === 'loeschenDemo') { z.demo = z.demo.filter(function (a) { return ids.indexOf(a.id) === -1 || drin(z.live, a.id); }); schreiben(z); return z; }
    if (aktion === 'inLive') { z.demo.forEach(function (a) { if (ids.indexOf(a.id) !== -1 && !drin(z.live, a.id)) z.live.push(a); }); schreiben(z); return z; }
    // Abschnitte (inhalte/abschnitte.js): im Testmodus nur in diesem Browser live gesetzt
    if (aktion === 'abschnitteLaden') { var ab = JSON.parse(JSON.stringify(window.SF_ABSCHNITTE || {})); (z.abschnitteLive || []).forEach(function (n) { if (ab[n]) ab[n].live = true; }); return ab; }
    if (aktion === 'abschnitteLive') { z.abschnitteLive = (z.abschnitteLive || []).concat(d.namen || []); schreiben(z); return logik('abschnitteLaden', {}, lesen, schreiben); }
    throw new Error('Unbekannte Aktion ' + aktion);
  }

  // ---------- Zustand ----------
  var stand = null;          // { entwuerfe, muster, demo, live }
  var abschnitte = JSON.parse(JSON.stringify(window.SF_ABSCHNITTE || {}));   // { name: { name, live, wo, seiten } }
  var SPRUNG_KEY = 'sf_stift_springen';
  function nichtLiveAbschnitte() { return Object.keys(abschnitte).filter(function (k) { return !abschnitte[k].live; }); }
  var offen = false;
  var originale = {};        // Kennung → Original-HTML (vor Entwürfen)

  function liste() {
    if (!stand) return [];
    var id = function (l) { return l.map(function (a) { return a.id; }); };
    if (SYSTEM === 'muster') {
      var inDemo = id(stand.demo);
      return stand.entwuerfe.map(function (a) { return { a: a, typ: 'entwurf' }; })
        .concat(stand.muster.filter(function (a) { return inDemo.indexOf(a.id) === -1; }).map(function (a) { return { a: a, typ: 'muster' }; }));
    }
    var inLive = id(stand.live);
    return nichtLiveAbschnitte().map(function (k) { return { a: { id: 'abschnitt-' + k, art: 'abschnitt', name: k, wo: abschnitte[k].wo, seiten: abschnitte[k].seiten || [] }, typ: 'abschnitt' }; })
      .concat(stand.demo.filter(function (a) { return inLive.indexOf(a.id) === -1; }).map(function (a) { return { a: a, typ: 'demo' }; }));
  }

  // ---------- Oberfläche ----------
  var css = document.createElement('style');
  css.textContent = [
    '#sf-stift{position:fixed;left:14px;top:14px;z-index:10001;width:44px;height:44px;border-radius:50%;border:0;background:#1a1a1a;color:#f5c518;',
    ' box-shadow:0 4px 18px rgba(0,0,0,.25);cursor:pointer;display:flex;align-items:center;justify-content:center}',
    '#sf-stift.an{background:#f5c518;color:#1a1a1a}',
    '#sf-stift svg{width:20px;height:20px}',
    '#sf-stift .sf-zahl{position:absolute;right:-4px;top:-4px;background:#c0392b;color:#fff;font:700 11px/18px sans-serif;min-width:18px;height:18px;border-radius:9px;padding:0 4px}',
    '@media (max-width:899px){#sf-stift,#sf-reiter,#sf-leiste,#sf-griff{display:none !important}}',
    '#sf-reiter{position:fixed;left:0;top:0;bottom:0;z-index:10000;width:360px;max-width:90vw;background:#fff;color:#1a1a1a;box-shadow:4px 0 30px rgba(0,0,0,.18);',
    ' transform:translateX(-100%);transition:transform .2s;display:flex;flex-direction:column;font:14px/1.45 Manrope,system-ui,sans-serif}',
    '#sf-reiter.auf{transform:none}',
    'html.sf-reiter-auf body{margin-left:360px;transition:margin-left .2s}',
    '#sf-griff{position:fixed;top:50%;z-index:10001;left:0;transform:translateY(-50%);border:0;background:#1a1a1a;color:#f5c518;cursor:pointer;',
    ' border-radius:0 10px 10px 0;padding:14px 8px;font:700 12px Manrope,sans-serif;writing-mode:vertical-rl;display:none}',
    'html.sf-bearbeiten #sf-griff{display:block}',
    'html.sf-reiter-auf #sf-griff{left:360px}',
    '#sf-reiter header{padding:72px 18px 12px;border-bottom:1px solid #eee}',
    '#sf-reiter h2{font:700 17px/1.3 Manrope,sans-serif;margin:0 0 4px}',
    '#sf-reiter .sf-hinweis{color:#666;font-size:12.5px;margin:0}',
    '#sf-reiter .sf-test{background:#fff4cc;border-radius:8px;padding:6px 10px;margin-top:8px;font-size:12px}',
    '#sf-reiter ul{list-style:none;margin:0;padding:8px 10px;overflow:auto;flex:1}',
    '#sf-reiter li{display:flex;gap:10px;padding:10px 8px;border-radius:10px;align-items:flex-start;cursor:pointer}',
    '#sf-reiter li:hover{background:#f6f4ef}',
    '#sf-reiter li input{margin-top:3px;cursor:pointer;width:16px;height:16px;flex:none}',
    '#sf-reiter li.sf-alle{cursor:default;padding:6px 8px;border-bottom:1px solid #eee;border-radius:0;margin-bottom:4px;align-items:center}',
    '#sf-reiter li.sf-alle:hover{background:none}',
    '#sf-reiter li.sf-alle label{display:flex;gap:10px;align-items:center;cursor:pointer;font-weight:700;font-size:13px}',
    '#sf-reiter .sf-marke.sf-grau{background:#d9d9d9;color:#333}',
    'html.sf-bearbeiten .sf-nicht-live{background-color:rgba(110,110,110,.16) !important;outline:2px dashed #8a8a8a !important;outline-offset:3px;filter:grayscale(.85)}',
    'html.sf-bearbeiten .sf-nicht-live.sf-nl-block{position:relative}',
    'html.sf-bearbeiten .sf-nicht-live.sf-nl-block::before{content:"nicht live";position:absolute;left:8px;top:-11px;z-index:5;background:#6b6b6b;color:#fff;font:700 10.5px/1 Manrope,sans-serif;letter-spacing:.04em;text-transform:uppercase;padding:4px 7px;border-radius:6px;pointer-events:none}',
    '#sf-reiter .sf-titel{font-weight:700}',
    '#sf-reiter .sf-alt{color:#999;text-decoration:line-through;word-break:break-word}',
    '#sf-reiter .sf-neu{color:#1a7f37;word-break:break-word}',
    '#sf-reiter .sf-marke{display:inline-block;font-size:11px;border-radius:6px;padding:0 6px;margin-left:6px;background:#eee;color:#555}',
    '#sf-reiter .sf-marke.sf-konflikt{background:#fde2e1;color:#a40e0e}',
    '#sf-reiter .sf-leer{color:#888;padding:20px 8px}',
    '#sf-reiter footer{border-top:1px solid #eee;padding:12px 14px;display:none;gap:8px;flex-wrap:wrap}',
    '#sf-reiter footer.an{display:flex}',
    '#sf-reiter footer button{flex:1 1 auto;border:0;border-radius:10px;padding:10px 12px;font:600 13px Manrope,sans-serif;cursor:pointer;background:#eee}',
    '#sf-reiter footer button.sf-haupt{background:#1a1a1a;color:#fff}',
    '#sf-reiter footer button.sf-weg{background:#fde2e1;color:#a40e0e}',
    '#sf-reiter .sf-meldung{padding:0 18px 10px;font-size:12.5px;color:#1a7f37;min-height:1em}',
    '#sf-reiter .sf-meldung.sf-fehler{color:#a40e0e}',
    'html.sf-bearbeiten [data-sf-text]{outline:1px dashed transparent;outline-offset:3px;cursor:text}',
    'html.sf-bearbeiten [data-sf-text]:hover{outline-color:#f5c518}',
    'html.sf-bearbeiten [data-sf-text]:focus{outline:2px solid #f5c518;background:rgba(245,197,24,.08)}',
    'html.sf-bearbeiten .sf-aus{display:revert !important;opacity:.28}',
    'html.sf-bearbeiten section.sf-aus{display:block !important}',
    '.sf-block-hover{outline:2px solid rgba(26,26,26,.35) !important;outline-offset:-2px}',
    '#sf-leiste{position:absolute;z-index:10002;display:none;gap:4px;background:#1a1a1a;border-radius:10px;padding:4px;box-shadow:0 4px 14px rgba(0,0,0,.25)}',
    '#sf-leiste button{border:0;background:transparent;color:#fff;font:600 12px Manrope,sans-serif;padding:6px 9px;border-radius:7px;cursor:pointer}',
    '#sf-leiste button:hover{background:#333}',
    '#sf-leiste .sf-name{color:#f5c518;font:600 11px Manrope,sans-serif;padding:6px 6px 6px 8px}',
    '.sf-pruefen{outline:3px solid #c0392b !important;outline-offset:4px;transition:outline-color .3s}',
    '#sf-blase{position:absolute;z-index:10003;max-width:420px;background:#1a1a1a;color:#fff;border-radius:12px;padding:10px 14px;font:13px/1.45 Manrope,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.3)}',
    '#sf-blase .sf-alt{color:#bbb;text-decoration:line-through}',
    '#sf-blase .sf-neu{color:#9be29b}'
  ].join('\n');
  document.head.appendChild(css);

  var stift = document.createElement('button');
  stift.id = 'sf-stift'; stift.type = 'button';
  stift.title = SYSTEM === 'muster' ? 'Bearbeiten' : 'Änderungen für Live';
  stift.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';

  var reiter = document.createElement('aside');
  reiter.id = 'sf-reiter';
  reiter.innerHTML = '<header><h2></h2><p class="sf-hinweis"></p></header><div class="sf-meldung"></div><ul></ul><footer></footer>';

  var griff = document.createElement('button');
  griff.id = 'sf-griff'; griff.type = 'button';
  function reiterAuf(auf) {
    reiter.classList.toggle('auf', auf);
    document.documentElement.classList.toggle('sf-reiter-auf', auf);
    griff.textContent = auf ? '‹ einklappen' : 'Änderungen ›';
    try { sessionStorage.setItem('sf_reiter_zu', auf ? '' : '1'); } catch (e) { /* egal */ }
  }
  griff.addEventListener('click', function () { reiterAuf(!reiter.classList.contains('auf')); });

  var leiste = document.createElement('div');
  leiste.id = 'sf-leiste';

  function meldung(text, fehler) {
    var m = reiter.querySelector('.sf-meldung');
    m.textContent = text || ''; m.className = 'sf-meldung' + (fehler ? ' sf-fehler' : '');
  }

  function zeichneReiter() {
    var l = liste();
    reiter.querySelector('h2').textContent = SYSTEM === 'muster' ? 'Änderungen im Muster' : 'Änderungen in der Demo';
    reiter.querySelector('.sf-hinweis').innerHTML = (SYSTEM === 'muster'
      ? 'Entwürfe und Änderungen, die noch nicht in der Demo sind. Schließen verwirft nichts.'
      : 'Nur Änderungen, die im Live-System noch fehlen.') +
      (dienst.echt ? '' : '<div class="sf-test">Testmodus: Dienst „Bearbeiten“ ist noch nicht verbunden. Alles bleibt nur in diesem Browser.</div>');
    var ul = reiter.querySelector('ul');
    ul.innerHTML = '';
    if (!l.length) {
      ul.innerHTML = '<li class="sf-leer">' + (SYSTEM === 'muster' ? 'Noch keine Änderungen. Klick auf einen Text und tipp los, oder fahr über einen Block.' : 'Alles, was in der Demo ist, ist auch live.') + '</li>';
    }
    var konflikte = ((window.SF_INHALTE && SF_INHALTE.konflikte) || []).map(function (a) { return a.id; });
    if (l.length) {
      // Oben links: alle Häkchen auf einmal (Jay, 07.12.)
      var alle = document.createElement('li'); alle.className = 'sf-alle';
      alle.innerHTML = '<label><input type="checkbox" class="sf-alle-box">Alle auswählen</label>';
      alle.querySelector('input').addEventListener('change', function (ev) {
        ul.querySelectorAll('li:not(.sf-alle) input').forEach(function (c) { c.checked = ev.target.checked; });
        zeichneKnoepfe();
      });
      ul.appendChild(alle);
    }
    l.forEach(function (e) {
      var a = e.a, li = document.createElement('li');
      var marke = e.typ === 'entwurf' ? 'Entwurf' : e.typ === 'muster' ? 'im Muster, nicht in Demo' : e.typ === 'abschnitt' ? 'Abschnitt, nicht live' : 'in Demo, nicht live';
      var andereSeite = a.seite && a.seite !== location.pathname;
      li.innerHTML = '<input type="checkbox" value="' + a.id + '"><div><div class="sf-titel"></div><div class="sf-info"></div></div>';
      li.querySelector('.sf-titel').textContent = beschreibung(a);
      var info = li.querySelector('.sf-info');
      if (a.art === 'abschnitt') {
        info.textContent = a.wo || '';
      } else if (a.art === 'text') {
        info.innerHTML = '<div class="sf-alt"></div><div class="sf-neu"></div>';
        info.querySelector('.sf-alt').textContent = kurz(textOhneTags(a.alt));
        info.querySelector('.sf-neu').textContent = kurz(textOhneTags(a.neu));
      }
      var m = document.createElement('span'); m.className = 'sf-marke' + (e.typ === 'abschnitt' || e.typ === 'demo' ? ' sf-grau' : ''); m.textContent = marke; li.querySelector('.sf-titel').appendChild(m);
      if (andereSeite) { var s = document.createElement('span'); s.className = 'sf-marke'; s.textContent = 'Seite ' + a.seite; li.querySelector('.sf-titel').appendChild(s); }
      if (konflikte.indexOf(a.id) !== -1) { var k = document.createElement('span'); k.className = 'sf-marke sf-konflikt'; k.textContent = 'Stelle hat sich geändert'; li.querySelector('.sf-titel').appendChild(k); }
      // Häkchen nur über das Kästchen. Klick auf den Text springt zur Stelle (Jay, 07.12.).
      li.querySelector('input').addEventListener('change', function () { zeichneKnoepfe(); });
      li.addEventListener('click', function (ev) { if (ev.target.tagName !== 'INPUT') springen(a); });
      li.title = 'Zur Stelle springen';
      ul.appendChild(li);
    });
    zeichneKnoepfe();
    var zahl = l.length;
    stift.innerHTML = stift.innerHTML.replace(/<span class="sf-zahl">.*?<\/span>/, '') + (zahl ? '<span class="sf-zahl">' + zahl + '</span>' : '');
  }

  function gewaehlt() { return Array.prototype.map.call(reiter.querySelectorAll('ul li:not(.sf-alle) input:checked'), function (c) { return c.value; }); }

  function zeichneKnoepfe() {
    var f = reiter.querySelector('footer'), ids = gewaehlt();
    var boxen = reiter.querySelectorAll('ul li:not(.sf-alle) input'), alleBox = reiter.querySelector('.sf-alle-box');
    if (alleBox) { alleBox.checked = boxen.length > 0 && ids.length === boxen.length; alleBox.indeterminate = ids.length > 0 && ids.length < boxen.length; }
    var abIds = ids.filter(function (x) { return x.indexOf('abschnitt-') === 0; });
    var aeIds = ids.filter(function (x) { return x.indexOf('abschnitt-') !== 0; });
    f.className = ids.length ? 'an' : '';
    f.innerHTML = '';
    if (!ids.length) return;
    knopf(f, 'Änderung prüfen', '', function () { pruefen(aeIds.length ? aeIds : ids); });
    if (aeIds.length) knopf(f, 'Änderung löschen', 'sf-weg', function () { aktion(SYSTEM === 'muster' ? 'loeschenMuster' : 'loeschenDemo', aeIds, 'Gelöscht.'); });
    if (SYSTEM === 'muster') knopf(f, 'In Demo mergen', 'sf-haupt', function () { aktion('inDemo', ids, 'In Muster und Demo übernommen. Die Demo zeigt es in etwa einer Minute.'); });
    else knopf(f, 'In Live mergen', 'sf-haupt', function () {
      var namen = abIds.map(function (x) { return x.slice('abschnitt-'.length); });
      var text = (namen.length ? 'Abschnitt ' + namen.map(function (n) { return '„' + ((abschnitte[n] && abschnitte[n].name) || n) + '“'; }).join(', ') : '') +
        (namen.length && aeIds.length ? ' und ' : '') + (aeIds.length ? aeIds.length + ' Änderung(en)' : '');
      if (!confirm(text + ' wirklich live stellen? Alle Besucher sehen es in etwa einer Minute.')) return;
      meldung('Einen Moment …');
      var weiter = aeIds.length ? dienst.rufe('inLive', { ids: aeIds }).then(function (z) { stand = z; }) : Promise.resolve();
      weiter.then(function () { return namen.length ? dienst.rufe('abschnitteLive', { namen: namen }).then(function (ab) { abschnitte = ab; }) : null; })
        .then(function () { meldung('Live gestellt. Sichtbar in etwa einer Minute.'); markierenNichtLive(); zeichneReiter(); })
        .catch(function (e) {
          meldung(/Unbekannte Aktion/.test(e.message) ? 'Der Dienst „Bearbeiten“ kennt den Push für Abschnitte noch nicht (neue Version bereitstellen).' : e.message, true);
        });
    });
  }
  function knopf(f, text, klasse, tun) { var b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.className = klasse; b.addEventListener('click', tun); f.appendChild(b); }

  function aktion(name, ids, ok) {
    meldung('Einen Moment …');
    dienst.rufe(name, { ids: ids }).then(function (z) {
      stand = z;
      meldung(ok);
      // Gelöschte Entwürfe / zurückgenommene Änderungen: Seite neu aufbauen, damit sie den echten Stand zeigt.
      if (name === 'loeschenMuster' || name === 'loeschenDemo') {
        sessionStorage.setItem(OFFEN_KEY, '1'); location.reload(); return;
      }
      zeichneReiter();
    }).catch(function (e) { meldung(e.message, true); });
  }

  // ---------- Beschreibung ----------
  function textOhneTags(h) { var d = document.createElement('div'); d.innerHTML = h || ''; return W.norm(d.textContent); }
  function kurz(s) { return s.length > 140 ? s.slice(0, 137) + ' …' : s; }
  function bereichName(el) {
    if (!el) return 'Seite';
    var ansicht = el.closest('[data-ansicht]');
    var vorne = ansicht ? ansicht.getAttribute('data-ansicht').replace(/^./, function (c) { return c.toUpperCase(); }) + ' · ' : '';
    var s = el.closest('[data-kapitel]');
    if (s) return vorne + s.getAttribute('data-kapitel');
    var abschnitt = el.closest('section'), ueber = abschnitt && abschnitt.querySelector('h1, h2');
    return vorne + (ueber && !ueber.contains(el) ? kurz(W.lesbar(ueber)).slice(0, 40) : 'Seite');
  }
  function beschreibung(a) {
    if (a.art === 'abschnitt') return 'Abschnitt „' + ((abschnitte[a.name] && abschnitte[a.name].name) || a.name) + '“';
    var el = W.finden(a.schluessel);
    var wo = a.wo || bereichName(el);
    if (a.art === 'text') {
      var t = kurz(textOhneTags(a.alt)).slice(0, 50);
      return 'Text „' + t + (textOhneTags(a.alt).length > 50 ? ' …' : '') + '“' + (wo && wo !== 'Seite' && wo !== t && textOhneTags(a.alt).indexOf(wo) !== 0 ? ' · ' + wo : '');
    }
    if (a.art === 'aus') return wo + ' · Block ausgeblendet' + (a.block ? ': „' + kurz(a.block).slice(0, 40) + '“' : '');
    if (a.art === 'pos') return wo + ' · Block ' + (+a.neu < +a.alt ? 'nach oben' : 'nach unten') + ' verschoben';
    return wo;
  }

  // ---------- Zur Stelle springen (Klick auf einen Eintrag im Reiter) ----------
  function sichtbar(el) { return el && el.getClientRects().length > 0; }
  // Liegt die Stelle in einer zugeklappten Ansicht (z. B. Exposé-Reiter), erst die Ansicht öffnen.
  function ansichtOeffnen(el) {
    var an = el && el.closest('[data-ansicht]');
    if (!an || an.classList.contains('an')) return;
    var knopf = document.querySelector('.schalter [data-ziel="' + an.getAttribute('data-ansicht') + '"], .menue [data-ziel="' + an.getAttribute('data-ansicht') + '"]');
    if (knopf) knopf.click();
  }
  function springen(a) {
    if (a.art === 'abschnitt') {
      var stellen = Array.prototype.slice.call(document.querySelectorAll('[data-abschnitt~="' + a.name + '"]'));
      if (!stellen.length) {
        var ziel = (a.seiten || [])[0];
        if (!ziel) { meldung('Dieser Abschnitt kommt auf dieser Seite nicht vor.', true); return; }
        sessionStorage.setItem(SPRUNG_KEY, a.id); sessionStorage.setItem(OFFEN_KEY, '1');
        location.href = ziel; return;
      }
      var erste = stellen.filter(sichtbar)[0];
      if (!erste) { ansichtOeffnen(stellen[0]); erste = stellen.filter(sichtbar)[0] || stellen[0]; }
      markierenNichtLive();
      erste.scrollIntoView({ behavior: 'smooth', block: 'center' });
      erste.classList.add('sf-pruefen');
      setTimeout(function () { erste.classList.remove('sf-pruefen'); }, 4000);
      meldung(stellen.length + ' Stelle(n) auf dieser Seite, grau markiert.');
      return;
    }
    if (a.seite && a.seite !== location.pathname) {
      sessionStorage.setItem(SPRUNG_KEY, a.id); sessionStorage.setItem(OFFEN_KEY, '1');
      location.href = a.seite; return;
    }
    var el = W.geaendertes(a.id) || W.finden(a.schluessel);
    if (el && !sichtbar(el)) ansichtOeffnen(el);
    pruefen([a.id]);
  }

  // ---------- Demo: alles, was noch nicht live ist, grau hinterlegen (nur bei offenem Stift) ----------
  function markierenNichtLive() {
    if (SYSTEM !== 'demo') return;
    document.querySelectorAll('.sf-nicht-live').forEach(function (el) { el.classList.remove('sf-nicht-live', 'sf-nl-block'); });
    var setzen = function (el) {
      if (!el || el.closest(W.AUSSEN)) return;
      el.classList.add('sf-nicht-live');
      if (getComputedStyle(el).display !== 'inline') el.classList.add('sf-nl-block');
    };
    nichtLiveAbschnitte().forEach(function (k) {
      document.querySelectorAll('[data-abschnitt~="' + k + '"]').forEach(function (el) {
        // Nur die äußerste Stelle markieren (nicht jede verschachtelte noch einmal).
        if (el.parentElement && el.parentElement.closest('[data-abschnitt~="' + k + '"]')) return;
        setzen(el);
      });
    });
    liste().forEach(function (e) { if (e.typ === 'demo') setzen(W.geaendertes(e.a.id)); });
  }

  // ---------- Prüfen ----------
  function pruefen(ids) {
    var alle = liste().map(function (e) { return e.a; });
    var erste = null;
    document.querySelectorAll('.sf-pruefen').forEach(function (el) { el.classList.remove('sf-pruefen'); });
    var alteBlase = document.getElementById('sf-blase'); if (alteBlase) alteBlase.remove();
    ids.forEach(function (id) {
      var a = alle.filter(function (x) { return x.id === id; })[0];
      if (!a || a.art === 'abschnitt') return;
      var el = W.geaendertes(id) || W.finden(a.schluessel);
      if (!el) return;
      el.classList.add('sf-pruefen');
      if (!erste) erste = { el: el, a: a };
    });
    if (!erste) { meldung('Die Stelle ist auf dieser Seite nicht zu finden (andere Seite oder Stelle hat sich geändert).', true); return; }
    erste.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    var b = document.createElement('div'); b.id = 'sf-blase';
    if (erste.a.art === 'text') b.innerHTML = '<div><b>Vorher:</b> <span class="sf-alt"></span></div><div><b>Nachher:</b> <span class="sf-neu"></span></div>';
    else b.innerHTML = '<div></div>';
    if (erste.a.art === 'text') { b.querySelector('.sf-alt').textContent = textOhneTags(erste.a.alt); b.querySelector('.sf-neu').textContent = textOhneTags(erste.a.neu); }
    else b.firstChild.textContent = beschreibung(erste.a);
    document.body.appendChild(b);
    setTimeout(function () {
      var r = erste.el.getBoundingClientRect();
      b.style.left = Math.max(380, r.left + window.scrollX) + 'px';
      b.style.top = (r.bottom + window.scrollY + 12) + 'px';
    }, 450);
    setTimeout(function () { b.remove(); document.querySelectorAll('.sf-pruefen').forEach(function (el) { el.classList.remove('sf-pruefen'); }); }, 9000);
  }

  // ---------- Bearbeiten (nur Muster) ----------
  function istTextStelle(el) {
    if (el.closest(W.AUSSEN) || el.closest('#sf-blase')) return false;
    if (!W.norm(el.textContent)) return false;
    for (var k = el.firstElementChild; k; k = k.nextElementSibling) if (!INLINE.test(k.tagName)) return false;
    // Innerste passende Stelle: kein Text-Element darin, das selbst eine Stelle wäre (außer Inline).
    var p = el.parentElement;
    if (p && p.hasAttribute('data-sf-text')) return false;
    return true;
  }

  function neueId() { return 'ae' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  function entwurfSetzen(a) {
    var l = stand.entwuerfe.filter(function (x) { return !(x.schluessel === a.schluessel && x.art === a.art); });
    var vorher = stand.entwuerfe.filter(function (x) { return x.schluessel === a.schluessel && x.art === a.art; })[0];
    if (vorher) { a.id = vorher.id; if (a.art !== 'aus') a.alt = vorher.alt; }
    var unveraendert = (a.art === 'text' && W.norm(a.alt) === W.norm(a.neu)) || (a.art === 'pos' && +a.alt === +a.neu) || (a.art === 'aus' && a.neu === false);
    if (!unveraendert) l.push(a);
    stand.entwuerfe = l;
    zeichneReiter();
    clearTimeout(entwurfSetzen.t);
    entwurfSetzen.t = setTimeout(function () {
      dienst.rufe('entwuerfe', { liste: stand.entwuerfe }).then(function () { meldung('Entwurf gespeichert.'); })
        .catch(function (e) { meldung('Nicht gespeichert: ' + e.message, true); });
    }, 600);
  }

  function texteVorbereiten() {
    document.body.querySelectorAll(TEXTE).forEach(function (el) {
      if (!istTextStelle(el)) return;
      el.setAttribute('data-sf-text', '');
      el.setAttribute('contenteditable', 'true');
      el.setAttribute('spellcheck', 'true');
      var k = W.kennung(el);
      if (!(k in originale)) originale[k] = W.textVon(el);
    });
  }

  function beiKlick(ev) {
    if (!offen) return;
    var a = ev.target.closest('a, button');
    if (a && !a.closest('#sf-reiter, #sf-stift, #sf-leiste')) { ev.preventDefault(); }   // Links im Bearbeiten nicht folgen
  }
  function beiVerlassen(ev) {
    var el = ev.target;
    if (!offen || !el.hasAttribute || !el.hasAttribute('data-sf-text')) return;
    var k = W.kennung(el);
    var alt = originale[k], neu = W.sauber(el.innerHTML);
    if (W.norm(neu) === W.norm(el.getAttribute('data-sf-zuletzt') || alt)) return;
    el.setAttribute('data-sf-zuletzt', neu);
    entwurfSetzen({ id: neueId(), art: 'text', schluessel: k, seite: location.pathname, wo: bereichName(el), alt: alt, neu: neu, zeit: new Date().toISOString() });
  }
  function beiTaste(ev) {
    if (!offen || !ev.target.hasAttribute || !ev.target.hasAttribute('data-sf-text')) return;
    if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); ev.target.blur(); }
    if (ev.key === 'Escape') { ev.target.innerHTML = ev.target.getAttribute('data-sf-zuletzt') || originale[W.kennung(ev.target)]; ev.target.blur(); }
  }

  var aktuellerBlock = null;
  function beiMaus(ev) {
    if (!offen) return;
    if (ev.target.closest('#sf-leiste')) return;
    var b = ev.target.closest(BLOECKE);
    if (b && b.closest(W.AUSSEN + ', #sf-reiter, #sf-griff')) b = null;
    if (b === aktuellerBlock) return;
    if (aktuellerBlock) aktuellerBlock.classList.remove('sf-block-hover');
    aktuellerBlock = b;
    if (!b) { leiste.style.display = 'none'; return; }
    b.classList.add('sf-block-hover');
    var r = b.getBoundingClientRect();
    var aus = b.classList.contains('sf-aus');
    leiste.innerHTML = '<span class="sf-name"></span><button data-t="hoch" title="Nach oben">↑</button><button data-t="runter" title="Nach unten">↓</button><button data-t="aus">' + (aus ? 'Einblenden' : 'Ausblenden') + '</button>';
    leiste.querySelector('.sf-name').textContent = b.getAttribute('data-kapitel') || (b.tagName === 'SECTION' ? 'Abschnitt' : 'Block') + (W.blockKennung(b) ? ' „' + W.blockKennung(b).slice(0, 24) + '…“' : '');
    leiste.style.display = 'flex';
    leiste.style.left = (r.right + window.scrollX - 250) + 'px';
    // Leiste ÜBER den Block setzen, nicht auf seinen Text (sonst trifft ein Klick auf den Text die Leiste statt den Text).
    leiste.style.top = (r.top + window.scrollY - (r.top > 44 ? 30 : -6)) + 'px';
  }
  function geschwister(el) { return Array.prototype.filter.call(el.parentElement.children, function (k) { return !k.matches('script,style'); }); }
  leiste.addEventListener('click', function (ev) {
    var t = ev.target.getAttribute('data-t'), b = aktuellerBlock;
    if (!t || !b) return;
    ev.preventDefault();
    var k = W.kennung(b), wo = bereichName(b), name = W.blockKennung(b);
    if (t === 'aus') {
      var jetztAus = !b.classList.contains('sf-aus');
      b.classList.toggle('sf-aus', jetztAus);
      // Einblenden eines vorher ausgeblendeten Entwurfs = Entwurf weg. Einblenden eines gemergten Blocks gibt es über „Änderung löschen“.
      entwurfSetzen({ id: neueId(), art: 'aus', schluessel: k, seite: location.pathname, wo: wo, block: name, neu: jetztAus, zeit: new Date().toISOString() });
    } else {
      var g = geschwister(b), i = g.indexOf(b), ziel = t === 'hoch' ? i - 1 : i + 1;
      if (ziel < 0 || ziel >= g.length) return;
      if (t === 'hoch') b.parentElement.insertBefore(b, g[ziel]); else b.parentElement.insertBefore(g[ziel], b);
      var start = b.getAttribute('data-sf-startpos');
      if (start == null) { start = String(i); b.setAttribute('data-sf-startpos', start); }
      entwurfSetzen({ id: neueId(), art: 'pos', schluessel: k, seite: location.pathname, wo: wo, block: name, alt: +start, neu: ziel, zeit: new Date().toISOString() });
    }
    aktuellerBlock = null; beiMaus({ target: b });
  });

  // ---------- Öffnen / Schließen ----------
  function oeffnen() {
    offen = true;
    stift.classList.add('an');
    document.documentElement.classList.add('sf-bearbeiten');
    reiterAuf(sessionStorage.getItem('sf_reiter_zu') !== '1');
    W.stempeln();
    meldung('Lädt …');
    dienst.rufe('laden').then(function (z) {
      stand = z;
      meldung('');
      // Frischester Stand aus dem Dienst (die Datei im Portal kommt erst ~1 Min. nach dem Mergen an).
      var fest = SYSTEM === 'muster' ? stand.muster : stand.demo;
      // Nur, was beim Laden noch nicht gegriffen hat (sonst würde eine ältere Änderung eine spätere an derselben Stelle überschreiben).
      W.alleAnwenden(fest.filter(function (a) { return !W.angewendet[a.id]; }));
      if (SYSTEM === 'muster') {
        texteVorbereiten();   // Originale merken, bevor Entwürfe drüberliegen
        var konflikte = W.alleAnwenden(stand.entwuerfe);
        if (konflikte.length) meldung(konflikte.length + ' Entwurf/Entwürfe passen nicht mehr zur Seite (markiert).', true);
        document.addEventListener('focusout', beiVerlassen, true);
        document.addEventListener('keydown', beiTaste, true);
        document.addEventListener('click', beiKlick, true);
        document.addEventListener('mousemove', beiMaus, true);
      }
      zeichneReiter();
      if (SYSTEM === 'demo') {
        markierenNichtLive();
        // Frischer Stand der Abschnitte vom Dienst (die Datei im Portal kommt erst ~1 Min. nach dem Push an).
        dienst.rufe('abschnitteLaden').then(function (ab) { if (ab && typeof ab === 'object') { abschnitte = ab; markierenNichtLive(); zeichneReiter(); } })
          .catch(function () { /* ältere Dienst-Version: Stand aus der Portal-Datei */ });
      }
      var sprung = sessionStorage.getItem(SPRUNG_KEY);
      if (sprung) {
        sessionStorage.removeItem(SPRUNG_KEY);
        var e = liste().filter(function (x) { return x.a.id === sprung; })[0];
        if (e) setTimeout(function () { springen(e.a); }, 300);
      }
    }).catch(function (e) { meldung(e.message, true); });
  }
  function schliessen() {
    // Schließen verwirft nichts: Entwürfe bleiben gespeichert. Seite neu laden = wieder der echte Muster-Stand.
    sessionStorage.removeItem(OFFEN_KEY);
    location.reload();
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.body.appendChild(stift);
    document.body.appendChild(reiter);
    document.body.appendChild(leiste);
    document.body.appendChild(griff);
    stift.addEventListener('click', function () { offen ? schliessen() : (sessionStorage.setItem(OFFEN_KEY, '1'), oeffnen()); });
    if (SYSTEM === 'demo' && nichtLiveAbschnitte().length) {
      stift.innerHTML += '<span class="sf-zahl">' + nichtLiveAbschnitte().length + '</span>';
      stift.title = 'Änderungen für Live (' + nichtLiveAbschnitte().length + ' Abschnitt(e) noch nicht live)';
    }
    if (sessionStorage.getItem(OFFEN_KEY) === '1') setTimeout(oeffnen, 50);
  });

  window.SF_BEARBEITEN_LOGIK = logik;   // für lokale Tests
})();
