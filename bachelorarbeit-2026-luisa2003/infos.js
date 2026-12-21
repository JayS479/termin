/* Info-Knöpfe: ausführliche Schritt-für-Schritt-Anleitungen („wie bei einem Produkttest“).
   Schlüssel = Titel des Eintrags (Einrichtung, KI-Abo), "latex-online-0…7" oder "st-<id>" für Stationen.
   s = Schritte, tipp = Wenn's hakt. Menünamen können je nach Sprache Deutsch oder Englisch sein, daher oft beide. */
const INFOS = {
  /* ---------- KI einrichten ---------- */
  "Kostenloses KI-Konto anlegen": { s: [
    "Öffne im Browser claude.ai.",
    "Klicke auf „Mit Google fortfahren“ (Continue with Google) und wähle dein Google-Konto. Oder gib deine E-Mail ein und klicke den Link in der Mail, die Claude dir schickt.",
    "Beantworte die kurzen Fragen (Name, Alter bestätigen). Fertig, du siehst ein leeres Eingabefeld.",
    "Optional, aber bequemer: claude.ai/download öffnen, App für Mac oder Windows herunterladen, installieren und mit demselben Konto anmelden.",
    "Test: Schreib „Hallo“ ins Feld und drück Enter. Kommt eine Antwort, klappt alles."
  ], tipp: "Ist das Tageslimit erreicht, zeigt Claude eine Uhrzeit, ab wann es weitergeht. Solange kannst du chatgpt.com nutzen und dieselben Prompts dort einfügen." },
  "Claude Pro abschließen": { s: [
    "claude.ai öffnen und anmelden (oder Konto anlegen wie oben).",
    "Links unten auf deinen Namen bzw. dein Profilbild klicken.",
    "„Upgrade“ bzw. „Plan upgraden“ wählen.",
    "Pro auswählen, „Monatlich“ lassen (nicht jährlich).",
    "Zahlungsdaten eingeben und bestätigen. Das machst du selbst, gib sie nie in einen Chat ein.",
    "Danach steht links unten „Pro“. Fertig."
  ], tipp: "Preis steht vor dem Bezahlen an der Kasse. Gleich danach die Kündigungs-Erinnerung eintragen (Punkt „Kündigen nicht vergessen“)." },
  "Claude Max abschließen": { s: [
    "claude.ai öffnen und anmelden.",
    "Links unten auf deinen Namen klicken → „Upgrade“.",
    "Max (5×) auswählen, monatlich.",
    "Zahlungsdaten selbst eingeben und bestätigen.",
    "Danach steht links unten „Max“."
  ], tipp: "Erst mit Pro starten. Upgraden kannst du jederzeit, wenn das Limit dich wirklich bremst." },
  "Claude-Desktop-App installieren": { s: [
    "Im Browser claude.ai/download öffnen.",
    "Mac: „Download for Mac“ → die .dmg-Datei öffnen → Claude-Symbol in den Ordner „Programme“ ziehen. Windows: „Download for Windows“ → die Datei öffnen → Installation durchlaufen lassen.",
    "Claude starten (Mac: Programme → Claude, Windows: Startmenü → Claude).",
    "„Anmelden“ klicken, der Browser öffnet sich, mit demselben Konto bestätigen.",
    "Zurück in der App: Links siehst du deine Chats und „Projekte“. Ab jetzt arbeitest du hier."
  ], tipp: "Mac meldet „App aus dem Internet“? Auf „Öffnen“ klicken. Ohne App geht alles auch im Browser auf claude.ai." },
  "Optional: Skills integrieren": { s: [
    "Hier den Knopf „Skill-Prompt kopieren“ drücken.",
    "In Claude einen neuen Chat öffnen (nicht im Projekt nötig, Skills gelten für alle Projekte).",
    "Mit Strg + V (Mac: Cmd + V) einfügen und Enter drücken.",
    "Claude erklärt kurz, was es tut, und fragt „Soll ich loslegen?“. Schreib „go“.",
    "Claude prüft jeden Skill mit dem Sicherheits-Scanner und zeigt dir am Ende eine Tabelle. Steht dort „eingerichtet: ja“, bist du fertig.",
    "Gibt Claude dir ZIP-Dateien zum Herunterladen: links unten auf deinen Namen → „Einstellungen“ → „Fähigkeiten“ (Capabilities) → bei Skills „Hochladen“ → ZIP auswählen → Schalter an. Für jede ZIP-Datei einmal.",
    "Hier abhaken."
  ], tipp: "Willst du keine Skills, lass den Schritt einfach weg. Alles auf der Seite funktioniert auch ohne." },
  "Kündigen nicht vergessen": { s: [
    "Jetzt gleich im Handy-Kalender einen Termin ca. 5 Wochen vor der Abgabe anlegen: „Claude kündigen“.",
    "An dem Tag: Claude öffnen → links unten auf deinen Namen → „Einstellungen“ (Settings).",
    "„Abrechnung“ (Billing) öffnen.",
    "„Abo kündigen“ (Cancel) klicken und bestätigen.",
    "Das Abo läuft bis zum Ende des bezahlten Monats weiter. Es wird nur nicht mehr verlängert."
  ] },

  /* ---------- LaTeX online (Overleaf) ---------- */
  "latex-online-0": { t: "Overleaf-Konto anlegen", s: [
    "Im Browser overleaf.com öffnen.",
    "Oben rechts „Register“ klicken.",
    "Hast du eine Hochschul-Mail: Schau, ob es „Log in through your institution“ gibt, und such deine Hochschule. Wenn ja, damit anmelden.",
    "Keine Hochschul-Mail oder Login klappt nicht: „Sign in with Google“ wählen und dein privates Google-Konto nehmen.",
    "Bestätigungs-Mail öffnen und den Link klicken (falls eine kommt).",
    "Du landest bei „Projects“. Fertig, die kostenlose Version reicht."
  ] },
  "latex-online-1": { t: "Vorlage herunterladen", s: [
    "Hier auf der Seite beim Schritt 2 auf den Knopf „Download“ klicken.",
    "Die Datei BA-Vorlage-LaTeX.zip landet in deinem Ordner „Downloads“.",
    "NICHT doppelklicken oder entpacken. Overleaf braucht die ZIP-Datei genau so."
  ], tipp: "Der Mac hat sie automatisch entpackt? Dann im Download-Ordner Rechtsklick auf den Ordner → „Komprimieren“. Daraus wird wieder eine ZIP-Datei." },
  "latex-online-2": { t: "Vorlage in Overleaf hochladen", s: [
    "In Overleaf oben links auf den grünen Knopf „New Project“ klicken.",
    "„Upload Project“ wählen.",
    "„Select a .zip file“ klicken → im Ordner Downloads BA-Vorlage-LaTeX.zip auswählen → „Öffnen“.",
    "Kurz warten. Overleaf öffnet das Projekt: links die Dateiliste, in der Mitte der Text, rechts das PDF.",
    "Oben links auf den Projektnamen klicken und ihn in „Bachelorarbeit“ umbenennen."
  ] },
  "latex-online-3": { t: "Compiler einstellen", s: [
    "Im Projekt oben links auf „Menu“ klicken.",
    "Unter „Settings“ bei „Compiler“ auf das Feld klicken und „LuaLaTeX“ wählen.",
    "Bei „Main document“ muss „main.tex“ stehen. Wenn nicht, auswählen.",
    "Menü mit dem X oder einem Klick daneben schließen. Wird automatisch gespeichert."
  ], tipp: "Ohne LuaLaTeX kommen Fehler zur Schrift. Dann diesen Schritt nochmal prüfen." },
  "latex-online-4": { t: "Logo hochladen", s: [
    "Auf der Website deiner Hochschule das Logo suchen und speichern (Rechtsklick → „Bild speichern unter“), am besten als PNG.",
    "Die Datei auf deinem Laptop in logo_uni.png umbenennen.",
    "In Overleaf links in der Dateiliste auf den Ordner „bilder“ klicken.",
    "Oben über der Dateiliste das Upload-Symbol (Pfeil nach oben) klicken → Datei auswählen.",
    "Fragt Overleaf, ob eine Datei ersetzt werden soll: „Overwrite“."
  ], tipp: "Heißt die Datei anders, Rechtsklick in Overleaf → „Rename“ → logo_uni.png." },
  "latex-online-5": { t: "Deine Daten eintragen", s: [
    "Links in der Dateiliste einstellungen.tex anklicken.",
    "Jede Stelle in [ECKIGEN KLAMMERN] ersetzen, auch die Klammern selbst. Beispiel: [DEIN NAME] wird Luisa Muster.",
    "Titel, Hochschule, Studiengang, Matrikelnummer, Erst- und Zweitgutachter:in und Abgabedatum eintragen.",
    "Bequemer: Prompt „Einstellungen ausfüllen“ kopieren, in Claude einfügen, deine Angaben dazuschreiben. Claude gibt dir die fertige Datei, die du in Overleaf komplett ersetzt (Strg + A, dann Strg + V)."
  ] },
  "latex-online-6": { t: "PDF erzeugen und prüfen", s: [
    "Oben über dem PDF auf den grünen Knopf „Recompile“ klicken.",
    "Rechts erscheint dein PDF. Durchblättern: Deckblatt, Inhaltsverzeichnis, Beispielkapitel.",
    "Prüfen: Logo oben? Name, Titel, Datum richtig?",
    "Rote Zahl neben „Recompile“? Darauf klicken, Fehlermeldung kopieren und den Prompt „LaTeX-Fehler“ nutzen."
  ] },
  "latex-online-7": { t: "Formvorgaben abgleichen", s: [
    "Auf der Seite deiner Hochschule oder im Moodle/Studiportal nach „Merkblatt“, „Formale Vorgaben“ oder „Leitfaden Abschlussarbeit“ suchen.",
    "Gibt es keins oder steht dort nichts Abweichendes: einfach abhaken.",
    "Gibt es eins: Prompt „Formvorgaben anpassen“ kopieren, in Claude einfügen, das Merkblatt (PDF) mit hochladen.",
    "In Overleaf vorlage/praeambel.tex öffnen, alles markieren und kopieren, in Claude an die markierte Stelle einfügen.",
    "Claude zeigt eine Tabelle und nur die Zeilen, die du ändern musst. Diese in Overleaf ersetzen, Recompile."
  ] },

  /* ---------- Einrichtung (alle Pakete) ---------- */
  "Bibliothekszugang testen": { s: [
    "Website deiner Hochschulbibliothek öffnen und nach „Zugang von zu Hause“, „VPN“ oder „Shibboleth“ suchen.",
    "VPN: das dort genannte Programm installieren (oft „Cisco AnyConnect“ oder „FortiClient“) und mit deinen Hochschul-Zugangsdaten anmelden.",
    "Shibboleth: Hier musst du nichts installieren. Beim E-Book-Anbieter einfach „Institutional Login“ wählen und deine Hochschule suchen.",
    "Test: Im Bibliothekskatalog ein E-Book suchen (z. B. „Soziale Arbeit Einführung“) → öffnen → „PDF herunterladen“. Klappt es, abhaken."
  ], tipp: "Klappt es nicht, hilft die Bibliotheks-Info per Mail oder Chat. Das ist deren Alltag." },
  "Ordner anlegen": { s: [
    "Am Laptop den Explorer (Windows) bzw. Finder (Mac) öffnen → „Dokumente“.",
    "Rechtsklick → „Neuer Ordner“ → Name „Bachelorarbeit“.",
    "In diesem Ordner vier Unterordner anlegen: „01 Bücher-PDF“, „02 Buch-Dateien“, „03 Texte“, „04 Stilbeispiele“.",
    "Ab jetzt: heruntergeladene Bücher nach 01, Dateien aus Gemini nach 02, deine Texte nach 03, alte Hausarbeiten nach 04."
  ] },

  /* ---------- Einrichtung Kostenlos ---------- */
  "Gemini öffnen": { s: [
    "gemini.google.com öffnen und mit deinem Google-Konto anmelden.",
    "Unten im Eingabefeld siehst du ein Plus oder eine Büroklammer. Darüber lädst du später PDFs hoch.",
    "Test: ein kurzes PDF hochladen und fragen „Worum geht es in diesem Dokument?“. Kommt eine Antwort, abhaken."
  ], tipp: "Hast du das Google-Studi-Abo, bist du automatisch in der besseren Version, sobald du mit dem Konto angemeldet bist." },
  "NotebookLM öffnen": { s: [
    "notebooklm.google.com öffnen, mit Google anmelden.",
    "Auf „Neu erstellen“ bzw. „Create new“ klicken.",
    "Das Fenster zum Hochladen kannst du erstmal schließen.",
    "Oben links auf „Untitled notebook“ klicken und „BA Literatur“ eintippen.",
    "Später lädst du hier über „Quelle hinzufügen“ (Add source) deine Bücher oder die Dateien aus Gemini hoch."
  ] },
  "Chat-KI wählen": { s: [
    "Ein Konto reicht. Hast du oben bei „Deine KI einrichten“ schon Claude angelegt, einfach abhaken.",
    "Sonst: claude.ai öffnen → „Mit Google fortfahren“ → fertig.",
    "In den kostenlosen Versionen gibt es keine Projekte: Starte jeden neuen Chat mit dem Team-Masterprompt aus Station 2."
  ] },
  "Elicit-Konto": { s: [
    "elicit.com öffnen → „Sign up“ → mit Google oder E-Mail anmelden.",
    "Den kostenlosen Plan (Basic) behalten, nichts bezahlen.",
    "Test: Frage auf Englisch eingeben, z. B. „effects of residential care on youth wellbeing“. Elicit zeigt passende Studien mit Kurzfassung."
  ], tipp: "Elicit findet vor allem englische Studien. Deutsche Fachbücher findest du über den Bibliothekskatalog." },
  "Hochschul-KI prüfen": { s: [
    "Auf der Website deiner Hochschule nach „KI“, „Chat AI“, „Academic Cloud“ oder „GWDG“ suchen.",
    "Gibt es eine: mit deinem Hochschul-Login anmelden und kurz testen.",
    "Nutze sie für alles mit sensiblen Inhalten (z. B. Infos aus deinem Praktikum).",
    "Gibt es keine: einfach abhaken."
  ] },

  /* ---------- Einrichtung Bestwert / Premium+ ---------- */
  "Projekt anlegen": { s: [
    "Claude-App öffnen (oder claude.ai im Browser).",
    "Links in der Seitenleiste auf „Projekte“ klicken (Englisch: „Projects“). Siehst du die Leiste nicht, oben links auf das Symbol mit den Strichen klicken.",
    "Oben rechts auf „+ Neues Projekt“ (New project) klicken.",
    "Bei „Name“ Bachelorarbeit eintragen. Die Beschreibung kannst du leer lassen.",
    "„Projekt erstellen“ (Create project) klicken. Du bist jetzt im Projekt: in der Mitte das Chat-Feld, rechts die Bereiche „Anweisungen“ und „Projektwissen“ (Files).",
    "Wichtig: Für die Bachelorarbeit startest du neue Chats immer HIER im Projekt, nicht über „Neuer Chat“ ganz oben links."
  ] },
  "Projektanweisung einfügen": { s: [
    "Du bist im Projekt „Bachelorarbeit“ (Links „Projekte“ → „Bachelorarbeit“).",
    "Hier auf dieser Seite den Knopf „Team-Masterprompt kopieren“ drücken.",
    "In Claude rechts beim Bereich „Anweisungen“ (Instructions) auf „Anweisungen festlegen“ bzw. das Stift-Symbol klicken.",
    "Ins Textfeld klicken und mit Strg + V (Mac: Cmd + V) einfügen.",
    "Im eingefügten Text alles in [ECKIGEN KLAMMERN] ersetzen: Thema, Hochschule, Abgabedatum usw. Was du noch nicht weißt, schreibst du als „noch offen“.",
    "„Speichern“ klicken. Ab jetzt startet jeder Chat im Projekt mit deinem KI-Team."
  ], tipp: "Ändert sich etwas (z. B. Modus A oder B), öffnest du die Anweisungen wieder und kopierst den Prompt neu." },
  "Projekt + Anweisung": { s: [
    "Claude öffnen → links „Projekte“ → „+ Neues Projekt“ → Name „Bachelorarbeit“ → erstellen.",
    "Hier auf der Seite „Team-Masterprompt kopieren“ drücken.",
    "In Claude rechts bei „Anweisungen“ (Instructions) auf „Anweisungen festlegen“ bzw. das Stift-Symbol klicken.",
    "Einfügen (Strg/Cmd + V), alles in [ECKIGEN KLAMMERN] ersetzen, „Speichern“.",
    "Neue Chats für die Arbeit immer im Projekt starten."
  ] },
  "Stilbeispiele hochladen": { s: [
    "2–3 eigene Hausarbeiten heraussuchen (am besten benotete, je 2–5 Seiten reichen).",
    "Dateinamen so ändern, dass sie mit STIL_ beginnen, z. B. STIL_Hausarbeit_2025.pdf.",
    "In Claude ins Projekt „Bachelorarbeit“ gehen.",
    "Rechts beim Projektwissen (Files / Project knowledge) auf „+“ bzw. „Dateien hinzufügen“ klicken → „Hochladen“ → Dateien auswählen.",
    "Die Dateien erscheinen in der Liste. Fertig."
  ] },
  "Quellen ins Projekt legen": { s: [
    "In Overleaf links unten „Menu“ → „Download → Source“: lädt deine Vorlage als ZIP. Entpacken. Darin liegen literatur.bib und vorlage/ki-verzeichnis.tex.",
    "In Claude im Projekt rechts beim Projektwissen auf „+“ → „Hochladen“ → literatur.bib und ki-verzeichnis.tex auswählen.",
    "Dazu jedes Buch, das du nutzen darfst: am besten die BUCH_…md-Datei aus Gemini (Station 5), sonst das PDF oder Fotos der Seiten.",
    "Wenn Claude dir eine neue literatur.bib oder ki-verzeichnis.tex gibt: Im Projektwissen die alte Datei über die drei Punkte löschen und die neue hochladen. Und in Overleaf ebenfalls ersetzen."
  ], tipp: "Das Projektwissen hat eine Größengrenze. Sehr dicke Bücher erst mit Gemini auslesen und nur die BUCH-Datei hochladen." },
  "Connectoren aktivieren": { s: [
    "In Claude links unten auf deinen Namen → „Einstellungen“ (Settings) → „Connectors“.",
    "„Connectoren durchsuchen“ (Browse connectors) klicken und nach „Consensus“ suchen → „Verbinden“ (Connect) → anmelden bzw. kostenloses Konto anlegen.",
    "Dasselbe für „Scite“.",
    "Im Chat unten auf das Werkzeug-Symbol (Regler/Schalter) klicken und Consensus und Scite einschalten.",
    "Test: „Suche mit Consensus Studien zu Heimerziehung und Bildungserfolg“."
  ], tipp: "Findest du einen Connector nicht, frag Claude im Chat: „Wie verbinde ich den Consensus-Connector?“. Ohne Connector geht es auch, dann über Google Scholar." },
  "Connectoren": { s: [
    "Claude → links unten auf deinen Namen → „Einstellungen“ → „Connectors“ → „Connectoren durchsuchen“.",
    "„Consensus“ und „Scite“ suchen und jeweils „Verbinden“ klicken, anmelden.",
    "Im Chat über das Werkzeug-Symbol einschalten.",
    "Consensus Pro mit Studirabatt nur abschließen, wenn die kostenlose Suche nicht reicht."
  ] },
  "Research testen": { s: [
    "Im Projekt „Bachelorarbeit“ einen neuen Chat starten.",
    "Unter dem Eingabefeld den Knopf „Research“ einschalten (er wird blau).",
    "Testfrage eingeben: „Welche Studien gibt es zu Careleavern in Deutschland seit 2015?“",
    "Claude sucht einige Minuten und liefert einen Bericht mit Quellen. Klappt das, abhaken.",
    "Wichtig: Jede Quelle aus dem Bericht später im Bibliothekskatalog prüfen."
  ] },
  "Gemini für Bücher": { s: [
    "gemini.google.com öffnen, mit Google anmelden.",
    "Test: über das Plus im Eingabefeld ein PDF hochladen und fragen „Worum geht es?“.",
    "Den richtigen Prompt zum Auslesen findest du später in Station 5 („Buch auslesen (Gemini)“)."
  ] },
  "NotebookLM für deine Quellen": { s: [
    "notebooklm.google.com öffnen, mit Google anmelden → „Neu erstellen“ (Create new).",
    "Oben links den Namen in „BA Literatur“ ändern.",
    "„Quelle hinzufügen“ (Add source) → dieselben Bücher bzw. BUCH_…md-Dateien hochladen wie im Claude-Projekt.",
    "Faustregel: Fragen an die Quellen („Wo sagt X etwas zu Y?“, „Stimmt dieses Zitat?“) → NotebookLM. Es zeigt dir die Fundstelle als kleine Zahl, darauf klicken.",
    "Schreiben, Gliederung, LaTeX, KI-Protokoll → Claude. Was NotebookLM findet, gibst du Claude mit Seitenzahl weiter.",
    "Zum Lernen fürs Kolloquium: im Notebook „Audio-Zusammenfassung“ (Audio Overview) erstellen."
  ] },

  /* ---------- Stationen ---------- */
  "st-regeln": { t: "Regeln prüfen & Modus wählen", s: [
    "Ganz oben auf der Seite bei Schritt 0 „Regel-Check-Prompt kopieren“ drücken.",
    "Die Regeln deiner Hochschule als PDF herunterladen: KI-Richtlinie, Prüfungsordnung, Eigenständigkeitserklärung, Merkblatt.",
    "In Claude einen neuen Chat öffnen, den Prompt einfügen und die PDFs über das Plus bzw. die Büroklammer anhängen. Enter.",
    "Claude sagt dir: Modus A (KI-Entwürfe erlaubt) oder Modus B (nur Recherche und Feedback).",
    "Hier in der Station den passenden Modus anklicken. Alle Prompts passen sich automatisch an.",
    "Unsicher? Frag deine Betreuung per Mail und schick die Antwort im selben Chat nach."
  ] },
  "st-master": { t: "Dein KI-Team starten", s: [
    "Bestwert/Premium+: Hast du die Projektanweisung bei der Einrichtung schon eingefügt, ist dieser Teil erledigt. Sonst „Team-Masterprompt“ → „Kopieren“ → im Projekt bei „Anweisungen“ einfügen.",
    "Kostenlos: „Kopieren“ → neuen Chat öffnen → einfügen → Platzhalter in [ECKIGEN KLAMMERN] ersetzen → Enter. Das machst du bei jedem neuen Chat.",
    "Die Koordinatorin stellt dir 5 Fragen. Beantworte sie kurz.",
    "Du bekommst einen Wochenplan bis zur Abgabe. Den als Foto oder Text speichern.",
    "Lege dir diese Chats an und benenne sie (drei Punkte → Umbenennen): „Koordination“, „Kapitel 1“, „Prüfer“, „Lektorat“.",
    "Jeden Montag im Chat „Koordination“ den Prompt „Wochen-Check-in“ nutzen."
  ] },
  "st-expose": { t: "Exposé schreiben", s: [
    "Frag zuerst deine Betreuung, ob es eine Vorlage oder Seitenzahl fürs Exposé gibt.",
    "Prompt dieser Station kopieren, in deinem Projekt bzw. Chat einfügen, Thema und Idee in die Klammern schreiben.",
    "Die Betreuerin-Rolle stellt dir Rückfragen. Antworte in Stichpunkten.",
    "Du bekommst Forschungsfrage, Gliederungsidee und Zeitplan. Prüfe: Passt das zu dir? Was fehlt?",
    "Den Text in deinen Worten ins Exposé übernehmen und an die Betreuung schicken."
  ] },
  "st-buecher": { t: "Bücher & Studien finden", s: [
    "Prompt dieser Station in Claude nutzen: Du bekommst Suchbegriffe und Autor:innen-Namen.",
    "Diese Begriffe im Bibliothekskatalog deiner Hochschule suchen. Nur was dort oder in einer Fachdatenbank existiert, ist echt.",
    "E-Books als PDF herunterladen (nach „01 Bücher-PDF“). Gedruckte Bücher ausleihen.",
    "Für jedes Buch: ISBN oder Foto der Titelseite an Claude geben → der Bachelorarbeit-Helfer macht den Eintrag für literatur.bib.",
    "Studien (englisch): Elicit oder Consensus nutzen, dann ebenfalls im Katalog prüfen."
  ] },
  "st-auslesen": { t: "Bücher auslesen (Gemini) & clustern", s: [
    "gemini.google.com öffnen → neuen Chat → über das Plus das Buch-PDF hochladen.",
    "Hier „Buch auslesen (Gemini)“ → „Kopieren“ → in Gemini einfügen, Thema und Gliederung in die Klammern → Enter.",
    "Gemini gibt dir EINE Datei BUCH_Autor_Jahr.md. Über das Kopier- oder Download-Symbol speichern (Ordner „02 Buch-Dateien“).",
    "Diese Datei ins Claude-Projekt (Projektwissen → „+“) UND in NotebookLM (Quelle hinzufügen) hochladen.",
    "In Claude „Cluster mit Seitenangaben“ nutzen: Du bekommst Themen-Tabellen mit Seiten.",
    "Fragen zu einem Buch stellst du NotebookLM, es zeigt die Fundstelle."
  ], tipp: "Ist ein Buch zu groß für Gemini, lade es kapitelweise hoch und mach pro Kapitel eine Datei." },
  "st-gliederung1": { t: "Gliederung – Version 1", s: [
    "Prompt dieser Station kopieren und in Claude einfügen, Forschungsfrage eintragen.",
    "Claude schlägt eine Gliederung mit Seitenzahlen pro Kapitel vor.",
    "Fragen, die du stellst: „Warum diese Reihenfolge?“, „Was fehlt?“",
    "Die Gliederung in Overleaf übertragen: In kapitel/kapitel1.tex usw. die Überschriften anpassen.",
    "Optional an die Betreuung schicken."
  ] },
  "st-rohtext": { t: "Rohfassung mit Seitenangaben", s: [
    "Pro Kapitel einen eigenen Chat im Projekt öffnen (z. B. „Kapitel 2“).",
    "Prompt dieser Station kopieren, Kapitel und Gliederungspunkt eintragen.",
    "Modus A: Claude schreibt einen Rohtext mit Seitenangaben. Modus B: Claude gibt dir Stichpunkte und Fundstellen, du schreibst selbst.",
    "Text in eine Datei in „03 Texte“ kopieren. Noch nicht in Overleaf, erst nach dem Prüfen.",
    "Zum Schluss „Protokoll“ schreiben: Claude ergänzt das KI-Verzeichnis."
  ] },
  "st-pruefen": { t: "An der Quelle prüfen", s: [
    "Prompt „Prüfliste erstellen“ mit deinem Text nutzen. Du bekommst eine Tabelle, sortiert nach Risiko.",
    "Buch aufschlagen (oder PDF öffnen). Für jede Zeile: Seite suchen, lesen, ✔ oder ✘ notieren.",
    "Schnell finden: In NotebookLM den Satz fragen, es zeigt die Stelle.",
    "✘ = Satz streichen oder neue Quelle suchen.",
    "Claude kurz sagen: „X Stellen geprüft, Y korrigiert“."
  ] },
  "st-gliederung2": { t: "Gliederung 2 & Überarbeitung", s: [
    "Alle geprüften Kapiteltexte in einen neuen Chat geben (oder ins Projektwissen legen).",
    "Prompt dieser Station nutzen: Claude prüft den roten Faden.",
    "Vorschläge einzeln durchgehen: übernehmen, ändern oder ablehnen.",
    "Gliederung in Overleaf anpassen."
  ] },
  "st-stil": { t: "In deinen Schreibstil bringen", s: [
    "Bestwert/Premium+: Stilbeispiele (STIL_…) liegen schon im Projekt. Kostenlos: 1–2 Seiten einer alten Hausarbeit mit in den Chat kopieren.",
    "Prompt dieser Station mit einem Abschnitt (max. 2 Seiten) nutzen.",
    "Ergebnis laut lesen: Klingt es wie du? Sonst „noch einfacher“ oder „weniger Fachwörter“ schreiben.",
    "Den fertigen Abschnitt in Overleaf ins passende Kapitel einfügen."
  ] },
  "st-pruefer": { t: "Prüfer-Runde", s: [
    "Einen NEUEN Chat öffnen (nicht den Schreib-Chat), damit die KI deinen Text frisch liest.",
    "Prompt dieser Station kopieren, ein Kapitel einfügen.",
    "Die Gutachterin gibt dir Kritikpunkte mit Note. Die wichtigsten 3 zuerst beheben.",
    "Mit jedem Kapitel wiederholen."
  ] },
  "st-latexfinal": { t: "In LaTeX fertig setzen", s: [
    "Prompt „Text → LaTeX“ kopieren, fertigen Kapiteltext und die Keys aus literatur.bib einfügen.",
    "Claude gibt dir die komplette Datei, z. B. kapitel/kapitel2.tex.",
    "In Overleaf die Datei öffnen, alles markieren (Strg/Cmd + A), einfügen (Strg/Cmd + V).",
    "„Recompile“ klicken. Fehler? Prompt „LaTeX-Fehler“ nutzen.",
    "Zum Schluss Beispieltext aus Kapitel 1 und den Beispiel-Eintrag in literatur.bib löschen."
  ] },
  "st-abgabe": { t: "KI-Verzeichnis & Abgabe", s: [
    "Im Chat „Koordination“ „Protokoll“ schreiben.",
    "Danach den Prompt „KI-Verzeichnis“ dieser Station nutzen und angeben, welche anderen Tools du genutzt hast (z. B. Gemini, NotebookLM).",
    "Claude gibt dir die fertige Datei vorlage/ki-verzeichnis.tex. In Overleaf öffnen, alles ersetzen, Recompile.",
    "vorlage/erklaerung.tex mit dem Wortlaut deiner Hochschule füllen, Ort und Datum in einstellungen.tex.",
    "PDF herunterladen (Download-Symbol über dem PDF) und so abgeben, wie deine Hochschule es verlangt.",
    "Abos kündigen. Feiern."
  ] }
};
