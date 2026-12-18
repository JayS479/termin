#!/usr/bin/env node
/*
 * Baut die Textfassung der Zielplanung (alle Schritte als normales HTML) aus businesspartner/zielplanung-daten.js
 * und schreibt sie zwischen die Marken <!-- ZP-TEXTFASSUNG START/ENDE --> in businesspartner/index.html
 * und zielplanung/v1/index.html.
 * Warum: Die Seite baut die Schritte per JavaScript. Eine KI oder Suchmaschine, die nur den Link abruft,
 * sieht sie sonst nicht. Nach jeder Textänderung in zielplanung-daten.js ausführen:
 *   node werkzeuge/zielplanung-textfassung.js
 */
const fs = require('fs'), path = require('path');
const wurzel = path.join(__dirname, '..');
global.window = {};
require(path.join(wurzel, 'businesspartner/zielplanung-daten.js'));
const D = window.SF_ZIELPLANUNG, A = D.anp, S = D.shortcut;
const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ul = a => a && a.length ? '<ul>' + a.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '';
const teil = (t, inhalt) => inhalt ? '<p><b>' + t + '</b></p>' + inhalt : '';

function schritt(s, nr) {
  let h = '<h4>' + nr + '. ' + esc(s.t) + ' – ' + esc(s.k) + '</h4>';
  h += teil('Was zu tun ist:', ul(s.tun));
  if (s.gruppen) h += teil('Leitfragen:', '<ul>' + s.gruppen.map(g => '<li>' + esc(g.g) + ': ' + g.q.map(esc).join(' ') + '</li>').join('') + '</ul>');
  if (s.timeline) h += '<p>Lebensphasen: ' + s.timeline.map(esc).join(' · ') + '</p>';
  h += teil('Leitfragen:', ul(s.fragen));
  h += teil('Beispiele:', ul(s.bsp));
  if (s.pakete) h += teil('Beispielpakete:', '<ul>' + s.pakete.map(p => '<li>' + esc(p.n) + ' (' + esc(p.w) + '): ' + esc(p.x) + '. Allein ' + esc(p.a) + ', Familie ' + esc(p.f) + '</li>').join('') + '</ul>');
  if (s.bspnote) h += '<p>' + esc(s.bspnote) + '</p>';
  if (s.prompt) h += '<p><b>KI-Auftrag:</b> ' + esc(s.prompt) + '</p>';
  if (s.fertig) h += '<p><b>Fertig, wenn:</b> ' + esc(s.fertig) + '</p>';
  return h;
}

let html = '<details class="zp-textfassung" id="zp-textfassung">\n' +
  '<summary>Ganzer Leitfaden als Text (zum Lesen, Drucken oder für eine KI)</summary>\n<div class="zp-textfassung-inhalt">\n' +
  '<h3>Zielplanung – Leitfaden von Justin Sabo (Textfassung)</h3>\n' +
  '<p>Kostenloser Leitfaden für Vertriebspartner und Führungskräfte. Diese Seite enthält mehrere Bereiche (Zielplanung, Beratung, Partnerentwicklung); hier steht nur die Zielplanung. Ablauf: Weg wählen (Lebensplanung ausführlich oder Shortcut) → Schritte abarbeiten → Realitätscheck → auf das eigene Finanzdienstleistungs-Business anwenden. Es werden keine Daten gesendet; Haken, Notizen und Zahlen bleiben im Browser.</p>\n' +
  '<p>' + esc(A.hinweis) + ' ' + esc(A.zeit) + ' Tipp: ' + esc(A.tipp) + '</p>\n' +
  '<h3>Paket 1: Lebensplanung (13 Schritte)</h3>\n' +
  A.t1.map((s, i) => schritt(s, i + 1)).join('\n') + '\n' +
  '<p><b>Zwischenziel:</b> ' + esc(A.zwischen) + '</p>\n' +
  '<h3>Paket 2: Lebensplanung Shortcut (1 Std.)</h3>\n' +
  '<p>' + esc(S.warn) + '</p>' + schritt(S, 1) + teil('Was dabei fehlt:', ul(S.fehlt)) + '\n' +
  '<h3>Realitätscheck (für beide Wege; kompakt 30 Min. = die ersten zwei Bereiche, ganzheitlich = alle vier)</h3>\n' +
  A.t2.map((s, i) => schritt(s, i + 1)).join('\n') + '\n' +
  '<h3>Extra: Auf mein Business anwenden</h3>\n' +
  '<p>Rechner für Finanzdienstleister. Teil 1: Netto-Stundenwert im Vertrieb: Umsatz pro Ersttermin (B1, landet im Strukturvertrieb) × Prozentsatz der eigenen Karrierestufe, minus 10 % Stornoreserve, minus Steuern, geteilt durch die Zeit pro Ersttermin inklusive Anrufe; dazu Netto-Wert pro Anruf. Teil 2: Netto-Ziel pro Monat aus dem Lebens-Exposé in nötige Ersttermine und Anrufe übersetzt, mit Abgleich gegen die verkaufbare Zeit (¾ der Arbeitszeit). Teil 3: Hochrechnung nach den Karrierestufen von Königswege (Trainee 10,5 % bis Senior Partner 80 %): eigene B1 und P1 pro Monat, P1 pro neuem Partner, Team-Werte je Partner (B1, Wert je B1, P1), Fluktuation pro Jahr (Standard 20 %). Ergebnis: Provision pro Monat (eigene Vergütung plus Differenzvergütung zu jedem Partner) und netto nach Stornoreserve und Steuern, Aufstiege, Teamgröße und Summe über bis zu 30 Jahre. Rechenmodell, keine Zusage.</p>\n' +
  '</div>\n</details>';

for (const datei of ['businesspartner/index.html', 'zielplanung/v1/index.html']) {
  const p = path.join(wurzel, datei);
  let s = fs.readFileSync(p, 'utf8');
  const start = '<!-- ZP-TEXTFASSUNG START (automatisch aus zielplanung-daten.js, werkzeuge/zielplanung-textfassung.js) -->';
  const ende = '<!-- ZP-TEXTFASSUNG ENDE -->';
  const block = start + '\n' + html + '\n' + ende;
  if (s.includes(start)) s = s.slice(0, s.indexOf(start)) + block + s.slice(s.indexOf(ende) + ende.length);
  else {
    const anker = '\n<!-- ======================= Gemeinsam: Warum ich';
    if (!s.includes(anker)) throw new Error('Anker fehlt in ' + datei);
    // Textfassung als letztes Stück in #zielplanung (direkt vor dessen schließendem </div>)
    const i = s.indexOf(anker), j = s.lastIndexOf('</div>', i);
    s = s.slice(0, j) + '  <div class="weite">' + block + '</div>\n' + s.slice(j);
  }
  fs.writeFileSync(p, s);
  console.log('Textfassung geschrieben:', datei, (html.length / 1024).toFixed(1) + ' KB');
}
