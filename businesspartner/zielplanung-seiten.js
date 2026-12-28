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
  REIHE.push('lp-ende', 'realitaet', 'rc', 'r1', 'r2', 'r3', 'r4', 'business');
  var NEBEN = { shortcut: 4, prompt: 2, 'lp-alle': 4 };
  // Ansicht ab der Übersicht der 13 Schritte (Jay 21.12.): 'detail' = ein Schritt pro Seite, 'gesamt' = alles auf einer Seite
  var ansicht = 'detail';
  try { if (localStorage.getItem('sf_zp_ansicht') === 'gesamt') ansicht = 'gesamt'; } catch (e) { /* egal */ }
  function nr(st) { var i = REIHE.indexOf(st); return i >= 0 ? i : (NEBEN[st] || 0); }
  var ADRESSE = { start: 'zielplanung', wege: 'zp-wege', lp: 'lebensplanung', 'lp-uebersicht': 'zp-uebersicht', 'lp-ende': 'zp-zwischen', 'lp-alle': 'zp-gesamt', shortcut: 'shortcut', realitaet: 'zp-realitaet', rc: 'zp-rc', business: 'zp-business', prompt: 'zp-textfassung' };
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
  setze(lpK, 'lp lp-uebersicht lp-alle lp-ende ' + ALLE_A);
  setze(lpK.querySelector('.kopfzeile'), 'lp lp-uebersicht lp-alle');
  setze(lp.querySelector('[data-fortschritt]'), 'lp lp-uebersicht lp-alle ' + ALLE_A);
  setze(lp.querySelector('.zp-hinweise'), 'lp');
  setze(lp.querySelector('.zp-gelesen'), 'lp');
  setze(lp.querySelector('.zp-uebersicht'), 'lp-uebersicht lp-alle');
  lp.querySelector('.zp-uebersicht').insertAdjacentHTML('beforebegin', '<div class="zp-ansicht-wahl" data-st="lp-uebersicht lp-alle" role="group" aria-label="Ansicht wählen"><button type="button" data-zp-ansicht="detail"><b>Detailansicht</b><small>ein Schritt pro Seite</small></button><button type="button" data-zp-ansicht="gesamt"><b>Gesamtansicht</b><small>alle Schritte auf einer Seite</small></button></div>');
  setze(lp.querySelector('.zp-start-feld'), 'lp-uebersicht');
  setze(lp.querySelector('.zp-schritte'), ALLE_A + ' lp-alle');
  schritte.forEach(function (a, i) {
    setze(a, 'a' + (i + 1) + ' lp-alle');
    var v = a.previousElementSibling;
    if (v && v.classList.contains('zp-roots')) setze(v, 'a' + (i + 1) + ' lp-alle');
  });
  setze(lp.querySelector('.zp-zwischen'), 'lp-ende lp-alle');
  setze(lp.querySelector('.zp-fragen'), 'lp-ende lp-alle');
  setze(document.getElementById('zp-shortcut'), 'shortcut');
  // Realitätscheck (Jay 21.12.): erst die Grenze, dann je Bereich eine Seite, immer tiefer in die Erde
  var RC = 'r1 r2 r3 r4', rcK = document.getElementById('zp-realitaet-kapitel'), rcSek = document.getElementById('zp-realitaet');
  setze(rcK, 'realitaet rc ' + RC);
  setze(document.getElementById('zp-grenze'), 'realitaet');
  // Jay 28.12.: Wer die Grenze einmal passiert hat, landet beim Realitätscheck direkt auf der Übersicht (Pakete + 4 Bereiche)
  setze(rcSek.querySelector(':scope > .weite > .kopfzeile'), 'rc');
  function rcOffen() { return !rcSek.classList.contains('zu'); }
  // Grenze bleibt in diesem Browser offen, auch beim nächsten Besuch (sf_zp_grenze)
  try { if (localStorage.getItem('sf_zp_grenze') && !rcOffen() && window.sfZielStandSetzen) window.sfZielStandSetzen({ g: true }); } catch (e) { /* egal */ }
  var rcIn = document.getElementById('zp-realitaet-inhalt');
  setze(rcIn, RC);
  var TIEFE = [['Oberfläche', 'An der Oberfläche kratzen'], ['Grundwasser', 'Es wird tiefer'], ['Lava', 'Jetzt wird es heiß'], ['Kern', 'Ganz unten: der Kern']];
  // Übersicht mit den Paketen: Paket ganzheitlich = alle vier, darin Paket kompakt = die ersten zwei (wie 18.12.)
  var T2 = ((window.SF_ZIELPLANUNG || {}).anp || {}).t2 || [];
  var rcKachel = function (i) { return '<button type="button" data-zp-rc="' + (i + 1) + '"><b>' + (i + 1) + '</b><span><small>' + TIEFE[i][0] + '</small><em>' + ((T2[i] && T2[i].t) || TIEFE[i][1]) + '</em></span></button>'; };
  rcIn.insertAdjacentHTML('beforebegin', '<div class="zp-rc-ueb" data-st="rc"><div class="zp-rc-paket ganz"><div class="etikett"><b>Paket ganzheitlich</b><span>alle vier Bereiche · immer tiefer</span></div><div class="zp-rc-ueb-raster"><div class="zp-rc-paket kompakt"><div class="etikett"><b>Paket kompakt</b><span>Dauer: 30 Min.</span></div><div class="zwei">' + rcKachel(0) + rcKachel(1) + '</div></div>' + rcKachel(2) + rcKachel(3) + '</div></div><p class="zp-rc-tipp">Tipp: Wenig Zeit? Paket kompakt reicht für den Start. Tippe auf einen Bereich oder starte unten mit Bereich 1.</p></div>');
  rcIn.insertAdjacentHTML('beforebegin', '<div class="zp-rc-stand\" data-st="' + RC + '"><span class="zp-rc-lot" aria-hidden="true"></span><span><small>Realitätscheck · <b data-rc-nr>Bereich 1 von 4</b></small><b data-rc-tiefe>Oberfläche</b></span></div>');
  // „Auf mein Business anwenden“ ist ausgeblendet (Jay 21.12.), Code bleibt für später
  setze(document.querySelector('.zp-business-los'), 'business-aus');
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
  function rcTitel(i) { var b = document.querySelectorAll('#zp-realitaet-inhalt [data-bereich]')[i]; return b ? b.querySelector('b').textContent : ''; }
  function ziele(st) {
    var m = /^a(\d+)$/.exec(st), z = { zurueck: null, weiter: null, wt: '' };
    if (st === 'wege') z.zurueck = 'start';
    else if (st === 'lp' || st === 'shortcut' || st === 'prompt') z.zurueck = 'wege';
    else if (st === 'lp-uebersicht') z.zurueck = 'lp';
    else if (st === 'lp-alle') { z.zurueck = 'lp'; z.weiter = 'realitaet'; z.wt = 'Weiter zum Realitätscheck'; }
    else if (m) {
      var i = +m[1];
      z.zurueck = i > 1 ? 'a' + (i - 1) : 'lp-uebersicht';
      if (i < N) { z.weiter = 'a' + (i + 1); z.wt = 'Weiter: ' + (i + 1) + ' · ' + schrittTitel(i); }
      else { z.weiter = 'lp-ende'; z.wt = 'Weiter: Zwischenziel'; }
    }
    else if (st === 'lp-ende') { z.zurueck = 'a' + N; z.weiter = 'realitaet'; z.wt = 'Weiter zum Realitätscheck'; }
    else if (st === 'realitaet') z.zurueck = herkunft;
    else if (st === 'rc') { z.zurueck = herkunft; z.weiter = 'r1'; z.wt = 'Los: 1 · ' + (rcTitel(0) || TIEFE[0][0]); }
    else if (/^r\d$/.test(st)) {
      var r = +st.charAt(1);
      z.zurueck = r > 1 ? 'r' + (r - 1) : 'rc';
      if (r < 4) { z.weiter = 'r' + (r + 1); z.wt = 'Tiefer: ' + (r + 1) + ' · ' + (rcTitel(r) || TIEFE[r][0]); }
      else { z.weiter = 'start'; z.wt = 'Geschafft · zurück zur Anleitung'; }
    }
    else if (st === 'business') z.zurueck = 'rc';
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
      zb.querySelector('.t').textContent = z.zurueck === 'realitaet' ? 'zurück zur Grenze' : z.zurueck === 'rc' ? 'zurück zur Übersicht' : z.zurueck === 'lp-uebersicht' ? 'zurück zur Übersicht' : z.zurueck === 'start' ? 'zurück zur Anleitung' : z.zurueck === 'wege' ? 'zurück zur Wegwahl' : 'zurück';
      wb.hidden = !z.weiter; wb.setAttribute('data-ziel-st', z.weiter || '');
      wb.querySelector('.t').textContent = z.wt || 'Weiter';
    });
    var m = /^a(\d+)$/.exec(st);
    if (hier) hier.textContent = m ? 'Schritt ' + m[1] + ' von ' + N : st === 'lp-uebersicht' ? 'Wähle einen Schritt' : st === 'lp-alle' ? 'Gesamtansicht' : 'Erst lesen';
    document.querySelectorAll('[data-zp-ansicht]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-zp-ansicht') === (st === 'lp-alle' ? 'gesamt' : 'detail')); });
  }

  // ---------- Station anzeigen ----------
  function gehoert(el, st) { return (' ' + el.getAttribute('data-st') + ' ').indexOf(' ' + st + ' ') >= 0; }
  function darstellen(st) {
    document.querySelectorAll('[data-st]').forEach(function (el) {
      var an = gehoert(el, st);
      el.classList.toggle('zp-st-an', an);
      if (el.classList.contains('zp-kapitel')) el.hidden = !an;
    });
    if (st === 'lp-alle' && cur !== 'lp-alle') schritte.forEach(function (a) { a.classList.add('zu'); var b = a.querySelector('.zp-auf'); b && b.setAttribute('aria-expanded', 'false'); });
    var m = /^a(\d+)$/.exec(st);
    if (m) {
      var a = schritte[+m[1] - 1];
      if (a && a.classList.contains('zu')) { a.classList.remove('zu'); var b = a.querySelector('.zp-auf'); b && b.setAttribute('aria-expanded', 'true'); }
      window.sfZielZuletzt = a && a.id;
    }
    var rm = /^r(\d)$/.exec(st);
    html.classList.toggle('zp-tief', !!rm);
    if (rm) {
      var ri = +rm[1] - 1;
      window.sfZielRc && window.sfZielRc(ri);
      erde.style.setProperty('--t', ri);
      var sn = document.querySelector('[data-rc-nr]'), stf = document.querySelector('[data-rc-tiefe]');
      if (sn) sn.textContent = 'Bereich ' + (ri + 1) + ' von 4';
      if (stf) stf.textContent = TIEFE[ri][0] + ' · ' + TIEFE[ri][1];
      erde.querySelectorAll('.zp-lot i').forEach(function (p, k) { p.classList.toggle('an', k === ri); p.classList.toggle('vorbei', k < ri); });
    }
    if (rcOffen()) { try { localStorage.setItem('sf_zp_grenze', '1'); } catch (e) { /* egal */ } }
    if (st !== 'start' && st !== 'wege') { try { localStorage.setItem('sf_zp_letzter', st); } catch (e) { /* egal */ } }
    letzterKnopf();
    if (st === 'realitaet' || st === 'rc' || st === 'business') html.classList.toggle('zp-rc-offen', !document.getElementById('zp-realitaet').classList.contains('zu'));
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
    if (st === 'realitaet' && rcOffen()) st = 'rc';
    if (st === 'rc' && !rcOffen()) st = 'realitaet';
    if ((st === 'realitaet' || st === 'rc') && cur && !/^(realitaet|rc|r\d|business)$/.test(cur)) herkunft = cur === 'start' ? 'wege' : cur;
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
    if (el.classList.contains('zp-schritt') && el.classList.contains('zu')) { el.classList.remove('zu'); var ab = el.querySelector('.zp-auf'); ab && ab.setAttribute('aria-expanded', 'true'); window.sfZielZuletzt = el.id; }
    var kopf = (document.getElementById('kopf') || {}).offsetHeight || 0, fs = /^a\d+$|^lp-alle$/.test(cur) ? lp.querySelector('[data-fortschritt]') : null;
    setTimeout(function () { window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - kopf - (fs ? fs.offsetHeight : 0) - 24), behavior: ruhig ? 'auto' : 'smooth' }); }, 60);
  }

  // Station aus der Adresse
  function ausAdresse(h) {
    h = (h || '').replace(/^#/, '');
    if (h === '' || h === 'zielplanung') return 'start';
    for (var k in ADRESSE) if (ADRESSE[k] === h) return k;
    var m = /^zp-a(\d+)$/.exec(h); if (m) return ansicht === 'gesamt' ? 'lp-alle' : 'a' + m[1];
    var mr = /^zp-r([1-4])$/.exec(h); if (mr) return 'r' + mr[1];
    if (!/^zp-/.test(h)) return null;
    var el = document.getElementById(h), t = el && el.closest('[data-st]');
    if (!t) return null;
    var liste = t.getAttribute('data-st').split(' ');
    if (cur && liste.indexOf(cur) >= 0) return cur;
    return liste[0];
  }
  // Neue Station: Adresse setzen (ein Eintrag im Verlauf, damit der Zurück-Pfeil geht), dann Übergang
  function umleiten(st, ziel) {
    if (st === 'realitaet' && rcOffen()) return ['rc', ziel];
    if (ansicht !== 'gesamt') return [st, ziel];
    if (/^a\d+$/.test(st)) return ['lp-alle', ziel || 'zp-' + st];
    if (st === 'lp-uebersicht') return ['lp-alle', ziel];
    if (st === 'lp-ende') return ['lp-alle', 'zp-zwischen'];
    return [st, ziel];
  }
  function geh(st, ziel) {
    var u = umleiten(st, ziel); st = u[0]; ziel = u[1];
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
      if (st && ansicht === 'gesamt' && (/^a\d+$/.test(st) || st === 'lp-ende' || st === 'lp-uebersicht')) st = 'lp-alle';
      if (!st || st === cur) return false;   // gleiche Seite: normal hinscrollen
      geh(st, id);
      return true;
    },
    // index.html ruft das bei jeder Adressänderung (auch Zurück-Pfeil) und beim Laden auf
    ausHash: function (h, sanft) {
      var st = ausAdresse(h);
      if (!st) return false;
      var el = h && document.getElementById(h.replace(/^#/, ''));
      var ziel = el && !/^(zielplanung|zp-wege|lebensplanung|zp-uebersicht|zp-zwischen|shortcut|zp-realitaet|zp-rc|zp-business|zp-textfassung|zp-a\d+|zp-r[1-4])$/.test(h.replace(/^#/, '')) ? el.id : null;
      wechseln(st, sanft, ziel);
      return true;
    }
  };

  // ---------- Erde im Hintergrund des Realitätschecks: Oberfläche → Grundwasser → Lava → Kern ----------
  var erde = document.createElement('div');
  erde.className = 'zp-erde'; erde.setAttribute('aria-hidden', 'true');
  var steine = function (farbe, n, seed) {
    var h = '';
    for (var k = 0; k < n; k++) {
      var x = (k * 137.5 + seed * 41) % 1000, y = 120 + (k * 89.3 + seed * 17) % 760, rx = 10 + (k * 7 + seed) % 26, ry = rx * .62;
      h += '<ellipse cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" rx="' + rx + '" ry="' + ry.toFixed(1) + '" fill="' + farbe + '"/>';
    }
    return h;
  };
  var blasen = '';
  for (var bb = 0; bb < 14; bb++) blasen += '<circle class="blase" style="--d:' + (bb * .45).toFixed(2) + 's" cx="' + ((bb * 71) % 1000) + '" cy="' + (600 + (bb * 37) % 300) + '" r="' + (4 + bb % 5) + '"/>';
  erde.innerHTML = '<div class="zp-erde-band">' +
    // 1 Oberfläche: Gras, Erde, Steine, Wurzeln
    '<div class="schicht s1"><svg viewBox="0 0 1000 1000" preserveAspectRatio="none"><path d="M0 70q120-26 250-4t250-6t250 8t250-10V0H0z" fill="#9cc27a"/><path d="M0 70q120-26 250-4t250-6t250 8t250-10v30q-125 14-250 6t-250 6t-250-6t-250 8z" fill="#7da35c"/>' +
      '<g fill="none" stroke="#6b4a2b" stroke-width="5" stroke-linecap="round" opacity=".55"><path d="M160 96q-10 90 30 150q20 40 0 90"/><path d="M190 250q40 20 70 70"/><path d="M820 92q20 110-20 190q-20 50 10 110"/><path d="M800 300q-50 10-80 60"/></g>' +
      steine('#a98563', 22, 1) + steine('#8a6a4c', 12, 3) + '</svg></div>' +
    // 2 Grundwasser
    '<div class="schicht s2"><svg viewBox="0 0 1000 1000" preserveAspectRatio="none">' + steine('#6d6a73', 14, 5) +
      '<path d="M0 520q80-30 160 0t160 0t160 0t160 0t160 0t200 0V1000H0z" fill="#3f8fc9" opacity=".75"/><path class="welle" d="M0 540q80-26 160 0t160 0t160 0t160 0t160 0t200 0" fill="none" stroke="#bfe6ff" stroke-width="5" opacity=".7"/>' +
      '<g fill="#d8f1ff" opacity=".6">' + blasen + '</g></svg></div>' +
    // 3 Lava
    '<div class="schicht s3"><svg viewBox="0 0 1000 1000" preserveAspectRatio="none">' + steine('#3a2f33', 16, 7) +
      '<g class="riss" fill="none" stroke="#ff8a2a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M120 100l40 90l-30 70l60 110"/><path d="M860 140l-50 80l40 60l-40 120"/><path d="M480 60l20 70l-30 60"/></g>' +
      '<path class="lava" d="M0 640q100-60 200-10t200-20t200 30t200-30t200 20V1000H0z" fill="#ff5a1f"/><path class="lava" d="M0 720q120-40 240 0t260-10t260 10t240-20V1000H0z" fill="#ffb02e" opacity=".85"/></svg></div>' +
    // 4 Kern
    '<div class="schicht s4"><i class="kern"></i></div>' +
    '</div>' +
    '<div class="zp-lot"><i>Oberfläche</i><i>Grundwasser</i><i>Lava</i><i>Kern</i></div>';
  var landEl = document.querySelector('.zp-land');
  (landEl || document.body).appendChild(erde);

  // ---------- Logo „Sabo Finanzen“ (Jay 21.12.): in der Zielplanung zurück zur Anleitung, von dort wie gewohnt zur Startseite ----------
  document.addEventListener('click', function (e) {
    var logo = e.target.closest('.kopf a.marke, header a.marke');
    if (!logo || document.body.getAttribute('data-bp') !== 'zielplanung' || !cur || cur === 'start') return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault(); e.stopImmediatePropagation();
    geh('start');
  }, true);

  document.addEventListener('click', function (e) { var b = e.target.closest('[data-zp-rc]'); if (b) geh('r' + b.getAttribute('data-zp-rc')); });

  // ---------- „Letzten Stand laden“ auf der Anleitung (Jay 21.12.) ----------
  var anl = document.querySelector('.zp-anleitung');
  var anlH = anl && anl.querySelector('h2');
  if (anlH) anlH.insertAdjacentHTML('afterend', '<div class="zp-anl-schnell"><button type="button" class="zp-letzter" data-zp-letzter hidden><span class="zp-letzter-ikon" aria-hidden="true">↻</span><span class="zp-letzter-text"><small>Weitermachen</small><b>Letzten Stand laden</b><em></em></span><span class="pf" aria-hidden="true">→</span></button><button type="button" class="zp-zur-ueb-start" data-zp-zur-uebersicht><span aria-hidden="true">▦</span> Zur Übersicht der 13 Schritte</button></div>');
  function stName(st) {
    var m = /^a(\d+)$/.exec(st), r = /^r(\d)$/.exec(st);
    if (m) return 'Lebensplanung · Schritt ' + m[1] + ': ' + schrittTitel(+m[1] - 1);
    if (r) return 'Realitätscheck · ' + TIEFE[+r[1] - 1][0];
    return { lp: 'Lebensplanung · Hinweis', 'lp-uebersicht': 'Lebensplanung · Übersicht', 'lp-alle': 'Lebensplanung · Gesamtansicht', 'lp-ende': 'Zwischenziel', shortcut: 'Lebensplanung Shortcut', realitaet: 'Realitätscheck · Grenze', rc: 'Realitätscheck · Übersicht', prompt: 'KI-Leitfaden' }[st] || '';
  }
  function letzterKnopf() {
    var k = document.querySelector('[data-zp-letzter]'); if (!k) return;
    var l = null; try { l = localStorage.getItem('sf_zp_letzter'); } catch (e) { /* egal */ }
    k.hidden = !l || !stName(l);
    if (!k.hidden) { k.setAttribute('data-ziel-st', l); k.querySelector('em').textContent = stName(l); }
  }

  // ---------- Inhalt (Jay 21.12.): von jeder Seite mit höchstens 2 Klicks überall hin ----------
  // Knopf „Inhalt“ unten links → Liste aller Seiten → ein Klick auf das Ziel
  var inh = document.createElement('div');
  inh.className = 'zp-inhalt';
  var zeile = function (st, nr, t, k) { return '<button type="button" data-inhalt="' + st + '"' + (k ? ' class="' + k + '"' : '') + '>' + (nr ? '<b>' + nr + '</b>' : '') + '<span>' + t + '</span></button>'; };
  var lpListe = schritte.map(function (_, i) { return zeile('a' + (i + 1), i + 1, schrittTitel(i), 'klein'); }).join('');
  inh.innerHTML = '<button type="button" class="zp-inhalt-knopf" data-inhalt-auf aria-expanded="false" aria-controls="zp-inhalt-liste"><span aria-hidden="true">☰</span> Inhalt</button>' +
    '<div class="zp-inhalt-flaeche" data-inhalt-zu hidden></div>' +
    '<nav class="zp-inhalt-liste" id="zp-inhalt-liste" aria-label="Inhalt der Zielplanung" hidden>' +
      '<div class="kopf"><b>Inhalt</b><button type="button" data-inhalt-zu aria-label="Schließen">✕</button></div>' +
      '<div class="gruppe">' + zeile('start', '', 'Anleitung', 'gross') + zeile('wege', '', 'Weg wählen: Paket 1 oder 2', 'gross') + '</div>' +
      '<div class="gruppe"><small>Paket 1 · Lebensplanung</small>' + zeile('lp', '', 'Hinweis, Zeit & Tipp') + zeile('lp-uebersicht', '', 'Übersicht der 13 Schritte') + zeile('lp-alle', '', 'Gesamtansicht: alles auf einer Seite') + '<div class="raster">' + lpListe + '</div>' + zeile('lp-ende', '★', 'Zwischenziel') + '</div>' +
      '<div class="gruppe"><small>Paket 2</small>' + zeile('shortcut', '⚡', 'Lebensplanung Shortcut') + '</div>' +
      '<div class="gruppe"><small>Realitätscheck</small>' + zeile('realitaet', '', 'Übersicht & Pakete') + '<div class="raster vier">' + TIEFE.map(function (t, i) { return zeile('r' + (i + 1), i + 1, t[0], 'klein'); }).join('') + '</div></div>' +
    '</nav>';
  document.body.appendChild(inh);
  var inhListe = inh.querySelector('.zp-inhalt-liste'), inhFl = inh.querySelector('.zp-inhalt-flaeche'), inhK = inh.querySelector('[data-inhalt-auf]');
  function inhalt(auf) {
    inhListe.hidden = !auf; inhFl.hidden = !auf; inhK.setAttribute('aria-expanded', auf);
    if (auf) {
      inhListe.querySelectorAll('[data-inhalt]').forEach(function (b) {
        var st = b.getAttribute('data-inhalt'), m = /^a(\d+)$/.exec(st);
        b.classList.toggle('hier', st === cur || (st === 'realitaet' && cur === 'rc'));
        b.classList.toggle('fertig', !!(m && document.querySelector('.zp-uebersicht [data-zu="a' + m[1] + '"].fertig')));
        if (st === cur) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
      });
      var h = inhListe.querySelector('.hier'); h && h.scrollIntoView({ block: 'center' });
    }
  }
  inh.addEventListener('click', function (e) {
    if (e.target.closest('[data-inhalt-auf]')) { inhalt(inhListe.hidden); return; }
    if (e.target.closest('[data-inhalt-zu]')) { inhalt(false); return; }
    var z = e.target.closest('[data-inhalt]');
    if (z) { inhalt(false); geh(z.getAttribute('data-inhalt')); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !inhListe.hidden) { inhalt(false); inhK.focus(); } });

  // ---------- Klicks ----------
  document.addEventListener('click', function (e) {
    var n = e.target.closest('[data-zp-sn]');
    if (n) { var st = n.getAttribute('data-ziel-st'); if (st) geh(st); return; }
    if (e.target.closest('[data-zp-zur-uebersicht]')) { geh('lp-uebersicht'); return; }
    var aw = e.target.closest('[data-zp-ansicht]');
    if (aw) {
      ansicht = aw.getAttribute('data-zp-ansicht');
      try { localStorage.setItem('sf_zp_ansicht', ansicht); } catch (x) { /* egal */ }
      geh(ansicht === 'gesamt' ? 'lp-alle' : 'lp-uebersicht');
      return;
    }
    var lk = e.target.closest('[data-zp-letzter]');
    if (lk) { geh(lk.getAttribute('data-ziel-st')); return; }
  });
  // „Als erledigt markieren“ (Jay 21.12.): kurz den Haken zeigen, dann automatisch zur nächsten Seite
  document.addEventListener('click', function (e) {
    var h = e.target.closest('[data-erledigt]');
    if (!h) return;
    var id = h.getAttribute('data-erledigt');
    if (!/^(a\d+|s1|r\d)$/.test(id) || h.getAttribute('aria-pressed') !== 'true') return;
    if (cur === 'lp-alle') {
      var nn = /^a(\d+)$/.exec(id);
      if (nn && +nn[1] < N) setTimeout(function () { window.sfZielSprung && window.sfZielSprung('zp-a' + (+nn[1] + 1)); }, 650);
      return;
    }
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
