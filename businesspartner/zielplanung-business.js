/*
 * Zielplanung → „Auf mein Business anwenden“ (Jay 18.12.): nach dem Realitätscheck.
 * Rechner für Finanzdienstleister: B1-Wert + Anrufe pro Ersttermin → Stundenwert,
 * Ziel aus dem Lebens-Exposé → Ersttermine/Anrufe pro Monat.
 * Hochrechnung (Jay 18.12.): 1:1 nach Jays Google-Tabelle „Hochrechnungstabelle“ + Tab „Königswege“
 * (Karrierestufen, Vergütung, Differenzvergütung, Aufstieg über Umsatz der letzten Monate, Fluktuation 1× im Jahr).
 * Geprüft gegen die Tabelle: 119 von 120 Monaten auf den Euro gleich, Summe 10 Jahre 0,4 % Abweichung.
 * Alle Werte bleiben nur in diesem Browser (localStorage), es wird nichts gesendet.
 */
(function () {
  var ziel = document.getElementById('zp-business-inhalt');
  if (!ziel) return;
  var SPEICHER = 'sf_zielplanung_business_v2';

  // Felder: Schlüssel, Beschriftung, Hilfe, Startwert, Einheit, Schritt
  var FELDER = {
    b1wert: ['Wert pro Ersttermin (B1)', 'Firmenumsatz aus allen Abschlüssen ÷ Anzahl deiner Ersttermine. So viel bringt ein B1 im Schnitt.', 1500, '€', 10],
    anrufe: ['Anrufe pro Ersttermin', 'Wie viele Anrufe brauchst du, bis ein Ersttermin steht?', 5, 'Anrufe', 1],
    minAnruf: ['Minuten pro Anruf', 'inklusive Nachfassen und Notizen', 5, 'Min.', 1],
    stdB1: ['Stunden pro Ersttermin bis zum Abschluss', 'B1 bis B3 mit Vor- und Nachbereitung, zusammengerechnet', 4, 'Std.', .5],
    zielMonat: ['Dein Ziel pro Monat, netto', 'Was du laut Lebens-Exposé im Monat zum Leben brauchst, nach Steuern', 6000, '€', 100],
    storno: ['Stornoreserve', 'wird von deiner Provision einbehalten', 10, '%', 1],
    steuern: ['Steuern und Abgaben', 'grob geschätzt, frag im Zweifel deinen Steuerberater', 30, '%', 1],
    stdWoche: ['Arbeitsstunden pro Woche', 'aus deinem Standard (Lebensplanung Schritt 2)', 30, 'Std.', 1],
    b1Monat: ['Deine B1 pro Monat', 'Ersttermine, die du selbst im Monat hältst', 5, 'B1', 1],
    p1Monat: ['Deine P1 pro Monat', 'Partner-Ersttermine (Recruiting), die du selbst hältst', 2, 'P1', 1],
    p1Partner: ['P1 pro neuem Partner', 'Wie viele P1, bis ein neuer Partner (VP) startet?', 10, 'P1', 1],
    tB1: ['B1 je Partner im Monat', 'Was ein Partner in deinem Team im Schnitt hält', 1.5, 'B1', .1],
    tB1wert: ['Wert je B1 im Team', 'Firmenumsatz pro Ersttermin deiner Partner', 1000, '€', 10],
    tP1: ['P1 je Partner im Monat', 'So baut dein Team selbst Partner auf', .5, 'P1', .1],
    tP1Partner: ['P1 pro neuem Partner im Team', 'wie bei dir', 10, 'P1', 1],
    fluktuation: ['Fluktuation pro Jahr', 'Anteil des Teams, der einmal im Jahr wieder aufhört', 20, '%', 5],
    vorlauf: ['Vorlauf bis zum Start', 'Monate, bis ein neuer Partner nach den P1 wirklich startet', 2, 'Monate', 1],
    maxDirekt: ['Höchstens direkte Partner', 'Mehr direkte Partner kann eine Führungskraft kaum betreuen', 10, 'VP', 1],
    jahre: ['Zeitraum', 'Wie weit soll hochgerechnet werden?', 10, 'Jahre', 1]
  };
  // Karrierestufen aus dem Tab „Königswege“ (Management-Weg): Kürzel, Name, Vergütung
  var STUFEN = [['T', 'Trainee', .105], ['AS', 'Associate', .19], ['SAS', 'Senior Associate', .215], ['AN', 'Analyst', .295], ['SAN', 'Senior Analyst', .38],
    ['M', 'Manager', .49], ['SM', 'Senior Manager', .575], ['D', 'Director', .64], ['SD', 'Senior Director', .695], ['P', 'Partner', .75], ['SP', 'Senior Partner', .8]];
  var SATZ = { SP1: .03, SP2: .02, SP3: .01, SP4: 0 }, NAME = {}, RANG = {};
  STUFEN.forEach(function (x, i) { SATZ[x[0]] = x[2]; NAME[x[0]] = x[1]; RANG[x[0]] = i; });
  var stufe = 'AN';
  // Ziele aus der Lebensplanung (Jay 18.12.): bis wann wie viel netto pro Monat → nötige B1/P1 als graue Zielzahl
  var heute = new Date(), JETZT = heute.getFullYear() * 12 + heute.getMonth();
  var mText = function (abs) { return ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sep.', 'Okt.', 'Nov.', 'Dez.'][abs % 12] + ' ' + Math.floor(abs / 12); };
  var mWert = function (abs) { var y = Math.floor(abs / 12), mo = abs % 12 + 1; return y + '-' + (mo < 10 ? '0' : '') + mo; };
  var ZIELE_START = function () { var j = heute.getFullYear(); return [{ m: (j + 1) * 12 + 5, n: 2000 }, { m: (j + 2) * 12 + 11, n: 5000 }, { m: (j + 5) * 12 + 11, n: 15000 }]; };
  var ziele = ZIELE_START();
  var w = {};
  Object.keys(FELDER).forEach(function (k) { w[k] = FELDER[k][2]; });
  try { var alt = JSON.parse(localStorage.getItem(SPEICHER) || 'null'); if (alt) { Object.keys(FELDER).forEach(function (k) { if (typeof alt[k] === 'number' && alt[k] >= 0) w[k] = alt[k]; }); if (SATZ[alt.stufe] != null && RANG[alt.stufe] != null) stufe = alt.stufe; if (alt.b1Monat === 8 && !alt.b1neu) w.b1Monat = 5; /* alter Beispielwert 8 → neu 5 (Jay 19.12.) */ if (Array.isArray(alt.ziele)) ziele = alt.ziele.filter(function (z) { return z && isFinite(z.m) && isFinite(z.n); }); } } catch (e) { /* privat */ }
  function sichern() { try { var s = {}; Object.keys(w).forEach(function (k) { s[k] = w[k]; }); s.stufe = stufe; s.ziele = ziele; s.b1neu = 1; localStorage.setItem(SPEICHER, JSON.stringify(s)); } catch (e) { /* egal */ } }

  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var zahl = function (n, st) { return isFinite(n) ? n.toLocaleString('de-DE', { maximumFractionDigits: st == null ? 0 : st, minimumFractionDigits: 0 }) : '–'; };
  var euro = function (n) { return zahl(Math.round(n)) + ' €'; };

  // t/h = eigene Beschriftung, wenn ein Feld an zwei Stellen steht (z. B. B1 pro Monat schon beim Stundenwert)
  function feld(k, t, h) {
    var f = FELDER[k], id = 'zpb-h-' + k + (t ? '-2' : '');
    return '<label class="zpb-feld"><span class="t">' + esc(t || f[0]) + '</span>' +
      '<span class="ein"><input type="number" inputmode="decimal" min="0" step="' + f[4] + '" data-b="' + k + '" value="' + w[k] + '" aria-describedby="' + id + '">' + (!t && (k === 'b1Monat' || k === 'p1Monat') ? '<em class="zpb-zielzahl" data-zielzahl="' + k + '" title="Zielzahl für deine Ziele" hidden></em>' : '') + '<i>' + esc(f[3]) + '</i></span>' +
      '<small id="' + id + '">' + esc(h || f[1]) + '</small></label>';
  }

  function stufeFeld() {
    return '<label class="zpb-feld"><span class="t">Deine Karrierestufe heute</span><span class="ein"><select data-stufe>' +
      STUFEN.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === stufe ? ' selected' : '') + '>' + x[1] + ' (' + x[0] + ') · ' + zahl(x[2] * 100, 1) + ' %</option>'; }).join('') +
      '</select></span><small>Vergütungsstufe laut Karriereplan Königswege</small></label>';
  }

  // Aufbau wie der Realitätscheck (Jay 18.12.): drei Bereiche zum Antippen, je eigene Farbe + Zeichnungen, Weiter/Zurück
  var BEREICHE = [
    { t: 'Dein Stundenwert', k: 'Was bringt dir ein Ersttermin netto?', b: 'wecker', z: ['wecker', 'kaffee', 'checkliste'], f: '--f:#2fb3a3;--fd:#126e62;--fh:#e4f6f3', g: 'linear-gradient(160deg, #d9f3ee, #fff4dc)' },
    { t: 'Dein Lebens-Exposé', k: 'Wie viele Ersttermine brauchst du dafür?', b: 'schatz', z: ['haus', 'schatz', 'koffer'], f: '--f:#5b86e5;--fd:#2b53a8;--fh:#e9effc', g: 'linear-gradient(160deg, #dfe8fb, #fdf0e2)' },
    { t: 'Deine Hochrechnung', k: 'Wohin wächst du mit deinem Team?', b: 'gipfel', z: ['wegweiser', 'gipfel', 'sonnenaufgang'], f: '--f:#a768d8;--fd:#6a3199;--fh:#f4ecfb', g: 'linear-gradient(160deg, #efe3fb, #fff1d6)' }
  ];
  var bsel = 0;
  var deko = function (n, k) { return '<img class="' + (k || '') + '" src="/bilder/ziele/deko-' + n + '.svg" alt="" loading="lazy">'; };
  function kopf(i) {
    var B = BEREICHE[i];
    return '<div class="zpb-block zp-detail farbig" data-pane="' + i + '" style="' + B.f + '"' + (i === bsel ? '' : ' hidden') + '>' +
      '<div class="zp-rszene" style="background:' + B.g + '" aria-hidden="true">' + B.z.map(function (n, j) { return deko(n, 'z' + j); }).join('') + '</div>' +
      '<h3>' + B.t + '</h3><p class="unter">' + B.k + '</p>';
  }
  function leiste(i) {
    var h = i > 0 ? '<button type="button" class="zp-gehe zurueck" data-pane-geh="' + (i - 1) + '"><span class="pf">←</span><span><small>Zurück zu</small>' + BEREICHE[i - 1].t + '</span></button>' : '<span></span>';
    if (i < BEREICHE.length - 1) h += '<button type="button" class="zp-gehe vor" data-pane-geh="' + (i + 1) + '"><span><small>Weiter zu</small>' + BEREICHE[i + 1].t + '</span><span class="pf">→</span></button>';
    return '<nav class="zp-weiterleiste" aria-label="Bereiche">' + h + '</nav>';
  }
  function wahl() {
    return '<div class="zp-bereiche zpb-wahl"><div class="reihe drei">' + BEREICHE.map(function (B, i) {
      return '<button type="button" data-pane-wahl="' + i + '" aria-pressed="' + (i === bsel) + '"><span class="em" aria-hidden="true">' + deko(B.b) + '</span><b>' + B.t + '</b><small>' + B.k + '</small></button>';
    }).join('') + '</div></div>';
  }
  function zeigePane(i, springen) {
    bsel = i;
    ziel.querySelectorAll('[data-pane]').forEach(function (el) { el.hidden = +el.getAttribute('data-pane') !== i; });
    ziel.querySelectorAll('[data-pane-wahl]').forEach(function (el) { el.setAttribute('aria-pressed', +el.getAttribute('data-pane-wahl') === i); });
    if (springen && window.sfZielSprung) window.sfZielSprung('zp-business-wahl');
  }

  ziel.innerHTML = '<div id="zp-business-wahl">' + wahl() + '</div>' +
    kopf(0) +
      '<div class="zpb-felder drei">' + stufeFeld() + feld('b1wert') + feld('anrufe') + feld('b1Monat', 'Anzahl Ersttermine (B1) pro Monat', 'Wie viele B1 hältst du heute im Monat?') + '</div>' +
      '<details class="zpb-mehr"><summary>Abzüge und Zeiten anpassen</summary><div class="zpb-felder drei">' + feld('storno') + feld('steuern') + feld('minAnruf') + feld('stdB1') + '</div></details>' +
      '<div class="zpb-ergebnis" data-erg="1"></div>' + leiste(0) + '</div>' +
    kopf(1) +
      '<div class="zpb-felder">' + feld('zielMonat') + feld('stdWoche') + '</div>' +
      '<div class="zpb-ergebnis" data-erg="2"></div>' + leiste(1) + '</div>' +
    kopf(2) +
      '<h4 class="zpb-zwischen">Deine Ziele aus der Lebensplanung</h4>' +
      '<p class="zpb-hinweis" style="margin-top:0">Bis wann willst du wie viel netto im Monat verdienen? Die grauen Zahlen in den Kästchen darunter zeigen, was du dafür ab heute bringen musst.</p>' +
      '<div class="zpb-ziele" data-ziele></div>' +
      '<div class="zpb-zielvorschlag" data-zielvorschlag></div>' +
      '<h4 class="zpb-zwischen">Deine Zahlen heute</h4>' +
      '<div class="zpb-felder drei">' + feld('b1Monat') + feld('p1Monat') + feld('p1Partner') + feld('jahre') + '</div>' +
      '<h4 class="zpb-zwischen">Dein Team, im Schnitt je Partner</h4>' +
      '<div class="zpb-felder drei">' + feld('tB1') + feld('tB1wert') + feld('tP1') + feld('fluktuation') + '</div>' +
      '<details class="zpb-mehr"><summary>Weitere Annahmen</summary><div class="zpb-felder drei">' + feld('tP1Partner') + feld('vorlauf') + feld('maxDirekt') + '</div></details>' +
      '<div class="zpb-ergebnis" data-erg="3"></div>' +
      '<p class="zpb-hinweis">Rechenmodell nach der Hochrechnungstabelle, keine Zusage: Dein eigener Umsatz bleibt gleich (deine B1 × Wert je B1). Jeder direkte Partner startet als Trainee, sein Team wächst mit den P1 je Partner und verliert einmal im Jahr die Fluktuation. Aufstiege laufen über den Umsatz der letzten Monate und, ab Manager, über die Stufen deiner Partner. Deine Provision ist dein Prozentsatz auf den eigenen Umsatz plus die Differenz zur Stufe jedes Partners. Netto heißt: minus Stornoreserve und Steuern.</p>' + leiste(2) + '</div>' +
    '<p class="zpb-speicher">Deine Zahlen bleiben nur in diesem Browser gespeichert. <button type="button" data-b-zurueck>Auf Beispielwerte zurücksetzen</button></p>';

  // Hochrechnung Monat für Monat, wie in der Hochrechnungstabelle (jede Zeile = ein direkter Partner mit seinem Team)
  function hochrechnen(monate) {
    var leg = [], eigenF = w.b1Monat * w.b1wert, ich = { lev: [stufe], f: [eigenF] }, aus = [];
    var proPartner = w.p1Partner > 0 ? 1 / w.p1Partner : 0, wachstum = w.tP1Partner > 0 ? w.tP1 / w.tP1Partner : 0;
    var summe = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
    var gleich = function (F, L, v) { var n = F.length, t = F[n - 1]; for (var j = 2; j <= 6; j++) if (n - j >= 0 && L[n - j] === v) t += F[n - j]; return t; };
    var istSP = function (x) { return /^SP\d/.test(x); };
    for (var m = 1; m <= monate; m++) {
      while (leg.length < w.maxDirekt && Math.floor(Math.max(0, m - w.vorlauf) * w.p1Monat * proPartner + 1e-9) > leg.length) leg.push({ h: 0, lev: [], f: [] });
      var vorStufen = leg.filter(function (l) { return l.lev.length; }).map(function (l) { return l.lev[l.lev.length - 1]; });
      var teamF = 0, team = 0;
      leg.forEach(function (l) {
        var neu = !l.lev.length, s = 'T';
        if (neu) l.h = 1;
        else l.h = l.h + l.h * wachstum - ((m - 2) % 12 === 0 ? w.fluktuation / 100 * l.h : 0);
        if (!neu) {
          var v = l.lev[l.lev.length - 1], s7 = summe(l.f.slice(-7)), g = function () { return gleich(l.f, l.lev, v); };
          s = v;
          if (v === 'T' && s7 > 10000) s = 'AS';
          else if (v === 'AS' && s7 > 20000) s = 'SAS';
          else if (v === 'SAS' && s7 > 40000) s = 'AN';
          else if (v === 'AN' && g() > 40000) s = 'SAN';
          else if (v === 'SAN' && g() > 80000) s = 'M';
          else if (v === 'M' && g() > 160000 && l.h > 7) s = 'SM';
          else if (v === 'SM' && g() > 320000 && l.h > 15) s = 'D';
          else if (v === 'D' && g() > 640000 && l.h > 30) s = 'SD';
          else if (v === 'SD' && g() > 1280000 && l.h > 70) s = 'P';
          else if (v === 'P' && l.h > 100) s = 'SP1';
          else if (v === 'SP1' && l.h > 300) s = 'SP2';
          else if (v === 'SP2' && l.h > 600) s = 'SP3';
          else if (v === 'SP3' && l.h > 1200) s = 'SP4';
        }
        l.lev.push(s);
        var f = l.h * w.tB1 * w.tB1wert;
        l.f.push(f); teamF += f; team += l.h;
      });
      var v = ich.lev[ich.lev.length - 1], s8 = summe(ich.f.slice(-8)), g = function () { return gleich(ich.f, ich.lev, v); };
      var ab = function (min) { return vorStufen.filter(function (x) { return istSP(x) || RANG[x] >= RANG[min]; }).length; };
      var s = v;
      if (v === 'T' && s8 > 10000) s = 'AS';
      else if (v === 'AS' && s8 > 20000) s = 'SAS';
      else if (v === 'SAS' && s8 > 40000) s = 'AN';
      else if (v === 'AN' && g() > 40000) s = 'SAN';
      else if (v === 'SAN' && g() > 80000 && ab('SAS') >= 1 && ab('AS') >= 2) s = 'M';
      else if (v === 'M' && g() > 160000 && ab('SAN') >= 1 && ab('AN') >= 3) s = 'SM';
      else if (v === 'SM' && g() > 320000 && ab('M') >= 1 && ab('SAN') >= 3 && ab('AN') >= 4) s = 'D';
      else if (v === 'D' && g() > 640000 && ab('SM') >= 1 && ab('M') >= 3 && ab('SAN') >= 4) s = 'SD';
      else if (v === 'SD' && g() > 1280000 && ab('D') >= 1 && ab('SM') >= 3 && ab('M') >= 4) s = 'P';
      else if (v === 'P' && vorStufen.some(function (x) { return x === 'P' || istSP(x); })) s = 'SP';
      var verdienst = eigenF * SATZ[s];
      leg.forEach(function (l) {
        var ls = l.lev[l.lev.length - 1], f = l.f[l.f.length - 1];
        verdienst += s === 'SP' && istSP(ls) ? f * SATZ[ls] : f * Math.max(0, SATZ[s] - (SATZ[ls] || 0));
      });
      ich.lev.push(s); ich.f.push(eigenF + teamF);
      aus.push({ m: m, stufe: s, verdienst: verdienst, umsatz: eigenF + teamF, direkt: leg.length, team: team });
    }
    return aus;
  }
  window.sfHochrechnen = function (werte, st, monate) { var a = {}, b = stufe; Object.keys(w).forEach(function (k) { a[k] = w[k]; }); Object.keys(werte || {}).forEach(function (k) { w[k] = werte[k]; }); if (st) stufe = st; var r = hochrechnen(monate || 120); Object.keys(a).forEach(function (k) { w[k] = a[k]; }); stufe = b; return r; };

  function zieleZeilen() {
    var box = ziel.querySelector('[data-ziele]'); if (!box) return;
    box.innerHTML = ziele.map(function (z, i) {
      return '<div class="zpb-ziel"><span class="nr">Ziel ' + (i + 1) + '</span>' +
        '<label>bis <input type="month" data-ziel-m="' + i + '" value="' + mWert(z.m) + '" min="' + mWert(JETZT + 1) + '"></label>' +
        '<label><input type="number" inputmode="decimal" min="0" step="100" data-ziel-n="' + i + '" value="' + z.n + '"> € netto pro Monat</label>' +
        '<button type="button" class="weg" data-ziel-weg="' + i + '" aria-label="Ziel ' + (i + 1) + ' löschen">×</button></div>';
    }).join('') + '<button type="button" class="zpb-ziel-neu" data-ziel-neu>+ Ziel hinzufügen</button>';
  }
  // Kleinste Zahl (B1 oder P1 pro Monat), mit der jedes Ziel zu seinem Datum erreicht ist
  function zielzahlen(netto) {
    var zs = ziele.map(function (z) { return { m: Math.max(1, z.m - JETZT), n: z.n }; }).filter(function (z) { return z.n > 0; });
    if (!zs.length) return null;
    var monate = Math.min(360, Math.max.apply(null, zs.map(function (z) { return z.m; })));
    var erreicht = function (werte) {
      var r = window.sfHochrechnen(werte, null, monate);
      return zs.every(function (z) { return netto(r[Math.min(z.m, monate) - 1].verdienst) >= z.n; });
    };
    var suche = function (k, bis, schritt) { for (var v = 0; v <= bis; v += schritt) { var o = {}; o[k] = v; if (erreicht(o)) return v; } return null; };
    var mitHeute = window.sfHochrechnen({}, null, monate);
    return {
      b1: suche('b1Monat', 60, 1), p1: suche('p1Monat', 20, .5),
      zeilen: zs.map(function (z, i) { var x = netto(mitHeute[Math.min(z.m, monate) - 1].verdienst); return { abs: ziele[i].m, n: z.n, ist: x }; })
    };
  }
  function zielAnzeige(netto) {
    var vb = ziel.querySelector('[data-zielvorschlag]'); if (!vb) return;
    var zz = zielzahlen(netto);
    ['b1Monat', 'p1Monat'].forEach(function (k) {
      var el = ziel.querySelector('[data-zielzahl="' + k + '"]'), v = zz && (k === 'b1Monat' ? zz.b1 : zz.p1);
      if (!el) return;
      el.hidden = !zz;
      el.textContent = zz ? 'Ziel ' + (v == null ? '–' : zahl(v, 1)) : '';
    });
    if (!zz) { vb.innerHTML = ''; return; }
    var alle = zz.zeilen.every(function (x) { return x.ist >= x.n; });
    vb.innerHTML = '<ul class="zpb-zielstand">' + zz.zeilen.map(function (x) {
      var ok = x.ist >= x.n;
      return '<li class="' + (ok ? 'gut' : 'knapp') + '"><span aria-hidden="true">' + (ok ? '✓' : '!') + '</span><span>' + esc(mText(x.abs)) + ': Ziel <b>' + euro(x.n) + '</b>, mit deinen Zahlen heute ' + euro(x.ist) + ' netto</span></li>';
    }).join('') + '</ul>' +
      '<div class="zpb-preis">' +
        '<p><b>Das sind die Zahlen, die du ab heute bringen musst:</b> ' +
        (zz.b1 != null ? '<b>' + zahl(zz.b1) + ' B1</b> pro Monat (bei ' + zahl(w.p1Monat, 1) + ' P1)' : 'mit B1 allein nicht erreichbar') + ' oder ' +
        (zz.p1 != null ? '<b>' + zahl(zz.p1, 1) + ' P1</b> pro Monat (bei ' + zahl(w.b1Monat) + ' B1)' : 'mit P1 allein nicht erreichbar') + '.' +
        (alle ? ' Mit deinen Zahlen heute erreichst du alle Ziele schon.' : '') + '</p>' +
        '<h4>Bist du bereit, den Preis zu zahlen?</h4>' +
        '<div class="zpb-preis-knoepfe">' +
          (zz.b1 != null && !alle ? '<button type="button" class="knopf" data-ziel-uebernehmen="' + zz.b1 + '">Ja, ich bringe ' + zahl(zz.b1) + ' B1 im Monat</button>' : '') +
          '<button type="button" class="knopf hell" data-zp-oeffnen="lebensplanung">Nein, Lebensplanung nochmal ansehen</button>' +
        '</div>' +
        '<p class="zpb-hinweis">Nicht bereit, den Preis zu zahlen? Dann schau nochmal deine Lebensplanung an: Ziel anpassen, später erreichen oder streichen (Schritt 7, GEZ-Preis-Check).</p>' +
      '</div>';
  }

  function kachel(gross, klein, art) { return '<div class="zpb-kachel' + (art ? ' ' + art : '') + '"><b>' + gross + '</b><small>' + klein + '</small></div>'; }

  function rechnen() {
    var e = ziel.querySelectorAll('[data-erg]');
    // 1 Stundenwert: Firmenumsatz → dein Anteil (Stufe) → minus Stornoreserve → minus Steuern
    var netto = function (provision) { return provision * (1 - w.storno / 100) * (1 - w.steuern / 100); };
    var proB1Netto = netto(w.b1wert * SATZ[stufe]);
    var stdProB1 = w.anrufe * w.minAnruf / 60 + w.stdB1;
    var stundenwert = stdProB1 > 0 ? proB1Netto / stdProB1 : NaN;
    var proAnruf = w.anrufe > 0 ? proB1Netto / w.anrufe : NaN;
    e[0].innerHTML = '<div class="zpb-kacheln vier">' +
      kachel(isFinite(stundenwert) ? euro(stundenwert) : '–', 'dein Stundenwert netto, vom ersten Anruf bis zum Abschluss (' + zahl(stdProB1, 1) + ' Std. pro Ersttermin)', 'haupt') +
      kachel(isFinite(proAnruf) ? euro(proAnruf) : '–', 'netto ist jeder einzelne Anruf wert, auch der mit „Nein“') +
      kachel(euro(proB1Netto), 'bleiben dir netto von ' + euro(w.b1wert) + ' Umsatz pro Ersttermin') +
      kachel(euro(proB1Netto * w.b1Monat), 'netto im Monat heute, bei ' + zahl(w.b1Monat) + ' Ersttermin' + (w.b1Monat === 1 ? '' : 'en') + ' (' + zahl(w.b1Monat * stdProB1, 0) + ' Std. Arbeit)') + '</div>' +
      '<p class="zpb-rechenweg">' + euro(w.b1wert) + ' Umsatz × ' + zahl(SATZ[stufe] * 100, 1) + ' % (' + esc(NAME[stufe]) + ') = ' + euro(w.b1wert * SATZ[stufe]) + ' Provision, minus ' + zahl(w.storno) + ' % Stornoreserve, minus ' + zahl(w.steuern) + ' % Steuern = ' + euro(proB1Netto) + ' netto.</p>';

    // 2 Ziel aus dem Exposé (netto) → nötige Ersttermine
    var b1Noetig = proB1Netto > 0 ? Math.ceil(w.zielMonat / proB1Netto) : NaN;
    var anrufeNoetig = b1Noetig * w.anrufe;
    var stdNoetig = b1Noetig * stdProB1;
    var stdDa = w.stdWoche * 4.33 * .75;   // nur ¾ der Arbeitszeit bringt Geld (Lebensplanung Schritt 6)
    var passt = stdNoetig <= stdDa;
    var luecke = isFinite(b1Noetig) ? Math.max(0, b1Noetig - w.b1Monat) : 0;
    e[1].innerHTML = '<div class="zpb-kacheln">' +
      kachel(isFinite(b1Noetig) ? zahl(b1Noetig) : '–', 'Ersttermine pro Monat nötig, heute machst du ' + zahl(w.b1Monat) + ' (' + (isFinite(b1Noetig) ? euro(b1Noetig * w.b1wert) : '–') + ' Umsatz)', 'haupt') +
      kachel(isFinite(anrufeNoetig) ? zahl(anrufeNoetig) : '–', 'Anrufe pro Monat, etwa ' + (isFinite(anrufeNoetig) ? zahl(anrufeNoetig / 21.7, 0) : '–') + ' pro Arbeitstag') +
      kachel(zahl(stdNoetig, 0) + ' von ' + zahl(stdDa, 0) + ' Std.', 'Zeitbedarf im Monat von deiner verkaufbaren Zeit (¾ deiner Arbeitszeit)', passt ? 'gut' : 'knapp') + '</div>' +
      (isFinite(b1Noetig) ? '<div class="zpb-realitaet ' + (luecke ? 'luecke' : 'ok') + '"><b>Realitätscheck</b>' +
        '<div class="zpb-rc-zeile"><span>Heute</span><strong>' + zahl(w.b1Monat) + ' B1</strong><em>' + euro(proB1Netto * w.b1Monat) + ' netto</em></div>' +
        '<div class="zpb-rc-zeile"><span>Dein Lebens-Exposé</span><strong>' + zahl(b1Noetig) + ' B1</strong><em>' + euro(w.zielMonat) + ' netto</em></div>' +
        '<p>' + (luecke ? 'So musst du eigentlich agieren: ab morgen <b>' + zahl(luecke) + ' Ersttermine mehr</b> im Monat, also etwa <b>' + zahl(luecke * w.anrufe) + ' Anrufe mehr</b> (rund ' + zahl(luecke * w.anrufe / 21.7, 0) + ' pro Arbeitstag).' : 'Mit deinen heutigen Erstterminen erreichst du dein Ziel schon. Halte das Tempo.') + '</p></div>' : '') +
      '<p class="zpb-urteil ' + (passt ? 'gut' : 'knapp') + '"><span aria-hidden="true">' + (passt ? '✓' : '!') + '</span>' +
      (passt ? 'Passt in deinen Standard: Die nötigen Ersttermine schaffst du in deiner Arbeitszeit.'
        : 'Allein schaffst du das nicht in deiner Arbeitszeit. Deine Hebel: höhere Karrierestufe, höherer Umsatz pro Ersttermin, weniger Anrufe pro Ersttermin, mehr Stunden (Standard prüfen) oder Partner aufbauen, siehe unten.') + '</p>';

    // 3 Hochrechnung
    var monate = Math.max(1, Math.min(30, Math.round(w.jahre))) * 12, r = hochrechnen(monate);
    var bei = function (j) { return r[Math.min(r.length, j * 12) - 1]; };
    var gesamt = r.reduce(function (a, x) { return a + netto(x.verdienst); }, 0);
    var stufeText = function (x) { return (NAME[x.stufe] || x.stufe) + ' (' + x.stufe + ')'; };
    var aufstiege = [];
    r.forEach(function (x, i) { var vor = i ? r[i - 1].stufe : stufe; if (x.stufe !== vor) aufstiege.push('Monat ' + x.m + ': ' + stufeText(x)); });
    var punkte = [1, 3, 5, 10].filter(function (j) { return j * 12 <= monate; });
    if (punkte[punkte.length - 1] * 12 !== monate) punkte.push(monate / 12);
    var max = Math.max.apply(null, r.map(function (x) { return netto(x.verdienst); })) || 1;
    var balken = r.map(function (x) {
      var tip = 'Monat ' + x.m + ': ' + euro(netto(x.verdienst)) + ' netto (' + euro(x.verdienst) + ' Provision) · ' + stufeText(x) + ' · ' + zahl(x.direkt) + ' direkte Partner, Team ' + zahl(x.team) + ' · Team-Umsatz ' + euro(x.umsatz);
      return '<div class="zpb-saeule" tabindex="0" title="' + esc(tip) + '" aria-label="' + esc(tip) + '"><i class="a" style="height:' + (netto(x.verdienst) / max * 100).toFixed(1) + '%"></i>' + (x.m % 12 === 0 ? '<em>' + (x.m / 12) + '</em>' : '') + '</div>';
    }).join('');
    e[2].innerHTML = '<p class="zpb-satz">Alle <b>' + (w.p1Monat > 0 ? zahl(w.p1Partner / w.p1Monat, 1) : '–') + ' Monate</b> startet ein direkter Partner (höchstens ' + zahl(w.maxDirekt) + '). ' +
      (aufstiege.length ? 'Aufstiege: ' + aufstiege.slice(0, 6).map(esc).join(' · ') + (aufstiege.length > 6 ? ' …' : '') : 'In diesem Zeitraum kein Aufstieg.') + '</p>' +
      '<div class="zpb-kacheln vier">' + punkte.slice(-4).map(function (j, i, l) { var x = bei(j); return kachel(euro(netto(x.verdienst)), 'netto pro Monat (' + euro(x.verdienst) + ' Provision) nach ' + zahl(j) + (j === 1 ? ' Jahr' : ' Jahren') + ' · ' + esc(stufeText(x)) + ' · Team ' + zahl(x.team), i === l.length - 1 ? 'haupt' : ''); }).join('') + '</div>' +
      '<p class="zpb-urteil gut"><span aria-hidden="true">∑</span><span>In ' + zahl(monate / 12) + ' Jahren verdienst du zusammen netto etwa <b>' + euro(gesamt) + '</b>. Im ersten Monat: ' + euro(netto(r[0].verdienst)) + ' netto.</span></p>' +
      '<figure class="zpb-diagramm"><figcaption>Dein Verdienst pro Monat, netto <span><i class="a"></i>Monat für Monat, darunter die Jahre</span></figcaption>' +
      '<div class="zpb-saeulen eng" role="img" aria-label="Verdienst pro Monat über ' + zahl(monate / 12) + ' Jahre">' + balken + '</div><div class="zpb-achse">Jahr</div></figure>' +
      '<details class="zpb-tabelle"><summary>Als Tabelle zeigen (je Jahr)</summary><table><thead><tr><th>Jahr</th><th>Stufe</th><th>direkte Partner</th><th>Team</th><th>Team-Umsatz/Monat</th><th>Provision/Monat</th><th>netto/Monat</th></tr></thead><tbody>' +
      r.filter(function (x) { return x.m % 12 === 0; }).map(function (x) { return '<tr><td>' + (x.m / 12) + '</td><td>' + esc(x.stufe) + '</td><td>' + zahl(x.direkt) + '</td><td>' + zahl(x.team) + '</td><td>' + euro(x.umsatz) + '</td><td>' + euro(x.verdienst) + '</td><td>' + euro(netto(x.verdienst)) + '</td></tr>'; }).join('') + '</tbody></table></details>';
    zielAnzeige(netto);
  }

  ziel.addEventListener('input', function (ev) {
    var zm = ev.target.getAttribute('data-ziel-m'), zn = ev.target.getAttribute('data-ziel-n');
    if (zm != null) { var t = String(ev.target.value).split('-'); if (t.length === 2) { ziele[+zm].m = Math.max(JETZT + 1, (+t[0]) * 12 + (+t[1]) - 1); sichern(); rechnen(); } return; }
    if (zn != null) { var nv = parseFloat(String(ev.target.value).replace(',', '.')); ziele[+zn].n = isFinite(nv) && nv >= 0 ? nv : 0; sichern(); rechnen(); return; }
    var k = ev.target.getAttribute('data-b');
    if (k) { var v = parseFloat(String(ev.target.value).replace(',', '.')); w[k] = isFinite(v) && v >= 0 ? v : 0;
      ziel.querySelectorAll('[data-b="' + k + '"]').forEach(function (i) { if (i !== ev.target) i.value = w[k]; }); }
    if (ev.target.hasAttribute('data-stufe')) stufe = ev.target.value;
    sichern(); rechnen();
  });
  ziel.addEventListener('change', function (ev) { if (ev.target.hasAttribute('data-stufe')) { stufe = ev.target.value; sichern(); rechnen(); } });
  ziel.addEventListener('click', function (ev) {
    var pw = ev.target.closest('[data-pane-wahl]');
    if (pw) { zeigePane(+pw.getAttribute('data-pane-wahl')); return; }
    var pg = ev.target.closest('[data-pane-geh]');
    if (pg) { zeigePane(+pg.getAttribute('data-pane-geh'), true); return; }
    if (ev.target.closest('[data-ziel-neu]')) { var letzt = ziele.length ? ziele[ziele.length - 1] : { m: JETZT + 6, n: 1000 }; ziele.push({ m: letzt.m + 12, n: letzt.n }); sichern(); zieleZeilen(); rechnen(); return; }
    var zw = ev.target.closest('[data-ziel-weg]');
    if (zw) { ziele.splice(+zw.getAttribute('data-ziel-weg'), 1); sichern(); zieleZeilen(); rechnen(); return; }
    var zu = ev.target.closest('[data-ziel-uebernehmen]');
    if (zu) { w.b1Monat = +zu.getAttribute('data-ziel-uebernehmen'); ziel.querySelectorAll('[data-b="b1Monat"]').forEach(function (bi) { bi.value = w.b1Monat; }); sichern(); rechnen(); return; }
    if (!ev.target.closest('[data-b-zurueck]')) return;
    Object.keys(FELDER).forEach(function (k) { w[k] = FELDER[k][2]; ziel.querySelectorAll('[data-b="' + k + '"]').forEach(function (i) { i.value = w[k]; }); });
    stufe = 'AN'; ziel.querySelector('[data-stufe]').value = stufe;
    ziele = ZIELE_START(); zieleZeilen();
    sichern(); rechnen();
  });
  zieleZeilen();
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
