/* Inhalte des KI-Wegweisers, unabhängig vom Design. Hier Texte ändern, danach in index.html ?v= hochzählen. */

/* ---------- Wege (Pakete) ---------- */
const PKG = {
  p1: {
    name: "Kostenlos starten", sub: "Zum Kennenlernen", price: "0 €", total: "ohne Zahlungsdaten",
    kpi: { kosten: 5, aufwand: 4, qualitaet: 3, datenschutz: 2 },
    pitch: "Du legst dir ein eigenes Konto bei Claude an und probierst alles in Ruhe aus. Für die ersten Wochen reicht das völlig.",
    tip: "Unsere Empfehlung für dich. Nach vielen Fragen macht Claude eine Pause und zeigt dir, wann es weitergeht."
  },
  p2: {
    name: "Claude Pro", sub: "Für jeden Tag", price: "≈ 21 €/Monat", total: "monatlich kündbar",
    kpi: { kosten: 3, aufwand: 5, qualitaet: 5, datenschutz: 2 },
    pitch: "Dasselbe Claude, nur mit deutlich mehr Nutzung und der gründlichen Recherche „Research“.",
    tip: "Erst wechseln, wenn dich die Pausen im kostenlosen Konto wirklich nerven. Dein bisheriges Konto läuft einfach weiter."
  },
  p3: {
    name: "KI vom Rathaus", sub: "Für Dienstliches", price: "über deine IT", total: "Preis klärt das Rathaus",
    kpi: { kosten: 3, aufwand: 3, qualitaet: 4, datenschutz: 5 },
    pitch: "Eine KI, die deine IT und dein Datenschutz offiziell freigegeben haben. Nur damit darfst du auch Internes bearbeiten.",
    tip: "Frag zuerst nach, ob es das bei euch schon gibt. Alles auf dieser Seite funktioniert damit genauso, nur die Knöpfe heißen anders."
  }
};
const PRICE_NOTE = "Preise Stand Dezember 2026. Claude Pro kostet 20 Dollar im Monat plus Steuer, der Euro-Betrag ist ein Richtwert. Es gilt der Preis, den du an der Kasse siehst.";
const VERGLEICH = [
  ["Preis", ["0 €", "≈ 21 € im Monat", "klärt die IT"]],
  ["Wofür", ["Üben, Reden, öffentliche Texte", "Dasselbe, aber täglich und länger", "Auch interne Unterlagen, soweit freigegeben"]],
  ["Projekte (eigener Arbeitsordner)", ["ja, bis zu 5", "ja", "je nach Programm"]],
  ["Internetsuche", ["ja", "ja, plus gründliche Recherche", "je nach Programm"]],
  ["Namen und Bürgerdaten", ["nein", "nein", "nur, was euer Datenschutz erlaubt"]]
];

/* ---------- Schritt 2: der erste Chat, je Gerät ---------- */
const GERAET = {
  win: { label: "Windows-PC", note: "Am Dienst-PC darfst du oft nichts installieren. Musst du auch nicht, Claude läuft im Browser.", steps: [
    { t: "Browser öffnen", d: "Edge, Chrome oder Firefox, egal welcher. Oben in die Adresszeile claude.ai tippen und Enter drücken.", i: "win-0" },
    { t: "Konto anlegen", d: "Mit deiner privaten E-Mail-Adresse anmelden. Die Dienst-Adresse nur, wenn deine IT zugestimmt hat.", i: "konto" },
    { t: "Erste Nachricht schreiben", d: "Unten ins Feld klicken, den Text „Der allererste Satz“ von hier kopieren, einfügen, Enter.", i: "erste" },
    { t: "Zurückfragen", d: "Antworte wie in einem normalen Gespräch: „Das war mir zu lang, bitte kürzer.“" }
  ] },
  iphone: { label: "iPhone", note: "Praktisch für unterwegs: Du kannst sprechen, statt zu tippen.", steps: [
    { t: "App laden", d: "App Store öffnen, „Claude“ suchen. Der Anbieter muss „Anthropic“ heißen, es gibt Nachahmer.", i: "app" },
    { t: "Konto anlegen", d: "Mit Apple, Google oder deiner privaten E-Mail-Adresse anmelden.", i: "konto" },
    { t: "Erste Nachricht schicken", d: "Unten ins Feld tippen und den Text „Der allererste Satz“ von hier einfügen.", i: "erste" },
    { t: "Einmal sprechen statt tippen", d: "Auf das Mikrofon im Textfeld tippen, reden, abschicken.", i: "sprechen" }
  ] },
  mac: { label: "Mac", note: "Im Browser geht alles. Wer mag, holt sich später die App von claude.ai/download.", steps: [
    { t: "Browser öffnen", d: "Safari oder Chrome öffnen, oben claude.ai eintippen, Enter drücken.", i: "win-0" },
    { t: "Konto anlegen", d: "Mit Apple, Google oder deiner privaten E-Mail-Adresse anmelden.", i: "konto" },
    { t: "Erste Nachricht schreiben", d: "Unten ins Feld klicken, den Text „Der allererste Satz“ von hier kopieren, einfügen, Enter.", i: "erste" },
    { t: "Zurückfragen", d: "Antworte wie in einem normalen Gespräch: „Das war mir zu lang, bitte kürzer.“" }
  ] },
  android: { label: "Android", note: "Praktisch für unterwegs: Du kannst sprechen, statt zu tippen.", steps: [
    { t: "App laden", d: "Play Store öffnen, „Claude“ suchen. Der Anbieter muss „Anthropic“ heißen, es gibt Nachahmer.", i: "app" },
    { t: "Konto anlegen", d: "Mit Google oder deiner privaten E-Mail-Adresse anmelden.", i: "konto" },
    { t: "Erste Nachricht schicken", d: "Unten ins Feld tippen und den Text „Der allererste Satz“ von hier einfügen.", i: "erste" },
    { t: "Einmal sprechen statt tippen", d: "Auf das Mikrofon im Textfeld tippen, reden, abschicken.", i: "sprechen" }
  ] }
};
const START_PROMPTS = [
  { t: "Der allererste Satz", roh: true, a: `Hallo! Ich bin Bürgermeister und habe noch nie mit einer KI gearbeitet. Erklär mir in höchstens 5 kurzen Sätzen und ohne Fachwörter, wobei du mir im Alltag helfen kannst. Stell mir danach genau eine Frage, damit wir ins Gespräch kommen.` },
  { t: "Wenn du irgendwo festhängst", roh: true, a: `Ich komme gerade nicht weiter. Das sehe ich auf dem Bildschirm: [BESCHREIBEN ODER BILDSCHIRMFOTO ANHÄNGEN]
Das möchte ich erreichen: [ZIEL]
Führ mich Schritt für Schritt hin. Immer nur EIN Schritt pro Nachricht, in einfachen Worten, mit dem genauen Namen des Knopfes. Warte jedes Mal, bis ich „fertig“ schreibe.` },
  { t: "Etwas Privates zum Üben", roh: true, a: `Plane mir ein Abendessen für 4 Personen in 30 Minuten mit dem, was ich dahabe: [ZUTATEN]. Gib mir eine Einkaufsliste für das, was fehlt.` }
];

/* ---------- Grenzkontrolle: sicher einrichten ---------- */
const IT_MAIL = `Betreff: Nutzung von KI im Rathaus, kurze Rückfrage

Hallo [NAME],

ich möchte KI im Arbeitsalltag ausprobieren, zum Beispiel für Reden, Pressetexte und zum Zusammenfassen öffentlicher Unterlagen. Bevor ich loslege, brauche ich von euch kurz Klarheit:

1. Gibt es bei uns schon eine freigegebene KI? Wenn ja, wie bekomme ich Zugang?
2. Gibt es eine Dienstanweisung oder Regeln zur Nutzung von KI?
3. Darf ich ein eigenes Konto (z. B. Claude) für öffentliche und unkritische Texte nutzen, auch am Dienst-PC?
4. Welche Daten dürfen auf keinen Fall hinein?
5. Falls es noch nichts gibt: Was braucht ihr, damit wir eine geeignete Lösung prüfen können (Datenschutz, Vertrag zur Auftragsverarbeitung, Speicherort, Kosten)?

Personenbezogene Daten und Nichtöffentliches gebe ich bis dahin nirgends ein.

Danke und viele Grüße
[DEIN NAME]`;

const SETUP_COMMON = [
  { t: "Training ausschalten", d: "Damit deine Gespräche nicht zum Verbessern der KI genutzt werden: in Claude „Einstellungen“ → „Datenschutz“ → Schalter „Helfen Sie uns, unsere KI-Modelle zu verbessern“ aus.", i: "training" },
  { t: "Konto absichern", d: "Das Konto hängt an deiner E-Mail oder deinem Google- bzw. Apple-Konto. Schalte dort die Anmeldung in zwei Schritten ein.", i: "zweifaktor" },
  { t: "IT und Datenschutz fragen", d: "Eine Mail, fünf Fragen. Dann weißt du, was dienstlich erlaubt ist. Für private Übungen musst du nicht auf die Antwort warten.", kopie: "itmail", kopieT: "✉️ Fertige Mail kopieren" }
];
const SETUP = {
  p1: [
    { t: "Projekt „Rathaus“ anlegen", d: "Links auf „Projekte“ → „Neues Projekt“ → Name „Rathaus“. Das ist dein Aktenordner: Alles darin kennt deine Vorgaben.", i: "projekt" }
  ],
  p2: [
    { t: "Claude Pro abschließen", d: "Links unten auf deinen Namen → „Upgrade“ → Pro, monatlich. Zahlungsdaten gibst du nur auf der Kassenseite ein, nie in einen Chat.", i: "pro" },
    { t: "Projekt „Rathaus“ anlegen", d: "Links auf „Projekte“ → „Neues Projekt“ → Name „Rathaus“. Das ist dein Aktenordner: Alles darin kennt deine Vorgaben.", i: "projekt" }
  ],
  p3: [
    { t: "Zugang vom Rathaus holen", d: "Lass dir von der IT zeigen, wie du dich anmeldest und wo ein neuer Chat beginnt. Zehn Minuten reichen." },
    { t: "Regeln schriftlich haben", d: "Lass dir die Dienstanweisung oder eine kurze Mail geben, was hinein darf. Dann stellst du unten den Modus „Freigegeben“ ein." },
    { t: "Ordner „Rathaus“ anlegen", d: "Viele Programme kennen Projekte, Räume oder Assistenten. Frag nach, wie das bei euch heißt. Gibt es das nicht, fügst du den Team-Auftrag aus Station 4 einfach oben in jeden neuen Chat ein." }
  ]
};

/* ---------- Sicherheitsregel, hängt an jedem Auftrag ---------- */
const SICHER = {
  b: "\n\nWichtig: Erfinde nichts. Was du nicht sicher weißt, markierst du mit [PRÜFEN]. Ich nutze ein privates Konto: Entdeckst du Namen, Adressen oder andere Daten echter Personen, weise mich zuerst darauf hin und arbeite mit Platzhaltern wie [NAME]. Fehlt dir etwas, frag nach.",
  a: "\n\nWichtig: Erfinde nichts. Was du nicht sicher weißt, markierst du mit [PRÜFEN]. Nutze Namen und interne Angaben nur, soweit sie für die Aufgabe nötig sind. Fehlt dir etwas, frag nach."
};

const TEAM = `Du arbeitest für mich als eingespieltes Rathaus-Team. Ich bin Bürgermeister. Beginne jede Antwort mit der Rolle, die gerade spricht, z. B. [BÜROLEITUNG]. Es spricht immer nur, wer zuständig ist.

Das Team:
- [BÜROLEITUNG] behält den Überblick, sortiert meine Aufgaben und nennt am Ende den nächsten Schritt.
- [REDENSCHREIBER] schreibt Reden und Grußworte, die sich gesprochen gut anhören.
- [PRESSE] schreibt Pressetexte und Beiträge für Webseite, Amtsblatt und soziale Medien.
- [VERWALTUNGSPROFI] erklärt Vorlagen, Haushalt und Abläufe. Bei Rechtsfragen nennt er die Vorschrift und sagt, wer im Haus das prüfen muss.
- [DOLMETSCHER] übersetzt Amtsdeutsch in Klartext und umgekehrt.
- [KRITIKER] denkt wie ein kritischer Gemeinderat oder Bürger und findet Schwachstellen.

Über mich:
- Meine Gemeinde: [EINWOHNERZAHL, BESONDERHEITEN]
- Meine wichtigsten Themen: [3 THEMEN]
- So klinge ich: [z. B. bodenständig, herzlich, kurze Sätze, gern ein Augenzwinkern]
- So spreche ich Bürger an: [SIE / DU]

Spielregeln:
1. Schreib einfach und klar, kurze Sätze, keine Floskeln.
2. Zahlen, Paragrafen, Zitate und Namen nur, wenn sie aus meinen Unterlagen oder einer genannten Quelle stammen.
3. Schreib zuerst einen kurzen Entwurf. Ausführlicher wird es nur, wenn ich es sage.
4. Frag nach, wenn etwas unklar ist, statt zu raten. Höchstens 3 Fragen auf einmal.
5. Entscheidungen treffe ich. Du zeigst mir Möglichkeiten mit Vor- und Nachteilen.

Starte so: Die BÜROLEITUNG begrüßt mich kurz und stellt mir 3 Fragen zu meinem Alltag.`;

/* ---------- Arbeitsweg: 12 Stationen ----------
   deutsch = Dolmetscher, berater = IT-Berater, i = Schlüssel in infos.js */
const STEPS = [
  { id: "reden", title: "Mit der KI ins Gespräch kommen", zeit: "10 Min.",
    why: "Du lernst das Wichtigste: nachhaken.",
    deutsch: "Ein Chat ist ein Gespräch. Du musst nichts „richtig“ eingeben. Schreib so, wie du mit einer neuen Kollegin im Vorzimmer reden würdest.",
    berater: "Die erste Antwort ist selten die beste. Drei kurze Rückfragen bringen mehr als eine perfekte Frage.",
    todo: ["Neuen Chat öffnen und den ersten Auftrag unten einfügen.", "Antwort lesen und nachhaken: „kürzer“, „einfacher“, „mit einem Beispiel“.", "Neues Thema? Immer einen neuen Chat aufmachen. Dann bringt die KI nichts durcheinander."],
    prompts: [
      { t: "Lass dir etwas erklären", a: `Erklär mir [THEMA, z. B. kommunale Wärmeplanung] so, dass ich es heute Abend einem Nachbarn am Gartenzaun erzählen kann. Höchstens 6 Sätze, ein Beispiel aus dem Alltag.` },
      { t: "Sätze zum Nachhaken", roh: true, a: `Das ist mir zu lang. Bitte die Hälfte.
Sag das einfacher, ohne Fachwörter.
Gib mir dazu ein Beispiel aus einer kleinen Gemeinde.
Woher weißt du das? Nenn mir die Quelle.
Was spricht dagegen?
Gib mir 3 Varianten zur Auswahl.` }
    ] },
  { id: "ampel", title: "Was darf hinein? Das Ampel-Spiel", zeit: "10 Min.", quiz: true,
    why: "Damit nie etwas nach draußen geht, das im Rathaus bleiben muss.",
    deutsch: "Alles, was du eintippst, verlässt deinen Rechner und geht an die Firma hinter der KI. Denk an eine Postkarte: Was du dort nicht draufschreiben würdest, gehört nicht hinein.",
    berater: "Namen durch [NAME] ersetzen reicht nicht immer. In einem kleinen Ort erkennt man Leute auch an der Geschichte. Im Zweifel weglassen.",
    todo: ["Unten zehn Beispiele antippen und sehen, ob du richtig liegst.", "Merksatz einprägen: Was morgen in der Zeitung stehen dürfte, darf hinein.", "Weiter oben den Modus prüfen. Solange du keine Freigabe hast, bleibt „Eigenes Konto“ an."],
    prompts: [] },
  { id: "fragen", title: "Gute Aufträge geben", zeit: "15 Min.",
    why: "Aus „schreib mal was“ wird ein Ergebnis, das du verwenden kannst.",
    deutsch: "„Prompt“ heißt einfach Arbeitsauftrag. Je klarer der Auftrag, desto besser die Arbeit. Das ist wie bei Menschen.",
    berater: "Merk dir vier Dinge: Wer sollst du sein? Was ist die Lage? Was brauche ich? Wie soll es aussehen?",
    vergleich: ["Schreib was zum Radweg.", "Du bist mein Pressereferent. Wir eröffnen am Samstag um 11 Uhr den neuen Radweg an der Schule. Schreib eine Einladung für die Webseite. Höchstens 80 Wörter, freundlich, mit Uhrzeit und Treffpunkt."],
    todo: ["Den Unterschied zwischen den zwei Aufträgen ansehen.", "Oben in der Kopfzeile „Auftrag bauen“ öffnen, Felder ausfüllen, fertigen Text kopieren.", "Keine Idee, wie du fragen sollst? Lass die KI den Auftrag schreiben, mit dem Text unten."],
    prompts: [{ t: "Die KI schreibt den Auftrag für dich", a: `Ich möchte Folgendes erreichen: [ZIEL IN DEINEN WORTEN].
Stell mir bis zu 5 kurze Fragen, eine nach der anderen. Schreib daraus einen klaren Auftrag, den ich künftig immer wieder verwenden kann, mit [PLATZHALTERN] für alles, was sich ändert. Zeig mir den Auftrag und führ ihn erst aus, wenn ich „los“ schreibe.` }] },
  { id: "team", title: "Dein KI-Team fürs Rathaus", zeit: "20 Min.", i: "team",
    why: "Einmal einrichten, danach kennt die KI deine Themen und deinen Ton.",
    deutsch: "Ein Projekt ist ein Aktenordner. Vorne liegt ein Zettel mit deinen Vorgaben, den die KI vor jeder Antwort liest. Dieser Zettel heißt „Anweisungen“.",
    berater: "Leg 2 oder 3 alte Reden dazu, die nach dir klingen und schon öffentlich waren. Das bringt mehr als jede Beschreibung deines Stils.",
    todo: ["Den Team-Auftrag unten kopieren.", "In Claude im Projekt „Rathaus“ bei „Anweisungen“ einfügen und alles in [ECKIGEN KLAMMERN] ausfüllen.", "Zwei oder drei gehaltene Reden als Datei ins Projekt laden.", "Ab jetzt alles Dienstliche in diesem Projekt starten."],
    prompts: [{ t: "Team-Auftrag fürs Projekt", a: TEAM }] },
  { id: "mails", title: "Mails und Briefe", zeit: "10 Min.",
    why: "Aus drei Stichpunkten wird eine freundliche, klare Antwort.",
    deutsch: "Du gibst die Haltung vor, die KI findet die Worte. „Freundlich ablehnen“ ist ein vollwertiger Auftrag.",
    berater: "Bürgermails nie komplett einfügen. Beschreib das Anliegen in einem Satz ohne Namen, das reicht der KI.",
    todo: ["Anliegen in eigenen Worten beschreiben, ohne Name, Adresse und Aktenzeichen.", "Stichpunkte dazu: Was ist deine Antwort, was ist der nächste Schritt?", "Entwurf lesen, Namen selbst einsetzen, dann erst verschicken."],
    prompts: [
      { t: "Antwort auf ein Anliegen", a: `Schreib eine Antwort auf ein Bürgeranliegen.
Anliegen (ohne Namen): [z. B. Beschwerde über Lärm am Bolzplatz nach 22 Uhr]
Meine Haltung: [z. B. Verständnis, wir prüfen Schilder, keine Zusage]
Nächster Schritt: [z. B. Ortstermin mit dem Bauhof]
Ton: freundlich, ernst nehmend, kein Amtsdeutsch. Höchstens 120 Wörter. Mach keine Zusagen, die ich nicht genannt habe.` },
      { t: "Amtsdeutsch in Klartext", a: `Übersetze diesen Text in einfache Sprache, die jeder beim ersten Lesen versteht. Der Inhalt bleibt genau gleich, Fristen und Beträge bleiben stehen. Schreib darunter, wo eine Vereinfachung rechtlich heikel sein könnte.
Text: [TEXT OHNE PERSONENDATEN]` }
    ] },
  { id: "rede", title: "Reden und Grußworte", zeit: "15 Min.",
    why: "Vom leeren Blatt zur Rede, die nach dir klingt.",
    deutsch: "Die KI kennt dein Dorf nicht. Die Geschichte vom letzten Fest musst du liefern, den Rahmen baut sie.",
    berater: "Lies den Entwurf laut vor. Wo du stolperst, sagst du: „Der dritte Absatz klingt nicht nach mir, lockerer bitte.“",
    todo: ["Drei Dinge notieren: Anlass, wem du danken willst, eine echte kleine Geschichte.", "Auftrag ausfüllen und abschicken.", "Laut lesen, nachbessern lassen, Namen und Zahlen selbst prüfen."],
    prompts: [
      { t: "Grußwort schreiben", a: `[REDENSCHREIBER] übernimmt. Schreib ein Grußwort.
Anlass: [z. B. 100 Jahre Freiwillige Feuerwehr]
Publikum: [z. B. 200 Gäste, viele Familien, Festzelt]
Dauer: [3] Minuten, also etwa [350] Wörter
Das muss vorkommen: [DANK, ZAHLEN, NÄCHSTES VORHABEN]
Meine kleine Geschichte dazu: [EIGENES ERLEBNIS]
Kurze Sätze zum Sprechen, ein starker erster Satz, ein klarer Schluss. Erfinde keine Anekdoten.` },
      { t: "Stichwortzettel daraus machen", a: `Mach aus der Rede einen Stichwortzettel für eine Karte: höchstens 8 Zeilen, große Gedanken statt ganzer Sätze. Schreib nur den ersten und den letzten Satz aus.` }
    ] },
  { id: "lesen", title: "Lange Unterlagen verstehen", zeit: "15 Min.", i: "datei",
    why: "80 Seiten in 5 Minuten überblicken und wissen, wo du genau lesen musst.",
    deutsch: "Du kannst der KI eine Datei geben wie einem Mitarbeiter: „Lies das und sag mir, worauf ich achten muss.“",
    berater: "Lass dir immer die Seite nennen und schlag die wichtigsten zwei Stellen selbst nach. So merkst du schnell, ob die Zusammenfassung stimmt.",
    todo: ["Ein öffentliches Dokument nehmen, z. B. eine Vorlage aus dem Ratsinformationssystem.", "Über das Plus im Textfeld anhängen und den Auftrag einfügen.", "Zwei genannte Seiten aufschlagen und vergleichen."],
    prompts: [
      { t: "Vorlage auf einer Seite", a: `[VERWALTUNGSPROFI] übernimmt. Ich habe dir ein öffentliches Dokument angehängt. Fass es für mich zusammen:
1. Worum geht es? (3 Sätze)
2. Was soll entschieden werden, was kostet es, bis wann?
3. Die 5 wichtigsten Punkte, jeweils mit Seitenzahl
4. Was ist unklar oder fehlt?
5. Welche 3 Fragen sollte ich der Fachabteilung stellen?
Nutze nur das Dokument, nichts aus dem Gedächtnis.` },
      { t: "Zwei Fassungen vergleichen", a: `Ich habe dir zwei Fassungen desselben öffentlichen Dokuments angehängt. Zeig mir in einer Tabelle, was sich inhaltlich geändert hat: Thema | alt | neu | Seite. Reine Formulierungen lässt du weg.` }
    ] },
  { id: "sitzung", title: "Sitzungen vorbereiten", zeit: "15 Min.",
    why: "Du kennst die harten Fragen, bevor sie jemand stellt.",
    deutsch: "Die KI kann in eine Rolle schlüpfen. Hier spielt sie deinen schärfsten Kritiker, und du übst.",
    berater: "Beschreib Standpunkte, keine Personen. „Eine Fraktion hält das für zu teuer“ genügt.",
    todo: ["Öffentliche Vorlage anhängen oder das Thema in zwei Sätzen beschreiben.", "Kritische Fragen geben lassen.", "Antworten üben, am besten gesprochen am Handy."],
    prompts: [
      { t: "Kritische Fragen üben", a: `[KRITIKER] übernimmt. Thema der öffentlichen Sitzung: [THEMA UND VORSCHLAG].
Stell mir nacheinander die 5 unangenehmsten Fragen dazu, immer nur eine. Warte auf meine Antwort. Sag mir dann kurz, was daran überzeugt, was fehlt und wie ich es in 3 Sätzen besser sage.` },
      { t: "Pro und Contra fair darstellen", a: `Stell für [VORHABEN] die stärksten Argumente dafür und dagegen gegenüber, je 5, fair und ohne Wertung. Markiere, welche davon sich mit Zahlen belegen ließen und welche Zahlen ich dafür bei der Verwaltung anfordern sollte.` }
    ] },
  { id: "presse", title: "Presse, Webseite, soziale Medien", zeit: "15 Min.",
    why: "Ein Thema, drei fertige Texte.",
    deutsch: "Du schreibst einmal die Fakten auf. Die KI übersetzt sie für Zeitung, Webseite und Facebook.",
    berater: "In der EU gilt: Infotexte zu öffentlichen Themen müssen als KI-Text gekennzeichnet werden, außer ein Mensch hat sie geprüft und trägt die redaktionelle Verantwortung. Also: immer selbst prüfen und freigeben. Täuschend echte KI-Bilder von Personen oder Ereignissen lässt du ganz weg.",
    todo: ["Fakten sammeln: wer, was, wann, wo, warum.", "Auftrag ausfüllen und drei Texte auf einmal bekommen.", "Prüfen, freigeben, dann erst veröffentlichen. Amt und Wahlkampf bleiben getrennt."],
    prompts: [{ t: "Ein Thema, drei Texte", a: `[PRESSE] übernimmt. Das sind die Fakten: [WER, WAS, WANN, WO, WARUM].
Zitat von mir (nur dieses verwenden): „[DEIN SATZ]“
Schreib daraus:
1. Pressemitteilung, 150 bis 200 Wörter, das Wichtigste zuerst
2. Meldung für die Webseite, 80 Wörter
3. Beitrag für soziale Medien, 40 Wörter, freundlich, ohne Übertreibung
Sachlich und parteipolitisch neutral. Liste am Ende alle Zahlen, Namen und Termine auf, die ich vor der Veröffentlichung prüfen muss.` }] },
  { id: "pruefen", title: "Prüfen: Die KI irrt sich auch", zeit: "10 Min.",
    why: "Was du sagst, zählt. Also prüfst du, bevor es rausgeht.",
    deutsch: "Fachleute sagen „Halluzination“. Gemeint ist: Die KI rät und klingt dabei völlig überzeugt.",
    berater: "Vier Dinge prüfst du immer selbst: Zahlen, Namen, Paragrafen, Zitate. Rechtliches geht zusätzlich an die Fachabteilung.",
    todo: ["Text in einen neuen Chat geben und mit dem Auftrag unten prüfen lassen.", "Die Liste abarbeiten und jede Stelle an der echten Quelle nachsehen.", "Was sich nicht belegen lässt, fliegt raus."],
    prompts: [{ t: "Prüfliste erstellen", a: `Prüf den folgenden Text streng. Erstelle eine Tabelle: Aussage | Art (Zahl, Name, Paragraf, Zitat, Behauptung) | Risiko hoch/mittel/niedrig | wo ich das nachprüfen kann. Sortiere nach Risiko. Sag mir danach, welche Sätze missverstanden werden könnten.
Text: [TEXT]` }] },
  { id: "unterwegs", title: "Unterwegs mit dem Handy", zeit: "10 Min.", i: "sprechen",
    why: "Aus der Autofahrt als Beifahrer wird ein fertiger Entwurf.",
    deutsch: "Du redest drauflos, auch durcheinander. Die KI macht Ordnung daraus.",
    berater: "Im Zug hören andere mit. Und fotografier nur, was öffentlich ist, z. B. ein Schild oder ein Plakat, keine Akten.",
    todo: ["Claude-App öffnen, mit demselben Konto anmelden.", "Mikrofon antippen und zwei Minuten frei erzählen.", "Den Auftrag unten dahinter setzen."],
    prompts: [{ t: "Gedanken sortieren", a: `Ich habe dir gerade ungeordnet etwas erzählt. Mach daraus:
1. Die Kernidee in einem Satz
2. Geordnete Stichpunkte
3. Eine Aufgabenliste: Was | Wer | Bis wann (was fehlt, markierst du mit „offen“)
Lass nichts weg und dichte nichts dazu.` }] },
  { id: "routine", title: "Deine feste KI-Routine", zeit: "15 Min.",
    why: "Erst die Gewohnheit spart wirklich Zeit.",
    deutsch: "Du brauchst nicht hundert Tricks. Drei Aufgaben, bei denen du immer die KI nimmst, reichen.",
    berater: "Klappt es bei dir, ist dein Rathaus dran: klein anfangen, eine freigegebene KI, eine Seite Regeln, eine kurze Schulung. Hol IT, Datenschutz und Personalvertretung von Anfang an dazu.",
    todo: ["Drei Aufgaben auswählen, die jede Woche wiederkommen.", "Montags den Wochenstart nutzen.", "Nach vier Wochen entscheiden: Reicht kostenlos, lohnt sich Pro, oder braucht es eine KI fürs ganze Rathaus?"],
    prompts: [
      { t: "Wochenstart am Montag", a: `[BÜROLEITUNG] übernimmt. Das steht diese Woche an (ohne Namen): [TERMINE UND AUFGABEN IN STICHPUNKTEN].
1. Sortiere: Was ist wichtig, was ist nur dringend, was kann jemand anderes machen?
2. Nenn mir die 3 wichtigsten Dinge der Woche.
3. Bei welchen Aufgaben kannst du mir einen Entwurf machen? Schlag mir vor, womit wir anfangen.` },
      { t: "KI im Rathaus einführen", a: `[VERWALTUNGSPROFI] übernimmt. Ich möchte KI in unserer Verwaltung mit [ANZAHL] Beschäftigten einführen. Mach mir einen Plan für die ersten 90 Tage auf einer Seite: Ziele, 3 risikoarme Einsatzfelder, wer beteiligt werden muss (IT, Datenschutz, Personalvertretung, Gemeinderat), Regeln, Schulung, grobe Kostenpunkte, woran ich Erfolg messe. Markiere alles, was rechtlich geprüft werden muss.` }
    ] }
];

/* ---------- Ampel-Spiel ---------- */
const QUIZ = [
  { t: "Ein Grußwort fürs Feuerwehrfest", a: "gruen", w: "Das hörst du dort sowieso alle sagen. Perfekt zum Üben." },
  { t: "Die Beschwerdemail eines Bürgers mit Name und Adresse", a: "rot", w: "Echte Person, echte Daten. Beschreib stattdessen das Anliegen in einem Satz ohne Namen." },
  { t: "Eine öffentliche Vorlage aus dem Ratsinformationssystem", a: "gruen", w: "Die kann ohnehin jeder lesen." },
  { t: "Unterlagen aus einer nichtöffentlichen Sitzung", a: "rot", w: "Nichtöffentlich bleibt nichtöffentlich, auch gegenüber einer KI." },
  { t: "Eine interne Mail ans Team, ohne Namen", a: "gelb", w: "Nur mit einer KI, die euer Rathaus freigegeben hat. Vorher gehört sie nicht hinein." },
  { t: "Der veröffentlichte Haushaltsplan", a: "gruen", w: "Öffentlich, also kein Problem. Zahlen prüfst du trotzdem nach." },
  { t: "Eine Bewerbung oder Krankmeldung", a: "rot", w: "Personaldaten und Gesundheit sind besonders geschützt." },
  { t: "Angebote aus einer laufenden Ausschreibung", a: "rot", w: "Vergabe ist vertraulich. Finger weg." },
  { t: "Deine Idee für einen Spielplatz, die noch keiner kennt", a: "gelb", w: "Keine Personendaten, aber noch intern. Beschreib sie allgemein und ohne Ort, oder nutze die freigegebene KI." },
  { t: "Glückwünsche zum 90. Geburtstag mit vollem Namen", a: "rot", w: "Lass den Namen weg: „Glückwünsche für eine Jubilarin, die 40 Jahre im Chor war“ reicht der KI, wenn man sie daran nicht erkennt. Den Namen setzt du selbst ein." }
];

/* ---------- Wörterbuch (Dolmetscher) ---------- */
const WOERTER = [
  { w: "KI / Chatbot", d: "Ein Programm, das Sprache versteht und Texte schreibt. Bekannte Namen: Claude, ChatGPT, Gemini, Copilot.", r: "Eine belesene Aushilfe, die schnell schreibt, aber dein Haus nicht kennt." },
  { w: "Prompt", d: "Das, was du in das Textfeld schreibst.", r: "Der Arbeitsauftrag." },
  { w: "Chat", d: "Ein einzelnes Gespräch mit der KI.", r: "Ein Vorgang. Neues Thema, neuer Vorgang." },
  { w: "Projekt", d: "Ein Bereich für Chats, Dateien und feste Vorgaben.", r: "Der Aktenordner mit deinem Merkzettel vorne drin." },
  { w: "Halluzination", d: "Die KI erfindet etwas und klingt dabei sicher.", r: "Jemand, der lieber rät, als „weiß ich nicht“ zu sagen." },
  { w: "Training", d: "Mit Texten lernt eine neue KI-Version dazu. Das kannst du für deine Gespräche ausschalten.", r: "Deine Unterlagen als Übungsmaterial für andere. Willst du nicht." },
  { w: "Upload / Anhang", d: "Du gibst der KI eine Datei zum Lesen.", r: "Eine Akte auf den Tisch legen. Vorher auf die Ampel schauen." },
  { w: "Platzhalter", d: "Etwas in [ECKIGEN KLAMMERN], das du durch deine Angaben ersetzt.", r: "Das leere Feld im Formular." },
  { w: "Limit", d: "So viel darfst du in einer bestimmten Zeit nutzen, danach ist Pause.", r: "Die Sprechstunde ist voll, später geht es weiter." },
  { w: "Connector", d: "Eine Verbindung zu anderen Programmen, z. B. Mail oder Kalender.", r: "Ein Schlüssel zum Aktenschrank. Fürs Dienstpostfach nur mit Freigabe der IT." },
  { w: "Auftragsverarbeitung", d: "Ein Vertrag, der regelt, wie eine Firma mit euren Daten umgeht.", r: "Die Schweigepflicht auf Papier. Darum kümmern sich IT und Datenschutz." },
  { w: "Research", d: "Die KI sucht mehrere Minuten im Internet und schreibt einen Bericht mit Quellen. In Claude Pro dabei.", r: "Ein Rechercheauftrag statt einer schnellen Auskunft." }
];

/* ---------- Auftrags-Baukasten (Kopfzeile) ---------- */
const PROMPT_HILFE = [
  { k: "rolle", t: "Wer soll dir helfen?", d: "Gib der KI eine Rolle.", typ: "wahl", wahl: ["Redenschreiber für einen Bürgermeister", "Pressereferent einer Gemeinde", "erfahrener Verwaltungsprofi", "Dolmetscher von Amtsdeutsch in Klartext", "kritischer Gemeinderat, der Schwachstellen findet", "Büroleitung, die Ordnung in meine Aufgaben bringt"] },
  { k: "lage", t: "Was ist die Lage?", d: "Zwei Sätze Hintergrund, ohne Namen.", ph: "z. B. Am Samstag eröffnen wir den neuen Radweg an der Schule.", gross: true },
  { k: "frage", t: "Was brauchst du?", d: "Eine Sache pro Auftrag.", ph: "z. B. Eine Einladung für die Webseite", gross: true },
  { k: "ziel", t: "Für wen ist es?", d: "Kinder, Presse, Gemeinderat, alle Bürger?", ph: "z. B. Familien im Ort" },
  { k: "form", t: "Wie soll es aussehen?", d: "Länge und Form.", typ: "wahl", wahl: ["kurz, höchstens 100 Wörter", "Stichpunkte", "Tabelle", "3 Vorschläge zur Auswahl", "Schritt für Schritt, immer nur ein Schritt pro Nachricht", "fertiger Text zum Vorlesen"] },
  { k: "ton", t: "Wie soll es klingen?", d: "Optional.", ph: "z. B. herzlich und bodenständig" }
];
const PROMPT_BEISPIEL = `Deine Rolle: Pressereferent einer Gemeinde.
Lage: Am Samstag um 11 Uhr eröffnen wir den neuen Radweg an der Schule.
Das brauche ich: Eine Einladung für die Webseite.
Für wen: Familien im Ort.
Form: kurz, höchstens 100 Wörter.
Ton: herzlich und bodenständig.`;

const KOPIEN = { itmail: IT_MAIL };
