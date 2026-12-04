# termin.sabo-finanzen.de

Portalseite von Sabo Finanzen (statisch, GitHub Pages).

| Adresse | Inhalt |
|---|---|
| `/` | Startseite mit den Wegen Termin buchen, Partner, Businesspartner |
| `/buchen/` | Buchungstool (Google Apps Script) eingebettet, Parameter wie `?art=B1` werden durchgereicht |
| `/partner/` | Partnerportal des Buchungstools (`?portal=1`): eintragen, persönlichen Link erhalten |
| `/businesspartner/#beratung` | Exposé Beratung |
| `/businesspartner/#partnerentwicklung` | Exposé Partnerentwicklung (Führung, Einarbeitung & Mentoring) |
| `/businesspartner/#automatisierung` | Exposé Automatisierung (Bausteine, Planung, Pricing) |
| `/login/` | Login (Vorschau): Anmelden / Registrieren, Demo-Zugang |
| `/bereich/` | Bereich für Businesspartner mit Beispieldaten (Beratung, Partnerentwicklung, Automatisierung) |

**Wichtig:** Ruft jemand `/` mit Parametern auf (`?p=…`, `?t=…`, `?art=…`, `?portal=1` …), zeigt die Seite wie früher nur das Buchungstool im Vollbild und reicht den kompletten Query-String durch. Alle Links aus Mails und alle Partner-Links funktionieren deshalb unverändert.

„1-Stunde-Call anfragen“ führt auf /buchen/?art=C (Businesspartner-Call). Neue Google-Bereitstellung oder anderer Call-Typ: nur `konfig.js` ändern.
