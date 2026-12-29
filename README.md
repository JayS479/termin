# portal.sabo-finanzen.de

Das Repo heißt aus historischen Gründen „termin“. Die alte Adresse termin.sabo-finanzen.de gibt es nicht mehr.

**Öffentliches Repo:** keine Kunden- oder internen Daten hier ablegen. Die Apps-Script-Projekte liegen im privaten Repo saboFinanzen.

**Grundregel:** `main` = live (GitHub Pages veröffentlicht `main` direkt). Änderungen als eigener Branch ab `main` und Pull Request.

Portalseite von Sabo Finanzen (statisch, GitHub Pages).

| Adresse | Inhalt |
|---|---|
| `/` | Startseite mit den Wegen Termin buchen, Partner, Businesspartner (Menü: Start, Termin buchen, Kunden, Partner, Businesspartner) |
| `/buchen/` | Buchungstool (Google Apps Script) eingebettet, Parameter wie `?art=B1` werden durchgereicht |
| `/kunden/` | Für Kunden: Übersicht der Kunden-Themen (zurzeit Krankenkasse) |
| `/kunden/krankenkasse/#allgemein` / `#hek` | Krankenkasse wechseln: allgemeiner Vergleich (Bonusrechner) oder HEK mit Schritt-Anleitung und Flyern als PDF |
| `/partner/` | Partnerportal des Buchungstools (`?portal=1`): eintragen, persönlichen Link erhalten |
| `/businesspartner/#beratung` | Exposé Beratung |
| `/businesspartner/#partnerentwicklung` | Exposé Partnerentwicklung (Führung, Einarbeitung & Mentoring) |
| `/businesspartner/#automatisierung` | Exposé Automatisierung (Bausteine, Planung, Pricing) |
| `/login/` | Login: zurzeit gesperrt (`LOGIN_AN: false` in `konfig.js`), zeigt nur „Demo-Version ansehen“ |
| `/bereich/` | Demo: Bereich für Businesspartner mit Beispieldaten (Beratung, Partnerentwicklung, Automatisierung) |
| `/muster/` | Muster-Portal zum Testen: Login an, führt in den Muster-Partnerbereich (nur für Jay) |
| `/admin/` | Steuerzentrale (nur Justin): Mail-Automatik-Admin im Vollbild; `/admin/portal/`, `/admin/kalender/`, `/admin/schwaerzen/` für die anderen Reiter, `/admin/sofort/` für den Knopf „Sofort bearbeiten“ in der Notizen-Mail. Ziele in `konfig.js` (`STEUERZENTRALE`) |
| `/systeme/` | „Meine Systeme“ (nur Justin) im Vollbild. Ziel in `konfig.js` (`SYSTEME`) |
| `/franksaufgabe/` | Schritt-für-Schritt-Seite mit den Reitern „Aufgabe“ und „Zielplanung“ (noindex, nirgends verlinkt). Texte: `franksaufgabe/inhalte.js`, Aussehen und Logik: `aufgaben/` |
| `/dongary-2026-ki-nutzung/` | KI-Wegweiser: KI-Einstieg Schritt für Schritt (noindex, nirgends verlinkt). Texte: `inhalte.js` und `infos.js` im Ordner |
| `/justinsaufgabendemo/` | Demo: Aufgaben als kleines Spiel mit Leveln (noindex, nirgends verlinkt). Aufgaben: `justinsaufgabendemo/inhalte.js` |

**Wichtig:** Ruft jemand `/` mit Parametern auf (`?p=…`, `?t=…`, `?art=…`, `?portal=1` …), zeigt die Seite wie früher nur das Buchungstool im Vollbild und reicht den kompletten Query-String durch. Alle Links aus Mails und alle Partner-Links funktionieren deshalb unverändert.

„1-Stunde-Call anfragen“ führt auf /buchen/?art=C (Businesspartner-Call). Neue Google-Bereitstellung oder anderer Call-Typ: nur `konfig.js` ändern.
