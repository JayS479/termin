/*
 * Zahnzusatz-Fragebogen (portal.sabo-finanzen.de/kunden/zahnzusatz/)
 * Alles läuft im Browser. Gespeichert wird hier nichts (kein localStorage, keine Cookies).
 * Beim Absenden gehen die Antworten einmal an die Web-App „Zahnfragebogen“ (SF.ZAHNFRAGEBOGEN in konfig.js),
 * die daraus ein PDF macht und es an Justin mailt. Ist SF.ZAHNFRAGEBOGEN leer, läuft die Seite im Testbetrieb.
 */
(function () {
  'use strict';
  var form = document.getElementById('bogen');
  var schritte = [].slice.call(form.querySelectorAll('.schritt'));
  var LETZTER = 5;                       // Schritt 5 = Prüfen + Absenden, 6 = Danke
  var aktuell = 1;
  var gestartet = Date.now();
  var gesendet = false, geaendert = false;
  var params = new URLSearchParams(location.search);
  var ZIEL = (window.SF && SF.ZAHNFRAGEBOGEN) || '';
  var TEST = !ZIEL || params.get('test') === '1';

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return [].slice.call((el || document).querySelectorAll(s)); };

  // Kontakt + Datenschutz aus konfig.js
  $$('[data-mail]').forEach(function (el) { el.textContent = (window.SF && SF.MAIL) || 'justin.sabo@koenigswege.com'; });
  $$('[data-datenschutz]').forEach(function (a) { a.href = (window.SF && SF.DATENSCHUTZ) || 'https://sabo-finanzen.de/datenschutzerklarung/'; });
  var heute = new Date();
  var isoHeute = heute.toISOString().slice(0, 10);
  $$('input[type=date]').forEach(function (i) { i.max = isoHeute; });
  $$('input[type=month]').forEach(function (i) { if (i.name !== 'kfoWann') i.max = isoHeute.slice(0, 7); });

  // Versicherungsbeginn: die nächsten sechs Monatsersten
  (function () {
    var sel = $('#beginn'), M = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
    for (var i = 1; i <= 6; i++) {
      var d = new Date(heute.getFullYear(), heute.getMonth() + i, 1), o = document.createElement('option');
      o.textContent = '1. ' + M[d.getMonth()] + ' ' + d.getFullYear(); sel.appendChild(o);
    }
    var o2 = document.createElement('option'); o2.textContent = 'Erst mal nur informieren'; sel.appendChild(o2);
  })();

  // ---------- Folgefragen (data-wenn="feld=Wert1|Wert2") ----------
  function wert(name) {
    var els = form.elements[name];
    if (!els) return '';
    if (els.length !== undefined && !els.tagName) {
      var r = [].slice.call(els).filter(function (e) { return e.checked; });
      return r.length ? r[0].value : '';
    }
    return els.type === 'checkbox' ? (els.checked ? els.value : '') : els.value;
  }
  function folgen() {
    $$('[data-wenn]').forEach(function (el) {
      var t = el.getAttribute('data-wenn').split('='), werte = t[1].split('|');
      el.hidden = werte.indexOf(wert(t[0])) === -1;
    });
    $('#vertretungBox').hidden = wert('fuerWen').indexOf('andere') === -1;
    // Letzter Zahnarztbesuch länger als 2 Jahre her?
    var lb = wert('letzterBesuch'), hinweis = $('#besuchHinweis');
    if (lb) { var d = new Date(lb + '-01'); hinweis.hidden = (heute - d) / 864e5 < 731; } else hinweis.hidden = true;
    schemaPruefen();
  }
  function sichtbar(el) {
    for (var e = el; e && e !== form; e = e.parentElement) if (e.hidden) return false;
    return true;
  }

  // ---------- Zahnschema ----------
  var OBEN_R = [18, 17, 16, 15, 14, 13, 12, 11], OBEN_L = [21, 22, 23, 24, 25, 26, 27, 28];
  var UNTEN_R = [48, 47, 46, 45, 44, 43, 42, 41], UNTEN_L = [31, 32, 33, 34, 35, 36, 37, 38];
  var WEISHEIT = [18, 28, 38, 48];
  var NAMEN = { fehlt: 'Fehlt (nicht ersetzt)', behandlung: 'Behandlung geplant', krone: 'Krone', bruecke: 'Brücke', implantat: 'Implantat', prothese: 'Prothese' };
  var zaehne = {};          // { 36: 'fehlt', ... }
  var werkzeug = 'fehlt';
  var autoWerte = {};       // was das Schema zuletzt in die Anzahl-Felder geschrieben hat

  function haelfte(liste, cls, titel) {
    return '<div class="haelfte ' + cls + '" data-titel="' + titel + '">' + liste.map(function (n) {
      return '<button type="button" class="zahn" data-nr="' + n + '" aria-label="Zahn ' + n + '">' + n + '</button>';
    }).join('') + '</div>';
  }
  $('#schema').innerHTML =
    '<div class="kiefer oben"><div class="kieferzeile"><span>Oberkiefer · rechts</span><span>links</span></div>' + haelfte(OBEN_R, 'r', 'Oben rechts') + haelfte(OBEN_L, 'l', 'Oben links') + '</div>' +
    '<div class="kiefer unten">' + haelfte(UNTEN_R, 'r', 'Unten rechts') + haelfte(UNTEN_L, 'l', 'Unten links') + '<div class="kieferzeile" style="margin:6px 0 0"><span>Unterkiefer · rechts</span><span>links</span></div></div>';

  $$('.werkzeuge button').forEach(function (b) {
    b.addEventListener('click', function () {
      werkzeug = b.getAttribute('data-werkzeug');
      $$('.werkzeuge button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    });
  });
  $('#schema').addEventListener('click', function (e) {
    var z = e.target.closest('.zahn'); if (!z) return;
    var nr = z.getAttribute('data-nr');
    if (zaehne[nr] === werkzeug) delete zaehne[nr]; else zaehne[nr] = werkzeug;
    geaendert = true;
    schemaZeigen();
  });
  $('#schemaLeeren').addEventListener('click', function () { zaehne = {}; schemaZeigen(); });

  function zaehlen() {
    var z = {};
    Object.keys(zaehne).forEach(function (nr) {
      var st = zaehne[nr];
      if (st === 'fehlt' && WEISHEIT.indexOf(+nr) !== -1) return;   // Weisheitszähne zählen nicht
      z[st] = (z[st] || 0) + 1;
    });
    return z;
  }
  function schemaZeigen() {
    $$('.zahn').forEach(function (b) {
      var st = zaehne[b.getAttribute('data-nr')];
      if (st) { b.setAttribute('data-st', st); b.title = NAMEN[st]; } else { b.removeAttribute('data-st'); b.title = ''; }
    });
    var z = zaehlen();
    var teile = Object.keys(NAMEN).filter(function (k) { return z[k]; }).map(function (k) { return '<span>' + NAMEN[k] + ': <b>' + z[k] + '</b></span>'; });
    $('#zaehlung').innerHTML = teile.length ? teile.join('') : 'Noch nichts markiert.';
    // Anzahl-Felder mitführen, solange der Kunde sie nicht selbst überschrieben hat
    var summen = { festAnzahl: (z.krone || 0) + (z.bruecke || 0) + (z.implantat || 0), protheseAnzahl: z.prothese || 0, fehlendAnzahl: z.fehlt || 0 };
    Object.keys(summen).forEach(function (n) {
      var f = form.elements[n];
      if (f.value === '' || f.value === String(autoWerte[n] || '')) { f.value = summen[n] || ''; autoWerte[n] = summen[n] || ''; }
    });
    schemaPruefen();
  }
  // Passt das Schema zu den Antworten? Nur Hinweis, wir ändern keine Antwort selbst.
  function schemaPruefen() {
    var z = zaehlen(), box = $('#schemaHinweis');
    if (!box) {
      box = document.createElement('p'); box.id = 'schemaHinweis'; box.className = 'meldung warn'; box.hidden = true;
      $('#zaehlung').parentNode.insertBefore(box, $('#zaehlung').nextSibling);
    }
    var t = [];
    if (z.fehlt && wert('fehlend') === 'Nein') t.push('Im Zahnschema sind fehlende Zähne markiert, oben steht aber „Nein“.');
    if (((z.krone || 0) + (z.bruecke || 0) + (z.implantat || 0)) && wert('fest') === 'Nein') t.push('Im Zahnschema ist festsitzender Zahnersatz markiert, oben steht aber „Nein“.');
    if (z.prothese && wert('prothese') === 'Nein') t.push('Im Zahnschema ist eine Prothese markiert, oben steht aber „Nein“.');
    box.textContent = t.join(' ') + (t.length ? ' Bitte kurz prüfen.' : '');
    box.hidden = !t.length;
  }

  // ---------- Prüfen eines Schritts ----------
  function pruefen(nr) {
    var box = schritte[nr - 1], fehler = [];
    $$('.fehlt-wert', box).forEach(function (e) { e.classList.remove('fehlt-wert'); });
    var gesehen = {};
    $$('input, select, textarea', box).forEach(function (el) {
      if (!sichtbar(el) || el.name === 'webseite' || el.name === 'einwilligung' || el.name === 'vertretung') return;
      if (el.type === 'radio') {
        if (gesehen[el.name] || !el.required) return; gesehen[el.name] = 1;
        if (!wert(el.name)) fehler.push(el.closest('.frage'));
        return;
      }
      if (el.type === 'checkbox') {
        if (!el.hasAttribute('data-min1') || gesehen[el.name]) return; gesehen[el.name] = 1;
        if (!$$('input[name="' + el.name + '"]:checked', box).length) fehler.push(el.closest('.frage'));
        return;
      }
      var v = el.value.trim(), ok = true;
      if (el.required && !v) ok = false;
      else if (v && el.type === 'email') ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      else if (v && el.name === 'plz') ok = /^\d{5}$/.test(v);
      else if (v && el.name === 'geburtsdatum') { var g = new Date(v); ok = g < heute && g.getFullYear() > heute.getFullYear() - 110; }
      else if (v && el.type === 'number') ok = !isNaN(+v) && (el.min === '' || +v >= +el.min) && (el.max === '' || +v <= +el.max);
      if (!ok) fehler.push(el.closest('label') || el);
    });
    fehler.forEach(function (e) { e.classList.add('fehlt-wert'); });
    if (fehler.length) {
      var y = fehler[0].getBoundingClientRect().top + window.scrollY - 180;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      var f = $('input:not([type=radio]):not([type=checkbox]), select, textarea', fehler[0]) || $('input', fehler[0]);
      if (f) setTimeout(function () { try { f.focus({ preventScroll: true }); } catch (e) { /* egal */ } }, 350);
    }
    return !fehler.length;
  }
  // Rote Markierung verschwindet, sobald etwas eingetragen wird
  form.addEventListener('input', function (e) { geaendert = true; var k = e.target.closest('.fehlt-wert'); if (k) k.classList.remove('fehlt-wert'); });
  form.addEventListener('change', function (e) {
    geaendert = true; folgen();
    var k = e.target.closest('.fehlt-wert'); if (k && (e.target.type === 'radio' || e.target.type === 'checkbox')) k.classList.remove('fehlt-wert');
  });

  // ---------- Antworten einsammeln (für Übersicht und PDF) ----------
  function text(el) { return (el ? el.textContent : '').replace(/\s*\*\s*$/, '').replace(/\s+/g, ' ').trim(); }
  function schoen(el) {
    var v = el.value.trim();
    if (!v) return '';
    if (el.type === 'date') { var p = v.split('-'); return p[2] + '.' + p[1] + '.' + p[0]; }
    if (el.type === 'month') { var m = v.split('-'); return m[1] + '/' + m[0]; }
    return v;
  }
  function einsammeln() {
    var abschnitte = [];
    schritte.forEach(function (box) {
      var nr = +box.getAttribute('data-schritt'); if (nr > 4) return;
      var a = { titel: box.getAttribute('data-name'), schritt: nr, eintraege: [] }, gesehen = {};
      $$('input, select, textarea', box).forEach(function (el) {
        if (!el.name || !sichtbar(el) || el.name === 'webseite') return;
        var frage, antwort;
        if (el.type === 'radio' || el.type === 'checkbox') {
          if (gesehen[el.name]) return; gesehen[el.name] = 1;
          frage = text($('legend', el.closest('fieldset'))) || el.closest('.frage').getAttribute('data-titel');
          antwort = $$('input[name="' + el.name + '"]:checked', box).map(function (x) { return x.value; }).join(', ');
        } else {
          var lab = el.closest('label.feld'), sp = lab && $(':scope > span', lab);
          frage = sp ? text(sp) : text($('legend', el.closest('fieldset')));
          antwort = schoen(el);
        }
        if (antwort) a.eintraege.push([frage, antwort]);
      });
      if (nr === 2) {
        var z = schemaText();
        if (z) a.eintraege.push(['Zahnschema', z]);
      }
      abschnitte.push(a);
    });
    return abschnitte;
  }
  function schemaText() {
    return Object.keys(NAMEN).map(function (k) {
      var n = Object.keys(zaehne).filter(function (nr) { return zaehne[nr] === k; }).sort(function (a, b) { return a - b; });
      return n.length ? NAMEN[k] + ': ' + n.join(', ') : '';
    }).filter(Boolean).join('\n');
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function uebersichtZeigen() {
    $('#uebersicht').innerHTML = einsammeln().map(function (a) {
      return '<section><h4>' + esc(a.titel) + '<button type="button" data-geh="' + a.schritt + '">Ändern</button></h4><dl>' +
        (a.eintraege.length ? a.eintraege.map(function (e) { return '<dt>' + esc(e[0]) + '</dt><dd>' + esc(e[1]) + '</dd>'; }).join('') : '<dt>–</dt><dd>keine Angaben</dd>') +
        '</dl></section>';
    }).join('');
  }
  $('#uebersicht').addEventListener('click', function (e) { var b = e.target.closest('[data-geh]'); if (b) zeige(+b.getAttribute('data-geh')); });

  // ---------- Schritte wechseln ----------
  var weiter = $('#weiter'), zurueck = $('#zurueck');
  function zeige(nr) {
    aktuell = nr;
    schritte.forEach(function (s) { s.classList.toggle('an', +s.getAttribute('data-schritt') === nr); });
    $$('.fortschritt li').forEach(function (li, i) { li.classList.toggle('an', i + 1 === nr); li.classList.toggle('fertig', i + 1 < nr); });
    $('.balken i').style.width = Math.min(100, nr / LETZTER * 100) + '%';
    var name = $('#schrittName'); if (name) name.textContent = nr <= LETZTER ? 'Schritt ' + nr + ' von ' + LETZTER + ' · ' + text($$('.fortschritt li span')[nr - 1]) : 'Fertig';
    zurueck.classList.toggle('da', nr > 1 && nr <= LETZTER);
    if (nr === LETZTER) { uebersichtZeigen(); weiter.innerHTML = TEST ? 'Testweise absenden <span class="pfeil">→</span>' : 'Absenden <span class="pfeil">→</span>'; }
    else weiter.innerHTML = 'Weiter <span class="pfeil">→</span>';
    $('#steuerung').hidden = nr > LETZTER;
    $('.fortschritt').hidden = nr > LETZTER;
    window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' });
  }
  zurueck.addEventListener('click', function () { if (aktuell > 1) zeige(aktuell - 1); });
  weiter.addEventListener('click', function () {
    if (aktuell < LETZTER) { if (pruefen(aktuell)) zeige(aktuell + 1); return; }
    absenden();
  });
  $('#testBand').hidden = !TEST;

  // ---------- Absenden ----------
  function absenden() {
    for (var i = 1; i < LETZTER; i++) if (!pruefen(i)) { zeige(i); setTimeout(function () { pruefen(aktuell); }, 400); return; }
    var fehler = $('#sendeFehler'); fehler.hidden = true;
    var ok = true;
    if (!$('#einwilligung').checked) { $('#einwilligungBox').classList.add('fehlt-wert'); ok = false; }
    if (!$('#vertretungBox').hidden && !$('#vertretung').checked) { $('#vertretungBox').classList.add('fehlt-wert'); ok = false; }
    if (!ok) {
      fehler.textContent = 'Ohne deine Einwilligung kann ich die Angaben leider nicht annehmen. Bitte setz den Haken.';
      fehler.hidden = false;
      $('#einwilligungBox').scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    var daten = {
      art: 'zahnzusatz', version: 1, test: TEST,
      person: { vorname: wert('vorname'), nachname: wert('nachname'), email: wert('email'), telefon: wert('telefon'), geburtsdatum: schoen(form.elements.geburtsdatum) },
      abschnitte: einsammeln(),
      zahnschema: zaehne,
      einwilligung: { text: text($('#einwilligungBox span')), vertretung: $('#vertretungBox').hidden ? '' : text($('#vertretungBox span')), zeit: new Date().toISOString() },
      webseite: wert('webseite'),
      dauerSek: Math.round((Date.now() - gestartet) / 1000)
    };
    weiter.disabled = true; weiter.textContent = 'Wird gesendet …';
    var fertig = function () {
      gesendet = true;
      $('#dankeName').textContent = wert('vorname') || 'dir';
      zeige(LETZTER + 1);
    };
    if (!ZIEL) { console.log('Testbetrieb, nichts gesendet:', daten); setTimeout(fertig, 600); return; }
    fetch(ZIEL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(daten) })
      .then(function (r) { return r.json(); })
      .then(function (a) { if (!a || !a.ok) throw new Error((a && a.fehler) || 'unbekannt'); fertig(); })
      .catch(function () {
        weiter.disabled = false; weiter.innerHTML = 'Nochmal senden <span class="pfeil">→</span>';
        fehler.textContent = 'Das Senden hat leider nicht geklappt. Bitte versuch es gleich noch einmal. Wenn es wieder nicht geht, ruf mich kurz an: ' + ((window.SF && SF.TELEFON) || '') + '.';
        fehler.hidden = false;
      });
  }
  $('#einwilligung').addEventListener('change', function () { $('#einwilligungBox').classList.remove('fehlt-wert'); $('#sendeFehler').hidden = true; });
  $('#vertretung').addEventListener('change', function () { $('#vertretungBox').classList.remove('fehlt-wert'); });

  // Warnung, bevor halb ausgefüllte Angaben verloren gehen (es wird ja nichts gespeichert)
  window.addEventListener('beforeunload', function (e) { if (geaendert && !gesendet) { e.preventDefault(); e.returnValue = ''; } });

  // Mobil: Name des Schritts unter dem Balken
  var sn = document.createElement('div'); sn.id = 'schrittName'; sn.className = 'schrittname';
  $('.fortschritt').appendChild(sn);

  folgen(); schemaZeigen(); zeige(1);
  window.scrollTo(0, 0);
})();
