/*
 * Exposés Beratung + Partnerentwicklung: bewegte Bühne im Hintergrund (Jay 18.12.)
 * Seriös und hell (Jay 18.12.): Oben heller Tag, beim Scrollen geht die Sonne Stück für Stück unter.
 *   Beratung           = helle Stadt: mit der Abendsonne gehen Fenster an, goldene Fäden laufen zu Justins Büro.
 *   Partnerentwicklung = Straße durch helle Hügel: Mittellinie und Laternen ziehen vorbei, Laternen gehen abends an.
 * Laptop: Kapitel-Leiste am rechten Rand (wo stehe ich, wohin springe ich).
 * Alles eigene Zeichnungen, nichts nachgebaut. Ruhig bei „Bewegung reduzieren“.
 */
(function () {
  'use strict';
  var MOTIVE = { beratung: 1, partnerentwicklung: 1 };
  var wurzel = document.documentElement, body = document.body;
  var ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS = 'http://www.w3.org/2000/svg';

  // ---------- Zufall mit festem Startwert: die Skyline sieht bei jedem Besuch gleich aus ----------
  function zufall(start) { var s = start; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  // ---------- Himmel: Farben je Tageszeit, beim Scrollen fließend gemischt ----------
  var HIMMEL = {
    // Heller Tag oben, beim Scrollen geht die Sonne langsam unter (Jay 18.12.: hell, gut lesbar)
    beratung: [
      // [Fortschritt, oben, Mitte, Horizont, Leuchten, Sterne]
      [0.00, '#cfe3f5', '#e9f2f9', '#fbf4e4', 0.20, 0],
      [0.40, '#d6e2f1', '#f2ede2', '#fde6bf', 0.40, 0],
      [0.75, '#e2dbea', '#f7e0cb', '#fac795', 0.65, 0],
      [1.00, '#dcd2e6', '#f3cfbb', '#f5b184', 0.85, 0]
    ],
    partnerentwicklung: [
      [0.00, '#c9e0f4', '#e6f0f8', '#f8f3e6', 0.20, 0],
      [0.45, '#d3e0f0', '#f0ebe0', '#fce3ba', 0.45, 0],
      [0.80, '#e0d8e9', '#f6dcc8', '#f8c290', 0.70, 0],
      [1.00, '#d9cfe4', '#f1ccb8', '#f3ab80', 0.88, 0]
    ]
  };
  function hex(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
  function mische(a, b, t) { a = hex(a); b = hex(b); return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); }).join(',') + ')'; }
  function himmelBei(motiv, p) {
    var k = HIMMEL[motiv], i = 0;
    while (i < k.length - 2 && p > k[i + 1][0]) i++;
    var a = k[i], b = k[i + 1], t = Math.max(0, Math.min(1, (p - a[0]) / (b[0] - a[0])));
    t = t * t * (3 - 2 * t);
    return { o: mische(a[1], b[1], t), m: mische(a[2], b[2], t), h: mische(a[3], b[3], t), l: a[4] + (b[4] - a[4]) * t, s: a[5] + (b[5] - a[5]) * t };
  }

  // ---------- Bühne bauen ----------
  var buehne = document.createElement('div');
  buehne.className = 'bb';
  buehne.setAttribute('aria-hidden', 'true');
  var sterne = '', r = zufall(7);
  for (var i = 0; i < 90; i++) {
    sterne += '<i style="left:' + (r() * 100).toFixed(2) + '%;top:' + (r() * 62).toFixed(2) + '%;--d:' + (r() * 6).toFixed(2) + 's;--g:' + (0.6 + r() * 1.4).toFixed(2) + 'px"></i>';
  }
  buehne.innerHTML =
    '<div class="bb-himmel"></div><div class="bb-leuchten"></div>' +
    '<div class="bb-sterne">' + sterne + '<b class="bb-schnuppe"></b></div>' +
    '<div class="bb-mond"></div><div class="bb-sonne"></div>' +
    '<svg class="bb-wolken" viewBox="0 0 2400 300" preserveAspectRatio="none">' +
      '<g><path d="M80 170q60-50 140-30q40-50 120-30q70-20 110 30q70 0 80 40H60q-10-10 20-10z"/><path d="M900 110q50-40 120-24q40-40 100-20q60-10 90 26q60 4 64 30H880q0-12 20-12z"/><path d="M1600 200q70-56 160-34q50-50 140-28q80-16 120 34q70 2 80 40h-520q-6-12 20-12z"/><path d="M2100 90q40-30 100-18q30-30 80-14q50-6 70 20q40 2 46 24h-310q0-12 14-12z"/></g>' +
      '<g transform="translate(1200 0)"><path d="M80 170q60-50 140-30q40-50 120-30q70-20 110 30q70 0 80 40H60q-10-10 20-10z"/><path d="M900 110q50-40 120-24q40-40 100-20q60-10 90 26q60 4 64 30H880q0-12 20-12z"/></g>' +
    '</svg>' +
    '<div class="bb-motiv" data-motiv="beratung"></div>' +
    '<div class="bb-motiv" data-motiv="partnerentwicklung"></div>' +
    '<div class="bb-nebel"></div><div class="bb-schleier"></div>';
  body.insertBefore(buehne, body.firstChild);

  // ---------- Motiv Beratung: Stadt, Fenster, goldene Fäden zum Büro ----------
  var fenster = [], faeden = [];
  (function () {
    var platz = buehne.querySelector('.bb-motiv[data-motiv="beratung"]');
    var W = 1600, H = 420, rz = zufall(42), fern = '', nah = '', licht = '', x;
    // ferne Reihe
    for (x = -20; x < W + 20;) { var bw = 40 + rz() * 70, bh = 90 + rz() * 150; fern += '<rect x="' + x.toFixed(0) + '" y="' + (H - bh).toFixed(0) + '" width="' + bw.toFixed(0) + '" height="' + bh.toFixed(0) + '"/>'; if (rz() > .7) fern += '<rect x="' + (x + bw / 2 - 2).toFixed(0) + '" y="' + (H - bh - 26).toFixed(0) + '" width="3" height="26"/>'; x += bw + 2; }
    // nahe Reihe mit Fenstern; in der Mitte Justins Büro (höher, goldene Spitze)
    var buero = { x: 0, y: 0 };
    for (x = -10; x < W + 10;) {
      var w = 54 + rz() * 90, h = 70 + rz() * 140, mitte = x < W * 0.68 && x + w > W * 0.68;
      if (mitte) { w = 120; h = 300; buero.x = x + w / 2; buero.y = H - h - 40; }
      var y = H - h;
      nah += '<rect x="' + x.toFixed(0) + '" y="' + y.toFixed(0) + '" width="' + w.toFixed(0) + '" height="' + h.toFixed(0) + '"' + (mitte ? ' class="buero"' : '') + '/>';
      if (mitte) nah += '<path class="buero" d="M' + x.toFixed(0) + ' ' + y.toFixed(0) + 'L' + (x + w / 2).toFixed(0) + ' ' + (y - 40).toFixed(0) + 'L' + (x + w).toFixed(0) + ' ' + y.toFixed(0) + 'z"/>';
      for (var fy = y + 14; fy < H - 16; fy += 18) {
        for (var fx = x + 10; fx < x + w - 14; fx += 15) {
          if (rz() < (mitte ? .55 : .42)) {
            var schwelle = mitte ? rz() * 0.15 : rz();
            fenster.push({ x: fx, y: fy, s: schwelle, el: null });
            licht += '<rect x="' + fx.toFixed(0) + '" y="' + fy.toFixed(0) + '" width="7" height="9" rx="1"/>';
          }
        }
      }
      x += w + 3 + rz() * 8;
    }
    // Fäden: von verstreuten Fenstern zur Bürospitze (Kontakt → Termin)
    var fadenSvg = '', kandidaten = fenster.filter(function (f) { return Math.abs(f.x - buero.x) > 140; });
    for (var n = 0; n < 16 && kandidaten.length; n++) {
      var f = kandidaten.splice(Math.floor(rz() * kandidaten.length), 1)[0];
      var cx = (f.x + buero.x) / 2, cy = Math.min(f.y, buero.y) - 20 - rz() * 70;
      f.faden = true;
      faeden.push({ s: Math.max(0.08, f.s), f: f });
      fadenSvg += '<path pathLength="1" d="M' + (f.x + 3.5).toFixed(0) + ' ' + f.y.toFixed(0) + 'Q' + cx.toFixed(0) + ' ' + cy.toFixed(0) + ' ' + buero.x.toFixed(0) + ' ' + buero.y.toFixed(0) + '"/>';
    }
    platz.innerHTML =
      '<svg class="bb-fern" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMax slice">' + fern + '</svg>' +
      '<svg class="bb-nah" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMax slice">' +
        '<g class="bb-faeden">' + fadenSvg + '</g>' +
        '<g class="bb-haeuser">' + nah + '</g>' +
        '<g class="bb-fenster">' + licht + '</g>' +
        '<circle class="bb-leuchtfeuer" cx="' + buero.x.toFixed(0) + '" cy="' + buero.y.toFixed(0) + '" r="5"/>' +
      '</svg>';
    var rechtecke = platz.querySelectorAll('.bb-fenster rect');
    fenster.forEach(function (f, k) { f.el = rechtecke[k]; if (k % 7 === 0) f.el.classList.add('flackert'); });
    var pfade = platz.querySelectorAll('.bb-faeden path');
    faeden.forEach(function (d, k) { d.el = pfade[k]; d.el.style.setProperty('--v', (k % 5) * 0.7 + 's'); });
  })();

  // ---------- Motiv Partnerentwicklung: Berge + Straße mit Mittellinie und Laternen ----------
  var strasse = null;
  (function () {
    var platz = buehne.querySelector('.bb-motiv[data-motiv="partnerentwicklung"]');
    platz.innerHTML =
      '<svg class="bb-berge" viewBox="0 0 1600 500" preserveAspectRatio="xMidYMax slice">' +
        '<path class="b1" d="M0 300L120 236L230 262L360 190L470 244L600 176L720 230L800 206L900 240L1030 168L1150 232L1270 186L1400 248L1500 214L1600 240V500H0z"/>' +
        '<path class="b2" d="M0 330L160 286L300 316L460 270L620 312L760 284L840 300L980 268L1140 314L1300 276L1460 318L1600 290V500H0z"/>' +
        '<path class="b3" d="M0 360Q260 318 520 346T1040 340T1600 352V500H0z"/>' +
      '</svg>' +
      '<svg class="bb-weg" viewBox="0 0 1600 500" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="bb-asphalt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a3afc8"/><stop offset=".5" stop-color="#8794b3"/><stop offset="1" stop-color="#76839f"/></linearGradient></defs><path class="fahrbahn"/><g class="linie"></g><g class="laternen"></g></svg>';
    var svg = platz.querySelector('.bb-weg');
    var HOR = 300, UNTEN = 500, MITTE = 800;
    // Straße: z = Tiefe (1 = vorne, 30 = Horizont), f = 1/z
    function punkt(z) {
      var f = 1 / Math.max(1, z), y = HOR + (UNTEN - HOR) * f;
      var kurve = Math.pow(1 - f, 2.2) * 140;   // biegt nach rechts in die Hügel
      return { x: MITTE + kurve, y: y, b: 640 * f };
    }
    var rand = [], z;
    for (z = 1; z <= 30; z *= 1.08) rand.push(punkt(z));
    var links = rand.map(function (p) { return (p.x - p.b / 2).toFixed(1) + ' ' + p.y.toFixed(1); });
    var rechts = rand.slice().reverse().map(function (p) { return (p.x + p.b / 2).toFixed(1) + ' ' + p.y.toFixed(1); });
    svg.querySelector('.fahrbahn').setAttribute('d', 'M' + links.join('L') + 'L' + rechts.join('L') + 'z');
    var linie = svg.querySelector('.linie'), laternen = svg.querySelector('.laternen');
    var striche = [], lampen = [], k;
    for (k = 0; k < 16; k++) { var p = document.createElementNS(NS, 'path'); linie.appendChild(p); striche.push(p); }
    for (k = 0; k < 10; k++) {
      var g = document.createElementNS(NS, 'g');
      g.innerHTML = '<path class="mast"/><circle class="schein"/><circle class="lampe"/>';
      laternen.appendChild(g); lampen.push(g);
    }
    var weg = 0;
    strasse = function (dt) {
      weg = (weg + dt * 0.0016) % 1;
      // Mittellinie: Abschnitte in fester Tiefenteilung, laufen auf den Betrachter zu
      striche.forEach(function (s, i) {
        var t0 = i + weg, z1 = 30 / (1 + t0 * 1.95), z2 = 30 / (1 + (t0 + 0.45) * 1.95);
        if (z2 < 0.9) { s.setAttribute('d', ''); return; }
        var a = punkt(Math.max(z1, 0.9)), b = punkt(z2), wa = Math.max(0.6, a.b * 0.018), wb = Math.max(0.4, b.b * 0.018);
        s.setAttribute('d', 'M' + (a.x - wa) + ' ' + a.y + 'L' + (b.x - wb) + ' ' + b.y + 'L' + (b.x + wb) + ' ' + b.y + 'L' + (a.x + wa) + ' ' + a.y + 'z');
      });
      // Laternen abwechselnd links/rechts
      lampen.forEach(function (g, i) {
        var t = ((i / lampen.length) + weg / 2.2) % 1, zz = 30 / (1 + t * 28);
        if (zz < 1.02) { g.style.opacity = 0; return; }
        var p = punkt(zz), seite = i % 2 ? 1 : -1, x = p.x + seite * p.b * 0.62, hoch = p.b * 0.42;
        g.style.opacity = Math.min(1, (1 - t) * 6) * Math.min(1, t * 3 + 0.2);
        g.children[0].setAttribute('d', 'M' + x + ' ' + p.y + 'V' + (p.y - hoch) + 'h' + (-seite * p.b * 0.08));
        var lx = x - seite * p.b * 0.08, ly = p.y - hoch;
        g.children[1].setAttribute('cx', lx); g.children[1].setAttribute('cy', ly); g.children[1].setAttribute('r', Math.max(1.5, p.b * 0.05));
        g.children[2].setAttribute('cx', lx); g.children[2].setAttribute('cy', ly); g.children[2].setAttribute('r', Math.max(0.8, p.b * 0.012));
      });
    };
    strasse(0);
  })();

  // ---------- Weniger Text auf einen Blick (Jay 18.12.: „ob das wirklich jemand liest?“) ----------
  // Lange Einleitungen zeigen nur den Kernsatz, der Rest klappt per „Mehr lesen“ auf. Lange Kartentexte
  // werden auf 3 Zeilen gekürzt und öffnen sich per Klick. Das Backup /businesspartner/v1/ bleibt ausführlich.
  if (!window.BP_AUSFUEHRLICH) (function () {
    function schnitt(html) {
      // Stelle nach dem ersten Satz, der fett ist (Kernsatz); sonst nach dem ersten Satz
      var start = html.indexOf('</b>'), re = /[.!?:](\s|&nbsp;)/g, m, beste = -1;
      if (start > 0 && /[.!?]/.test(html.charAt(start - 1))) return start + 4;   // Kernsatz endet im Fett
      re.lastIndex = start >= 0 ? start : 0;
      while ((m = re.exec(html))) {
        var vor = html.slice(0, m.index + 1);
        var auf = (vor.match(/<b>/g) || []).length, zu = (vor.match(/<\/b>/g) || []).length;
        if (auf === zu && vor.lastIndexOf('<') <= vor.lastIndexOf('>') && vor.replace(/<[^>]+>/g, '').length >= 50) { beste = m.index + 1; break; }
      }
      if (start >= 0 && beste < 0) beste = start + 4;
      return beste;
    }
    var bereich = '#beratung, #partnerentwicklung, main > section.ohne-ziel, main > section.abschluss, .held .ansicht[data-ansicht="beratung"], .held .ansicht[data-ansicht="partnerentwicklung"]';
    document.querySelectorAll(bereich).forEach(function (b) {
      b.querySelectorAll('p.lead:not(.nur-handy), .warum p[style]').forEach(function (p) {
        var html = p.innerHTML.trim(), text = p.textContent.trim();
        if (text.length < 170) return;
        var i = schnitt(html);
        if (i < 0) return;
        var rest = html.slice(i).trim();
        if (rest.replace(/<[^>]+>/g, '').length < 50) return;
        p.innerHTML = html.slice(0, i) + ' <span class="bb-rest">' + rest + '</span><button type="button" class="bb-mehr">Mehr lesen</button>';
        p.querySelector('.bb-mehr').addEventListener('click', function () { p.classList.add('bb-offen'); });
      });
      b.querySelectorAll('.karte:not(.paket):not(.preis)').forEach(function (k) {
        var lang = null;
        k.querySelectorAll('p').forEach(function (p) { if (!lang && p.textContent.trim().length > 190) lang = p; });
        if (!lang) return;
        lang.classList.add('bb-lang'); k.classList.add('bb-klemme');
        k.addEventListener('click', function () { k.classList.add('bb-offen'); });
      });
    });
  })();

  // ---------- Knöpfe im Kopf („So läuft es ab“, „Der Weg: 6 Stationen“): zum Abschnitt gleiten ----------
  // Ohne Adresswechsel: ein unbekanntes #… würde sonst den Reiter wechseln (Jay 26.12.).
  document.querySelectorAll('.held .knoepfe a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var ziel = document.getElementById(a.getAttribute('href').slice(1));
      if (!ziel) return;
      e.preventDefault();
      // Handy: die Sprungleiste klebt oben, darunter soll die Überschrift stehen. Laptop: die Kopfzeile.
      var sprung = document.querySelector('.sprung'), leistenHoehe = sprung ? sprung.offsetHeight : 0;
      var abstand = leistenHoehe || (parseInt(getComputedStyle(wurzel).getPropertyValue('--kopf'), 10) || 68);
      window.scrollTo({ top: ziel.getBoundingClientRect().top + window.scrollY - abstand + 2, behavior: ruhig ? 'auto' : 'smooth' });
    });
  });

  // ---------- Kapitel-Leiste (Laptop) ----------
  var leiste = document.createElement('nav');
  leiste.className = 'bb-leiste';
  leiste.setAttribute('aria-label', 'Kapitel dieser Seite');
  body.appendChild(leiste);
  var kapitel = [];
  function leisteBauen(motiv) {
    var ansicht = document.querySelector('.ansicht[data-ansicht="' + motiv + '"]#' + motiv);
    if (!ansicht) return;
    kapitel = [document.querySelector('.held')].concat(
      Array.prototype.filter.call(ansicht.querySelectorAll('section[data-kapitel]'), function (s) { return s.offsetParent !== null; }),
      Array.prototype.slice.call(document.querySelectorAll('main > section.ohne-ziel[data-kapitel], main > section.abschluss[data-kapitel]'))
    );
    leiste.innerHTML = '<span class="bb-spur"><i></i></span>' + kapitel.map(function (s, i) {
      var name = i === 0 ? 'Überblick' : s.getAttribute('data-kapitel');
      return '<a href="#" data-i="' + i + '"><span>' + name + '</span></a>';
    }).join('');
    leiste.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var ziel = kapitel[+a.getAttribute('data-i')];
        var y = ziel.getBoundingClientRect().top + window.scrollY - (parseInt(getComputedStyle(wurzel).getPropertyValue('--kopf'), 10) || 68) + 2;
        window.scrollTo({ top: a.getAttribute('data-i') === '0' ? 0 : y, behavior: ruhig ? 'auto' : 'smooth' });
      });
    });
  }

  // ---------- Steuerung ----------
  var motiv = '', fortschritt = 0, aktivKapitel = -1;
  function lesen() {
    var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    fortschritt = Math.max(0, Math.min(1, window.scrollY / max));
  }
  function malen() {
    if (!motiv) return;
    var h = himmelBei(motiv, fortschritt), st = buehne.style;
    st.setProperty('--h-oben', h.o); st.setProperty('--h-mitte', h.m); st.setProperty('--h-horizont', h.h);
    st.setProperty('--leuchten', h.l.toFixed(3)); st.setProperty('--sterne', h.s.toFixed(3));
    st.setProperty('--p', fortschritt.toFixed(4));
    if (motiv === 'beratung') {
      // Fenster gehen nach und nach an, die Fäden ziehen sich zum Büro
      var an = fortschritt * 1.05 - 0.04;
      for (var i = 0; i < fenster.length; i++) {
        var f = fenster[i], soll = f.s < an;
        if (f.an !== soll) { f.an = soll; f.el.classList.toggle('an', soll); }
      }
      for (var j = 0; j < faeden.length; j++) {
        var d = faeden[j], fs = d.s + 0.06 < an;
        if (d.an !== fs) { d.an = fs; d.el.classList.toggle('an', fs); }
      }
    }
    // aktives Kapitel in der Leiste
    if (kapitel.length) {
      var mitte = window.innerHeight * 0.38, neu = 0;
      for (var k = 0; k < kapitel.length; k++) { if (kapitel[k].getBoundingClientRect().top < mitte) neu = k; }
      if (neu !== aktivKapitel) {
        aktivKapitel = neu;
        leiste.querySelectorAll('a').forEach(function (a, n) { a.classList.toggle('an', n === neu); a.classList.toggle('vorbei', n < neu); });
      }
      leiste.style.setProperty('--fuell', (kapitel.length > 1 ? aktivKapitel / (kapitel.length - 1) : 0).toFixed(3));
    }
  }
  var wartet = false;
  function anstossen() { if (wartet) return; wartet = true; requestAnimationFrame(function () { wartet = false; lesen(); malen(); }); }
  window.addEventListener('scroll', anstossen, { passive: true });
  window.addEventListener('resize', anstossen);

  // Straße fährt dauerhaft langsam (nur sichtbar + Partnerentwicklung + keine reduzierte Bewegung)
  var zuletzt = 0;
  function fahren(t) {
    if (motiv === 'partnerentwicklung' && !document.hidden) { strasse(zuletzt ? Math.min(60, t - zuletzt) : 16); }
    zuletzt = t;
    if (motiv === 'partnerentwicklung' && !ruhig) requestAnimationFrame(fahren); else zuletzt = 0;
  }

  function umschalten() {
    var neu = body.getAttribute('data-bp');
    if (!MOTIVE[neu]) neu = '';
    if (neu === motiv) return;
    var vorher = motiv;
    motiv = neu;
    wurzel.classList.toggle('bp-buehne', !!motiv);
    if (motiv) { buehne.setAttribute('data-motiv', motiv); wurzel.setAttribute('data-buehne', motiv); }
    else wurzel.removeAttribute('data-buehne');
    aktivKapitel = -1;
    if (motiv) {
      leisteBauen(motiv);
      lesen(); malen();
      if (motiv === 'partnerentwicklung' && vorher !== 'partnerentwicklung' && !ruhig) requestAnimationFrame(fahren);
      // Kopf-Inhalt sanft nacheinander einblenden
      var kopf = document.querySelector('.held .ansicht[data-ansicht="' + motiv + '"]');
      if (kopf && !ruhig) { kopf.classList.remove('bb-auftritt'); void kopf.offsetWidth; kopf.classList.add('bb-auftritt'); }
    } else {
      leiste.innerHTML = ''; kapitel = [];
    }
  }
  new MutationObserver(umschalten).observe(body, { attributes: true, attributeFilter: ['data-bp'] });
  umschalten();
  window.addEventListener('load', anstossen);
})();
