/*
 * Buchungstool im Portal: Rahmen wächst mit dem Inhalt, die Portalseite scrollt selbst.
 *
 * Warum: Auf manchen Handys (vor allem iPhone/Safari und Browser in WhatsApp & Co.) friert das
 * Scrollen IN einem Rahmen ein, sobald die Tastatur auf- und zugeht. Dann springt die Seite nach oben
 * und man kommt nicht mehr zum Buchen-Knopf. Lösung: Das Buchungstool meldet seine Höhe
 * ({ sfHoehe }), der Rahmen wird genauso hoch, und es gibt nur noch EINE Scrollfläche (die Portalseite).
 *
 * Nachrichten vom Buchungstool:  { sfHoehe: px }  { sfScroll: px ab Oberkante des Buchungstools }
 * Nachricht an das Buchungstool: { sfSicht: { oben, hoehe } } = sichtbarer Ausschnitt (für den klebenden Buchen-Knopf)
 *
 * Meldet sich das Buchungstool nicht (ältere Version), bleibt alles wie bisher (Rahmen im Vollbild).
 * Einbinden: <script src="/buchungsrahmen.js" data-rahmen="ID-des-iframes"></script>
 */
(function () {
  var skript = document.currentScript;
  var rahmen = document.getElementById(skript.getAttribute('data-rahmen'));
  if (!rahmen) return;
  var GOOGLE = /^https:\/\/[a-z0-9-]+\.googleusercontent\.com$|^https:\/\/script\.google\.com$/;
  var quelle = null, herkunft = '*', groesste = {}, wartet = false;

  // Höchste Fensterhöhe je Breite merken: Geht die Tastatur auf, bleibt der Buchen-Knopf trotzdem
  // unten an der Seite (Jays Wunsch) und rutscht nicht über die Tastatur.
  function sichtHoehe() {
    var w = window.innerWidth, h = window.innerHeight;
    if (!groesste[w] || h > groesste[w]) groesste[w] = h;
    return groesste[w];
  }

  function sichtSenden() {
    wartet = false;
    if (!quelle) return;
    var r = rahmen.getBoundingClientRect();
    try { quelle.postMessage({ sfSicht: { oben: Math.round(-r.top), hoehe: sichtHoehe() } }, herkunft); } catch (x) { /* egal */ }
  }
  function bald() { if (!wartet) { wartet = true; requestAnimationFrame(sichtSenden); } }

  // Klebende Kopfzeile des Portals abziehen. Auf dem Handy blendet sie sich beim Runterscrollen aus (seite.js).
  function kopfHoehe(nachUnten) {
    var k = document.getElementById('kopf');
    if (!k || !k.offsetHeight) return 0;
    var pos = getComputedStyle(k).position;
    if (pos !== 'sticky' && pos !== 'fixed') return 0;
    if (nachUnten && window.matchMedia('(max-width: 760px)').matches) return 0;
    return k.offsetHeight;
  }

  window.addEventListener('message', function (e) {
    if (!GOOGLE.test(e.origin) || !e.data || typeof e.data !== 'object') return;
    if (typeof e.data.sfHoehe === 'number' && e.data.sfHoehe > 50) {
      quelle = e.source; herkunft = e.origin;
      document.documentElement.classList.add('rahmen-hoehe');
      rahmen.style.setProperty('height', Math.ceil(e.data.sfHoehe) + 'px', 'important');
      bald();
    }
    if (typeof e.data.sfScroll === 'number' && quelle) {
      var oben = rahmen.getBoundingClientRect().top + window.scrollY;
      var roh = oben + e.data.sfScroll;
      var ziel = Math.max(0, roh - kopfHoehe(roh > window.scrollY));
      // Nach oben nur, wenn man unterhalb des Ziels ist (z. B. neuer Schritt); nach unten immer.
      if (e.data.nurHoch && window.scrollY <= ziel) return;
      window.scrollTo({ top: ziel, behavior: e.data.sofort ? 'auto' : 'smooth' });
    }
  });
  window.addEventListener('scroll', bald, { passive: true });
  window.addEventListener('resize', bald);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', bald);
})();
