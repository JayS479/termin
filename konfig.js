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
  // Live seit 08.12. an (Jay): „Mit Google anmelden“ führt nach /partnerbereich/. Dort prüft die Google-Web-App selbst, wer angemeldet ist.
  LOGIN_AN: true,
  PARTNERBEREICH: '/partnerbereich/',
  // Echte Adresse des Live-Partnerbereichs (Apps-Script-Projekt „Partnerbereich“). Wird nur in /partnerbereich/ eingebettet.
  PARTNERBEREICH_AKTIV: 'https://script.google.com/a/macros/koenigswege.com/s/AKfycbywYlXwXwx3zDaG5DVgzFw-r3oa4DiqDD_RA0YzUyh9n3gPiHMq0o-XSR1kzNmaMG7m-g/exec',
  // Muster-Partnerbereich (nur Justin, zum Testen). Wird über portal.sabo-finanzen.de/muster/ benutzt.
  PARTNERBEREICH_MUSTER: 'https://script.google.com/a/macros/koenigswege.com/s/AKfycbxv6HJ2bGX-lTO9Ijscr7jLiwpB4k5vA1_j9diq4HPVk_tUzgwOgNKKfxOxQkBDap4_lg/exec',
  // Demo-Partnerbereich (Klon des Musters, zum Vorführen und Testen). Wird über portal.sabo-finanzen.de/demo/ benutzt.
  PARTNERBEREICH_DEMO: 'https://script.google.com/a/macros/koenigswege.com/s/AKfycbxiEQKbcgjI0mnNpGZTUqyABznykodGoTjdXpU8ZXIsN4Bsf5iXCFyG6GB8ShYE35hp/exec',
  // Steuerzentrale und „Meine Systeme“ (Google-Web-Apps, Zugriff nur Justin) unter sauberen Adressen:
  // /admin/, /admin/portal/, /admin/kalender/, /admin/schwaerzen/, /systeme/ zeigen diese Web-Apps im Vollbild.
  // Neue Bereitstellung mit neuer Adresse = nur hier ändern.
  STEUERZENTRALE: {
    mail: 'https://script.google.com/a/macros/koenigswege.com/s/AKfycby4vE8xWOgoqGylrAzzjL_QPPupmat9PYUWJw4Uxs4SYg_9vdKDz5vNPrwd__PgvU8bCw/exec',
    portal: 'https://script.google.com/a/macros/koenigswege.com/s/AKfycbzvh3MKr4IZ522yXozyjEmViZobEhAd02vyzC5xHeCqNFCV-3k3wTcL8Iv3dO_J-exz/exec?admin=1',
    kalender: 'https://script.google.com/a/macros/koenigswege.com/s/AKfycbzRn9D9dm2UdNMt8VR3NBKI5swdJaEYRiEWxCjlMQ6UjC9t6UOjuR4_6z4UBgRTl_tn/exec',
    schwaerzen: 'https://script.google.com/a/macros/koenigswege.com/s/AKfycby4vE8xWOgoqGylrAzzjL_QPPupmat9PYUWJw4Uxs4SYg_9vdKDz5vNPrwd__PgvU8bCw/exec?schwaerzen=1',
    // Steuerzentrale der Fragebögen (Zahnzusatz, Kfz): Mail-Texte an dich. Gleiche Web-App wie ZAHNFRAGEBOGEN, mit ?admin=1.
    frageboegen: 'https://script.google.com/a/macros/koenigswege.com/s/AKfycbxZ512BCxmbe7QQJqTNs5Di4_r_NfBm5tiHxb8w3wUsloCDWvpyur6Iv3tyxsiDSb21/exec?admin=1',
    // Steuerzentrale des Muster-Partnerbereichs (/admin/muster/). Der Muster-Partnerbereich selbst: /muster/partnerbereich/
    muster: 'https://script.google.com/a/macros/koenigswege.com/s/AKfycbxv6HJ2bGX-lTO9Ijscr7jLiwpB4k5vA1_j9diq4HPVk_tUzgwOgNKKfxOxQkBDap4_lg/exec?admin=1',
    // Steuerzentrale des Demo-Partnerbereichs (/admin/demo/). Leer, bis die Demo bereitgestellt ist.
    demo: 'https://script.google.com/a/macros/koenigswege.com/s/AKfycbxiEQKbcgjI0mnNpGZTUqyABznykodGoTjdXpU8ZXIsN4Bsf5iXCFyG6GB8ShYE35hp/exec?admin=1'
  },
  // Partner-Steuerzentrale (eine Web-App für alle Partner, läuft im Konto des Partners): /zentrale/
  // Projekt „Partner-Steuerzentrale“ (Script-ID 1Rk6nBBLrn0USnYuBMnCGJwTl8pexEIMvwaJawJvtmFk_wVGC_zJEeQ5H), Version 1.
  PARTNER_ZENTRALE: 'https://script.google.com/a/macros/koenigswege.com/s/AKfycbwp0TnmXqV3aQKrJfbGFx5aCN3uFcdgdhx9yZjLNyNvpIHwSs_RbsktYbh46h7xAFoT/exec',
  SYSTEME: 'https://script.google.com/a/macros/koenigswege.com/s/AKfycbwrgOyonTxeaEQyeW2zLhEV3H16pAdMF4CP1l7TOuT7FW03-Rvth1ruWBG5C9b6TQkUdA/exec',
  // Zahnzusatz-Fragebogen (/kunden/zahnzusatz/): Web-App „Zahnfragebogen“ (Apps Script, Ausführen als Justin, Zugriff „Jeder“).
  // Macht aus den Antworten ein PDF und mailt es an Justin. Leer = Seite läuft im Testbetrieb und sendet nichts.
  ZAHNFRAGEBOGEN: 'https://script.google.com/macros/s/AKfycbxZ512BCxmbe7QQJqTNs5Di4_r_NfBm5tiHxb8w3wUsloCDWvpyur6Iv3tyxsiDSb21/exec',
  // Kfz-Wechsel-Fragebogen (/kunden/kfz/): dieselbe Web-App wie der Zahnzusatz-Fragebogen („Zahnfragebogen“, nimmt art 'kfz' an).
  // Macht aus den Antworten ein PDF und mailt es mit den hochgeladenen Unterlagen an Justin. Leer = Seite läuft im Testbetrieb und sendet nichts.
  KFZFRAGEBOGEN: 'https://script.google.com/macros/s/AKfycbxZ512BCxmbe7QQJqTNs5Di4_r_NfBm5tiHxb8w3wUsloCDWvpyur6Iv3tyxsiDSb21/exec',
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
  // Demo (portal…/demo/) läuft genauso, nur mit blauem Band und dem Demo-Partnerbereich.
  var sys; try { sys = sessionStorage.getItem('sf_system'); } catch (e) { return; }
  if (sys !== 'muster' && sys !== 'demo') return;
  if (document.documentElement.hasAttribute('data-rahmen')) return;   // /admin/, /systeme/: kein Muster-Band
  var demo = sys === 'demo';
  SF.SYSTEM = sys;
  SF.LOGIN_AN = true;
  SF.PARTNERBEREICH = '/' + sys + '/partnerbereich/';   // Muster-/Demo-Partnerbereich unter sauberer Adresse (nie ins Aktiv)
  document.addEventListener('DOMContentLoaded', function () {
    var b = document.createElement('div');
    b.style.cssText = 'position:sticky;top:0;z-index:9999;background:' + (demo ? '#2f6fde;color:#fff' : '#f5c518;color:#1a1a1a') + ';font:700 13px/1.3 sans-serif;text-align:center;padding:7px 12px';
    b.innerHTML = demo
      ? 'DEMO-Portal · zum Vorführen und Testen, nichts wird echt gebucht · <a href="#" style="color:inherit">Demo beenden</a>'
      : 'MUSTER-Portal · Login an, führt in den Muster-Partnerbereich · <a href="#" style="color:inherit">Muster beenden</a>';
    b.querySelector('a').addEventListener('click', function (ev) { ev.preventDefault(); try { sessionStorage.removeItem('sf_system'); } catch (e) { /* egal */ } location.reload(); });
    document.body.insertBefore(b, document.body.firstChild);

    // Im Muster wird nichts echt gebucht: Buchungstool/Partnerportal nur ansehen (Klicks gesperrt).
    var tool = document.getElementById('tool') || (document.documentElement.className.indexOf('einbettung') !== -1 && document.getElementById('einbettung'));
    if (!tool) return;
    var st = document.createElement('style');
    st.textContent = '#muster-sperre{position:absolute;inset:0;z-index:50;cursor:not-allowed;background:rgba(246,244,239,.08)}' +
      '.einbettung body > #muster-sperre{display:block !important;position:fixed}' +
      '#muster-sperre div{position:absolute;left:50%;bottom:24px;transform:translateX(-50%);max-width:min(560px,calc(100% - 32px));background:#1a1a1a;color:#fff;' +
      'font:500 14px/1.45 sans-serif;padding:14px 18px;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.25);text-align:center}' +
      '#muster-sperre b{color:#f5c518}';
    document.head.appendChild(st);
    var s = document.createElement('div'); s.id = 'muster-sperre';
    s.innerHTML = '<div><b>' + (demo ? 'DEMO' : 'MUSTER') + '</b> · So sieht ' + (tool.id === 'tool' && /partner/.test(location.pathname) ? 'das Partnerportal' : 'die Terminbuchung') +
      ' aus. Im ' + (demo ? 'Demo-System' : 'Muster') + ' ist nichts klickbar und nichts wird gebucht.</div>';
    if (tool.id === 'tool') tool.parentNode.appendChild(s); else document.body.appendChild(s);
  });
})();

/*
 * Stift-Änderungen (Muster → Demo → Live): lädt vor dem Anzeigen die Änderungen des Systems
 * (/inhalte/live.js, muster.js oder demo.js) und wendet sie an. In Muster und Demo kommt der Stift dazu.
 * SF.BEARBEITEN = Adresse des Dienstes „Bearbeiten“ (Apps Script, nur Justin). Leer = Stift im Testmodus.
 */
SF.BEARBEITEN = 'https://script.google.com/a/macros/koenigswege.com/s/AKfycbxJc1JE_4keMIZF7-9F6KNSHHYApRlZvisW33-0Oh80_O_441pzw-mBbPnoGUhjFo8A/exec';
(function () {
  if (document.documentElement.hasAttribute('data-rahmen') || document.readyState !== 'loading') return;
  var sys = SF.SYSTEM || 'live';
  var v = '?v=5', frisch = '?t=' + Math.floor(Date.now() / 60000);   // Änderungen höchstens 1 Min. aus dem Zwischenspeicher
  document.write('<script src="/inhalte/abschnitte.js' + frisch + '"><\/script>' +
    '<script src="/inhalte/' + sys + '.js' + frisch + '"><\/script><script src="/inhalte/anwenden.js' + v + '"><\/script>' +
    (sys === 'muster' || sys === 'demo' ? '<script src="/bearbeiten/bearbeiten.js' + v + '"><\/script>' : ''));
})();
