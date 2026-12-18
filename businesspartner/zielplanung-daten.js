/*
 * Inhalt der Zielplanung (Businesspartner → Zielplanung), übernommen aus Justins Artefakt
 * „Lebensplanung – Leitfaden von Justin“ (Stand 17.12.2026). Texte hier ändern, die Seite baut sich daraus auf
 * (zielplanung.js). bild = Datei in /bilder/ziele/ ohne Endung.
 * Nach jeder Textänderung: node werkzeuge/zielplanung-textfassung.js (Textfassung im HTML für KI/Suche/Druck).
 */
window.SF_ZIELPLANUNG = {
  "anp": {
    "t1": [
      {
        "t": "Bucketlist", "k": "Was will ich im Leben alles machen?", "bild": ["arktis", "himalaya", "malediven", "segeln"],
        "tun": ["Werde dir bewusst, was du im Leben alles erleben, lernen und erreichen willst. Ohne Preis, ohne Machbarkeit, ohne Reihenfolge.", "Alles aufschreiben, was dir einfällt. Aussortiert wird später.", "Die Bucketlist ist nie fertig: Ergänze sie im Alltag immer wieder, sobald dir etwas einfällt."],
        "fragen": ["Was wollte ich schon als Kind machen?", "Wohin will ich reisen, was will ich einmal gesehen haben?", "Was will ich lernen, können, gewinnen?", "Was will ich für andere tun?", "Was würde ich bereuen, wenn ich es nie getan hätte?"],
        "bsp": ["Surfen lernen", "Polarlichter sehen, mit Schlittenhunden fahren", "Ein paar Wochen im Himalaya", "Heißluftballon fahren", "Tauchschein machen, mit Haien schwimmen", "Durch einen Ozean segeln", "In allen Betten der Welt schlafen: Hängematte, Nachtzug, Glasiglu, Kloster", "Eine Klasse unterrichten", "Einen Guinness World Record aufstellen", "Kampfsport lernen"],
        "bspnote": "Beispiele aus Justins Bucketlist im Lebens-Exposé (dort 60 Erlebnisse).",
        "fertig": "Eine lange, ungefilterte Liste, die du im Alltag laufend weiter ergänzt."
      },
      {
        "t": "Standard definieren", "k": "Dein Rahmen in der Lebenstimeline, mit Eventualitäten",
        "tun": ["Definiere deinen Standard: deinen Alltag, dein Leben, deinen Rahmen. Gib einfach alles rein, wie du es dir vorstellen kannst.", "Erst die Freizeit, dann die Arbeit: Nicht überlegen, wie viel du arbeiten willst und was dann an Freizeit übrig bleibt, sondern umgekehrt. Was willst du alles in deiner Freizeit machen, und wie lange arbeitest du dafür?", "Den Standard über die Lebenszeit denken: heute, in 5, in 10, in 15 Jahren und so weiter.", "Unverhandelbar und verhandelbar klären: Was in deinem Rahmen ist unverhandelbar, zum Beispiel die Arbeitszeit pro Tag? Was ist verhandelbar, zum Beispiel der Wohnort?", "Eventualitäten mitnehmen: Du weißt noch nicht, ob New York, Dubai oder Deutschland? Mit oder ohne Familie? Dann schreib die Varianten auf."],
        "gruppen": [
          { "g": "Ort & Menschen", "q": ["Wo möchte ich leben?", "Mit wem möchte ich dort leben?", "Wie lange will ich dort leben?", "Habe ich Familie?"] },
          { "g": "Alltag & Zeit", "q": ["Was will ich dort täglich machen?", "Wie viel Zeit am Tag brauche ich für die Dinge, die ich tun will, um der zu werden, der ich sein will?", "Wie viele Stunden am Tag bin ich daraus abgeleitet bereit zu arbeiten?"] },
          { "g": "Urlaub", "q": ["Wie oft möchte ich in Urlaub?", "Mit wem möchte ich in Urlaub?"] },
          { "g": "Geld & Verantwortung", "q": ["Wen unterstütze ich?", "Möchte ich meine Eltern mit Geld unterstützen?", "Was möchte ich an materiellem Reichtum?"] },
          { "g": "Vorsorge & finanzielle Freiheit", "q": ["Wie viel will ich jeden Monat sparen oder ins Depot stecken?", "Wie viel lege ich für die Altersvorsorge zurück?", "Welche Absicherung brauche ich: Krankenversicherung, BU, weitere Versicherungen?", "Ab wann will ich finanziell frei sein, also nicht mehr arbeiten müssen?"] },
          { "g": "Unverhandelbar & verhandelbar", "q": ["Was in meinem Rahmen ist unverhandelbar? Beispiel: Arbeitszeit pro Tag.", "An welchem Wert hängt es, und welchen Preis zahle ich dafür?", "Was ist verhandelbar und darf gegen Gleichwertiges getauscht werden? Beispiel: Wohnort."] },
          { "g": "Eventualitäten", "q": ["Welche Orte kommen in Frage?", "Wie sieht es mit Familie aus, wie ohne?", "Was weiß ich heute noch nicht, und welche Varianten schreibe ich dafür auf?"] }
        ],
        "timeline": ["Heute", "in 5 Jahren", "in 10 Jahren", "in 15 Jahren", "später"],
        "bsp": ["Höchstens 6 Std. Arbeit am Tag, remote", "3 Urlaube à 10 Tage: aktiv, Strand, frei", "Familie optional, 0–3 Kinder", "Haus zur Miete, ruhige Lage", "Eltern-Rente 1.000 € im Monat ab 2040", "Sparrate 1.000 € im Monat ins Depot, finanziell frei mit 55", "Varianten: Deutschland, Spanien oder Südostasien"],
        "bspnote": "Beispiel: Justins Objektdaten im Lebens-Exposé.",
        "fertig": "Dein Standard steht für jede Lebensphase, inklusive Varianten und der Arbeitsstunden, die du daraus ableitest."
      },
      {
        "t": "Pakete schnüren", "k": "Bucketlist per KI in Pakete packen",
        "tun": ["Alle Bucketlist-Punkte in eine KI werfen und in Pakete packen lassen.", "Warum: Vieles geht nur im Urlaub, und auf einer Reise lassen sich gleich mehrere Punkte erleben."],
        "prompt": "Hier ist meine Bucketlist und mein Standard (siehe unten). Pack die Punkte in sinnvolle Pakete: Was lässt sich auf einer Reise, an einem Ort oder in einem Zeitraum kombinieren? Gib jedem Paket einen Namen, die beste Reisezeit, die Dauer und die enthaltenen Punkte. Punkte, die in kein Paket passen, liste extra auf.",
        "bspnote": "Beispielpakete aus Justins Lebens-Exposé, 1:1 übernommen. Preise pro Person inkl. Flügen, Familie = 2 Erwachsene und 2 Kinder. Pakete gehören zur Bucketlist, deshalb hier mit Spanne.",
        "fertig": "Jeder Punkt steckt in einem Paket oder steht bewusst allein.",
        "pakete": [
          { "n": "Indonesien", "bild": "indonesien", "w": "Gebucht · Juni 2027", "x": "4–6 Wochen der Reise · z. B. Surfen · Bootstour · Vulkan · heiße Quellen · Tauchschein · Haie · Wakeboard", "a": "1.200–5.300 €", "f": "–" },
          { "n": "Himalaya", "bild": "himalaya", "w": "Voraussichtlich Okt.–Nov. 2027", "x": "2–3 Wochen · z. B. Everest Base Camp mit Guide · über Land nach Indien · Kloster", "a": "1.800–5.700 €", "f": "–" },
          { "n": "Arktis", "bild": "arktis", "w": "Beste Zeit Dez.–März", "x": "1 Woche · z. B. Polarlichter · Huskys · Langlauf · Sauna & Eisbad · Glasiglu", "a": "1.400–4.500 €", "f": "5.000–12.000 €" },
          { "n": "Afrika · Namibia", "bild": "namibia", "w": "Beste Zeit Mai–Okt.", "x": "2–3 Wochen · z. B. Savanne · Wüste · Linksverkehr · Dachzelt unter freiem Himmel", "a": "2.800–7.000 €", "f": "8.000–20.000 €" },
          { "n": "Afrika · Marokko", "bild": "marokko", "w": "Beste Zeit März–Mai · Okt.", "x": "4–7 Tage · z. B. Wüste · Nacht im Wüstencamp", "a": "700–2.000 €", "f": "2.500–6.000 €" },
          { "n": "Japan", "bild": "japan", "w": "2033 · Ise wird neu gebaut", "x": "2–3 Wochen · z. B. Ise-Schrein-Neubau · Meiji-Schrein · Sushi · Tee · Onsen · Kapselhotel", "a": "2.800–8.000 €", "f": "10.000–25.000 €" },
          { "n": "Malediven", "bild": "malediven", "w": "Beste Zeit Dez.–April", "x": "1 Woche · z. B. Atolle · Haie · Tauchen", "a": "1.100–6.000 €", "f": "5.000–25.000 €" },
          { "n": "Alpen", "bild": "alpen", "w": "Rad Juli–Sept. · Ski Dez.–März", "x": "1 Woche · z. B. Transalp mit dem Rad · Skifahren · Bob · Langlauf", "a": "800–2.500 €", "f": "4.000–10.000 € (Ski)" },
          { "n": "Ruhe", "bild": "ruhe", "w": "Camino Apr.–Juni · Sept.–Okt.", "x": "3–4 Wochen verteilt · z. B. Camino · Hütte ohne Internet · 4 Tage allein", "a": "1.550–4.700 €", "f": "900–2.500 € (Hütte)" },
          { "n": "Ozean", "bild": "segeln", "w": "Atlantik Nov.–Dez.", "x": "3 Wochen · z. B. Atlantik als Mitsegler · oder Kreuzfahrt", "a": "800–5.000 €", "f": "2.500–8.000 € (Kreuzfahrt)" },
          { "n": "Kung-Fu · China", "bild": "shaolin", "w": "Option · ungewiss", "x": "ca. 6 Wochen · z. B. 4 Wochen Schule am Songshan-Shaolin · Qigong · im Winter kalt", "a": "1.500–5.050 €", "f": "–" }
        ]
      },
      {
        "t": "Fahrgestell & Fahrer", "k": "Ziele für Körper, Geist und Seele",
        "tun": ["Jetzt geht es um dich selbst: Was willst du mit deinem Körper, deinem Geist und deiner Seele erreichen?", "Oft kosten diese Ziele kaum Geld, gehören aber genauso auf die Liste."],
        "fragen": ["Was will ich sportlich erreichen?", "Wie viele Bücher will ich lesen?", "Was will ich als Hobby erreichen?", "Was will ich erleben, das kein Geld kostet?", "Welche Gewohnheiten will ich haben?"],
        "bsp": ["200 kg Bankdrücken", "6 Bücher im Jahr lesen", "An einem Podcast teilnehmen", "Wing Chun bis zum Sifu", "Täglich 5 Minuten bewusst atmen"],
        "bspnote": "Justin: „Der Körper ist der Geländewagen, Geist und Seele sind der Innenraum.“",
        "fertig": "Für Körper, Geist und Seele steht mindestens ein Ziel."
      },
      {
        "t": "Kosten real machen", "k": "Zielpreis für den Kern, Budget und Premium für Erlebnisse",
        "tun": ["Alles aus Schritt 1 bis 4 in eine KI werfen und kostentechnisch real machen lassen.", "Unverhandelbares, also dein Standard und dein Kern: ein fester Zielpreis mit höchstens ±10 % Spielraum. Keine Spannen über ganze Lebensbereiche, so weißt du genau, welchen Preis du zahlst.", "Bucketlist und Verhandelbares: Budget und Premium, mit Beschreibung, was das jeweils heißt, und wo Budget möglich ist und wo keine Option.", "Gibt dir die Möglichkeit, langfristig auch zu substituieren, falls sich der Weg ändert."],
        "prompt": "Mach alle folgenden Punkte (Standard, Pakete, Fahrgestell & Fahrer) kostentechnisch real, Stand heute. Teile sie in zwei Gruppen. Erstens das Unverhandelbare aus meinem Standard: Gib dafür je einen festen Zielpreis an, monatlich je Lebensphase, mit höchstens ±10 % Spielraum und ohne Spannen über ganze Lebensbereiche. Zweitens Bucketlist, Pakete und Verhandelbares: Gib dafür einen Budget- und einen Premium-Preis an, pro Person inklusive Anreise, und beschreibe in einem Satz, was Budget und was Premium hier konkret bedeutet. Markiere, wo Budget eine echte Option ist und wo nicht, zum Beispiel bei Sicherheit oder Gesundheit. Nenne bei verhandelbaren Punkten mögliche Substitute mit ähnlichem Wert. Rechne Sparraten, Depot, Altersvorsorge, Versicherungen und Krankenversicherung als feste Posten mit ein und zeige meinen monatlichen Netto-Bedarf je Lebensphase in zwei Blöcken: Privates Leben und Planung & Absicherung.",
        "bsp": ["Unverhandelbar: Wohnen in ruhiger Lage, Zielpreis z. B. 1.800 € im Monat (±10 %), keine Spanne von 1.000 bis 4.000 €", "Flug nach Asien: Budget = Economy mit Umstieg, Premium = Business direkt", "Everest-Trek: Budget = Gruppe mit Guide, Premium = Luxus-Trek; ohne Guide ist keine Option", "Substitut: Indonesien ist geplant, ein Freund fragt nach Marokko. Weil du die realen Kosten kennst und es einen ähnlichen Wert hat, kannst du tauschen."],
        "fertig": "Jeder unverhandelbare Punkt hat einen festen Zielpreis, jedes Erlebnis zwei Preise und den Vermerk, ob Budget geht."
      },
      {
        "t": "Lebens-Exposé erstellen", "k": "per KI, mit GEZ und Stundenwert", "gez": true,
        "tun": ["Das gesamte Ergebnis wieder in eine KI geben und ein Lebens-Exposé erstellen lassen.", "Visuell ansprechend: Kernfakten auf den ersten Blick, Details findet man, wenn man will.", "Wer es sieht, erkennt sofort: Das ist das Ziel, das ist der Weg, das ist der Preis.", "Preise in GEZ: Geld, Energie, Zeit.", "Dazu: wann du finanziell frei bist, und eine Kurzfassung (Netto-Bedarf, Karriereplan, Zielblatt), die du in jeden weiteren KI-Auftrag kopierst.", "Durchschnittlichen Stundenwert berechnen, den man verdienen muss. Nur ¾ der Zeit verdient Geld, ¼ ist Buchhaltung und Ähnliches."],
        "prompt": "Du bist professioneller Unternehmensberater, Zielplaner, Immobilienmakler und Grafikdesigner. Erstelle aus allem ein Lebens-Exposé im Stil eines Immobilien-Exposés. Es soll visuell ansprechend sein: Kernfakten auf den ersten Blick, Details für alle, die sie suchen. Wer es sieht, soll sofort erkennen, was das Ziel ist, was der Weg ist und welchen Preis man dafür zahlt. Gib jedem Ziel ein Preisschild in GEZ: Geld, Energie und Zeit. Für das Unverhandelbare steht ein fester Zielpreis, Spannen von Budget bis Premium nur bei Erlebnissen und Verhandelbarem. Berechne den durchschnittlichen Stundenwert, den ich verdienen muss, um mir das Exposé zu leisten. Rechne mit meinen Arbeitsstunden aus dem Standard; nur drei Viertel davon bringen Geld, ein Viertel geht für Buchhaltung, Vor- und Nachbereitung drauf. Zeige den Wert pro Arbeitsstunde und pro abrechenbarer Stunde. Berechne außerdem, ab wann ich finanziell frei bin: welches Vermögen ich brauche, damit es meinen Netto-Bedarf dauerhaft deckt, und in welchem Jahr ich es mit meinen Sparraten und meiner Altersvorsorge erreiche; nenne die angenommene Rendite. Schließe mit einer Kurzfassung zum Weitergeben an eine KI in drei Teilen: 1. Monatlicher Netto-Bedarf (Privates Leben, Planung & Absicherung, Summe), 2. Karriere- und Einkommensplan (welches Einkommen bis wann, was ich dafür pro Monat tun muss), 3. Zielblatt mit Datum je Bereich (Body, Being, Balance, Business). Diese Kurzfassung kopiere ich später in jeden weiteren KI-Auftrag.",
        "bsp": ["Justins Lebens-Exposé"],
        "fertig": "Ein Exposé mit GEZ-Preisschildern, Stundenwert, dem Jahr deiner finanziellen Freiheit und einer Kurzfassung für weitere KI-Aufträge."
      },
      {
        "t": "Exposé sichten", "k": "Bist du bereit, den Preis zu zahlen?",
        "tun": ["Beim ersten Durchschauen nicht nur fragen, ob es dir gefällt und ob es passt, sondern: Bist du bereit, den Preis zu bezahlen, der dafür nötig ist, in Geld, Energie und Zeit (GEZ)?", "Falls nicht: Ziel anpassen oder streichen. Ein gestrichenes Ziel ist kein Scheitern, sondern macht Platz für die Ziele, für die du den Preis wirklich zahlst.", "Denk an die Medaille: Vorne sieht sie schön aus, aber jede Medaille hat auch eine Rückseite.", "Erst wenn dir klar ist, welchen Preis du bewusst zahlst, steht ein klares Warum."],
        "fragen": ["Bin ich bereit, für jedes Ziel den Preis in Geld, Energie und Zeit zu bezahlen?", "Gegenprobe: Du willst ein Haus für 5 Millionen. Wenn du jetzt 5 Millionen auf dem Konto hättest, würdest du das Haus wirklich kaufen?", "Was würde ich mit dem Geld, der Energie und der Zeit stattdessen machen?", "Stimmen alle Zahlen? Fehlt etwas, ist etwas zu viel?"],
        "bsp": ["Medaille: „Jede Medaille hat zwei Seiten.“", "Haus für 5 Millionen: Würdest du es kaufen, wenn das Geld schon da wäre? Wenn nein, ist es nicht dein Ziel, sondern ein Bild.", "Preis kurzfristig: Einbußen im Einkommen, damit du bei höchstens 6 Stunden am Tag bleibst.", "Preis beim Reisen: Du lässt Freunde hier.", "Preis für viel Einkommen: Du gehst nicht auf jeden Geburtstag."],
        "fertig": "Für jedes Ziel sagst du ja zum Preis in GEZ, alles andere ist gestrichen. Das ist die finale Fassung."
      },
      {
        "t": "Podcast erstellen", "k": "Audio-Zusammenfassung, ausführlich",
        "tun": ["Das ganze Exposé in Google Drive hochladen.", "Audio-Zusammenfassung erstellen, Detail: lang. So entsteht dein Podcast."],
        "bsp": ["Das Lebens-Exposé für 215 Euro Stundenlohn"],
        "bspnote": "Justins eigener Podcast.",
        "fertig": "Eine Audiodatei liegt vor."
      },
      {
        "t": "Podcast anhören", "k": "Ist das Exposé vollständig und verständlich?",
        "tun": ["Den Podcast anhören.", "Prüfen, ob das Exposé vollständig ist und ob es richtig interpretiert werden kann."],
        "fragen": ["Hat die Zusammenfassung etwas falsch verstanden? Dann ist das Exposé an der Stelle unklar.", "Fehlt etwas, das mir wichtig ist?"],
        "fertig": "Der Podcast gibt dein Ziel so wieder, wie du es meinst."
      },
      {
        "t": "Sinne koppeln", "k": "Jeder Sinn bekommt einen Anker", "sinne": true,
        "tun": ["Wenn du dich mit deinen Zielen beschäftigst, koppel deine Sinne daran. So verbindest du deine Gedanken mit äußeren Einflüssen.", "Schmecken: Etwas, das zu deinem Ziel passt. Beispiel: Du willst ans Meer ziehen? Dann nimm bei der Visualisierung ein bisschen Salz.", "Hören: Leg dir etwas auf die Ohren, das dich daran erinnert, wie du dort bist. Musik oder dein eigener Podcast.", "Riechen: Nimm einen Geruch, den du riechen willst, wenn du an deine Ziele denkst. Ein Parfüm, ein Obst.", "Sehen: Im besten Fall ein Vision Board. Lass dir von einer KI eines erstellen, für deinen Laptop und für dein Handy.", "Fühlen: Ein Gegenstand, der dich an dein Ziel erinnert."],
        "fragen": ["Welcher Geschmack gehört zu meinem Ziel?", "Welche Musik bringt mich gedanklich dorthin?", "Welcher Duft?", "Welche Bilder kommen auf mein Vision Board?", "Welchen Gegenstand kann ich in die Hand nehmen?"],
        "prompt": "Erstelle mir aus meinem Lebens-Exposé ein Vision Board als Hintergrundbild, einmal für den Laptop (16:9) und einmal fürs Handy (9:16). Zeige die wichtigsten Ziele als Bilder: Orte, Erlebnisse, Körper, Menschen. Wenig Text, höchstens ein kurzer Satz. Die Stimmung soll sich so anfühlen, als wäre ich schon dort.",
        "fertig": "Du die Sinne gekoppelt hast, die sich am natürlichsten anfühlen. Alle Sinne liefern die höchste Erfolgswahrscheinlichkeit."
      },
      {
        "t": "Visualisierung nach Neville Goddard", "k": "Lässt es dein Herz höher schlagen?", "szene": "suedthai",
        "tun": ["Begib dich in die Visualisierung nach Neville Goddard. Wenn du sie noch nicht kennst, beschäftige dich damit.", "Sie zeigt dir, ob dein Ziel dein Herz wirklich höher schlagen lässt.", "Beispiel: Du bist am Strand. Du riechst das Salzwasser, du schmeckst das Salzwasser. Du hörst das Meeresrauschen und Kinderlachen. Du fühlst den Sand unter den Füßen, die Wärme, die Sonne auf deiner Haut. Dann wiederholst du: „Ist es nicht wundervoll? Danke.“", "Falls ja, hilft sie dir, es visuell greifbar zu machen."],
        "fragen": ["Stell dir die Szene mit allen Sinnen vor: riechen, schmecken, hören, fühlen, sehen.", "Dann: „Ist es nicht wundervoll? Danke.“", "Gegencheck: Wie fühlt sich dein jetziges Leben in derselben Übung an?"],
        "bsp": ["Extern: Neville Goddard, „Feeling Is the Secret“ (1944)"],
        "fertig": "Du weißt, ob dein Herz höher schlägt, und hast eine Szene, die du abrufen kannst."
      },
      {
        "t": "Mantren", "k": "Drei Mantren per KI",
        "tun": ["Wenn du es sauber ausgearbeitet hast, weißt du, was für eine Person du sein willst.", "Gib der KI die Aufgabe, Mantren für dich zu erstellen. Empfehlung: drei.", "1. Morgen- und Abendmantra auf Deutsch oder in deiner Muttersprache.", "2. Ein Mantra für schlechte Zeiten.", "3. Ein kurzes Mantra auf Englisch: vor dem Schlafen, zum Abschalten, um Ruhe zu finden oder zu meditieren."],
        "prompt": "Hier ist mein Lebens-Exposé und eine Beschreibung der Person, die ich sein will. Erstelle mir drei Mantren: 1. Ein Morgen- und Abendmantra auf Deutsch, vier bis sechs kurze Sätze im Präsens. 2. Ein Mantra für schlechte Zeiten, das mich an mein Fundament erinnert. 3. Ein sehr kurzes Mantra auf Englisch zum Abschalten, Einschlafen und Meditieren, wenige Worte im Rhythmus des Atems.",
        "bsp": ["Morgen & Abend: „Ich bin der ruhige Tempel und der tanzende Krieger. Meine Stärke wächst in der Stille. Meine Energie fließt in Leichtigkeit. Jede Welle im Außen ist endlich, mein Fundament in mir bleibt. Ich gehe auf, teile mein Licht und ich genieße diesen Tag.“", "Schlechte Zeiten (Vorschlag): „Alles ist vergänglich. Auch diese Welle hört auf. Mein Tempel steht, meine Wurzeln halten. Ich atme, ich bleibe, ich wachse.“", "Kurz, Englisch: „Still. Still temple. Strong core. Waves pass. Roots remain. Nothing to chase. Here and now.“"],
        "bspnote": "Justins eigene Mantren. Das Mantra für schlechte Zeiten ist ein Vorschlag nach Justins Idee „Alles ist vergänglich“ und „Die Welle hört auf“.",
        "fertig": "Drei Mantren mit festem Zeitpunkt."
      },
      {
        "t": "Mit Menschen darüber reden", "k": "passiert normalerweise von selbst",
        "tun": ["Fang an, mit Menschen über deine Ziele zu reden: „Das will ich konkret erreichen.“", "Wenn du dich mit allem beschäftigst, mit Exposé, Podcast, Visualisierung und Mantren, passiert das normalerweise von selbst."],
        "fragen": ["Wem erzähle ich von meinen Zielen?", "Wer bestärkt mich, wer bremst?"],
        "fertig": "Mindestens ein Mensch kennt dein Ziel."
      }
    ],
    "zwischen": "Zwischenziel erreicht: Deine Ziele sind ausgearbeitet. Du weißt, was du willst, was es kostet und wer du dafür sein willst.",
    "t2": [
      {
        "t": "6-Monats-Strategie", "k": "Body, Business, Being & Balance", "e": "🎯",
        "tun": ["Entwirf eine 6-Monats-Strategie in drei Spalten: Body, Business und Being & Balance. Being und Balance kannst du auch getrennt machen.", "Body: welche sportlichen und körperlichen Ziele du hast.", "Business: welche Business-Ziele du in den nächsten 6 Monaten hast.", "Being & Balance: welche Ziele du als Person hast, zum Beispiel Bücher lesen, und was dich im Gleichgewicht hält.", "Oben in jede Spalte ein Kästchen mit einem Handyfoto von dir: Body oberkörperfrei. Business mit schönerem Aussehen oder schöneren Klamotten, mit einer Person, die dir wichtig ist, oder mit einem Vorbild beim Arbeiten. Being & Balance ein Foto, auf dem du einfach lachst und tust, was du in dem Moment wirklich willst.", "Darunter in Stichpunkten deine Ziele und die Schritte, die dich dorthin führen.", "Am einfachsten: Kopiere unten den KI-Auftrag in Claude und häng dein Lebens-Exposé an. Du bekommst genau diese Seite, und deine Fotos fügst du dort per Klick in die Kästchen ein. Danach als PDF speichern.", "Als PDF oder Bild, sodass du es jeden Tag anschauen kannst. Hinterlege es in Dominos."],
        "spalten": [{ "t": "Body", "bild": "body", "foto": "Dein Foto oberkörperfrei" }, { "t": "Business", "bild": "business", "foto": "Schöner Look, wichtige Person oder Vorbild" }, { "t": "Being & Balance", "bild": "balance", "foto": "Du lachst und tust, was du wirklich willst" }],
        "fragen": ["Wo will ich in 6 Monaten körperlich stehen?", "Was will ich in 6 Monaten im Business erreicht haben?", "Wer will ich in 6 Monaten als Person sein?", "Was hält mich dabei im Gleichgewicht?"],
        "bsp": ["Body: Kniebeuge 160 kg, Kreuzheben 160 kg, Bankdrücken 95–100 kg", "Business: dein wichtigstes Ziel aus dem Lebens-Exposé, zum Beispiel ein Umsatzziel", "Being & Balance: Buch fertig überarbeiten, 6 Bücher im Jahr, täglich 5 Minuten atmen, Asien-Reise starten, Wing Chun, Meditation"],
        "prompt": "Erstelle aus meinem Lebens-Exposé (hängt an oder steht unten) meine 6-Monats-Strategie als eine einzige Seite zum täglichen Anschauen. Baue sie als interaktive Seite (Artefakt), die ich am Handy und am Rechner öffnen, ausdrucken und als PDF oder Bild speichern kann.\n\nAUFBAU\n- Oben ein Titel: „Meine 6-Monats-Strategie“, darunter der Zeitraum (heute bis heute + 6 Monate).\n- Darunter drei gleich breite Spalten nebeneinander (am Handy untereinander): Body | Business | Being & Balance.\n- Ganz oben in jeder Spalte ein Bildkästchen im Querformat (ca. 16:13) mit gestricheltem goldenem Rahmen und abgerundeten Ecken, darunter der Spaltentitel groß in einer eleganten Serifenschrift und eine kurze graue Zeile, welches Foto hineingehört.\n- In jedes Kästchen kann ich per Klick oder Tippen ein Foto von meinem Handy einfügen (Datei-Auswahl, auch Kamera). Das Foto füllt das Kästchen (object-fit: cover) und bleibt gespeichert, auch nach dem Neuladen (im Browser, z. B. localStorage). Unten rechts im Kästchen ein kleiner heller Knopf „＋ Bild von dir“, nach dem Einfügen „Bild ändern“.\n- Solange kein Foto drin ist, zeigt jedes Kästchen eine gezeichnete Platzhalter-Illustration als SVG im flachen Strichstil (dunkelbraune Konturen, warme Farben):\n  • Body: eine lächelnde, oberkörperfreie männliche Person mit angedeuteten Muskeln, heller cremefarbener Hintergrund. Foto-Hinweis: „Dein Foto oberkörperfrei“.\n  • Business: zwei lächelnde Personen im dunkelblauen Anzug mit Krawatte nebeneinander, beiger Hintergrund. Foto-Hinweis: „Schöner Look, wichtige Person oder Vorbild“.\n  • Being & Balance: eine lächelnde, tanzende Frau im pinken Kleid mit erhobenen Armen vor einem wunderschönen Hintergrund (Sonne, grüne Hügel, Blüten, kleine goldene Funken). Foto-Hinweis: „Du lachst und tust, was du wirklich willst“.\n- Unter jedem Kästchen meine Ziele für die nächsten 6 Monate in kurzen Stichpunkten, dann die Schritte dorthin Monat für Monat (Monat 1 bis 6, je eine Zeile).\n  • Body: sportliche und körperliche Ziele.\n  • Business: Business-Ziele mit Zahlen aus meinem Exposé, dazu die Taktung pro Monat (Umsatz, Ersttermine B1, Partner-Ersttermine P1) und, falls im Exposé, der nächste Karriereschritt.\n  • Being & Balance: Ziele als Person (zum Beispiel Bücher) und was mich im Gleichgewicht hält.\n- Alle Texte kann ich direkt auf der Seite anklicken und ändern, die Änderungen bleiben gespeichert.\n\nDESIGN\n- Warmer cremefarbener Hintergrund, weiße Karten mit feinem goldenem Rand und weichem Schatten, Akzentfarbe Gold (#cc9b00), Überschriften in Cormorant Garamond, Text in Manrope.\n- Klar, ruhig und auf einen Blick lesbar. Ein Knopf „Drucken / als PDF speichern“, der nur die Seite ohne Knöpfe druckt (A4 quer).\n\nWenn dir für eine Spalte Angaben fehlen, frag mich kurz, bevor du die Seite baust."
      },
      {
        "t": "Tägliche Aktivitäten & Umfeld", "k": "die Person werden, die du sein willst", "e": "🧭",
        "tun": ["Erstelle eine Kalendereinladung namens „Dominos“, die Montag bis Freitag immer drin ist. Hinterlege darin dein Lebens-Exposé, deinen Podcast und alles, was dich irgendwie an deine Ziele erinnert.", "Täglich: Dominos öffnen und die 6-Monats-Strategie mindestens einmal anschauen.", "Lege deine täglichen Aktivitäten darauf aus, die Person zu werden, die du sein willst, deine Ziele zu erreichen und deinen Rahmen einzuhalten.", "Business-Aktivitäten.", "Musik von Menschen hören, die die Lebenseinstellung haben, die du haben willst.", "Serien schauen, deren Hauptfigur diese Lebenseinstellung hat.", "Dich mit Menschen umgeben, die eine ähnliche Lebenseinstellung haben oder dich in einem Bereich weiterbringen: Spaß, Entwicklung, Polarität."],
        "fragen": ["Welche Aktivitäten bringen mich jeden Tag meinem Ziel näher?", "Welche Musik, Serien und Menschen in meinem Umfeld helfen mir, mein Denken, Reden und Handeln in Einklang zu bringen und zu meiner Wunschidentität zu kommen?", "Denken → Reden → Handeln: Nur wenn die im Einklang sind, bist du authentisch."],
        "bsp": ["Täglich: Lesen, etwas, das Geld bringt, Sport, Meditation, Dehnen, ein Umfeld, das passt"]
      },
      {
        "t": "Bring den Müll raus", "k": "Radikal ausmisten", "e": "🗑️",
        "tun": ["Wirf alles raus, was dich im Leben kastriert, einschränkt, blockiert oder deine Kreativität zerstört, egal wie.", "Einfach alles rausschmeißen, was dich irgendwie kaputt macht.", "Gegenstände: Sachen, die du nicht mehr brauchst, Klamotten oder Ähnliches.", "Gedanken: Verbanne das Giftige aus deinen Gedanken und aus dem, was du dir selbst sagst.", "Menschen: Wirf raus, wer dich runterzieht, vergiftet oder einschränkt.", "Termine: Wirf Termine raus, die dich deinem Ziel nicht näher bringen.", "So hast du mehr Platz für das, was du sein willst und wer du sein willst."],
        "fragen": ["Welche Gegenstände brauche ich nicht mehr?", "Welche Sätze sage ich mir selbst, die mich klein halten?", "Welche Menschen ziehen mich runter oder blockieren mich?", "Welche Termine in meinem Kalender bringen mich nicht weiter?", "Was raubt mir Energie oder Kreativität?"],
        "bsp": ["Kleiderschrank: alles raus, was du ein Jahr nicht getragen hast", "Gedanke „Das kann ich nicht“ ersetzen durch dein Mantra", "Kontakt reduzieren zu jemandem, der dich jedes Mal klein macht", "Kalender durchgehen: Jeder Termin, der nicht auf dein Ziel einzahlt, fliegt raus"]
      },
      {
        "t": "Machbarkeitscheck", "k": "Ist gegen Soll, GEZ-Preis-Check, Engpässe lösen", "e": "⚖️",
        "tun": ["Checke deinen Ist-Zustand im Vergleich zum Soll-Zustand.", "Schreib auf, was sich ändern muss, um den Soll-Zustand zu erreichen.", "Wird dein Standard weiterhin eingehalten? Zum Nachschauen: Lebensplanung Punkt 2", "Falls nicht: Engpässe lösen. Auch Rausschmeißen, was nicht direkt auf das Ziel einzahlt, ist eine Lösung.", "GEZ-Preis-Check: Geh jedes Ziel durch und frag dich ehrlich, ob du bereit bist, den Preis in Geld, Energie und Zeit zu zahlen. Wenn nein: Ziel killen. Lieber wenige Ziele, für die du alles gibst, als viele, die dich nur belasten."],
        "fragen": ["Wo stehe ich heute? Einkommen, Stunden, die ich am Tag arbeite, Stundenwert, körperlich und Sport und so weiter.", "Was ist der eine Engpass, und wie löse ich ihn: delegieren, automatisieren, rausschmeißen?", "Bin ich für jedes Ziel bereit, den Preis in GEZ zu zahlen? Wenn ich ehrlich bin: Welches Ziel kille ich?"],
        "bsp": ["Engpass Zeit: Assistenz einstellen", "Preis für viel Einkommen: Du gehst nicht auf jeden Geburtstag.", "Preis beim Reisen: Du lässt Freunde hier.", "Preis kurzfristig: weniger Einkommen, damit du bei höchstens 6 Stunden am Tag bleibst.", "Haus für 5 Millionen: Würdest du es kaufen, wenn das Geld schon da wäre? Wenn nein: killen, es ist ein Bild, kein Ziel."]
      }
    ],
    "roots": { "von": 10, "bis": 12, "text": "Roots: Schaffe Dinge, die dich daran erinnern, wer du bist und wer du sein willst." },
    "hinweis": "Alles in dieser Schritt-für-Schritt-Anleitung darf dynamisch und iterativ angepasst, gekürzt, ergänzt und erweitert werden. Es darf ein lebendiges Dokument sein.",
    "tipp": "Schaffe dir ein Buch an, in das du deine Bucketlist-Punkte, deine Ziele und Ähnliches einträgst. Sobald du auf eine Idee kommst, kannst du sie direkt eintragen. Bewusst nicht mit dem Handy oder dem Computer, sondern analog.",
    "zeit": "Zielarbeit ist ein dauerhafter Prozess, kein Projekt für ein Wochenende. Nimm dir gemütlich Zeit, deine Gedanken zu machen, vor allem für die Bucketlist-Punkte. Vieles fällt dir erst im Alltag ein."
  },
  "shortcut": {
    "t": "Ein Auftrag für alles", "k": "Pakete, Kosten und Exposé in einem Rutsch",
    "warn": "Der Schnellweg bringt dir nicht den vollen, ausführlichen Mehrwert und damit auch nicht die volle Wirkung deiner Ziele. Die Wirkung entsteht in der Zeit, die du dir für deine Gedanken nimmst. Nutze den Shortcut für einen ersten Entwurf, nicht als Ersatz.",
    "tun": ["Erstens deine Bucketlist: Dinge, die du im Leben mal machen willst. Stichpunkte, so wie sie dir gerade einfallen.", "Zweitens dein Standard: wie du leben willst, so detailliert wie möglich. Materiell (Wohnung, Auto, Essen, Urlaub, Sparrate, Altersvorsorge, Versicherungen) und immateriell, also deine Rahmen (Arbeitszeit pro Tag, freie Tage pro Woche, Zeit für Familie und Sport, Wohnort).", "Ergänze ein paar Ziele für Körper, Geist und Seele (Bücher lesen, 200 kg Squats, jeden Tag meditieren).", "Kopiere den KI-Auftrag unten, häng deine Stichpunkte an und schick alles in einem Rutsch ab.", "Lies das Ergebnis in Ruhe durch und frag nach, wo etwas nicht passt.", "Für Visualisierung: Starte bei Lebensplanung Punkt 8."],
    "fehlt": ["Die Leitfragen für jede Lebensphase, die deinen Standard wirklich klar machen", "Das Sichten mit dem Preis-Check: Bist du bereit, den Preis in GEZ zu zahlen?", "Podcast, Sinne koppeln, Goddard und Mantren, die die Ziele in dir verankern", "Das Reden mit Menschen über deine Ziele"],
    "fertig": "Du hast einen ersten Entwurf deines Lebens-Exposés mit Paketen, Zielpreisen, Stundenwert, finanzieller Freiheit und einer Kurzfassung für weitere KI-Aufträge.",
    "prompt": "Du bist professioneller Unternehmensberater, Zielplaner, Immobilienmakler und Grafikdesigner. Unten stehen meine Bucketlist, mein Standard (wie ich leben will, inklusive Varianten) und meine Ziele für Körper, Geist und Seele. Mach daraus in einem Durchgang Folgendes: 1. Pack die Bucketlist-Punkte in sinnvolle Pakete, die sich auf einer Reise, an einem Ort oder in einem Zeitraum kombinieren lassen, mit Name, bester Reisezeit, Dauer und enthaltenen Punkten. 2. Mach alles kostentechnisch real, Stand heute: Für das Unverhandelbare aus meinem Standard einen festen Zielpreis pro Monat und Lebensphase (höchstens ±10 %), für Pakete und Verhandelbares je einen Budget- und einen Premium-Preis mit kurzer Erklärung und dem Vermerk, wo Budget keine Option ist. 3. Erstelle daraus ein Lebens-Exposé im Stil eines Immobilien-Exposés: visuell ansprechend, oben die große Übersicht, darunter die Details. Gib jedem Ziel ein Preisschild in GEZ: Geld, Energie und Zeit. 4. Berechne den durchschnittlichen Stundenwert, den ich verdienen muss, mit meinen Arbeitsstunden aus dem Standard; nur drei Viertel davon bringen Geld. Zeige den Wert pro Arbeitsstunde und pro abrechenbarer Stunde. 5. Rechne Sparraten, Altersvorsorge und Absicherung in den Netto-Bedarf ein und berechne, ab wann ich finanziell frei bin (angenommene Rendite nennen). 6. Schließe mit einer Kurzfassung in drei Teilen: Monatlicher Netto-Bedarf, Karriere- und Einkommensplan, Zielblatt mit Datum je Bereich. Wenn dir für einen Punkt wichtige Angaben fehlen, frag mich zuerst kurz nach."
  }
};
