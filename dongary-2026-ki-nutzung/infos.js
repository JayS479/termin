/* Info-Knöpfe „Genau erklärt“: s = Schritte, tipp = Wenn's hakt. Menünamen teils auch auf Englisch, je nach Spracheinstellung. */
const INFOS = {
  "win-0": { t: "Claude im Browser öffnen", s: [
    "Doppelklick auf das Symbol deines Browsers (Edge, Chrome, Firefox oder Safari).",
    "Ganz oben in die lange Zeile klicken. Dort steht sonst die Adresse der Webseite.",
    "claude.ai eintippen und Enter drücken. Nicht über eine Suchmaschine und Werbeanzeigen gehen.",
    "Die Seite als Lesezeichen speichern: Strg + D, am Mac Cmd + D."
  ], tipp: "Die Seite ist gesperrt? Dann hat deine IT sie am Dienst-PC blockiert. Nicht umgehen, sondern nachfragen und solange dein eigenes Gerät nehmen." },
  app: { t: "Die richtige App laden", s: [
    "App Store (iPhone) oder Play Store (Android) öffnen.",
    "Nach „Claude“ suchen.",
    "Prüfen, dass als Anbieter „Anthropic“ dabeisteht.",
    "„Laden“ bzw. „Installieren“ antippen und die App öffnen."
  ], tipp: "Verlangt eine App sofort Geld, ist es die falsche. Claude ist kostenlos nutzbar." },
  konto: { t: "Konto anlegen", s: [
    "„Mit Google fortfahren“ wählen (auf Apple-Geräten auch Apple) oder deine private E-Mail-Adresse eingeben.",
    "Bei E-Mail: ins Postfach schauen und den Link oder Code aus der Mail von Claude nutzen.",
    "Alter bestätigen, Namen eingeben, kurze Fragen beantworten.",
    "Fragt Claude nach der Nutzung deiner Gespräche zur Verbesserung der KI: ausschalten.",
    "Bezahlen musst du nichts. Du siehst jetzt ein leeres Textfeld."
  ], tipp: "Keine Mail da? Schau im Spam-Ordner nach." },
  erste: { t: "Kopieren, einfügen, abschicken", s: [
    "Hier auf der Seite bei „Der allererste Satz“ auf „Kopieren“ drücken.",
    "Zu Claude wechseln und ins Textfeld klicken.",
    "Einfügen: am PC Strg + V, am Mac Cmd + V, am Handy lange ins Feld drücken und „Einsetzen“ bzw. „Einfügen“ wählen.",
    "Enter drücken oder auf den Pfeil tippen. Nach ein paar Sekunden kommt die Antwort.",
    "Am PC macht Umschalt + Enter eine neue Zeile, ohne abzuschicken."
  ] },
  sprechen: { t: "Sprechen statt tippen", s: [
    "Claude-App öffnen und einen neuen Chat beginnen.",
    "Im Textfeld auf das Mikrofon tippen und den Zugriff erlauben.",
    "Einfach reden. Versprecher machen nichts.",
    "Aufnahme beenden. Dein Text erscheint im Feld.",
    "Kurz lesen, bei Bedarf den Auftrag dahinter setzen, abschicken."
  ], tipp: "Kein Mikrofon in der App zu sehen? Das Mikrofon auf der Handytastatur funktioniert genauso." },
  training: { t: "Training ausschalten", s: [
    "In Claude auf deinen Namen klicken (am PC links unten).",
    "„Einstellungen“ (Settings) öffnen.",
    "„Datenschutz“ (Privacy) wählen.",
    "Den Schalter „Helfen Sie uns, unsere KI-Modelle zu verbessern“ ausschalten."
  ], tipp: "Das gilt für dein ganzes Konto, also auch am Handy. Es macht aus Claude aber noch keine freigegebene Rathaus-KI: Die Ampel gilt weiter." },
  zweifaktor: { t: "Anmeldung in zwei Schritten", s: [
    "Google: myaccount.google.com öffnen → „Sicherheit“ → „Bestätigung in zwei Schritten“.",
    "Apple: auf dem iPhone „Einstellungen“ → dein Name → „Anmeldung & Sicherheit“ → „Zwei-Faktor-Authentifizierung“.",
    "Anderes Postfach: in den Einstellungen des Anbieters nach „Zwei-Faktor“ suchen.",
    "Handynummer oder App hinterlegen und einmal testen."
  ], tipp: "Zwei Schritte heißt: Passwort plus Code vom Handy. Wer nur dein Passwort kennt, kommt nicht hinein." },
  pro: { t: "Claude Pro abschließen", s: [
    "In Claude links unten auf deinen Namen klicken.",
    "„Upgrade“ wählen, dann „Pro“ und „Monatlich“.",
    "Den Preis an der Kasse prüfen und selbst bezahlen.",
    "Kündigen geht jederzeit unter „Einstellungen“ → „Abrechnung“. Der bezahlte Monat läuft dann noch zu Ende."
  ], tipp: "Ob das Rathaus die Kosten trägt, klärst du vorher. Ein selbst bezahltes Konto ist kein freigegebenes Dienst-Konto." },
  projekt: { t: "Projekt „Rathaus“ anlegen", s: [
    "In Claude links in der Leiste auf „Projekte“ (Projects) klicken. Leiste nicht zu sehen? Oben links auf das Leisten-Symbol klicken.",
    "„Neues Projekt“ (New project) wählen.",
    "Als Namen „Rathaus“ eintragen und erstellen.",
    "Fertig. Die Vorgaben fürs Projekt fügst du in Station 4 ein."
  ], tipp: "Neue Gespräche startest du künftig hier im Projekt, sonst kennt die KI deine Vorgaben nicht." },
  team: { t: "Team-Auftrag einrichten", s: [
    "Hier in der Station beim „Team-Auftrag fürs Projekt“ auf „Kopieren“ drücken.",
    "In Claude links „Projekte“ → „Rathaus“ öffnen.",
    "Den Bereich „Anweisungen“ (Instructions) anklicken und den Text einfügen.",
    "Alles in [ECKIGEN KLAMMERN] durch deine Angaben ersetzen, dann speichern.",
    "Beim Bereich für Dateien (Files) auf das Plus klicken und 2 oder 3 gehaltene Reden hochladen.",
    "Test: neuen Chat im Projekt starten und „Hallo“ schreiben. Meldet sich die Büroleitung, hat es geklappt."
  ], tipp: "Nutzt du eine andere KI ohne Projekte, fügst du den Auftrag am Anfang jedes neuen Chats ein." },
  datei: { t: "Eine Datei anhängen", s: [
    "Ampel-Frage zuerst: Ist das Dokument öffentlich?",
    "Datei von der Webseite auf deinen Rechner herunterladen, am besten als PDF.",
    "In Claude im Textfeld auf das Plus klicken und die Datei auswählen. Am PC kannst du sie auch einfach ins Fenster ziehen.",
    "Warten, bis der Dateiname im Feld steht.",
    "Auftrag dazuschreiben und abschicken."
  ], tipp: "Datei zu groß? Nur den Teil hochladen, um den es dir geht." }
};
