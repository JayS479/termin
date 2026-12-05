/*
 * Zentrale Einstellungen der Seite portal.sabo-finanzen.de
 * Neue Bereitstellung des Buchungstools = nur BUCHUNGSTOOL ändern.
 */
var SF = {
  // Buchungstool "Sabo Finanzen – beruflich" (Google Apps Script)
  BUCHUNGSTOOL: 'https://script.google.com/a/macros/koenigswege.com/s/AKfycbzvh3MKr4IZ522yXozyjEmViZobEhAd02vyzC5xHeCqNFCV-3k3wTcL8Iv3dO_J-exz/exec',
  // Wohin der Knopf "1-Stunde-Call anfragen" führt (Terminart im Buchungstool)
  CALL_ART: 'C',               // C = Businesspartner-Call (1 Std.), nur über ?art=C erreichbar
  // Partnerbereich für Führungskräfte (Apps-Script-Web-App, Google-Anmeldung). Leer = Login zeigt Hinweis.
  // Login-Schalter: false = Login-Knopf bleibt sichtbar, die Login-Seite zeigt nur "Demo-Version ansehen".
  // Google-Anmeldung und Registrierung sind dann aus (Code bleibt drin). Wieder einschalten: true.
  LOGIN_AN: false,
  PARTNERBEREICH: 'https://script.google.com/a/macros/koenigswege.com/s/AKfycbywYlXwXwx3zDaG5DVgzFw-r3oa4DiqDD_RA0YzUyh9n3gPiHMq0o-XSR1kzNmaMG7m-g/exec',
  // Muster-Partnerbereich (nur Justin, zum Testen). Wird über portal.sabo-finanzen.de/muster/ benutzt.
  PARTNERBEREICH_MUSTER: 'https://script.google.com/a/macros/koenigswege.com/s/AKfycbxv6HJ2bGX-lTO9Ijscr7jLiwpB4k5vA1_j9diq4HPVk_tUzgwOgNKKfxOxQkBDap4_lg/exec',
  TELEFON: '0160 7942633',
  MAIL: 'justin.sabo@koenigswege.com',
  // Rechtliches liegt auf der Hauptwebsite (Strato) und gilt auch für dieses Portal
  IMPRESSUM: 'https://sabo-finanzen.de/impressum/',
  DATENSCHUTZ: 'https://sabo-finanzen.de/datenschutzerklarung/',
};

/*
 * Muster-Portal: portal.sabo-finanzen.de/muster/ schaltet in DIESEM Browser-Tab den Login wieder an
 * (wie vor der Sperre, mit Google-Anmeldung und Registrierung) und führt in den Muster-Partnerbereich.
 * Gelbes Band oben, „Muster beenden“ schaltet zurück. Andere Besucher sehen davon nichts.
 */
(function () {
  try { if (sessionStorage.getItem('sf_system') !== 'muster') return; } catch (e) { return; }
  SF.SYSTEM = 'muster';
  SF.LOGIN_AN = true;
  SF.PARTNERBEREICH = SF.PARTNERBEREICH_MUSTER;   // nie ins Aktiv: leer = Hinweis "Gleich verfügbar"
  document.addEventListener('DOMContentLoaded', function () {
    var b = document.createElement('div');
    b.style.cssText = 'position:sticky;top:0;z-index:9999;background:#f5c518;color:#1a1a1a;font:700 13px/1.3 sans-serif;text-align:center;padding:7px 12px';
    b.innerHTML = 'MUSTER-Portal · Login an, führt in den Muster-Partnerbereich · <a href="#" style="color:inherit">Muster beenden</a>';
    b.querySelector('a').addEventListener('click', function (ev) { ev.preventDefault(); try { sessionStorage.removeItem('sf_system'); } catch (e) { /* egal */ } location.reload(); });
    document.body.insertBefore(b, document.body.firstChild);
  });
})();
