/*
 * Kfz-Wechsel-Fragebogen (portal.sabo-finanzen.de/kunden/kfz/)
 * Aufbau wie der Zahnzusatz-Fragebogen. Alles läuft im Browser, gespeichert wird nichts (kein localStorage, keine Cookies).
 * Beim Absenden gehen Antworten und hochgeladene Unterlagen einmal an die Web-App „Zahnfragebogen“ (SF.KFZFRAGEBOGEN in konfig.js),
 * die daraus ein PDF macht und es mit den Unterlagen als Anhang an Justin mailt. Ist SF.KFZFRAGEBOGEN leer, läuft die Seite im Testbetrieb.
 * Unterlagen werden NICHT automatisch ausgelesen (keine Texterkennung, kein Dienst Dritter). Fotos werden nur verkleinert,
 * dabei fallen auch Standort und Kameradaten (EXIF) weg.
 */
(function () {
  'use strict';
  var form = document.getElementById('bogen');
  var LETZTER = 8;                       // Schritt 8 = Kontakt, Prüfen + Absenden, 9 = Danke
  var aktuell = 1;
  var gestartet = Date.now();
  var gesendet = false, geaendert = false;
  var params = new URLSearchParams(location.search);
  var ZIEL = (window.SF && SF.KFZFRAGEBOGEN) || '';
  var TEST = !ZIEL || params.get('test') === '1';
  var MAX_DATEI = 8 * 1024 * 1024;       // je PDF
  var MAX_GESAMT = 18 * 1024 * 1024;     // alle Unterlagen zusammen (nach Verkleinern)

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return [].slice.call((el || document).querySelectorAll(s)); };

  // Fahrzeugarten wie im Vergleichsrechner (Wagniskennziffer), die häufigsten oben
  var WKZ = ['112 · Pkw', '003 · Motorrad / Roller über 125 ccm oder über 11 kW', '024 · Leichtkraftrad bis 125 ccm und bis 11 kW',
    '014 · Leichtkraftroller bis 125 ccm und bis 11 kW', '001 · Kleinkraftrad / Roller unter 50 ccm', '030 · Trike', '031 · Quad',
    '127 · Wohnmobil / Campingfahrzeug', '251 · Lkw bis 3,5 t im Werkverkehr', '261 · Lkw bis 3,5 t im gewerblichen Güterverkehr',
    '361 · Lkw über 3,5 t im gewerblichen Güterverkehr', '382 · Lkw über 3,5 t im Umzugsverkehr', '401 · Zugmaschine im Werkverkehr',
    '411 · Zugmaschine im gewerblichen Güterverkehr', '432 · Zugmaschine / Sattelschlepper im Umzugsverkehr',
    '451 · Landwirtschaftliche Zugmaschine / Raupe (grünes Kennzeichen)', '621 · Sonstiger Kraftomnibus', '651 · Kraftomnibus im Linienverkehr',
    '661 · Kraftomnibus im Gelegenheitsverkehr', 'Andere Fahrzeugart'];

  // ---------- Wiederholblöcke aus Vorlagen ----------
  function bloecke(tplId, zielId, anzahl) {
    var tpl = $('#' + tplId).innerHTML, html = '';
    for (var n = 1; n <= anzahl; n++) {
      var ab = []; for (var k = n; k <= anzahl; k++) ab.push(k);
      html += tpl.replace(/\{n\}/g, n).replace(/\{ab\}/g, ab.join('|'));
    }
    $('#' + zielId).innerHTML = html;
  }
  bloecke('tplFahrer', 'fahrerBloecke', 4);
  bloecke('tplFahrzeug', 'fahrzeugBloecke', 3);
  $$('select.wkz').forEach(function (s) {
    s.innerHTML = '<option value="">Bitte wählen</option>' + WKZ.map(function (w) { return '<option>' + w + '</option>'; }).join('');
  });
  $('select[name=fahrzeugart]').value = WKZ[0];

  // Kinder: Geburtsdaten je nach Anzahl
  (function () {
    var html = '';
    for (var i = 1; i <= 5; i++) {
      var ab = []; for (var k = i; k <= 5; k++) ab.push(k === 5 ? '5 oder mehr' : k);
      html += '<label class="feld" data-wenn="kinder=' + ab.join('|') + '" hidden><span>Geburtsdatum Kind ' + i + '</span><input type="date" name="kind' + i + '"></label>';
    }
    $('#kinderFelder').innerHTML = html;
  })();

  // Kontakt + Datenschutz aus konfig.js
  $$('[data-mail]').forEach(function (el) { el.textContent = (window.SF && SF.MAIL) || 'justin.sabo@koenigswege.com'; });
  $$('[data-datenschutz]').forEach(function (a) { a.href = (window.SF && SF.DATENSCHUTZ) || 'https://sabo-finanzen.de/datenschutzerklarung/'; });
  var heute = new Date();
  var isoHeute = heute.toISOString().slice(0, 10);
  $$('input[type=date]').forEach(function (i) { if (i.hasAttribute('data-zukunft')) i.min = isoHeute; else i.max = isoHeute; });

  // ---------- Folgefragen (data-wenn="feld=Wert1|Wert2", leerer Wert = nichts gewählt) ----------
  function werte(name) {
    var els = form.elements[name];
    if (!els) return [''];
    var liste = (els.length !== undefined && !els.tagName) ? [].slice.call(els) : [els];
    if (liste[0].type === 'radio' || liste[0].type === 'checkbox') {
      var r = liste.filter(function (e) { return e.checked; }).map(function (e) { return e.value; });
      return r.length ? r : [''];
    }
    return [liste[0].value];
  }
  function wert(name) { return werte(name)[0]; }
  function folgen() {
    $$('[data-wenn]').forEach(function (el) {
      var t = el.getAttribute('data-wenn'), i = t.indexOf('='), soll = t.slice(i + 1).split('|');
      el.hidden = !werte(t.slice(0, i)).some(function (v) { return soll.indexOf(v) !== -1; });
    });
  }
  function sichtbar(el) {
    for (var e = el; e && e !== form && e !== document.body; e = e.parentElement) if (e.hidden) return false;
    return true;
  }

  // ---------- Unterlagen hochladen (nur im Browser, gehen beim Absenden als Anhang mit) ----------
  var dateien = {};   // { schluessel: [{ name, typ, daten (base64), groesse }] }
  function gesamt() {
    var s = 0; Object.keys(dateien).forEach(function (k) { dateien[k].forEach(function (d) { s += d.groesse; }); }); return s;
  }
  function lesen(file) {
    return new Promise(function (ok, nein) {
      var r = new FileReader();
      r.onload = function () { ok(String(r.result)); };
      r.onerror = nein;
      r.readAsDataURL(file);
    });
  }
  function verkleinern(file) {
    return new Promise(function (ok, nein) {
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        var f = Math.min(1, 2200 / Math.max(img.naturalWidth, img.naturalHeight));
        var c = document.createElement('canvas');
        c.width = Math.round(img.naturalWidth * f); c.height = Math.round(img.naturalHeight * f);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        ok(c.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = function () { URL.revokeObjectURL(url); nein(new Error('bild')); };
      img.src = url;
    });
  }
  function dateiZeigen(box) {
    var k = box.getAttribute('data-datei'), liste = dateien[k] || [];
    $('.dateiliste', box).innerHTML = liste.map(function (d, i) {
      return '<li><span>' + esc(d.name) + '</span><small>' + Math.max(1, Math.round(d.groesse / 1024)) + ' KB</small><button type="button" data-weg="' + i + '">Entfernen</button></li>';
    }).join('');
  }
  form.addEventListener('change', function (e) {
    if (e.target.type !== 'file') return;
    var box = e.target.closest('.hochladen'), k = box.getAttribute('data-datei');
    var files = [].slice.call(e.target.files || []);
    e.target.value = '';
    var meldung = $('p.meldung', box) || (function () { var p = document.createElement('p'); p.className = 'meldung warn'; box.appendChild(p); return p; })();
    meldung.hidden = true;
    box.classList.remove('fehlt-wert');
    Promise.all(files.map(function (f) {
      if (f.type === 'application/pdf') {
        if (f.size > MAX_DATEI) return Promise.reject(new Error(f.name + ' ist größer als 8 MB.'));
        return lesen(f).then(function (url) { return { name: f.name, typ: 'application/pdf', url: url }; });
      }
      return verkleinern(f).then(function (url) {
        return { name: f.name.replace(/\.[^.]+$/, '') + '.jpg', typ: 'image/jpeg', url: url };
      }, function () { return Promise.reject(new Error(f.name + ' lässt sich nicht öffnen. Bitte als JPG, PNG oder PDF hochladen.')); });
    })).then(function (neu) {
      dateien[k] = dateien[k] || [];
      neu.forEach(function (d) {
        var daten = d.url.slice(d.url.indexOf(',') + 1);
        dateien[k].push({ name: d.name, typ: d.typ, daten: daten, groesse: Math.round(daten.length * 3 / 4) });
      });
      if (gesamt() > MAX_GESAMT) {
        dateien[k].splice(dateien[k].length - neu.length, neu.length);
        throw new Error('Zusammen sind die Unterlagen zu groß. Bitte weniger oder kleinere Dateien wählen.');
      }
      dateiZeigen(box);
    }).catch(function (err) {
      meldung.textContent = err.message; meldung.hidden = false;
    });
  });
  form.addEventListener('click', function (e) {
    var b = e.target.closest('[data-weg]'); if (!b) return;
    var box = b.closest('.hochladen'), k = box.getAttribute('data-datei');
    dateien[k].splice(+b.getAttribute('data-weg'), 1);
    dateiZeigen(box);
  });

  // ---------- Empfehlung übernehmen ----------
  $('#empfehlung').addEventListener('click', function () {
    $$('input[data-empf]').forEach(function (c) { c.checked = true; });
    var beraten = $('input[name=leistungen][value="Berate mich"]'); if (beraten) beraten.checked = false;
    geaendert = true;
  });

  // ---------- Prüfen eines Schritts ----------
  function pruefen(nr) {
    var box = schritte()[nr - 1], fehler = [];
    $$('.fehlt-wert', box).forEach(function (e) { e.classList.remove('fehlt-wert'); });
    var gesehen = {};
    $$('input, select, textarea', box).forEach(function (el) {
      if (!el.name || !sichtbar(el) || el.name === 'webseite' || el.name === 'einwilligung') return;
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
      else if (v && el.name === 'hsn') ok = /^\d{4}$/.test(v);
      else if (v && el.type === 'date') { var g = new Date(v); ok = !isNaN(g) && g.getFullYear() > heute.getFullYear() - 110 && (el.min ? v >= el.min : v <= isoHeute); }
      else if (v && el.type === 'number') ok = !isNaN(+v) && (el.min === '' || +v >= +el.min) && (el.max === '' || +v <= +el.max);
      if (!ok) fehler.push(el.closest('label') || el);
    });
    $$('.hochladen[data-pflicht]', box).forEach(function (h) {
      if (sichtbar(h) && !(dateien[h.getAttribute('data-datei')] || []).length) fehler.push(h);
    });
    fehler.forEach(function (e) { e.classList.add('fehlt-wert'); });
    if (fehler.length) {
      var y = fehler[0].getBoundingClientRect().top + window.scrollY - 180;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      var f = $('input:not([type=radio]):not([type=checkbox]):not([type=file]), select, textarea', fehler[0]);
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
  function schritte() { return $$('.schritt', form); }
  function text(el) { return (el ? el.textContent : '').replace(/\s*\*\s*$/, '').replace(/\s+/g, ' ').trim(); }
  function schoen(el) {
    var v = el.value.trim();
    if (!v) return '';
    if (el.type === 'date') { var p = v.split('-'); return p[2] + '.' + p[1] + '.' + p[0]; }
    return v;
  }
  function einsammeln() {
    var abschnitte = [];
    schritte().forEach(function (box) {
      var nr = +box.getAttribute('data-schritt'); if (nr > LETZTER) return;
      var a = { titel: box.getAttribute('data-name'), schritt: nr, eintraege: [] }, gesehen = {};
      $$('input, select, textarea, .hochladen', box).forEach(function (el) {
        if (!sichtbar(el)) return;
        var frage, antwort;
        if (el.classList.contains('hochladen')) {
          var l = dateien[el.getAttribute('data-datei')] || [];
          if (l.length) a.eintraege.push([el.getAttribute('data-titel'), l.length + ' Datei(en) im Anhang: ' + l.map(function (d) { return d.name; }).join(', ')]);
          return;
        }
        if (!el.name || el.type === 'file' || el.name === 'webseite' || el.name === 'einwilligung') return;
        if (el.type === 'radio' || el.type === 'checkbox') {
          if (gesehen[el.name]) return; gesehen[el.name] = 1;
          frage = text($('legend', el.closest('fieldset'))) || el.closest('.frage').getAttribute('data-titel');
          antwort = $$('input[name="' + el.name + '"]:checked', box).map(function (x) { return x.value; }).join(', ');
        } else {
          var lab = el.closest('label.feld'), sp = lab && $(':scope > span', lab);
          frage = sp ? text(sp) : (el.getAttribute('aria-label') || text($('legend', el.closest('fieldset'))));
          antwort = schoen(el);
        }
        var gruppe = el.closest('[data-gruppe]');
        if (gruppe) frage = gruppe.getAttribute('data-gruppe') + ': ' + frage;
        if (antwort) a.eintraege.push([frage, antwort]);
      });
      abschnitte.push(a);
    });
    return abschnitte;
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
  // Übersicht aktuell halten, wenn im letzten Schritt E-Mail oder Anmerkung getippt wird
  form.addEventListener('input', function (e) { if (aktuell === LETZTER && (e.target.name === 'email' || e.target.name === 'anmerkungen')) uebersichtZeigen(); });

  // ---------- Schritte wechseln ----------
  var weiter = $('#weiter'), zurueck = $('#zurueck');
  function zeige(nr) {
    aktuell = nr;
    schritte().forEach(function (s) { s.classList.toggle('an', +s.getAttribute('data-schritt') === nr); });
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
    for (var i = 1; i <= LETZTER; i++) if (!pruefen(i)) { if (i !== aktuell) { zeige(i); setTimeout(function () { pruefen(aktuell); }, 400); } return; }
    var fehler = $('#sendeFehler'); fehler.hidden = true;
    if (!$('#einwilligung').checked) {
      $('#einwilligungBox').classList.add('fehlt-wert');
      fehler.textContent = 'Ohne deine Einwilligung kann ich die Angaben leider nicht annehmen. Bitte setz den Haken.';
      fehler.hidden = false;
      $('#einwilligungBox').scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    var anhaenge = [];
    Object.keys(dateien).forEach(function (k) {
      var box = $('.hochladen[data-datei="' + k + '"]');
      if (!box || !sichtbar(box)) return;   // Upload gewählt und dann doch händisch ausgefüllt: Datei bleibt weg
      dateien[k].forEach(function (d, i) {
        anhaenge.push({ name: box.getAttribute('data-titel').replace(/[^A-Za-z0-9äöüÄÖÜß -]/g, '').replace(/\s+/g, '-') + '_' + (i + 1) + (d.typ === 'application/pdf' ? '.pdf' : '.jpg'), typ: d.typ, daten: d.daten });
      });
    });
    var daten = {
      art: 'kfz', version: 1, test: TEST,
      person: { vorname: wert('vorname'), nachname: wert('nachname'), email: wert('email'), geburtsdatum: sichtbar(form.elements.geburtsdatum) ? schoen(form.elements.geburtsdatum) : '', kunde: !!wert('kunde') },
      abschnitte: einsammeln(),
      dateien: anhaenge,
      einwilligung: { text: text($('#einwilligungBox span')), zeit: new Date().toISOString() },
      webseite: wert('webseite'),
      dauerSek: Math.round((Date.now() - gestartet) / 1000)
    };
    weiter.disabled = true; weiter.textContent = 'Wird gesendet …';
    var fertig = function () {
      gesendet = true;
      dateien = {};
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

  // Warnung, bevor halb ausgefüllte Angaben verloren gehen (es wird ja nichts gespeichert)
  window.addEventListener('beforeunload', function (e) { if (geaendert && !gesendet) { e.preventDefault(); e.returnValue = ''; } });

  // Mobil: Name des Schritts unter dem Balken
  var sn = document.createElement('div'); sn.id = 'schrittName'; sn.className = 'schrittname';
  $('.fortschritt').appendChild(sn);

  folgen(); zeige(1);
  window.scrollTo(0, 0);
})();
