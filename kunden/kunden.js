/*
 * Kunden-Bereich im neuen Look (Jay 18.12.): seriös, hell, freundlich, fürs Handy gebaut.
 * - ruhiger, bewegter Hintergrund (Lichtkreise + sanfte Wellen), auf allen Kunden-Seiten
 * - eigene Zeichnung im Kopf jeder Seite (Krankenkasse, Zahnzusatz, Kfz, Übersicht)
 * Alles eigene Zeichnungen, wenige Farben: Creme, Gold, Nachtblau, ein Hauch Himmelblau.
 */
(function () {
  'use strict';
  var body = document.body, wurzel;

  // ---------- Hintergrund ----------
  var hg = document.createElement('div');
  hg.className = 'kb';
  hg.setAttribute('aria-hidden', 'true');
  hg.innerHTML =
    '<i class="kb-licht l1"></i><i class="kb-licht l2"></i><i class="kb-licht l3"></i>' +
    '<svg class="kb-wellen" viewBox="0 0 2880 320" preserveAspectRatio="none">' +
      '<path class="w1" d="M0 200C240 150 480 150 720 200S1200 250 1440 200S1920 150 2160 200S2640 250 2880 200V320H0z"/>' +
      '<path class="w2" d="M0 240C240 210 480 270 720 240S1200 210 1440 240S1920 270 2160 240S2640 210 2880 240V320H0z"/>' +
    '</svg>';
  body.insertBefore(hg, body.firstChild);
  document.documentElement.classList.add('kunden-look');

  // ---------- Zeichnungen ----------
  var NAVY = '#1b2448', GOLD = '#d4a20c', HELL = '#f3d77e', CREME = '#fffaf0', SAND = '#efe3c2', SAND2 = '#e2d1a4', HIMMEL = '#e6edf7';
  var B = {
    // Übersicht: Zuhause unter einem goldenen Schutzbogen, Sonne geht auf, Auto fährt vorbei
    start:
      '<svg viewBox="0 0 360 240" role="img" aria-label="Haus unter einem goldenen Schutzbogen">' +
      '<circle class="k-sonne" cx="268" cy="132" r="34" fill="' + HELL + '"/>' +
      '<path d="M0 170Q90 128 190 158T360 150V240H0z" fill="' + SAND + '"/>' +
      '<path d="M0 196Q120 168 230 190T360 186V240H0z" fill="' + SAND2 + '"/>' +
      '<path class="k-bogen" d="M86 150A80 80 0 0 1 246 150" fill="none" stroke="' + GOLD + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path class="k-bogen2" d="M70 156A96 96 0 0 1 262 156" fill="none" stroke="' + GOLD + '" stroke-width="1.6" stroke-dasharray="3 7" stroke-linecap="round" opacity=".7"/>' +
      '<g stroke="' + NAVY + '" stroke-width="2.4" stroke-linejoin="round">' +
        '<path d="M126 188V140L166 110L206 140V188z" fill="' + CREME + '"/>' +
        '<path d="M116 144L166 104L216 144" fill="none" stroke-linecap="round"/>' +
        '<path d="M154 188V160h24v28" fill="' + NAVY + '"/>' +
        '<rect class="k-fenster" x="136" y="146" width="16" height="14" rx="2" fill="' + HELL + '"/>' +
        '<rect x="182" y="146" width="16" height="14" rx="2" fill="' + HELL + '"/>' +
        '<path d="M190 116v-14h10v22" fill="' + CREME + '"/>' +
      '</g>' +
      '<g class="k-baum"><path d="M54 192v-26" stroke="' + NAVY + '" stroke-width="3"/><circle cx="54" cy="156" r="16" fill="#8fae8a"/><circle cx="62" cy="164" r="10" fill="#7d9f79"/></g>' +
      '<path d="M0 212H360" stroke="' + NAVY + '" stroke-width="2" opacity=".18"/>' +
      '<g class="k-auto"><rect x="0" y="196" width="40" height="12" rx="5" fill="' + GOLD + '"/><path d="M8 196l6-8h14l6 8z" fill="' + NAVY + '"/><circle cx="10" cy="209" r="4" fill="' + NAVY + '"/><circle cx="31" cy="209" r="4" fill="' + NAVY + '"/></g>' +
      '<g class="k-voegel" fill="none" stroke="' + NAVY + '" stroke-width="1.8" stroke-linecap="round"><path d="M40 60q6-6 12 0q6-6 12 0"/><path d="M78 44q4-4 8 0q4-4 8 0"/></g>' +
      '</svg>',
    // Krankenkasse: Versichertenkarte, Herz mit Puls, Münzen (sparen)
    krankenkasse:
      '<svg viewBox="0 0 360 240" role="img" aria-label="Versichertenkarte, Herz mit Pulslinie und Münzen">' +
      '<circle cx="250" cy="96" r="70" fill="' + HIMMEL + '"/>' +
      '<g class="k-karte"><rect x="40" y="78" width="170" height="108" rx="14" fill="' + NAVY + '"/><rect x="58" y="100" width="30" height="22" rx="4" fill="' + HELL + '"/><path d="M58 146h96M58 162h64" stroke="#8d97c0" stroke-width="6" stroke-linecap="round"/><path d="M182 96v24M170 108h24" stroke="' + HELL + '" stroke-width="6" stroke-linecap="round"/></g>' +
      '<g class="k-herz"><path d="M262 150c-30-20-48-36-48-58c0-14 11-25 25-25c10 0 18 6 23 14c5-8 13-14 23-14c14 0 25 11 25 25c0 22-18 38-48 58z" fill="' + CREME + '" stroke="' + NAVY + '" stroke-width="2.6"/>' +
        '<path class="k-puls" pathLength="1" d="M222 104h18l7-16l10 30l8-22l5 8h34" fill="none" stroke="' + GOLD + '" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      '<g class="k-muenzen"><ellipse cx="292" cy="206" rx="26" ry="8" fill="' + GOLD + '"/><rect x="266" y="190" width="52" height="16" fill="' + GOLD + '"/><ellipse cx="292" cy="190" rx="26" ry="8" fill="' + HELL + '"/>' +
        '<g class="k-muenze"><ellipse cx="292" cy="160" rx="16" ry="5" fill="' + GOLD + '"/><ellipse cx="292" cy="157" rx="16" ry="5" fill="' + HELL + '"/></g></g>' +
      '<path d="M20 214H340" stroke="' + NAVY + '" stroke-width="2" opacity=".14" stroke-linecap="round"/>' +
      '</svg>',
    // Zahnzusatz: lächelnder Zahn mit Funkeln, Checkliste
    zahnzusatz:
      '<svg viewBox="0 0 360 240" role="img" aria-label="Lächelnder Zahn und Checkliste">' +
      '<circle cx="150" cy="112" r="78" fill="' + HIMMEL + '"/>' +
      '<g class="k-zahn"><path d="M112 66c-20 0-30 15-30 34c0 17 8 27 12 43c5 17 6 49 18 49c12 0 11-34 20-41c4-3 8-3 12 0c9 7 8 41 20 41c12 0 13-32 18-49c4-16 12-26 12-43c0-19-10-34-30-34c-14 0-20 8-34 8s-20-8-34-8z" fill="#fff" stroke="' + NAVY + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<circle cx="128" cy="108" r="4" fill="' + NAVY + '"/><circle cx="164" cy="108" r="4" fill="' + NAVY + '"/><path d="M132 124q14 12 28 0" fill="none" stroke="' + NAVY + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M98 86q6-10 18-12" fill="none" stroke="' + HIMMEL + '" stroke-width="5" stroke-linecap="round"/></g>' +
      '<g class="k-funkeln" fill="' + GOLD + '"><path class="f1" d="M214 62l4 10l10 4l-10 4l-4 10l-4-10l-10-4l10-4z"/><path class="f2" d="M76 56l3 7l7 3l-7 3l-3 7l-3-7l-7-3l7-3z"/><path class="f3" d="M206 140l3 6l6 3l-6 3l-3 6l-3-6l-6-3l6-3z"/></g>' +
      '<g class="k-liste"><rect x="240" y="96" width="84" height="108" rx="10" fill="' + CREME + '" stroke="' + NAVY + '" stroke-width="2.6"/><rect x="266" y="88" width="32" height="14" rx="5" fill="' + NAVY + '"/>' +
        '<path class="h1" pathLength="1" d="M254 128l6 6l10-12" fill="none" stroke="' + GOLD + '" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M278 128h32" stroke="' + SAND2 + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path class="h2" pathLength="1" d="M254 154l6 6l10-12" fill="none" stroke="' + GOLD + '" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M278 154h26" stroke="' + SAND2 + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path class="h3" pathLength="1" d="M254 180l6 6l10-12" fill="none" stroke="' + GOLD + '" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M278 180h30" stroke="' + SAND2 + '" stroke-width="5" stroke-linecap="round"/></g>' +
      '<path d="M20 214H340" stroke="' + NAVY + '" stroke-width="2" opacity=".14" stroke-linecap="round"/>' +
      '</svg>',
    // Kfz: Auto auf der Straße, Fahrzeugschein wird hochgeladen
    kfz:
      '<svg viewBox="0 0 360 240" role="img" aria-label="Auto auf der Straße und hochgeladenes Dokument">' +
      '<circle cx="96" cy="86" r="62" fill="' + HIMMEL + '"/>' +
      '<path d="M0 150Q100 120 200 144T360 136V240H0z" fill="' + SAND + '"/>' +
      '<rect x="0" y="178" width="360" height="36" fill="' + NAVY + '"/>' +
      '<g class="k-strich"><path d="M-40 196H400" stroke="' + HELL + '" stroke-width="3" stroke-dasharray="22 18"/></g>' +
      '<g class="k-wagen"><path d="M70 180v-16q0-8 8-10l22-4l18-18q5-5 12-5h46q8 0 13 6l16 17l26 4q10 2 10 12v14z" fill="' + GOLD + '" stroke="' + NAVY + '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<path d="M126 148l12-13q3-3 7-3h18v16zM170 132h10q4 0 7 3l12 13h-29z" fill="' + HIMMEL + '" stroke="' + NAVY + '" stroke-width="2"/>' +
        '<rect x="232" y="160" width="10" height="6" rx="2" fill="' + CREME + '"/>' +
        '<g class="k-rad"><circle cx="106" cy="182" r="14" fill="' + NAVY + '"/><circle cx="106" cy="182" r="5" fill="' + HELL + '"/><path d="M106 170v24M94 182h24" stroke="' + HELL + '" stroke-width="1.5" opacity=".5"/></g>' +
        '<g class="k-rad r2"><circle cx="208" cy="182" r="14" fill="' + NAVY + '"/><circle cx="208" cy="182" r="5" fill="' + HELL + '"/><path d="M208 170v24M196 182h24" stroke="' + HELL + '" stroke-width="1.5" opacity=".5"/></g></g>' +
      '<g class="k-blatt"><rect x="262" y="34" width="66" height="84" rx="8" fill="' + CREME + '" stroke="' + NAVY + '" stroke-width="2.4"/><path d="M274 54h42M274 66h30M274 78h38" stroke="' + SAND2 + '" stroke-width="5" stroke-linecap="round"/>' +
        '<circle cx="295" cy="100" r="11" fill="' + GOLD + '"/><path d="M295 106v-12M290 99l5-5l5 5" fill="none" stroke="' + NAVY + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      '</svg>'
  };
  window.SF_KUNDEN_BILDER = B;

  // ---------- Kopf-Zeichnung je Seite ----------
  var pfad = location.pathname;
  var motiv = /krankenkasse/.test(pfad) ? 'krankenkasse' : /zahnzusatz/.test(pfad) ? 'zahnzusatz' : /kfz/.test(pfad) ? 'kfz' : 'start';
  var held = document.querySelector('main > .held, main > section.held');
  if (held) {
    held.classList.add('k-held');
    var bild = document.createElement('div');
    bild.className = 'k-bild';
    bild.setAttribute('data-motiv', motiv);
    bild.innerHTML = B[motiv];
    var weite = held.querySelector('.weite') || held;
    weite.classList.add('k-held-weite');
    weite.insertBefore(bild, weite.firstChild);
  }
  // ---------- Unterseiten: eigene Welt im Hintergrund (Jay 18.12.: cooler, mehr Spaß, aber hell) ----------
  // Krankenkasse = Hügel mit goldenem Herzschlag am Horizont, Herzen und Pluszeichen steigen auf.
  // Zahnzusatz   = Seifenblasen und Funkeln steigen auf, sanfte Wellen.
  // Kfz          = Straße unten, das Auto fährt mit dem Scrollen mit, Bäume ziehen vorbei.
  // Beim Scrollen wird der Himmel vom Morgen zum warmen Mittag. Ruhig bei „Bewegung reduzieren“.
  var ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (motiv !== 'start') {
    wurzel = document.documentElement;
    wurzel.classList.add('kunden-welt');
    hg.setAttribute('data-motiv', motiv);
    var welt = document.createElement('div');
    welt.className = 'kw';
    var flug = '', rz = (function () { var x = 11; return function () { x = (x * 16807) % 2147483647; return (x - 1) / 2147483646; }; })();
    var FORMEN = {
      krankenkasse: ['<path d="M12 21C5 16 2 12.5 2 8.5C2 5.5 4.3 3 7.2 3C9.2 3 10.8 4.2 12 6C13.2 4.2 14.8 3 16.8 3C19.7 3 22 5.5 22 8.5C22 12.5 19 16 12 21z" fill="#f3d77e"/>',
                     '<path d="M12 4v16M4 12h16" stroke="#d4a20c" stroke-width="4" stroke-linecap="round"/>',
                     '<circle cx="12" cy="12" r="8" fill="#dbe6f4"/>'],
      zahnzusatz:   ['<circle cx="12" cy="12" r="9" fill="rgba(255,255,255,.55)" stroke="#b9cbe6" stroke-width="1.5"/><path d="M7 9q2-3 5-3" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>',
                     '<path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" fill="#f3d77e"/>',
                     '<circle cx="12" cy="12" r="6" fill="rgba(255,255,255,.6)" stroke="#c8d7ec" stroke-width="1.5"/>'],
      kfz:          ['<path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" fill="#f3d77e"/>',
                     '<path d="M3 12q4-6 9-6t9 6q-4 4-9 4t-9-4z" fill="#dbe6f4"/>',
                     '<circle cx="12" cy="12" r="5" fill="#f6e4ad"/>']
    }[motiv];
    for (var n = 0; n < 16; n++) {
      var links = rz() < .5 ? rz() * 22 : 78 + rz() * 22;   // an den Rändern, nicht hinter dem Text
      flug += '<i style="left:' + links.toFixed(1) + '%;--s:' + (0.6 + rz() * 0.9).toFixed(2) + ';--d:' + (16 + rz() * 18).toFixed(1) + 's;--v:-' + (rz() * 30).toFixed(1) + 's;--x:' + ((rz() - .5) * 60).toFixed(0) + 'px"><svg viewBox="0 0 24 24">' + FORMEN[n % 3] + '</svg></i>';
    }
    var boden = '';
    if (motiv === 'krankenkasse') {
      boden = '<svg class="kw-boden" viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice">' +
        '<path class="h1" d="M0 170Q200 110 420 150T860 140T1300 120T1600 150V300H0z"/>' +
        '<path class="kw-puls" pathLength="1" d="M0 190H380l22-40l26 80l24-110l26 120l20-50h300l18-30l22 60l20-80l22 90l16-30H1600"/>' +
        '<path class="h2" d="M0 220Q260 180 560 210T1120 200T1600 212V300H0z"/></svg>';
    } else if (motiv === 'zahnzusatz') {
      boden = '<svg class="kw-boden kw-wogen" viewBox="0 0 3200 300" preserveAspectRatio="none">' +
        '<path class="h1" d="M0 180C200 140 400 140 600 180S1000 220 1200 180S1600 140 1800 180S2200 220 2400 180S2800 140 3200 180V300H0z"/>' +
        '<path class="h2" d="M0 220C260 190 520 250 800 220S1340 190 1600 220S2140 250 2400 220S2940 190 3200 220V300H0z"/></svg>';
    } else {
      var baeume = '';
      for (var b = 0; b < 14; b++) { var bx = b * 240 + rz() * 80, bh = 40 + rz() * 40; baeume += '<g transform="translate(' + bx.toFixed(0) + ' 0)"><path d="M0 200v-' + (bh * .5).toFixed(0) + '" stroke="#8a97b6" stroke-width="4"/><circle cx="0" cy="' + (200 - bh * .6).toFixed(0) + '" r="' + (bh * .38).toFixed(0) + '" fill="#b8c9a8"/><circle cx="' + (bh * .18).toFixed(0) + '" cy="' + (200 - bh * .5).toFixed(0) + '" r="' + (bh * .25).toFixed(0) + '" fill="#a6bb95"/></g>'; }
      boden = '<svg class="kw-boden" viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice">' +
        '<path class="h1" d="M0 190Q300 150 640 180T1300 170T1600 182V300H0z"/></svg>' +
        '<svg class="kw-baeume" viewBox="0 0 3360 300" preserveAspectRatio="xMinYMax slice">' + baeume + '</svg>' +
        '<div class="kw-strasse"><i class="kw-linie"></i>' +
        '<svg class="kw-auto" viewBox="0 0 120 56"><path d="M6 44v-12q0-6 6-8l18-4l14-13q4-4 9-4h30q6 0 10 4l13 13l8 1q8 2 8 9v14z" fill="#e3b93c" stroke="#1b2448" stroke-width="2.4" stroke-linejoin="round"/><path d="M42 20l9-9q2-2 5-2h12v11zM74 9h8q3 0 5 2l9 9h-22z" fill="#e6edf7" stroke="#1b2448" stroke-width="1.8"/><g class="kw-rad"><circle cx="30" cy="46" r="9" fill="#1b2448"/><circle cx="30" cy="46" r="3.4" fill="#f3d77e"/></g><g class="kw-rad"><circle cx="96" cy="46" r="9" fill="#1b2448"/><circle cx="96" cy="46" r="3.4" fill="#f3d77e"/></g></svg></div>';
    }
    welt.innerHTML = '<div class="kw-flug">' + flug + '</div>' + boden;
    hg.appendChild(welt);

    // Himmel + Auto folgen dem Scrollen
    var wartet = false;
    function malen() {
      wartet = false;
      var max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      hg.style.setProperty('--p', Math.max(0, Math.min(1, scrollY / max)).toFixed(4));
    }
    addEventListener('scroll', function () { if (!wartet) { wartet = true; requestAnimationFrame(malen); } }, { passive: true });
    addEventListener('resize', malen);
    malen();

    // Inhalte erscheinen beim Scrollen (nur außerhalb der Formular-Schritte)
    if ('IntersectionObserver' in window && !ruhig) {
      var io = new IntersectionObserver(function (eintraege) {
        eintraege.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('k-da'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px' });
      document.querySelectorAll('main .ansicht .karte, main .ansicht li.schritt, main .ansicht .raster > *').forEach(function (el, i) {
        if (el.closest('.bogen')) return;
        el.classList.add('k-zeigen'); el.style.setProperty('--kv', (i % 3) * 0.08 + 's');
        io.observe(el);
      });
    }

    // Fragebögen: kleiner Reisender auf dem Fortschrittsbalken + Funkeln, wenn ein Schritt fertig ist
    var fs = document.querySelector('.fortschritt'), balken = fs && fs.querySelector('.balken i');
    if (fs && balken) {
      var reiser = document.createElement('span');
      reiser.className = 'k-reiser';
      reiser.setAttribute('aria-hidden', 'true');
      reiser.innerHTML = motiv === 'kfz'
        ? '<svg viewBox="0 0 120 56"><path d="M6 44v-12q0-6 6-8l18-4l14-13q4-4 9-4h30q6 0 10 4l13 13l8 1q8 2 8 9v14z" fill="#e3b93c" stroke="#1b2448" stroke-width="4" stroke-linejoin="round"/><circle cx="30" cy="46" r="10" fill="#1b2448"/><circle cx="96" cy="46" r="10" fill="#1b2448"/></svg>'
        : '<svg viewBox="0 0 40 44"><path d="M10 4c-6 0-9 5-9 11c0 6 3 9 4 14c2 6 2 14 6 14c4 0 3-10 6-12c1-1 3-1 4 0c3 2 2 12 6 12c4 0 4-8 6-14c1-5 4-8 4-14c0-6-3-11-9-11c-4 0-6 2-9 2s-5-2-9-2z" fill="#fff" stroke="#1b2448" stroke-width="2.6" stroke-linejoin="round"/><circle cx="15" cy="16" r="1.8" fill="#1b2448"/><circle cx="25" cy="16" r="1.8" fill="#1b2448"/><path d="M16 22q4 4 8 0" fill="none" stroke="#1b2448" stroke-width="2" stroke-linecap="round"/></svg>';
      balken.parentNode.style.position = 'relative';
      fs.appendChild(reiser);
      var stelle = function () {
        var bb = balken.parentNode.getBoundingClientRect(), fb = fs.getBoundingClientRect();
        reiser.style.left = (bb.left - fb.left + balken.getBoundingClientRect().width) + 'px';
        reiser.style.top = (bb.top - fb.top + bb.height / 2) + 'px';
      };
      new MutationObserver(function () { stelle(); setTimeout(stelle, 550); }).observe(balken, { attributes: true, attributeFilter: ['style'] });
      addEventListener('resize', stelle);
      setTimeout(stelle, 50);
      var fertigVorher = fs.querySelectorAll('li.fertig').length;
      new MutationObserver(function () {
        var fertig = fs.querySelectorAll('li.fertig');
        if (fertig.length > fertigVorher && !ruhig) {
          var li = fertig[fertig.length - 1], r = li.querySelector('b').getBoundingClientRect(), fb = fs.getBoundingClientRect();
          for (var k = 0; k < 10; k++) {
            var f = document.createElement('i');
            f.className = 'k-funke';
            var w = (k / 10) * Math.PI * 2;
            f.style.left = (r.left - fb.left + r.width / 2) + 'px'; f.style.top = (r.top - fb.top + r.height / 2) + 'px';
            f.style.setProperty('--fx', (Math.cos(w) * 30).toFixed(0) + 'px'); f.style.setProperty('--fy', (Math.sin(w) * 30).toFixed(0) + 'px');
            fs.appendChild(f);
            setTimeout(function (el) { el.remove(); }.bind(null, f), 800);
          }
        }
        fertigVorher = fertig.length;
      }).observe(fs, { subtree: true, attributes: true, attributeFilter: ['class'] });
    }
  }

  // Übersicht: Zeichnung auf jeder Themenkarte
  document.querySelectorAll('[data-k-bild]').forEach(function (el) {
    el.innerHTML = B[el.getAttribute('data-k-bild')] || '';
  });
})();
