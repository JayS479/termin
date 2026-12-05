# portal.sabo-finanzen.de

Das Repo heißt aus historischen Gründen „termin“. Die alte Adresse termin.sabo-finanzen.de gibt es nicht mehr.

**Öffentliches Repo:** keine Kunden- oder internen Daten hier ablegen. Die Apps-Script-Projekte liegen im privaten Repo saboFinanzen.

**Grundregel:** `main` = live (GitHub Pages veröffentlicht `main` direkt). Änderungen als eigener Branch ab `main` und Pull Request.

Portalseite von Sabo Finanzen (statisch, GitHub Pages).

| Adresse | Inhalt |
|---|---|
| `/` | Startseite mit den Wegen Termin buchen, Partner, Businesspartner |
| `/buchen/` | Buchungstool (Google Apps Script) eingebettet, Parameter wie `?art=B1` werden durchgereicht |
| `/partner/` | Partnerportal des Buchungstools (`?portal=1`): eintragen, persönlichen Link erhalten |
| `/businesspartner/#beratung` | Exposé Beratung |
| `/businesspartner/#partnerentwicklung` | Exposé Partnerentwicklung (Führung, Einarbeitung & Mentoring) |
| `/businesspartner/#automatisierung` | Exposé Automatisierung (Bausteine, Planung, Pricing) |
| `/login/` | Login: zurzeit gesperrt (`LOGIN_AN: false` in `konfig.js`), zeigt nur „Demo-Version ansehen“ |
| `/bereich/` | Demo: Bereich für Businesspartner mit Beispieldaten (Beratung, Partnerentwicklung, Automatisierung) |
| `/muster/` | Muster-Portal zum Testen: Login an, führt in den Muster-Partnerbereich (nur für Jay) |

**Wichtig:** Ruft jemand `/` mit Parametern auf (`?p=…`, `?t=…`, `?art=…`, `?portal=1` …), zeigt die Seite wie früher nur das Buchungstool im Vollbild und reicht den kompletten Query-String durch. Alle Links aus Mails und alle Partner-Links funktionieren deshalb unverändert.

„1-Stunde-Call anfragen“ führt auf /buchen/?art=C (Businesspartner-Call). Neue Google-Bereitstellung oder anderer Call-Typ: nur `konfig.js` ändern.
