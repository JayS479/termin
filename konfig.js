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
  TELEFON: '0160 7942633',
  MAIL: 'justin.sabo@koenigswege.com',
  // Rechtliches liegt auf der Hauptwebsite (Strato) und gilt auch für dieses Portal
  IMPRESSUM: 'https://sabo-finanzen.de/impressum/',
  DATENSCHUTZ: 'https://sabo-finanzen.de/datenschutzerklarung/',
};
