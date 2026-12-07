/*
 * Wendet die Stift-Änderungen eines Systems (window.SF_INHALTE aus /inhalte/<system>.js) auf die Seite an.
 * Läuft auf jeder Portal-Seite, sobald der Inhalt fertig ist (nach seite.js).
 * Eine Änderung greift nur, wenn die Stelle noch so aussieht wie beim Bearbeiten (Feld „alt“).
 * Sonst bleibt die Seite dort unverändert und die Änderung steht als Konflikt in SF_INHALTE.konflikte.
 */
(function () {
  var SFI = window.SF_INHALTE_WERKZEUG = {};

  // ---------- Stellen benennen ----------
  // Kennung = Seite + nächster Vorfahre mit id (sonst body) + Weg aus Tag:Nummer.
  var AUSSEN = '#kopf, #fuss, #sf-stift, #sf-reiter, #sf-griff, #sf-leiste, #sf-blase, #muster-sperre, script, style, noscript';
  SFI.AUSSEN = AUSSEN;

  function weg(el) {
    var teile = [];
    while (el && el !== document.body) {
      if (el.id && !/^sf-/.test(el.id)) { teile.unshift('#' + el.id); return teile.join('/'); }
      var nr = 0, s = el;
      while ((s = s.previousElementSibling)) if (s.tagName === el.tagName) nr++;
      teile.unshift(el.tagName.toLowerCase() + ':' + nr);
      el = el.parentElement;
    }
    teile.unshift('body');
    return teile.join('/');
  }
  // Kennungen werden vor dem Verschieben auf jedes Element gestempelt (data-sf-k), damit sie
  // sich auf die ursprüngliche Reihenfolge beziehen, auch nachdem Blöcke verschoben wurden.
  SFI.kennung = function (el) { return el.getAttribute('data-sf-k') || (location.pathname + '|' + weg(el)); };
  SFI.stempeln = function () {
    if (document.body.hasAttribute('data-sf-gestempelt')) return;
    document.body.setAttribute('data-sf-gestempelt', '');
    document.body.querySelectorAll('*').forEach(function (el) {
      if (!el.closest(AUSSEN)) el.setAttribute('data-sf-k', location.pathname + '|' + weg(el));
    });
  };

  SFI.finden = function (kennung) {
    if (document.body.hasAttribute('data-sf-gestempelt')) {
      var g = document.querySelector('[data-sf-k="' + String(kennung).replace(/["\\]/g, '\\$&') + '"]');
      if (g) return g;
    }
    var teil = String(kennung).split('|');
    if (teil[0] !== location.pathname) return null;
    var schritte = teil[1].split('/');
    var el = null;
    for (var i = 0; i < schritte.length; i++) {
      var st = schritte[i];
      if (st === 'body') { el = document.body; continue; }
      if (st.charAt(0) === '#') { el = document.getElementById(st.slice(1)); if (!el) return null; continue; }
      var m = /^([a-z0-9-]+):(\d+)$/.exec(st); if (!m || !el) return null;
      var nr = +m[2], treffer = null;
      for (var k = el.firstElementChild; k; k = k.nextElementSibling) {
        if (k.tagName.toLowerCase() === m[1] && nr-- === 0) { treffer = k; break; }
      }
      if (!treffer) return null;
      el = treffer;
    }
    return el;
  };

  // ---------- Vergleich ----------
  var norm = SFI.norm = function (s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); };
  // Hochzählende Zahlen (data-zahl, seite.js) zählen mit ihrem Endwert, nicht mit dem Zwischenstand der Animation.
  function zahlText(el) {
    return (el.getAttribute('data-vor') || '') + Math.round(parseFloat(el.getAttribute('data-zahl'))).toLocaleString('de-DE') + (el.getAttribute('data-nach') || '');
  }
  // Vergleich ohne technische Attribute (data-sf-k, contenteditable …), nur mit dem, was der Stift speichert.
  SFI.textVon = function (el) { return el.hasAttribute('data-zahl') ? norm(zahlText(el)) : norm(SFI.sauber(el.innerHTML)); };
  // Block wiedererkennen: Anfang des Textes ohne Ziffern (Zahlen animieren oder ändern sich).
  // Text mit Leerzeichen zwischen den Stücken (sonst wird aus „Beratung“ + „Termine“ „BeratungTermine“).
  SFI.lesbar = function (el) {
    var teile = [];
    (function sammeln(k) {
      for (var c = k.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 3) teile.push(c.nodeValue);
        else if (c.nodeType === 1 && !/^(SCRIPT|STYLE)$/.test(c.tagName)) { teile.push(' '); sammeln(c); teile.push(' '); }
      }
    })(el);
    return norm(teile.join(''));
  };
  SFI.blockKennung = function (el) { return norm(SFI.lesbar(el).replace(/[0-9.,%€+−-]+/g, ' ')).slice(0, 80); };
  // Welche Änderungen auf dieser Seite schon greifen (auch wenn eine spätere Änderung dieselbe Stelle noch einmal ändert).
  SFI.angewendet = {};
  function markieren(el, id) {
    var alt = (el.getAttribute('data-sf-geaendert') || '').split(' ').filter(function (x) { return x && x !== id; });
    alt.push(id);
    el.setAttribute('data-sf-geaendert', alt.join(' '));
    SFI.angewendet[id] = true;
  }
  SFI.geaendertes = function (id) { return document.querySelector('[data-sf-geaendert~="' + String(id).replace(/["\\]/g, '\\$&') + '"]'); };
  function zahlSetzen(el, html) {
    var t = norm(html.replace(/<[^>]*>/g, ''));
    var m = /^(\D*?)(\d[\d.]*)(\D*)$/.exec(t);
    if (m) {
      el.setAttribute('data-vor', m[1]); el.setAttribute('data-nach', m[3]);
      el.setAttribute('data-zahl', String(parseFloat(m[2].replace(/\./g, ''))));
      el.textContent = t;
    } else { el.removeAttribute('data-zahl'); el.innerHTML = SFI.sauber(html); }
  }

  // Nur harmlose Auszeichnungen in geänderten Texten (Stift kann fett/kursiv/Zeilenumbruch/Link).
  SFI.sauber = function (html) {
    var box = document.createElement('div');
    box.innerHTML = String(html || '');
    (function putzen(knoten) {
      Array.prototype.slice.call(knoten.childNodes).forEach(function (k) {
        if (k.nodeType === 3) return;
        if (k.nodeType !== 1) { k.remove(); return; }
        var tag = k.tagName.toLowerCase();
        if (['b', 'strong', 'i', 'em', 'br', 'a', 'span', 'small', 'u'].indexOf(tag) === -1) {
          putzen(k); while (k.firstChild) k.parentNode.insertBefore(k.firstChild, k); k.remove(); return;
        }
        Array.prototype.slice.call(k.attributes).forEach(function (a) {
          var ok = (tag === 'a' && a.name === 'href' && /^(https?:|\/|#|mailto:|tel:)/i.test(a.value)) || a.name === 'class';
          if (!ok) k.removeAttribute(a.name);
        });
        putzen(k);
      });
    })(box);
    return box.innerHTML;
  };

  // ---------- Eine Änderung anwenden ----------
  function suchePerText(alt) {
    var gefunden = [];
    document.querySelectorAll('h1,h2,h3,h4,h5,p,li,a,button,span,strong,small,td,th,label,dt,dd,figcaption,blockquote,div').forEach(function (el) {
      if (el.closest(AUSSEN)) return;
      if (SFI.textVon(el) === alt) gefunden.push(el);
    });
    return gefunden.length === 1 ? gefunden[0] : null;
  }

  SFI.anwenden = function (a) {
    var el = SFI.finden(a.schluessel);
    if (a.art === 'text') {
      var alt = norm(SFI.sauber(a.alt));
      if (!el || (SFI.textVon(el) !== alt && SFI.textVon(el) !== norm(SFI.sauber(a.neu)))) el = suchePerText(alt) || null;
      if (!el) return false;
      if (el.hasAttribute('data-zahl')) zahlSetzen(el, a.neu); else el.innerHTML = SFI.sauber(a.neu);
      markieren(el, a.id);
      return true;
    }
    if (!el || (a.block && SFI.blockKennung(el) !== a.block)) return false;
    if (a.art === 'aus') { el.classList.add('sf-aus'); markieren(el, a.id); return true; }
    if (a.art === 'pos') {
      var eltern = el.parentElement, kinder = Array.prototype.filter.call(eltern.children, function (k) { return !k.matches('script,style'); });
      var ziel = Math.max(0, Math.min(kinder.length - 1, +a.neu));
      var ohne = kinder.filter(function (k) { return k !== el; });
      if (ziel >= ohne.length) eltern.appendChild(el); else eltern.insertBefore(el, ohne[ziel]);
      markieren(el, a.id);
      return true;
    }
    return false;
  };

  SFI.alleAnwenden = function (liste) {
    var konflikte = [];
    // Erst Texte und Ausblenden (ändern den Aufbau nicht), dann stempeln, dann verschieben.
    var hier = (liste || []).filter(function (a) { return a.art !== 'pos'; })
      .concat((liste || []).filter(function (a) { return a.art === 'pos'; }));
    var gestempelt = false;
    hier.forEach(function (a) {
      if (a.art === 'pos' && !gestempelt) { SFI.stempeln(); gestempelt = true; }
      if (a.seite && a.seite !== location.pathname) return;
      try { if (!SFI.anwenden(a)) konflikte.push(a); } catch (e) { konflikte.push(a); }
    });
    return konflikte;
  };

  // ---------- Abschnitte (inhalte/abschnitte.js): Muster/Demo zeigen alles, Live nur gepushte ----------
  // Läuft sofort im <head>, damit im Live nichts kurz aufblitzt. Fehlt die Liste, blendet Live sicherheitshalber
  // alle markierten Abschnitte aus.
  var SYS = (window.SF && SF.SYSTEM) || 'live';
  var AB = window.SF_ABSCHNITTE;
  SFI.system = SYS;
  SFI.abschnitte = AB || {};
  SFI.nichtLive = AB ? Object.keys(AB).filter(function (k) { return !AB[k].live; }) : null;
  var abCss = '';
  if (SYS === 'live') {
    if (!AB) abCss += '[data-abschnitt]{display:none !important}';
    (SFI.nichtLive || []).forEach(function (k) {
      abCss += '[data-abschnitt~="' + k + '"]{display:none !important}';
      document.documentElement.classList.add('sf-ohne-' + k);
    });
  }
  Object.keys(SFI.abschnitte).forEach(function (k) {
    if (SYS !== 'live' || SFI.abschnitte[k].live) abCss += '[data-ohne~="' + k + '"]{display:none !important}';
  });
  // Für die Seiten: ist ein Abschnitt (Name) bzw. ein Element hier ausgeblendet?
  window.sfAbschnittAus = function (k) {
    return SYS === 'live' && (SFI.nichtLive ? SFI.nichtLive.indexOf(k) !== -1 : true);
  };
  window.sfAus = function (el) {
    if (!el || SYS !== 'live') return false;
    var m = el.closest && el.closest('[data-abschnitt]');
    while (m) {
      if (m.getAttribute('data-abschnitt').split(/\s+/).some(window.sfAbschnittAus)) return true;
      m = m.parentElement && m.parentElement.closest('[data-abschnitt]');
    }
    return false;
  };

  // ---------- Beim Laden ----------
  var st = document.createElement('style');
  st.textContent = '.sf-aus{display:none !important}html.sf-warten body{opacity:0}' + abCss;
  document.head.appendChild(st);

  var I = window.SF_INHALTE;
  var hier = I && (I.aenderungen || []).some(function (a) { return !a.seite || a.seite === location.pathname; });
  if (!hier) return;
  document.documentElement.classList.add('sf-warten');
  var los = function () {
    I.konflikte = SFI.alleAnwenden(I.aenderungen);
    document.documentElement.classList.remove('sf-warten');
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', los); else los();
  setTimeout(function () { document.documentElement.classList.remove('sf-warten'); }, 1500);
})();
