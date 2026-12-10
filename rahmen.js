/*
 * Zeigt eine Google-Web-App im Vollbild unter einer sauberen Adresse (z. B. portal.sabo-finanzen.de/admin/).
 * Ziel steht in konfig.js. Parameter der Adresse (?…) werden durchgereicht.
 * Lädt die Web-App nicht (z. B. Safari blockiert die Google-Anmeldung im Rahmen),
 * erscheint unten rechts „Direkt öffnen“.
 */
(function () {
  var skript = document.currentScript;
  var ziel = skript.getAttribute('data-ziel').split('.').reduce(function (o, k) { return o && o[k]; }, window);
  var app = document.getElementById('app');
  if (!ziel) { document.body.textContent = 'Adresse fehlt in konfig.js.'; return; }
  var such = location.search.replace(/^\?/, '');
  var url = ziel + (such ? (ziel.indexOf('?') === -1 ? '?' : '&') + such : '');
  app.src = url;
  // Notausgang: Die Web-App meldet sich per postMessage ("sf-geladen"), sonst nach 20 Sek. Link einblenden.
  var a = document.createElement('a');
  a.id = 'notweg'; a.href = url; a.target = '_top'; a.textContent = 'Lädt nicht? Direkt öffnen ↗';
  document.body.appendChild(a);
  var geladen = false;
  window.addEventListener('message', function (e) {
    if (/^https:\/\/[a-z0-9-]+\.googleusercontent\.com$|^https:\/\/script\.google\.com$/.test(e.origin) && e.data === 'sf-geladen') {
      geladen = true; a.classList.remove('zeigen');
      // Zuordnung Google-Adresse → saubere Adresse zurückschicken, damit Reiter-Links im Portal bleiben.
      try { e.source.postMessage({ sfZiele: zuordnung() }, e.origin); } catch (x) { /* egal */ }
    }
    // Weiterleiten auf eine Portal-Seite (z. B. nach der Google-Prüfung für den Call in die Buchung). Nur eigene Adressen.
    if (/^https:\/\/[a-z0-9-]+\.googleusercontent\.com$|^https:\/\/script\.google\.com$/.test(e.origin) && e.data && typeof e.data.sfWeiter === 'string' &&
        e.data.sfWeiter.indexOf(location.origin + '/') === 0) location.href = e.data.sfWeiter;
  });
  function zuordnung() {
    var z = {}, S = SF.STEUERZENTRALE || {};
    var pfade = { mail: '/admin/', portal: '/admin/portal/', kalender: '/admin/kalender/', schwaerzen: '/admin/schwaerzen/', muster: '/admin/muster/', demo: '/admin/demo/' };
    Object.keys(pfade).forEach(function (k) { if (S[k]) z[new URL(S[k]).href] = pfade[k]; });
    if (SF.PARTNERBEREICH_AKTIV) z[new URL(SF.PARTNERBEREICH_AKTIV).href] = '/partnerbereich/';
    if (SF.PARTNERBEREICH_MUSTER) z[new URL(SF.PARTNERBEREICH_MUSTER).href] = '/muster/partnerbereich/';
    if (SF.PARTNERBEREICH_DEMO) z[new URL(SF.PARTNERBEREICH_DEMO).href] = '/demo/partnerbereich/';
    if (SF.SYSTEME) z[new URL(SF.SYSTEME).href] = '/systeme/';
    if (SF.PARTNER_ZENTRALE) z[new URL(SF.PARTNER_ZENTRALE).href] = '/zentrale/';
    return z;
  }
  setTimeout(function () { if (!geladen) a.classList.add('zeigen'); }, 20000);
  // data-anmelden: Seiten mit Google-Anmeldung (Partnerbereich). Google zeigt seine Anmelde-/Kontoauswahl-Seite
  // nie im Rahmen (X-Frame-Options DENY) → leere Seite. Meldet sich die Web-App kurz nach dem Laden nicht,
  // öffnen wir sie direkt (ganzes Fenster), dort klappt die Anmeldung. Danach läuft es wieder im Rahmen.
  if (skript.hasAttribute('data-anmelden')) {
    var weiter = function () { if (!geladen) location.replace(url); };
    app.addEventListener('load', function () { setTimeout(weiter, 4000); });
    setTimeout(weiter, 15000);
  }
})();
