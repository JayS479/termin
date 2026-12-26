/* Aufgaben der Spiel-Demo. Aufbau siehe /aufgaben/app.js, zusätzlich je Aufgabe:
   level (ab welchem Level sie offen ist), art 'Leben' oder 'Business', transfer (was sie fürs jeweils andere bringt).
   Sind alle Aufgaben eines Levels erledigt, steigt man auf. Pro Level kommen mehr Aufgaben dazu.
   Block-Arten: { art: 'karten', anzahl } = Spielkarten mit Name + Geschichte, { art: 'stempel', anzahl, wort } = Stempel sammeln. */
window.LEVEL = [
  { name: 'Der Aufbruch', satz: 'Eine Aufgabe, dann geht es schon weiter.' },
  { name: 'Das Dorf', satz: 'Du kannst zuhören. Jetzt meldest du dich bei Menschen und erzählst selbst.' },
  { name: 'Der lange Weg', satz: 'Du bist im Gespräch. Jetzt baust du Gewohnheiten auf, die dich tragen.' },
  { name: 'Der Anstieg', satz: 'Du bleibst dran. Jetzt wird es mutig.' },
  { name: 'Der Gipfel', satz: 'Du hast alle Aufgaben geschafft.' }
];
window.AUFGABEN = {
  key: 'sf_aufgaben_demo_v1', wort: 'Aufgaben',
  stationen: [
    { id: 'karten', level: 1, art: 'Leben', titel: 'Spiel Karten mit 10 Menschen', kurz: 'Hör dir ihre Geschichten an.', bild: 'lagerfeuer', farbe: '#b8452f',
      intro: 'Spiele mit 10 verschiedenen Personen Karten und höre dir ihre Geschichten an. Für jede Person sammelst du eine Karte ein.',
      transfer: 'Wer beim Kartenspielen zuhören kann, kann es auch im Beratungsgespräch.',
      bloecke: [{ art: 'karten', anzahl: 10 }] },

    { id: 'melden', level: 2, art: 'Leben', titel: 'Melde dich bei 3 Menschen', kurz: 'Von denen du lange nichts gehört hast.', bild: 'haus', farbe: '#b0620f',
      intro: 'Ruf drei Menschen an, von denen du lange nichts gehört hast. Ohne Anlass und ohne Angebot. Frag einfach, wie es ihnen geht.',
      transfer: 'Der erste Anruf ist immer der schwerste. Hier übst du ihn mit Menschen, die sich freuen.',
      bloecke: [{ art: 'stempel', anzahl: 3, wort: 'Anruf' }] },
    { id: 'geschichte', level: 2, art: 'Business', titel: 'Erzähl deine eigene Geschichte', kurz: 'In zwei Minuten und in deinen Worten.', bild: 'buch', farbe: '#7d6a00',
      transfer: 'Menschen merken sich, warum du etwas machst. Das gilt für Freunde genauso wie für Kunden.',
      bloecke: [{ teile: [
        { t: 'Schreib auf, warum du machst, was du machst.', d: 'Fünf Sätze reichen.' },
        { t: 'Sprich es als Sprachnachricht an dich selbst auf und hör sie dir an.' },
        { t: 'Erzähl es einem Menschen, der dich gut kennt, und frag, ob es nach dir klingt.' }] }],
      notiz: 'Deine fünf Sätze' },

    { id: 'bewegung', level: 3, art: 'Leben', titel: 'Beweg dich an 7 Tagen', kurz: 'Jeden Tag 20 Minuten.', bild: 'laufschuh', farbe: '#2b7a47',
      intro: 'Sieben Tage hintereinander 20 Minuten Bewegung. Spazieren zählt. Hast du einen Tag ausgelassen, machst du am nächsten einfach weiter.',
      transfer: 'Dranbleiben ist eine Fähigkeit. Du trainierst sie beim Laufen und nutzt sie bei der Arbeit.',
      bloecke: [{ art: 'stempel', anzahl: 7, wort: 'Tag' }] },
    { id: 'stunde', level: 3, art: 'Business', titel: 'Halte 5 feste Stunden ein', kurz: 'Eine Woche, jeden Arbeitstag eine.', bild: 'wecker', farbe: '#0f7474',
      intro: 'Trag dir für fünf Tage je eine feste Stunde für dein Business in den Kalender ein. Handy weg, eine Sache, bis die Stunde um ist.',
      transfer: 'Wer seine Arbeitszeit schützt, hat danach wirklich frei.',
      bloecke: [{ art: 'stempel', anzahl: 5, wort: 'Stunde' }] },
    { id: 'essen', level: 3, art: 'Leben', titel: 'Koch für jemanden', kurz: 'Und lass das Handy im anderen Zimmer.', bild: 'kaffee', farbe: '#2a66ad',
      transfer: 'Volle Aufmerksamkeit ist selten geworden. Genau deshalb bleibt sie in Erinnerung.',
      bloecke: [{ teile: [
        { t: 'Lade jemanden zum Essen ein.' },
        { t: 'Koch selbst.', d: 'Nudeln sind völlig in Ordnung.' },
        { t: 'Stell drei Fragen, auf die du die Antwort noch nicht kennst.' }] }] },

    { id: 'feedback', level: 4, art: 'Business', titel: 'Hol dir 5 ehrliche Meinungen', kurz: 'Was kannst du gut, was fehlt dir?', bild: 'waage', farbe: '#3f51a8',
      intro: 'Frag fünf Menschen: Was kann ich besonders gut? Und was steht mir im Weg? Hör zu, ohne dich zu erklären.',
      transfer: 'Wer Kritik aushält, lernt schneller, im Beruf und in jeder Beziehung.',
      bloecke: [{ art: 'stempel', anzahl: 5, wort: 'Meinung' }], notiz: 'Was mehrere gesagt haben' },
    { id: 'fremde', level: 4, art: 'Leben', titel: 'Sprich 5 Fremde an', kurz: 'Im Café, beim Sport, in der Schlange.', bild: 'wegweiser', farbe: '#7347b8',
      intro: 'Fang fünf kurze Gespräche mit Menschen an, die du nicht kennst. Es geht um nichts, nur um das Gespräch.',
      transfer: 'Danach fühlt sich kein Erstgespräch mehr fremd an.',
      bloecke: [{ art: 'stempel', anzahl: 5, wort: 'Gespräch' }] },
    { id: 'erklaeren', level: 4, art: 'Business', titel: 'Erklär etwas Schweres einfach', kurz: 'Dreimal, ohne ein einziges Fachwort.', bild: 'leuchtturm', farbe: '#a23a78',
      intro: 'Such dir ein Finanzthema aus, das du verstanden hast, und erkläre es drei Menschen so, dass sie es danach selbst weitererzählen können.',
      transfer: 'Einfach erklären kannst du überall gebrauchen, auch am Küchentisch.',
      bloecke: [{ art: 'stempel', anzahl: 3, wort: 'Erklärung' }] },
    { id: 'mut', level: 4, art: 'Leben', titel: 'Tu, was du aufschiebst', kurz: 'Eine Sache, die schon lange wartet.', bild: 'gipfel', farbe: '#b8452f',
      transfer: 'Der Kopf wird frei, und der nächste mutige Schritt fällt leichter.',
      bloecke: [{ teile: [
        { t: 'Schreib auf, was du seit Wochen vor dir herschiebst.' },
        { t: 'Mach heute den ersten kleinen Schritt.' },
        { t: 'Bring es zu Ende und erzähl jemandem davon.' }] }] }
  ]
};
