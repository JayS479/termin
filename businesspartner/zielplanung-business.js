/*
 * Zielplanung → „Auf mein Business anwenden“ (Jay 18.12.): nach dem Realitätscheck.
 * Rechner für Finanzdienstleister: B1-Wert + Anrufe pro Ersttermin → Stundenwert,
 * Ziel aus dem Lebens-Exposé → Ersttermine/Anrufe pro Monat, P1 → wann ein neuer Partner kommt,
 * Partner schreibt nach der Einarbeitung die gleichen Zahlen wie der Mentor (und baut selbst Partner auf).
 * Alle Werte bleiben nur in diesem Browser (localStorage), es wird nichts gesendet.
 */
(function () {
  var ziel = document.getElementById('zp-business-inhalt');
  if (!ziel) return;
  var SPEICHER = 'sf_zielplanung_business_v1';

  // Felder: Schlüssel, Beschriftung, Hilfe, Startwert, Einheit, Schritt
  var FELDER = {
    b1wert: ['Wert pro Ersttermin (B1)', 'Gesamtumsatz aus allen Abschlüssen ÷ Anzahl deiner Ersttermine. So viel bringt dir ein B1 im Schnitt.', 500, '€', 10],
    anrufe: ['Anrufe pro Ersttermin', 'Wie viele Anrufe brauchst du, bis ein Ersttermin steht?', 5, 'Anrufe', 1],
    minAnruf: ['Minuten pro Anruf', 'inklusive Nachfassen und Notizen', 5, 'Min.', 1],
    stdB1: ['Stunden pro Ersttermin bis zum Abschluss', 'B1 bis B3 mit Vor- und Nachbereitung, zusammengerechnet', 4, 'Std.', .5],
    zielMonat: ['Dein Ziel pro Monat', 'Umsatz pro Monat aus deinem Lebens-Exposé (Stundenwert × Arbeitsstunden)', 6000, '€', 100],
    stdWoche: ['Arbeitsstunden pro Woche', 'aus deinem Standard (Lebensplanung Schritt 2)', 30, 'Std.', 1],
    b1Monat: ['Ersttermine, die du pro Monat hältst', 'heute, ehrlich gezählt', 8, 'B1', 1],
    p1Monat: ['P1 pro Monat', 'Partner-Ersttermine (Recruiting-Gespräche), die du im Monat hältst', 4, 'P1', 1],
    p1Partner: ['P1 pro neuem Partner', 'Wie viele P1 brauchst du, bis ein Partner startet?', 10, 'P1', 1],
    einarbeitung: ['Monate Einarbeitung', 'Danach schreibt der Partner die gleichen Zahlen wie du', 3, 'Monate', 1]
  };
  var w = {}, weiter = true;
  Object.keys(FELDER).forEach(function (k) { w[k] = FELDER[k][2]; });
  try { var alt = JSON.parse(localStorage.getItem(SPEICHER) || 'null'); if (alt) { Object.keys(FELDER).forEach(function (k) { if (typeof alt[k] === 'number' && alt[k] >= 0) w[k] = alt[k]; }); if (alt.weiter === false) weiter = false; } } catch (e) { /* privat */ }
  function sichern() { try { var s = {}; Object.keys(w).forEach(function (k) { s[k] = w[k]; }); s.weiter = weiter; localStorage.setItem(SPEICHER, JSON.stringify(s)); } catch (e) { /* egal */ } }

  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var zahl = function (n, st) { return isFinite(n) ? n.toLocaleString('de-DE', { maximumFractionDigits: st == null ? 0 : st, minimumFractionDigits: 0 }) : '–'; };
  var euro = function (n) { return zahl(Math.round(n)) + ' €'; };

  function feld(k) {
    var f = FELDER[k];
    return '<label class="zpb-feld"><span class="t">' + esc(f[0]) + '</span>' +
      '<span class="ein"><input type="number" inputmode="decimal" min="0" step="' + f[4] + '" data-b="' + k + '" value="' + w[k] + '" aria-describedby="zpb-h-' + k + '"><i>' + esc(f[3]) + '</i></span>' +
      '<small id="zpb-h-' + k + '">' + esc(f[1]) + '</small></label>';
  }

  ziel.innerHTML =
    '<div class="zpb-block" style="--f:#2fb3a3;--fd:#126e62;--fh:#e4f6f3"><div class="zpb-kopf"><span class="nr">1</span><div><h3>Dein Stundenwert im Vertrieb</h3><p>Zwei Zahlen reichen: Was bringt ein Ersttermin, und wie viele Anrufe brauchst du dafür?</p></div></div>' +
      '<div class="zpb-felder">' + feld('b1wert') + feld('anrufe') + '</div>' +
      '<details class="zpb-mehr"><summary>Zeiten anpassen</summary><div class="zpb-felder">' + feld('minAnruf') + feld('stdB1') + '</div></details>' +
      '<div class="zpb-ergebnis" data-erg="1"></div></div>' +
    '<div class="zpb-block" style="--f:#5b86e5;--fd:#2b53a8;--fh:#e9effc"><div class="zpb-kopf"><span class="nr">2</span><div><h3>Passt das zu deinem Lebens-Exposé?</h3><p>Was du im Monat brauchst, übersetzt in Ersttermine und Anrufe.</p></div></div>' +
      '<div class="zpb-felder">' + feld('zielMonat') + feld('stdWoche') + '</div>' +
      '<div class="zpb-ergebnis" data-erg="2"></div></div>' +
    '<div class="zpb-block" style="--f:#a768d8;--fd:#6a3199;--fh:#f4ecfb"><div class="zpb-kopf"><span class="nr">3</span><div><h3>Mit Partnern wachsen</h3><p>Alle paar P1 startet ein Partner. Nach der Einarbeitung schreibt er die gleichen Zahlen wie du.</p></div></div>' +
      '<div class="zpb-felder drei">' + feld('b1Monat') + feld('p1Monat') + feld('p1Partner') + feld('einarbeitung') + '</div>' +
      '<label class="zpb-schalter"><input type="checkbox" data-weiter' + (weiter ? ' checked' : '') + '><span>Partner bauen nach der Einarbeitung selbst Partner auf, mit den gleichen Quoten wie du</span></label>' +
      '<div class="zpb-ergebnis" data-erg="3"></div>' +
      '<p class="zpb-hinweis">Rechenmodell, keine Zusage: Hier schreibt jeder Partner nach der Einarbeitung genau deine Zahlen. In echt springen Partner ab und Quoten schwanken. Nutze es als Richtung und prüfe es jeden Monat mit deinen echten Zahlen.</p></div>' +
    '<p class="zpb-speicher">Deine Zahlen bleiben nur in diesem Browser gespeichert. <button type="button" data-b-zurueck>Auf Beispielwerte zurücksetzen</button></p>';

  // Partner-Simulation: Monat für Monat
  function simulieren(monate) {
    var partner = [], topf = 0, reihe = [];
    for (var m = 1; m <= monate; m++) {
      var aktiv = partner.filter(function (s) { return m > s + w.einarbeitung; }).length;
      var werber = 1 + (weiter ? aktiv : 0);
      topf += w.p1Monat * werber;
      while (w.p1Partner > 0 && topf >= w.p1Partner && partner.length < 5000) { partner.push(m); topf -= w.p1Partner; }
      aktiv = partner.filter(function (s) { return m > s + w.einarbeitung; }).length;
      reihe.push({ m: m, gesamt: partner.length, aktiv: aktiv, umsatz: (1 + aktiv) * w.b1Monat * w.b1wert });
    }
    return reihe;
  }

  function kachel(gross, klein, art) { return '<div class="zpb-kachel' + (art ? ' ' + art : '') + '"><b>' + gross + '</b><small>' + klein + '</small></div>'; }

  function rechnen() {
    var e = ziel.querySelectorAll('[data-erg]');
    // 1 Stundenwert
    var stdProB1 = w.anrufe * w.minAnruf / 60 + w.stdB1;
    var stundenwert = stdProB1 > 0 ? w.b1wert / stdProB1 : NaN;
    var proAnruf = w.anrufe > 0 ? w.b1wert / w.anrufe : NaN;
    e[0].innerHTML = '<div class="zpb-kacheln">' +
      kachel(isFinite(stundenwert) ? euro(stundenwert) : '–', 'dein Stundenwert im Vertrieb', 'haupt') +
      kachel(isFinite(proAnruf) ? euro(proAnruf) : '–', 'ist jeder einzelne Anruf wert, auch der mit „Nein“') +
      kachel(zahl(stdProB1, 1) + ' Std.', 'Zeit pro Ersttermin, vom ersten Anruf bis zum Abschluss') + '</div>';

    // 2 Ziel aus dem Exposé
    var b1Noetig = w.b1wert > 0 ? Math.ceil(w.zielMonat / w.b1wert) : NaN;
    var anrufeNoetig = b1Noetig * w.anrufe;
    var stdNoetig = b1Noetig * stdProB1;
    var stdDa = w.stdWoche * 4.33 * .75;   // nur ¾ der Arbeitszeit bringt Geld (Lebensplanung Schritt 6)
    var passt = stdNoetig <= stdDa;
    var luecke = isFinite(b1Noetig) ? Math.max(0, b1Noetig - w.b1Monat) : 0;
    e[1].innerHTML = '<div class="zpb-kacheln">' +
      kachel(isFinite(b1Noetig) ? zahl(b1Noetig) : '–', 'Ersttermine pro Monat', 'haupt') +
      kachel(isFinite(anrufeNoetig) ? zahl(anrufeNoetig) : '–', 'Anrufe pro Monat, etwa ' + (isFinite(anrufeNoetig) ? zahl(anrufeNoetig / 21.7, 0) : '–') + ' pro Arbeitstag') +
      kachel(zahl(stdNoetig, 0) + ' von ' + zahl(stdDa, 0) + ' Std.', 'Zeitbedarf im Monat von deiner verkaufbaren Zeit (¾ deiner Arbeitszeit)', passt ? 'gut' : 'knapp') + '</div>' +
      '<p class="zpb-urteil ' + (passt ? 'gut' : 'knapp') + '"><span aria-hidden="true">' + (passt ? '✓' : '!') + '</span>' +
      (passt ? 'Passt in deinen Standard. ' + (luecke ? 'Dir fehlen heute noch ' + zahl(luecke) + ' Ersttermine im Monat, also etwa ' + zahl(luecke * w.anrufe) + ' Anrufe mehr.' : 'Mit deinen heutigen Erstterminen erreichst du das Ziel schon.')
        : 'Allein schaffst du das nicht in deiner Arbeitszeit. Deine Hebel: höherer Wert pro Ersttermin, weniger Anrufe pro Ersttermin, mehr Stunden (Standard prüfen) oder Partner aufbauen, siehe unten.') + '</p>';

    // 3 Partner
    var r = simulieren(24), r12 = r[11], r24 = r[23];
    var alle = w.p1Monat > 0 ? w.p1Partner / w.p1Monat : NaN;
    var erster = r.filter(function (x) { return x.gesamt > 0; })[0];
    var max = Math.max.apply(null, r.map(function (x) { return x.gesamt; })) || 1;
    var ziel12 = r.filter(function (x) { return x.umsatz >= w.zielMonat; })[0];
    var balken = r.map(function (x) {
      var hg = x.gesamt / max * 100, ha = x.aktiv / max * 100;
      var tip = 'Monat ' + x.m + ': ' + zahl(x.gesamt) + ' Partner, davon ' + zahl(x.aktiv) + ' eingearbeitet · Team-Umsatz ' + euro(x.umsatz) + ' im Monat';
      return '<div class="zpb-saeule" tabindex="0" title="' + esc(tip) + '" aria-label="' + esc(tip) + '"><i class="g" style="height:' + hg.toFixed(1) + '%"></i><i class="a" style="height:' + ha.toFixed(1) + '%"></i>' + (x.m % 6 === 0 || x.m === 1 ? '<em>' + x.m + '</em>' : '') + '</div>';
    }).join('');
    e[2].innerHTML = '<p class="zpb-satz">' + (isFinite(alle) ? 'Alle <b>' + zahl(alle, 1) + ' Monate</b> startet ein neuer Partner' + (erster ? ', der erste in <b>Monat ' + erster.m + '</b>. Ab <b>Monat ' + (erster.m + w.einarbeitung + 1) + '</b> schreibt er deine Zahlen.' : '.') : 'Trag ein, wie viele P1 du im Monat hältst.') + '</p>' +
      '<div class="zpb-kacheln">' +
      kachel(zahl(r12.gesamt), 'Partner nach 12 Monaten, davon ' + zahl(r12.aktiv) + ' eingearbeitet') +
      kachel(euro(r12.umsatz), 'Team-Umsatz pro Monat nach 12 Monaten (du + eingearbeitete Partner)', 'haupt') +
      kachel(zahl(r24.gesamt) + ' · ' + euro(r24.umsatz), 'Partner und Team-Umsatz pro Monat nach 24 Monaten') + '</div>' +
      '<figure class="zpb-diagramm"><figcaption>Partner Monat für Monat <span><i class="g"></i>gestartet</span><span><i class="a"></i>eingearbeitet, schreibt deine Zahlen</span></figcaption>' +
      '<div class="zpb-saeulen" role="img" aria-label="Partner über 24 Monate">' + balken + '</div><div class="zpb-achse">Monat</div></figure>' +
      (ziel12 ? '<p class="zpb-urteil gut"><span aria-hidden="true">★</span>Ab Monat ' + ziel12.m + ' macht dein Team zusammen mehr Umsatz als dein Monatsziel von ' + euro(w.zielMonat) + '. Wie viel davon bei dir ankommt, hängt von deinem Vergütungsmodell ab.</p>' : '') +
      '<details class="zpb-tabelle"><summary>Als Tabelle zeigen</summary><table><thead><tr><th>Monat</th><th>Partner</th><th>eingearbeitet</th><th>Team-Umsatz/Monat</th></tr></thead><tbody>' +
      r.map(function (x) { return '<tr><td>' + x.m + '</td><td>' + zahl(x.gesamt) + '</td><td>' + zahl(x.aktiv) + '</td><td>' + euro(x.umsatz) + '</td></tr>'; }).join('') + '</tbody></table></details>';
  }

  ziel.addEventListener('input', function (ev) {
    var k = ev.target.getAttribute('data-b');
    if (k) { var v = parseFloat(String(ev.target.value).replace(',', '.')); w[k] = isFinite(v) && v >= 0 ? v : 0; }
    if (ev.target.hasAttribute('data-weiter')) weiter = ev.target.checked;
    sichern(); rechnen();
  });
  ziel.addEventListener('change', function (ev) { if (ev.target.hasAttribute('data-weiter')) { weiter = ev.target.checked; sichern(); rechnen(); } });
  ziel.addEventListener('click', function (ev) {
    if (!ev.target.closest('[data-b-zurueck]')) return;
    Object.keys(FELDER).forEach(function (k) { w[k] = FELDER[k][2]; var i = ziel.querySelector('[data-b="' + k + '"]'); if (i) i.value = w[k]; });
    weiter = true; ziel.querySelector('[data-weiter]').checked = true;
    sichern(); rechnen();
  });
  rechnen();

  // Knopf am Ende des Realitätschecks: Business-Kapitel dazuholen, ohne den Realitätscheck zu schließen
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-zp-business]');
    if (!b) return;
    var k = document.getElementById('zp-business-kapitel');
    if (k.hidden) { k.hidden = false; window.sfAnimieren && window.sfAnimieren(k); }
    window.sfZielSprung ? window.sfZielSprung('zp-business') : k.scrollIntoView({ behavior: 'smooth' });
  });
})();
