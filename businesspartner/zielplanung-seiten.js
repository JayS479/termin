/* Zielplanung als Seiten (Jay 21.12.): statt einer langen Scrollseite sieht man immer nur eine Station.
   „Weiter“ fühlt sich an, als ginge man den Weg ein Stück hinunter: die Landschaft wandert mit, der alte Inhalt
   gleitet nach oben weg und die neue Seite kommt von unten. Jede Station hat eine eigene Adresse (#…), dadurch
   funktionieren der Zurück-Pfeil des Browsers und das Neuladen. Nur live (html.zp-assistent), die Backups v1/v2 nicht.
   Stationen: start (Anleitung) → wege (Paket 1/2) → lp (Hinweis) → lp-uebersicht (13 Kacheln + Start) → a1 … a13
   → lp-ende (Zwischenziel) → realitaet → business. Seitenwege: shortcut, prompt (KI-Leitfaden). */
(function () {
  var html = document.documentElement;
  if (!html.classList.contains('zp-assistent') || window.ZP_AUSFUEHRLICH) return;
  var wurzel = document.getElementById('zielplanung'), lp = document.getElementById('zp-lebensplanung-inhalt');
  if (!wurzel || !lp) return;
  var D = window.ZP_DATEN || {}, schritte = [].slice.call(lp.querySelectorAll('.zp-schritte > .zp-schritt'));
  var N = schritte.length;
  var ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Reihenfolge (für die Richtung und die Strecke, die der Weg im Hintergrund zurücklegt) ----------
  var REIHE = ['start', 'wege', 'lp', 'lp-uebersicht'];
  schritte.forEach(function (_, i) { REIHE.push('a' + (i + 1)); });
  REIHE.push('lp-ende', 'realitaet', 'business');
  var NEBEN = { shortcut: 4, prompt: 2 };
  function nr(st) { var i = REIHE.indexOf(st); return i >= 0 ? i : (NEBEN[st] || 0); }
  var ADRESSE = { start: 'zielplanung', wege: 'zp-wege', lp: 'lebensplanung', 'lp-uebersicht': 'zp-uebersicht', 'lp-ende': 'zp-zwischen', shortcut: 'shortcut', realitaet: 'zp-realitaet', business: 'zp-business', prompt: 'zp-textfassung' };
  function adresse(st) { return ADRESSE[st] || 'zp-' + st; }
  var schrittTitel = function (i) { var h = schritte[i] && schritte[i].querySelector('.zp-auf'); return h ? h.firstChild.textContent.trim() : 'Schritt ' + (i + 1); };

  // ---------- Elemente den Stationen zuordnen (data-st = Liste von Stationen) ----------
  var ALLE_A = schritte.map(function (_, i) { return 'a' + (i + 1); }).join(' ');
  function setze(el, st) { if (el) el.setAttribute('data-st', st); }
  var oben = document.querySelector('.ansicht[data-ansicht="zielplanung"]:not(#zielplanung)');
  setze(oben && oben.querySelector('.zp-anleitung'), 'start');
  setze(oben && oben.querySelector('.zp-wege-oben'), 'wege');
  setze(oben && oben.querySelector('.zp-strasse'), 'wege');
  var lpK = document.getElementById('zp-lebensplanung');
  setze(lpK, 'lp lp-uebersicht lp-ende ' + ALLE_A);
  setze(lpK.querySelector('.kopfzeile'), 'lp lp-uebersicht');
  setze(lp.querySelector('[data-fortschritt]'), 'lp lp-uebersicht ' + ALLE_A);
  setze(lp.querySelector('.zp-hinweise'), 'lp');
  setze(lp.querySelector('.zp-gelesen'), 'lp');
  setze(lp.querySelector('.zp-uebersicht'), 'lp-uebersicht');
  setze(lp.querySelector('.zp-start-feld'), 'lp-uebersicht');
  setze(lp.querySelector('.zp-schritte'), ALLE_A);
  schritte.forEach(function (a, i) {
    setze(a, 'a' + (i + 1));
    var v = a.previousElementSibling;
    if (v && v.classList.contains('zp-roots')) setze(v, 'a' + (i + 1));
  });
  setze(lp.querySelector('.zp-zwischen'), 'lp-ende');
  setze(lp.querySelector('.zp-fragen'), 'lp-ende');
  setze(document.getElementById('zp-shortcut'), 'shortcut');
  setze(document.getElementById('zp-realitaet-kapitel'), 'realitaet');
  setze(document.getElementById('zp-business-kapitel'), 'business');
  var ki = document.getElementById('zp-textfassung');
  setze(ki && ki.closest('.weite'), 'prompt');
  setze(document.querySelector('.abschluss'), 'lp-ende shortcut business prompt');
  lp.classList.remove('zp-stufe-0', 'zp-stufe-1'); lp.classList.add('zp-stufe-seiten');
  html.classList.remove('zp-lp-vor', 'zp-start');

  // ---------- Leiste oben auf den Schritt-Seiten: Übersicht-Knopf + „Schritt 3 von 13“ ----------
  var leiste = lp.querySelector('[data-fortschritt]');
  if (leiste) {
    leiste.insertAdjacentHTML('afterbegin', '<button type="button" class="zp-zur-uebersicht" data-zp-zur-uebersicht title="Zur Übersicht aller 13 Schritte"><span aria-hidden="true">▦</span> Übersicht</button><span class="zp-hier" aria-live="polite"></span>');
  }
  var hier = leiste && leiste.querySelector('.zp-hier');

  // ---------- Zurück / Weiter unter jeder Seite ----------
  function navHtml() { return '<nav class="zp-seitennav" aria-label="Seiten der Zielplanung"><button type="button" class="knopf zp-sn-weiter" data-zp-sn="weiter"><span class="t">Weiter</span> <span class="pfeil">↓</span></button><button type="button" class="zp-sn-zurueck" data-zp-sn="zurueck"><span aria-hidden="true">←</span> <span class="t">zurück</span></button></nav>'; }
  wurzel.insertAdjacentHTML('beforeend', navHtml());
  if (oben) oben.insertAdjacentHTML('beforeend', navHtml());
  var navs = [].slice.call(document.querySelectorAll('.zp-seitennav'));

  var cur = null, herkunft = 'wege';
  function ziele(st) {
    var m = /^a(\d+)$/.exec(st), z = { zurueck: null, weiter: null, wt: '' };
    if (st === 'wege') z.zurueck = 'start';
    else if (st === 'lp' || st === 'shortcut' || st === 'prompt') z.zurueck = 'wege';
    else if (st === 'lp-uebersicht') z.zurueck = 'lp';
    else if (m) {
      var i = +m[1];
      z.zurueck = i > 1 ? 'a' + (i - 1) : 'lp-uebersicht';
      if (i < N) { z.weiter = 'a' + (i + 1); z.wt = 'Weiter: ' + (i + 1) + ' · ' + schrittTitel(i); }
      else { z.weiter = 'lp-ende'; z.wt = 'Weiter: Zwischenziel'; }
    }
    else if (st === 'lp-ende') { z.zurueck = 'a' + N; z.weiter = 'realitaet'; z.wt = 'Weiter zum Realitätscheck'; }
    else if (st === 'realitaet') z.zurueck = herkunft;
    else if (st === 'business') z.zurueck = 'realitaet';
    if (st === 'shortcut') { z.weiter = 'realitaet'; z.wt = 'Weiter zum Realitätscheck'; }
    return z;
  }
  function navStellen(st) {
    var z = ziele(st), imKopf = st === 'start' || st === 'wege';
    navs.forEach(function (n) {
      var an = (n.closest('#zielplanung') ? !imKopf : imKopf) && !!(z.zurueck || z.weiter);
      n.hidden = !an;
      var zb = n.querySelector('[data-zp-sn="zurueck"]'), wb = n.querySelector('[data-zp-sn="weiter"]');
      zb.hidden = !z.zurueck; zb.setAttribute('data-ziel-st', z.zurueck || '');
      zb.querySelector('.t').textContent = z.zurueck === 'lp-uebersicht' ? 'zurück zur Übersicht' : z.zurueck === 'start' ? 'zurück zur Anleitung' : z.zurueck === 'wege' ? 'zurück zur Wegwahl' : 'zurück';
      wb.hidden = !z.weiter; wb.setAttribute('data-ziel-st', z.weiter || '');
      wb.querySelector('.t').textContent = z.wt || 'Weiter';
    });
    var m = /^a(\d+)$/.exec(st);
    if (hier) hier.textContent = m ? 'Schritt ' + m[1] + ' von ' + N : st === 'lp-uebersicht' ? 'Wähle einen Schritt' : 'Erst lesen';
  }

  // ---------- Station anzeigen ----------
  function gehoert(el, st) { return (' ' + el.getAttribute('data-st') + ' ').indexOf(' ' + st + ' ') >= 0; }
  function darstellen(st) {
    document.querySelectorAll('[data-st]').forEach(function (el) {
      var an = gehoert(el, st);
      el.classList.toggle('zp-st-an', an);
      if (el.classList.contains('zp-kapitel')) el.hidden = !an;
    });
    var m = /^a(\d+)$/.exec(st);
    if (m) {
      var a = schritte[+m[1] - 1];
      if (a && a.classList.contains('zu')) { a.classList.remove('zu'); var b = a.querySelector('.zp-auf'); b && b.setAttribute('aria-expanded', 'true'); }
      window.sfZielZuletzt = a && a.id;
    }
    if (st === 'realitaet' || st === 'business') html.classList.toggle('zp-rc-offen', !document.getElementById('zp-realitaet').classList.contains('zu'));
    html.setAttribute('data-zp-station', st);
    navStellen(st);
    cur = st;
    window.sfAnimieren && document.querySelectorAll('.zp-st-an').forEach(function (el) { window.sfAnimieren(el); });
  }
  function anfang(st) {
    if (st === 'start' || st === 'wege') return 0;
    // Kapitel nehmen, nicht die Fortschrittsleiste (die klebt oben und hat darum keine feste Lage)
    var el = document.querySelector('#zielplanung .zp-kapitel.zp-st-an') || document.querySelector('#zielplanung .zp-st-an') || wurzel;
    var kopf = window.matchMedia('(max-width: 760px)').matches ? 0 : ((document.getElementById('kopf') || {}).offsetHeight || 0);   // Handy: Kopfzeile verschwindet beim Runterscrollen
    return Math.max(0, el.getBoundingClientRect().top + window.scrollY - kopf - 6);
  }

  // ---------- Weg im Hintergrund: jede Station liegt ein Stück weiter unten auf dem Weg ----------
  var anim = null;
  // Jay 21.12.: pro Seite genau eine neue Zeichnung am Wegesrand (Abstand der Zeichnungen 105 vh, Wiese läuft mit 0,62)
  function strecke() { return window.innerHeight * 1.05 / .62; }
  function basis(st) { return nr(st) * strecke(); }
  var basisJetzt = 0;
  var land = function () { window.sfZielLand && window.sfZielLand(); };
  // Sofort springen (die Seite hat scroll-behavior: smooth, das würde den Seitenwechsel sichtbar nachrollen)
  function hin(y) { window.scrollTo({ top: y, left: 0, behavior: 'instant' }); }

  var laeuft = null;
  function wechseln(st, sanft, ziel) {
    if (!st) return;
    if (st === 'realitaet' && cur && cur !== 'realitaet' && cur !== 'business') herkunft = cur === 'start' ? 'wege' : cur;
    if (st === cur && !ziel) return;
    if (!sanft || ruhig || cur === null) {
      darstellen(st);
      hin(ziel ? 0 : anfang(st));
      basisJetzt = basis(st) - window.scrollY;
      if (ziel) zeigeZiel(ziel);
      land(); return;
    }
    if (laeuft) { laeuft.abbruch = true; html.classList.remove('zp-raus', 'zp-rein', 'zp-vor', 'zp-zurueck'); }
    var vor = nr(st) >= nr(cur), yA = window.zpSeiten.y(), yZ = Math.max(0, yA + (vor ? 1 : -1) * strecke()), t0 = performance.now(), DAUER = 1300, TAUSCH = 380, getauscht = false;
    var job = laeuft = { abbruch: false };
    html.classList.add('zp-raus', vor ? 'zp-vor' : 'zp-zurueck');
    var weich = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
    (function schritt(jetzt) {
      if (job.abbruch) return;
      var t = Math.min(1, (jetzt - t0) / DAUER);
      if (!getauscht && jetzt - t0 >= TAUSCH) {
        getauscht = true;
        darstellen(st);
        html.classList.remove('zp-raus');   // erst ohne Verschiebung messen, dann neu einblenden
        var y0 = anfang(st);
        hin(y0);
        basisJetzt = yZ - y0;   // Weg geht von hier aus weiter, egal wie weit man auf der alten Seite gescrollt hatte
        html.classList.add('zp-rein');
        setTimeout(function () { if (!job.abbruch) html.classList.remove('zp-rein', 'zp-vor', 'zp-zurueck'); }, 700);
        if (ziel) zeigeZiel(ziel);
      }
      anim = yA + (yZ - yA) * weich(t);
      land();
      if (t < 1) requestAnimationFrame(schritt);
      else {
        // Der Browser springt bei Zurück/Vor selbst zum Element mit dieser Adresse → Seitenanfang noch einmal setzen
        if (!ziel && Math.abs(window.scrollY - anfang(st)) > 4) { var yv = window.scrollY + basisJetzt; hin(anfang(st)); basisJetzt = yv - window.scrollY; }
        anim = null; laeuft = null; land();
      }
    })(t0);
  }
  function zeigeZiel(id) {
    var el = document.getElementById(id); if (!el) return;
    var kopf = (document.getElementById('kopf') || {}).offsetHeight || 0, fs = /^a\d+$/.test(cur) ? lp.querySelector('[data-fortschritt]') : null;
    setTimeout(function () { window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - kopf - (fs ? fs.offsetHeight : 0) - 24), behavior: ruhig ? 'auto' : 'smooth' }); }, 60);
  }

  // Station aus der Adresse
  function ausAdresse(h) {
    h = (h || '').replace(/^#/, '');
    if (h === '' || h === 'zielplanung') return 'start';
    for (var k in ADRESSE) if (ADRESSE[k] === h) return k;
    var m = /^zp-a(\d+)$/.exec(h); if (m) return 'a' + m[1];
    if (!/^zp-/.test(h)) return null;
    var el = document.getElementById(h), t = el && el.closest('[data-st]');
    if (!t) return null;
    var liste = t.getAttribute('data-st').split(' ');
    if (cur && liste.indexOf(cur) >= 0) return cur;
    return liste[0];
  }
  // Neue Station: Adresse setzen (ein Eintrag im Verlauf, damit der Zurück-Pfeil geht), dann Übergang
  function geh(st, ziel) {
    var neu = '#' + (ziel || adresse(st));
    if (st === cur) { if (ziel) { history.replaceState(null, '', neu); zeigeZiel(ziel); } else window.scrollTo({ top: anfang(st), behavior: ruhig ? 'auto' : 'smooth' }); return; }
    history.pushState({ zp: st }, '', neu);
    wechseln(st, true, ziel && ziel !== adresse(st) ? ziel : null);
    try { window.dispatchEvent(new Event('zp-station')); } catch (e) { /* alt */ }
  }

  window.zpSeiten = {
    y: function () { return anim !== null ? anim : window.scrollY + basisJetzt; },
    station: function () { return cur; },
    geh: geh,
    oeffnen: function (name, scrollen) {
      if (scrollen === false) return true;   // Wiederherstellen beim Laden übernimmt die Adresse
      geh(name === 'lebensplanung' ? 'lp' : name === 'realitaet' ? 'realitaet' : name);
      return true;
    },
    springe: function (id) {
      var st = ausAdresse(id);
      if (!st || st === cur) return false;   // gleiche Seite: normal hinscrollen
      geh(st, id);
      return true;
    },
    // index.html ruft das bei jeder Adressänderung (auch Zurück-Pfeil) und beim Laden auf
    ausHash: function (h, sanft) {
      var st = ausAdresse(h);
      if (!st) return false;
      var el = h && document.getElementById(h.replace(/^#/, ''));
      var ziel = el && !/^(zielplanung|zp-wege|lebensplanung|zp-uebersicht|zp-zwischen|shortcut|zp-realitaet|zp-business|zp-textfassung|zp-a\d+)$/.test(h.replace(/^#/, '')) ? el.id : null;
      wechseln(st, sanft, ziel);
      return true;
    }
  };

  // ---------- Klicks ----------
  document.addEventListener('click', function (e) {
    var n = e.target.closest('[data-zp-sn]');
    if (n) { var st = n.getAttribute('data-ziel-st'); if (st) geh(st); return; }
    if (e.target.closest('[data-zp-zur-uebersicht]')) { geh('lp-uebersicht'); return; }
  });
  // „Als erledigt markieren“ (Jay 21.12.): kurz den Haken zeigen, dann automatisch zur nächsten Seite
  document.addEventListener('click', function (e) {
    var h = e.target.closest('[data-erledigt]');
    if (!h) return;
    var id = h.getAttribute('data-erledigt');
    if (!/^(a\d+|s1)$/.test(id) || h.getAttribute('aria-pressed') !== 'true') return;
    var von = cur, z = ziele(cur);
    if (!z.weiter) return;
    setTimeout(function () { if (cur === von) geh(z.weiter); }, 650);
  });
  // Paket 1 / Shortcut / Realitätscheck-Straße stehen im Kopf; „Erst ansehen“ des Prompts
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href="#zp-textfassung"]');
    if (a) { e.preventDefault(); geh('prompt'); }
  }, true);

  // Reiter „Zielplanung“ antippen (aus Beratung usw.): dort weiter, wo man in der Zielplanung war
  document.querySelectorAll('[data-ziel="zielplanung"]').forEach(function (b) {
    b.addEventListener('click', function () {
      setTimeout(function () { if (cur) { history.replaceState(null, '', '#' + adresse(cur)); land(); } }, 0);
    });
  });
  window.addEventListener('resize', land);
})();
