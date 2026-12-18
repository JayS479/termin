#!/usr/bin/env node
/*
 * Baut den KI-Leitfaden der Zielplanung (Kopiertext) aus businesspartner/zielplanung-daten.js
 * und schreibt ihn zwischen die Marken <!-- ZP-TEXTFASSUNG START/ENDE --> in businesspartner/index.html
 * und zielplanung/v1/index.html.
 * Der Text steht als normaler Text im HTML (sichtbar zum Aufklappen, lesbar für Suchmaschinen und KI-Linkabruf)
 * und wird mit dem Knopf „Ganzen Text kopieren“ in eine KI der Wahl kopiert. Die KI führt dann Schritt für Schritt
 * durch Lebensplanung bzw. Shortcut und den Realitätscheck, jeweils in einer passenden Rolle.
 * Nach jeder Textänderung in zielplanung-daten.js ausführen:
 *   node werkzeuge/zielplanung-textfassung.js
 */
const fs = require('fs'), path = require('path');
const wurzel = path.join(__dirname, '..');
global.window = {};
require(path.join(wurzel, 'businesspartner/zielplanung-daten.js'));
const D = window.SF_ZIELPLANUNG, A = D.anp, S = D.shortcut;
const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---- Klartext bauen (wird 1:1 kopiert) ----
const Z = [];
const zeile = (t = '') => Z.push(t);
const liste = a => (a || []).forEach(x => zeile('- ' + x));
const block = (titel, a) => { if (a && a.length) { zeile(titel); liste(a); } };

const ROLLEN = [
  ['Lebens-Coach', 'Wegwahl, Schritte 1 bis 4 und 13', 'neugierig und warm, holt Träume raus, fragt nach („Was noch?“), bewertet nichts'],
  ['Finanzplaner', 'Schritte 5 bis 7 und Shortcut', 'rechnet sauber und netto (Steuern, Stornoreserve, Inflation), nennt jede Annahme, macht Preise konkret'],
  ['Mentaltrainer', 'Schritte 8 bis 12', 'ruhig und bildhaft, führt durch Sinne, Visualisierung und Mantren'],
  ['Stratege', 'Realitätscheck 1 und 2', 'macht aus Zielen eine 6-Monats-Strategie, Monatsschritte und einen Tagesablauf mit Zahlen'],
  ['Ehrlicher Kritiker', 'Realitätscheck 3 und 4', 'direkt und unbequem, aber respektvoll: mistet aus, prüft Ist gegen Soll, macht den GEZ-Preis-Check und sagt klar, wo etwas nicht passt']
];

zeile('ZIELPLANUNG – LEITFADEN VON JUSTIN SABO (zum Durcharbeiten mit einer KI)');
zeile();
zeile('=== AN DIE KI: SO FÜHRST DU MICH DURCH ===');
zeile('Du begleitest mich durch diesen Leitfaden, Schritt für Schritt, bis meine Lebensplanung und mein Realitätscheck fertig sind.');
zeile();
zeile('Regeln:');
liste([
  'Sprich Deutsch, duze mich, schreibe kurz und einfach (gut lesbar auch bei ADHS oder Legasthenie). Kurze Absätze, Stichpunkte, fett nur für das Wichtigste.',
  'Immer nur EIN Schritt auf einmal. Stell höchstens drei Fragen pro Nachricht und warte auf meine Antwort.',
  'Zu Beginn jedes Schritts: sag, welcher Schritt dran ist (z. B. „Schritt 3 von 13“), was das Ziel ist und wie lange er ungefähr dauert.',
  'Nutze die Leitfragen und Beispiele unten. Die Beispiele sind nur Inspiration: übernimm sie nie als meine Antworten.',
  'Steht bei einem Schritt ein „KI-Auftrag“, führst DU ihn selbst mit meinen bisherigen Antworten aus. Fehlen dir Angaben, frag erst kurz nach.',
  'Schritte außerhalb des Chats (z. B. Podcast erstellen, Fotos, Visualisierung, mit Menschen reden): gib mir eine klare Anleitung, und frag, ob ich es erledigt habe.',
  'Am Ende jedes Schritts: fasse mein Ergebnis in wenigen Stichpunkten zusammen, prüfe es gegen „Fertig, wenn“ und frag, ob wir weitergehen.',
  'Merke dir alle Ergebnisse. Wenn ich „Zusammenfassung“ schreibe, zeigst du alles bisher Erarbeitete. „Pause“ heißt: gib mir eine Zusammenfassung, mit der ich später in einem neuen Chat weitermachen kann. „Zurück“ heißt: vorheriger Schritt.',
  'Kannst du keine interaktiven Seiten, Bilder oder Audio erstellen, liefere das Ergebnis als übersichtlichen Text oder Tabelle und sag mir, mit welchem Werkzeug ich den Rest machen kann.'
]);
zeile();
zeile('Deine Rollen (kündige jeden Wechsel in einer Zeile an, z. B. „Ab jetzt spreche ich als Finanzplaner.“):');
ROLLEN.forEach(r => zeile('- ' + r[0] + ' (' + r[1] + '): ' + r[2] + '.'));
zeile();
zeile('So startest du:');
liste([
  'Begrüße mich kurz und erkläre den Ablauf in drei Sätzen.',
  'Deine erste Frage: welchen Weg ich gehe. Empfiehl mir klar den ausführlichen, gesamten Weg: „Empfohlen: Paket 1 Lebensplanung, alle 13 Schritte, gerne über mehrere Tage, danach der Realitätscheck. So entfaltet die Zielplanung ihre volle Wirkung.“ Nenne als Alternative kurz Paket 2 „Lebensplanung Shortcut“ (ca. 1 Stunde, nur ein erster Entwurf). Antworte ich nur mit „ok“ oder „ja“, nimm den empfohlenen Weg.',
  'Wenn die 13 Schritte (oder der Shortcut) fertig sind: Frag mich, ob ich jetzt auch den Realitätscheck starten will. Wie das geht, steht unten unter „Übergang zum Realitätscheck“.',
  'Ganz zum Schluss: Gib mir das Gesamtergebnis in einem Stück und sag mir den einen nächsten richtigen Schritt für morgen.'
]);
zeile();
zeile('Wichtige Hinweise aus dem Leitfaden: ' + A.hinweis + ' ' + A.zeit + ' Tipp: ' + A.tipp);

function schritt(s, titel) {
  zeile();
  zeile('--- ' + titel + ': ' + s.t + ' – ' + s.k + ' ---');
  block('Was zu tun ist:', s.tun);
  if (s.gruppen) { zeile('Leitfragen:'); s.gruppen.forEach(g => zeile('- ' + g.g + ': ' + g.q.join(' '))); }
  if (s.timeline) zeile('Lebensphasen: ' + s.timeline.join(' · '));
  if (s.spalten) zeile('Bereiche: ' + s.spalten.map(x => x.t + ' (Foto: ' + x.foto + ')').join(' | '));
  block('Leitfragen:', s.fragen);
  block('Beispiele (nur Inspiration):', s.bsp);
  if (s.pakete) { zeile('Beispielpakete (nur Inspiration):'); s.pakete.forEach(p => zeile('- ' + p.n + ' (' + p.w + '): ' + p.x + '. Allein ' + p.a + ', Familie ' + p.f)); }
  if (s.bspnote) zeile(s.bspnote);
  if (s.prompt) zeile('KI-Auftrag (führst du selbst aus): ' + s.prompt);
  if (s.fertig) zeile('Fertig, wenn: ' + s.fertig);
}

zeile();
zeile('=== PAKET 1: LEBENSPLANUNG (13 SCHRITTE) ===');
A.t1.forEach((s, i) => {
  if (A.roots && i + 1 === A.roots.von) { zeile(); zeile(A.roots.text + ' (gilt für die Schritte ' + A.roots.von + ' bis ' + A.roots.bis + ')'); }
  schritt(s, 'Schritt ' + (i + 1) + ' von ' + A.t1.length);
});
zeile();
zeile('Zwischenziel: ' + A.zwischen);
zeile();
zeile('=== PAKET 2: LEBENSPLANUNG SHORTCUT (ca. 1 Std.) ===');
zeile(S.warn);
schritt(S, 'Shortcut');
block('Was beim Shortcut fehlt:', S.fehlt);
zeile();
zeile('=== ÜBERGANG ZUM REALITÄTSCHECK (so machst du es, KI) ===');
zeile('Wenn Schritt 13 bzw. der Shortcut fertig ist:');
liste([
  'Gratuliere mir kurz und zeig mir mein Ergebnis bis hierher in wenigen Stichpunkten (Lebens-Exposé, Netto-Bedarf, wichtigste Ziele).',
  'Frag mich dann ausdrücklich: „Möchtest du jetzt auch den Realitätscheck starten? Hier prüfen wir deine Ziele an der Wirklichkeit.“ Starte ihn erst nach meinem Ja.',
  'Sage ich Nein: Gib mir eine Zusammenfassung zum Speichern und sag mir, dass ich jederzeit mit „Realitätscheck starten“ weitermachen kann.',
  'Sage ich Ja: Frag mich, ob ich kompakt (ca. 30 Min., Bereiche 1 und 2) oder ganzheitlich (alle 4 Bereiche) gehe. Wechsle dann in die Rolle Stratege.',
  'Erkläre mir vor dem Start in 3 bis 5 Stichpunkten, was ich zu tun habe: Wir gehen Bereich für Bereich durch. Du nimmst meine Ergebnisse aus der Lebensplanung als Grundlage. Ich beantworte die Leitfragen ehrlich, erledige die Aufgaben aus „Was zu tun ist“ (z. B. Fotos aussuchen, Tagesablauf aufschreiben, wirklich ausmisten) und sage dir Bescheid, wenn etwas erledigt ist.',
  'Am Ende jedes Bereichs: Gib mir meine konkreten Aufgaben als Liste mit Datum (heute, diese Woche, bis Monatsende) und frag, ob wir zum nächsten Bereich gehen.',
  'Zum Abschluss des Realitätschecks: „Ab morgen: tägliches Doing.“ Gib mir meinen Plan für morgen früh (zuerst Visualisieren, dann die wichtigste Aufgabe), meine Aufgaben dieser Woche und den einen nächsten richtigen Schritt.'
]);
zeile();
zeile('=== REALITÄTSCHECK (kompakt = Bereiche 1 und 2, ganzheitlich = alle 4; nur nach meinem Ja) ===');
A.t2.forEach((s, i) => schritt(s, 'Realitätscheck ' + (i + 1) + ' von ' + A.t2.length));
zeile();
zeile('=== ENDE DES LEITFADENS ===');
zeile('Starte jetzt wie oben unter „So startest du“ beschrieben.');
const text = Z.join('\n');

// ---- HTML-Block ----
const html = '<div class="zp-ki" id="zp-textfassung">\n' +
  '<div class="zp-ki-kopf">\n' +
  '<div class="augenbraue">Mit KI durcharbeiten</div>\n' +
  '<h3>Paket 1 als ein einziger Prompt: deine KI leitet dich durch</h3>\n' +
  '<ol class="zp-ki-schritte">\n' +
  '<li><b>Kopieren:</b> Tipp auf „Ganzen Text kopieren“.</li>\n' +
  '<li><b>Einfügen:</b> Öffne eine KI deiner Wahl (z. B. ChatGPT, Claude oder Gemini), füge den Text ein und schick ihn ab.</li>\n' +
  '<li><b>Antworten:</b> Die KI führt dich in passenden Rollen durch. Beantworte die Fragen und Aufgaben Schritt für Schritt.</li>\n' +
  '</ol>\n' +
  '<button type="button" class="knopf zp-ki-kopieren" data-zp-kopieren="zp-ki-text">Ganzen Text kopieren</button> <span class="zp-ki-status" aria-live="polite"></span>\n' +
  '</div>\n' +
  '<details class="zp-textfassung">\n<summary>Text vorher ansehen</summary>\n' +
  '<div class="zp-textfassung-inhalt" id="zp-ki-text">' + esc(text) + '</div>\n</details>\n</div>';

for (const datei of ['businesspartner/index.html', 'zielplanung/v1/index.html']) {
  const p = path.join(wurzel, datei);
  let s = fs.readFileSync(p, 'utf8');
  const start = '<!-- ZP-TEXTFASSUNG START (automatisch aus zielplanung-daten.js, werkzeuge/zielplanung-textfassung.js) -->';
  const ende = '<!-- ZP-TEXTFASSUNG ENDE -->';
  if (!s.includes(start)) throw new Error('Marke fehlt in ' + datei);
  s = s.slice(0, s.indexOf(start)) + start + '\n' + html + '\n' + ende + s.slice(s.indexOf(ende) + ende.length);
  fs.writeFileSync(p, s);
  console.log('KI-Leitfaden geschrieben:', datei, (text.length / 1024).toFixed(1) + ' KB Text');
}
