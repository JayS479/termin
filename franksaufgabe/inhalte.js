/* Inhalte für /franksaufgabe/. Texte hier ändern, Aufbau siehe /aufgaben/app.js.
   Achtung: öffentliches Repo. Keine internen Notizen, keine Kundendaten, Screenshots nur ohne echte Namen und Nummern.

   Screenshot nachreichen: Bild nach franksaufgabe/bilder/ legen und unten bei fotos die datei eintragen.
   Vorgesehene, noch leere Plätze sieht man unter /franksaufgabe/?plaetze=1. Importdatei: download.datei in Schritt 2. */
window.AUFGABEN = {
  key: 'sf_aufgaben_frank_v1',
  fotos: {
    'iphone-export': { datei: '', alt: 'Kontakte-App am iPhone mit dem Menüpunkt „Export“' },
    'vorlage-laden': { datei: '', alt: 'Thronblick, Netzwerkanalyse: Importvorlage oben rechts herunterladen' },
    'vorlage-ausgefuellt': { datei: '', alt: 'Importvorlage mit Beispielpersonen ab Zeile 5' },
    'import': { datei: '', alt: 'Thronblick, Netzwerkanalyse: Datei importieren' },
    'dubletten': { datei: '', alt: 'Thronblick: Dublettenprüfung' },
    'liste-zuordnen': { datei: 'bilder/liste-zuordnen.png', alt: 'Thronblick-Tabelle mit aufgeklapptem Listen-Menü in der Spalte „Liste“, Namen geschwärzt' }
  },
  alleKnopf: 'Ganzer Schritt ist erledigt',
  fragen: [
    { t: 'Sind alle deine Telefonkontakte schon in Thronblick?', erledigt: ['handy', 'vorlage', 'import'], ja: 2, nein: 1 },
    { t: 'Hast du alle Telefonkontakte schon als VCF-Datei exportiert?', erledigt: ['handy'],
      ja: { start: 'vorlage', antwort: 'Super, die Datei hast du schon. Du überträgst sie jetzt in die Importvorlage.' },
      nein: { start: 'handy', antwort: 'Dann beginnst du ganz vorne und holst zuerst deine Telefonkontakte.' } },
    { t: 'Hast du auch Instagram, Familie, Schule, Arbeit und Vereine schon komplett ergänzt?', erledigt: ['erweitern'],
      ja: { start: 'listen', antwort: 'Stark, deine Basis steht. Jetzt markierst du jede Person.' },
      nein: { start: 'erweitern', antwort: 'Die Telefonkontakte sind drin. Jetzt holst du alle dazu, die nicht im Handy stehen.' } }
  ],
  stationen: [
    { id: 'handy', titel: 'iPhone-Kontakte als VCF-Datei exportieren', kurz: 'Am Ende hast du eine Datei mit allen Kontakten.', bild: 'fernglas', farbe: '#b8452f',
      bloecke: [{ teile: [
        { t: 'Öffne am iPhone die App „Kontakte“.' },
        { t: 'Tippe links oben auf „Listen“.' },
        { t: 'Lege den Finger auf die Liste mit allen Kontakten und halte ihn dort.', foto: 'iphone-export' },
        { t: 'Tippe auf „Export“, lass Name, Telefon und E-Mail ausgewählt und tippe auf „Fertig“.' },
        { t: 'Schick dir die Datei per Mail und speichere sie am Laptop.', d: 'Sie endet auf „.vcf“.' }],
        html: `<details class="mehr"><summary>Klappt das nicht?</summary><div>Öffne am Laptop <a href="https://icloud.com/contacts" target="_blank" rel="noopener">icloud.com/contacts</a>, wähle „Alle Kontakte auswählen“ und dann über die Aktionstaste „vCard exportieren“. Dafür muss „Kontakte“ in den iCloud-Einstellungen des iPhones eingeschaltet sein (<a href="https://support.apple.com/de-de/guide/icloud/mmfba748b2/icloud" target="_blank" rel="noopener">Anleitung von Apple</a>).</div></details>` }] },

    { id: 'vorlage', titel: 'Kontakte in die Importvorlage übertragen', kurz: 'Aus deiner Datei wird eine Liste, die Thronblick versteht.', bild: 'checkliste', farbe: '#b0620f',
      bloecke: [
        { titel: 'VCF-Datei in eine Tabelle umwandeln', teile: [
          { t: 'Öffne am Laptop <a href="https://contacts.google.com" target="_blank" rel="noopener">contacts.google.com</a>, klicke links auf „Importieren“ und wähle deine VCF-Datei aus.', d: '<a href="https://support.google.com/contacts/answer/15147365?hl=de&co=GENIE.Platform%3DDesktop" target="_blank" rel="noopener">Anleitung von Google</a>' },
          { t: 'Setze bei einem Kontakt das Häkchen und wähle oben in der Auswahl „Alle“.' },
          { t: 'Klicke oben rechts auf die drei Punkte, dann auf „Exportieren“ und wähle „Google CSV“.' }] },
        { titel: 'Vorlage vorbereiten', teile: [
          { t: 'Lade hier die leere Importvorlage herunter.', d: 'Öffne sie und deine CSV-Datei in Google Sheets. Die Vorlage findest du auch in Thronblick in der Netzwerkanalyse oben rechts.', foto: 'vorlage-laden', download: { datei: 'dateien/Importvorlage-Netzwerkanalyse.xlsx', t: 'Importvorlage laden' } },
          { t: 'Stelle die Spalte „Bemerkung“ auf „Nur Text“.', d: 'Dort kommen die Telefonnummern hinein. Sonst verschwinden das Plus oder die Null am Anfang.' }] },
        { titel: 'Vorlage ausfüllen', text: 'Diese Spalten füllst du aus:', html: `<dl class="merke">
          <div><dt>Name</dt><dd>Vor- und Nachname zusammen in eine Zelle</dd></div>
          <div><dt>Mit Telefonnummer</dt><dd>1, wenn du die Nummer hast, sonst leer</dd></div>
          <div><dt>Social Media</dt><dd>1, wenn ihr auf Instagram, LinkedIn oder Facebook verbunden seid</dd></div>
          <div><dt>Alter</dt><dd>Auswahl im Feld, zum Beispiel Ü18 oder Ü35. Schätzen reicht.</dd></div>
          <div><dt>Berufsstand</dt><dd>Was die Person beruflich macht, falls du es weißt</dd></div>
          <div><dt>kenne ich von...</dt><dd>Zum Beispiel Familie, Schule, Fußball, alter Job</dd></div>
          <div><dt>letzter Kontakt</dt><dd>Auswahl im Feld: nie, selten oder regelmäßig</dd></div>
          <div><dt>Bemerkung</dt><dd>Die Telefonnummer, denn die Vorlage hat dafür keine eigene Spalte. Dazu alles, was wichtig ist.</dd></div></dl>
          <p class="achtung"><b>Leer lassen:</b> alle anderen Spalten, auch PK, PP, 30er PK und 30er PP. Die Einteilung machst du in Schritt 5 in Thronblick.</p>
          <details class="mehr"><summary>Vor- und Nachname zusammenführen</summary><div>Stehen Vor- und Nachname in deiner CSV in den Spalten A und B, hilft in einer freien Spalte die Formel <code>=A2&amp;" "&amp;B2</code>. Füge das Ergebnis mit „Nur Werte einfügen“ in die Vorlage ein.</div></details>
          <details class="mehr"><summary>Du hast eine alte Netzwerkanalyse?</summary><div>Kopiere ihre Einträge genauso in die neue Vorlage. Lade die alte Datei nicht direkt hoch, das kann Fehlermeldungen geben.</div></details>` },
        { teile: [
          { t: 'Trage ab Zeile 5 eine Person pro Zeile ein.', d: 'Die Zeilen 1 bis 4 und die Spaltennamen änderst du nicht.', foto: 'vorlage-ausgefuellt' },
          { t: 'Lösche alles, was keine Person ist.', d: 'Zum Beispiel Mailbox, Hotlines und Lieferdienste.' }] }] },

    { id: 'import', titel: 'In Thronblick importieren', kurz: 'Erst fünf Kontakte testen, dann alle.', bild: 'portal', farbe: '#7d6a00',
      bloecke: [{ teile: [
        { t: 'Speichere die ausgefüllte Vorlage in Google Sheets über „Datei“, „Herunterladen“ als CSV.' },
        { t: 'Mach zuerst einen Test mit fünf Kontakten.', d: 'Kopiere die Vorlage, lass nur fünf Personen stehen und importiere sie in der Netzwerkanalyse.', foto: 'import' },
        { t: 'Prüfe bei diesen fünf, ob Name, Bemerkung und Telefonnummer angekommen sind.', d: 'Wenn nicht, melde dich bei Jay, bevor du weitermachst.' },
        { t: 'Passt alles, importiere die komplette Datei.', d: 'Doppelte Kontakte legst du über die Dublettenprüfung zusammen.', foto: 'dubletten' },
        { t: 'Fixiere die Spalten Nachname, Vorname und Priorität.', d: 'Spalte anklicken, dann „Spalte fixieren“.' }] }] },

    { id: 'erweitern', titel: 'Dein Netzwerk erweitern', kurz: 'Alle Menschen, die nicht in deinem Handy stehen.', bild: 'lagerfeuer', farbe: '#2b7a47',
      intro: 'Jetzt kommen alle dazu, die nicht in deinem Handy stehen. Schreib jeden Namen auf, auch ohne Nummer. Einzelne Namen trägst du direkt in Thronblick ein. Bei vielen auf einmal nimmst du eine neue, leere Importvorlage und wiederholst Schritt 3.',
      bloecke: [
        { titel: 'Social Media', teile: [
          { t: '<b>Instagram</b>', d: 'Geh deine Abonnenten und die Accounts, denen du folgst, von oben bis unten durch.' },
          { t: '<b>Facebook und LinkedIn</b>' },
          { t: '<b>WhatsApp</b>', d: 'Deine Chats von oben bis unten' }] },
        { titel: 'Die 5 Kreise des Lebens', text: 'Geh von innen nach außen und ergänze alle Menschen aus jedem Kreis.', teile: [
          { t: '<b>Familie</b>' }, { t: '<b>Freunde</b>' }, { t: '<b>Bekannte</b>' }, { t: '<b>Arbeits- und Schulkollegen</b>' }, { t: '<b>Entfernte Bekannte</b>' }] },
        { titel: 'Deine Stationen', text: 'Schreib deinen Namen in die Mitte eines Blatts und darum herum die Stationen deines Lebens. Notiere zu jeder Station konkrete Orte und Namen, und dann die Menschen von dort.', teile: [
          { t: '<b>Kindergarten, Schule, Ausbildung, Studium</b>' }, { t: '<b>Wohnorte und Nachbarn</b>' }, { t: '<b>Vereine und Sport</b>' }, { t: '<b>Arbeit, auch frühere Jobs</b>' }, { t: '<b>Reisen</b>' }, { t: '<b>Partys und Jugend</b>' }] },
        { titel: 'Von Person zu Person', text: 'Geh deine Liste noch einmal durch und stell dir bei jeder Person zwei Fragen. Notiere, wer dir dazu einfällt.', teile: [
          { t: 'Wann hast du die Person das letzte Mal getroffen, und wer war noch dabei?' },
          { t: 'Wen würde sie auf jeden Fall zu ihrem Geburtstag einladen?' }] }] },

    { id: 'listen', titel: 'Listen anlegen und jede Person markieren', kurz: 'Zehn Listen, vier Fragen, höchstens 20 Sekunden pro Person.', bild: 'waage', farbe: '#2a66ad',
      intro: 'Diesen Schritt macht jeder, auch wenn du früher schon eigene Listen angelegt hast. So sind am Ende alle Kontakte nach demselben Standard gepflegt.',
      bloecke: [
        { titel: 'Teil 1: Lege diese zehn Listen an', text: 'Nimm genau diese Namen. Gibt es eine Liste schon unter ähnlichem Namen, zum Beispiel „Anrufen“ statt „Sofort anrufen“, nimm die vorhandene und leg keine zweite an.', html: '<h4>Frage 1: Kann ich die Person erreichen?</h4>' },
        { teile: [
          { t: '<b>Nummer fehlt</b>', d: 'Du hast keine Nummer, aber einen anderen Weg, zum Beispiel Instagram oder E-Mail', kopie: 'Nummer fehlt' },
          { t: '<b>Kontaktdaten fehlen</b>', d: 'Du hast nur den Namen', kopie: 'Kontaktdaten fehlen' }] },
        { titel: 'Frage 2: Wie spreche ich sie an?', teile: [
          { t: '<b>Sofort anrufen</b>', d: 'Du könntest heute ohne Vorbereitung anrufen', kopie: 'Sofort anrufen' },
          { t: '<b>Persönlich ansprechen</b>', d: 'Ihr seht euch sowieso, oder ein Anruf wäre komisch', kopie: 'Persönlich ansprechen' },
          { t: '<b>Nicht ansprechen</b>', d: 'Du willst die Person bewusst nicht ansprechen', kopie: 'Nicht ansprechen' },
          { t: '<b>Wer ist das?</b>', d: 'Du kannst den Namen gerade nicht zuordnen', kopie: 'Wer ist das?' }] },
        { titel: 'Frage 3: Was könnte sie werden?', teile: [
          { t: '<b>Kunden</b>', d: 'Du kannst dir eine Beratung mit ihr vorstellen', kopie: 'Kunden' },
          { t: '<b>Partner</b>', d: 'Sie ist ehrgeizig, kommunikativ oder beruflich offen für Neues', kopie: 'Partner' }] },
        { titel: 'Frage 4: Wofür ist sie interessant?', teile: [
          { t: '<b>Altersvorsorgedepot</b>', d: 'Die neue geförderte Altersvorsorge könnte passen, siehe unten', kopie: 'Altersvorsorgedepot' },
          { t: '<b>Events</b>', d: 'Du würdest sie zu einem Event einladen', kopie: 'Events' }],
          html: `<details class="mehr"><summary>Wer ist fürs Altersvorsorgedepot interessant?</summary><div>Es startet am 1. Januar 2027. Gefördert werden unter anderem Angestellte, Azubis, Beamte und neu auch Selbstständige. Besonders spannend sind Eltern mit Kindergeld (bis zu 300 Euro Zulage pro Kind und Jahr) und Menschen unter 25 (einmalig 200 Euro Bonus). Wer schon eine volle Altersrente bezieht, bekommt keine Förderung.<p class="quellen">Quelle: <a href="https://www.biallo.de/altersvorsorge/ratgeber/altersvorsorgedepot-2027-die-wichtigsten-fragen-und-antworten/" target="_blank" rel="noopener">biallo.de, Stand 16.10.2026</a></p></div></details>` },
        { titel: 'Teil 2: Geh deine Kontakte von oben nach unten durch', text: 'Beantworte bei jeder Person die vier Fragen. Klicke dann in ihrer Zeile in der Spalte „Liste“ auf den kleinen Pfeil und wähle die Listen aus. Beim Filtern kannst du die Listen kombinieren.', foto: 'liste-zuordnen',
          html: `<dl class="merke">
            <div><dt>Frage 1</dt><dd>Hast du eine Nummer, brauchst du hier keine Liste.</dd></div>
            <div><dt>Frage 2</dt><dd>Wähle mindestens eine Liste.</dd></div>
            <div><dt>Fragen 3 und 4</dt><dd>Mehrere Listen sind erlaubt. Jemand kann Kunde und Partner zugleich sein.</dd></div>
            <div><dt>Tempo</dt><dd>Höchstens 20 Sekunden pro Person. Das erste Bauchgefühl zählt.</dd></div>
            <div><dt>Priorität</dt><dd>1 ist hoch, 2 ist mittel, 3 ist niedrig. Gib die 1 nur Menschen, zu denen du einen guten Draht hast.</dd></div>
            <div><dt>30er-Listen</dt><dd>Die festen 30er-Listen in Thronblick pflegst du nicht. Nur wenn du bei jemandem sofort denkst „die Person auf jeden Fall“, pack sie direkt hinein.</dd></div></dl>
            <p class="achtung"><b>Noch nicht anklicken:</b> Kundenstrategie und Partnerstrategie. Thronblick legt sonst sofort eine Aufgabe an, die heute fällig ist.</p>` },
        { teile: [{ t: 'Ich bin alle Kontakte durchgegangen und habe die vier Fragen beantwortet.' }] },
        { titel: 'Du bist fertig, wenn du alles abhaken kannst', teile: [
          { t: 'Alle Handykontakte sind in Thronblick.' },
          { t: 'Social Media, die 5 Kreise, deine Stationen und „Von Person zu Person“ aus Schritt 4 sind durchgegangen.' },
          { t: 'Dubletten sind zusammengelegt.' },
          { t: 'Jede Person ist in mindestens einer Liste aus Frage 2.' },
          { t: 'Jede Person hat eine Priorität.' },
          { t: 'Du bist auf den Call mit Justin vorbereitet.' }] }] },

    { id: 'kontaktdaten', spaeter: true, titel: 'Fehlende Kontaktdaten besorgen und prüfen', kurz: 'Prio 2: Das machst du, wenn Schritt 1 bis 5 stehen.', bild: 'gipfel', farbe: '#7347b8',
      intro: 'Öffne die Listen „Nummer fehlt“ und „Kontaktdaten fehlen“. Frag über Instagram, LinkedIn oder gemeinsame Freunde nach.',
      bloecke: [{ teile: [
        { t: 'Ich habe bei allen aus den beiden Listen nachgefragt.' },
        { t: 'Neue Nummern sind eingetragen, und die Person ist aus der Liste genommen.' }] }] }
  ]
};
