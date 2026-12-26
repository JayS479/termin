/* Gemeinsame Teile aller Seiten: Kopfzeile, Fußzeile, Call-Knopf, Animationen. Braucht konfig.js. */
(function () {
  var seite = document.body.getAttribute('data-seite') || '';
  // „1-Stunde-Call anfragen“ (Jay 18.12.): eigene Buchungsseite unter Businesspartner, frei für jeden (vorher nur nach Google-Anmeldung).
  var callLink = '/businesspartner/call/';

  // Demo-Anmeldung (nur in diesem Browser, keine echten Daten)
  var angemeldet = false;
  try { angemeldet = localStorage.getItem('sf_demo_login') === '1'; } catch (e) { /* privat / gesperrt */ }

  // ---------- Kopfzeile ----------
  var kopf = document.getElementById('kopf');
  if (kopf) {
    var punkte = [
      ['start', '/', 'Start'],
      ['buchen', '/buchen/', 'Termin buchen'],
      ['kunden', '/kunden/', 'Kunden'],
      ['business', '/businesspartner/', 'Businesspartner'],
    ];
    kopf.className = 'kopf';
    kopf.innerHTML =
      '<div class="weite">' +
      '<a class="marke" href="/"><img src="/bilder/logo-ss.png" alt="" width="22" height="34"><span>Sabo Finanzen</span></a>' +
      '<nav class="nav" aria-label="Bereiche">' + punkte.map(function (p) {
        return '<a data-punkt="' + p[0] + '" href="' + p[1] + '"' + (p[0] === seite ? ' class="an" aria-current="page"' : '') + '>' + p[2] + '</a>';
      }).join('') + '</nav>' +
      '<span class="powered">powered by <img src="/bilder/koenigswege.png" alt="Königswege" width="114" height="17"></span>' +
      (angemeldet ? '<a class="login-knopf an" href="/bereich/">Mein Bereich</a>' : '<a class="login-knopf' + (seite === 'login' ? ' an' : '') + '" href="/login/">Partner-Login</a>') +
      '</div>';
  }

  // ---------- Fußzeile (auf jeder Seite, mit Impressum + Datenschutz der Hauptwebsite) ----------
  var fuss = document.getElementById('fuss');
  var schmal = !!document.querySelector('.rahmen > iframe');   // Termin buchen / Partner: Buchungstool füllt die Seite
  if (!fuss) { fuss = document.createElement('footer'); fuss.id = 'fuss'; document.body.appendChild(fuss); }
  var recht = '<a href="' + SF.IMPRESSUM + '">Impressum</a><a href="' + SF.DATENSCHUTZ + '">Datenschutz</a>';
  if (schmal) {
    fuss.className = 'fuss schmal';
    fuss.innerHTML = '<div class="weite"><div class="links">' + recht + '<a href="https://sabo-finanzen.de">sabo-finanzen.de</a></div></div>';
  } else {
    fuss.className = 'fuss';
    fuss.innerHTML =
      '<div class="weite">' +
      '<a class="marke" href="/"><img src="/bilder/logo-ss.png" alt="" width="18" height="28"><span>Sabo Finanzen</span></a>' +
      '<div class="links">' +
      '<a href="tel:' + SF.TELEFON.replace(/\s/g, '') + '">' + SF.TELEFON + '</a>' +
      '<a href="mailto:' + SF.MAIL + '">' + SF.MAIL + '</a>' +
      '<a href="https://sabo-finanzen.de">sabo-finanzen.de</a>' +
      '</div>' +
      '<div class="links recht">' + recht + '</div>' +
      '<span class="powered">powered by <img src="/bilder/koenigswege.png" alt="Königswege" width="114" height="17"></span>' +
      '</div>';
  }

  // ---------- "1-Stunde-Call anfragen" überall ----------
  document.querySelectorAll('[data-call]').forEach(function (a) { a.href = callLink; });
  var schwebend = document.querySelector('.call-schwebend');
  if (schwebend) {
    var pruefen = function () { schwebend.classList.toggle('da', window.scrollY > 420); };
    window.addEventListener('scroll', pruefen, { passive: true });
    pruefen();
  }

  var ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Handy: Kopfzeile beim Runterscrollen ausblenden, beim Hochscrollen zeigen ----------
  var handy = window.matchMedia('(max-width: 760px)');
  var wurzel = document.documentElement, letztesY = window.scrollY;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (!handy.matches || y < 140) wurzel.classList.remove('kopf-weg');
    else if (y > letztesY + 6) wurzel.classList.add('kopf-weg');
    else if (y < letztesY - 6) wurzel.classList.remove('kopf-weg');
    if (Math.abs(y - letztesY) > 6 || y < 140) letztesY = y;
  }, { passive: true });

  // ---------- Karussell (Handy): Punkte + Zähler unter jeder .karussell-Reihe ----------
  window.sfKarussell = function (bereich) {
    (bereich || document).querySelectorAll('.karussell:not([data-karussell])').forEach(function (k) {
      k.setAttribute('data-karussell', '1');
      // Nur sichtbare Karten zählen: im Live sind manche ausgeblendet (data-abschnitt / data-ohne)
      var kinder = Array.prototype.filter.call(k.children, function (el) { return getComputedStyle(el).display !== 'none'; }), n = kinder.length;
      if (n < 2) return;
      var leiste = document.createElement('div');
      leiste.className = 'karussell-leiste';
      leiste.innerHTML = '<div class="karussell-punkte">' + kinder.map(function (_, i) {
        return '<button type="button" aria-label="Karte ' + (i + 1) + ' von ' + n + '"' + (i ? '' : ' class="an"') + '></button>';
      }).join('') + '</div><span class="karussell-zahl">1 / ' + n + ' · wischen</span>';
      k.parentNode.insertBefore(leiste, k.nextSibling);
      var punkte = leiste.querySelectorAll('button'), zahl = leiste.querySelector('.karussell-zahl'), jetzt = 0, wartet = false;
      var gehe = function (i) { k.scrollTo({ left: kinder[i].offsetLeft - kinder[0].offsetLeft, behavior: ruhig ? 'auto' : 'smooth' }); };
      punkte.forEach(function (b, i) { b.addEventListener('click', function () { gehe(i); }); });
      k.addEventListener('scroll', function () {
        if (wartet) return; wartet = true;
        requestAnimationFrame(function () {
          wartet = false;
          var schritt = (kinder[1].offsetLeft - kinder[0].offsetLeft) || 1;
          var i = k.scrollLeft >= k.scrollWidth - k.clientWidth - 4 ? n - 1 : Math.round(k.scrollLeft / schritt);
          i = Math.max(0, Math.min(n - 1, i));
          if (i === jetzt) return;
          jetzt = i;
          punkte.forEach(function (b, j) { b.classList.toggle('an', j === i); });
          zahl.textContent = (i + 1) + ' / ' + n;
          k.dispatchEvent(new CustomEvent('karussell', { detail: { index: i, karte: kinder[i] } }));
        });
      }, { passive: true });
    });
  };

  // ---------- Sprungleiste (Handy): Kapitel der Seite als quer wischbare Knöpfe ----------
  var sprung = document.querySelector('.sprung');
  var kapitel = [];
  window.sfSprung = function () {
    if (!sprung) return;
    kapitel = Array.prototype.filter.call(document.querySelectorAll('[data-kapitel]'), function (el) { return el.offsetParent !== null || el.getClientRects().length; });
    var oben = sprung.getAttribute('data-oben');
    sprung.innerHTML = (oben ? '<a href="#" data-i="-1" class="oben">↑ ' + oben + '</a>' : '') +
      kapitel.map(function (el, i) { return '<a href="#" data-i="' + i + '">' + el.getAttribute('data-kapitel') + '</a>'; }).join('');
    spion();
  };
  function spion() {
    if (!sprung || !kapitel.length) return;
    var grenze = sprung.getBoundingClientRect().bottom + 60, an = -1;
    kapitel.forEach(function (el, i) { if (el.getBoundingClientRect().top <= grenze) an = i; });
    sprung.querySelectorAll('a').forEach(function (a) {
      var ist = +a.getAttribute('data-i') === an;
      if (ist && !a.classList.contains('an')) sprung.scrollTo({ left: a.offsetLeft - 16, behavior: ruhig ? 'auto' : 'smooth' });
      a.classList.toggle('an', ist);
    });
  }
  if (sprung) {
    sprung.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a) return;
      e.preventDefault();
      var i = +a.getAttribute('data-i');
      if (i < 0) { window.scrollTo({ top: 0, behavior: ruhig ? 'auto' : 'smooth' }); return; }
      var y = kapitel[i].getBoundingClientRect().top + window.scrollY;
      var abstand = sprung.offsetHeight + (y < window.scrollY ? document.getElementById('kopf').offsetHeight : 0) + 4;
      window.scrollTo({ top: y - abstand, behavior: ruhig ? 'auto' : 'smooth' });
    });
    window.addEventListener('scroll', function () { requestAnimationFrame(spion); }, { passive: true });
  }

  // ---------- Animationen ----------
  function zaehlen(el) {
    var ziel = parseFloat(el.getAttribute('data-zahl'));
    var vor = el.getAttribute('data-vor') || '', nach = el.getAttribute('data-nach') || '';
    var format = function (n) { return vor + Math.round(n).toLocaleString('de-DE') + nach; };
    if (ruhig) { el.textContent = format(ziel); return; }
    var start = null, dauer = 1400;
    function schritt(t) {
      if (!start) start = t;
      var x = Math.min(1, (t - start) / dauer);
      el.textContent = format(ziel * (1 - Math.pow(1 - x, 3)));
      if (x < 1) requestAnimationFrame(schritt);
    }
    requestAnimationFrame(schritt);
  }

  var beobachter = 'IntersectionObserver' in window ? new IntersectionObserver(function (eintraege) {
    eintraege.forEach(function (e) {
      // Hohe Elemente (z. B. lange Kästen auf dem Handy) schon zeigen, sobald ein gutes Stück im Bild ist
      if (!e.isIntersecting || (e.intersectionRatio < .18 && e.intersectionRect.height < 140)) return;
      e.target.classList.add('sichtbar');
      if (e.target.hasAttribute('data-zahl')) zaehlen(e.target);
      beobachter.unobserve(e.target);
    });
  }, { threshold: [0, .05, .1, .18], rootMargin: '0px 0px -40px 0px' }) : null;

  /** Elemente (neu) für Einblend-Animationen anmelden – auch nach dem Umschalten aufrufbar. */
  window.sfAnimieren = function (wurzel) {
    (wurzel || document).querySelectorAll('.zeigen, .karte.linie, [data-zahl], .anim').forEach(function (el) {
      if (beobachter) { el.classList.remove('sichtbar'); beobachter.observe(el); }
      else { el.classList.add('sichtbar'); if (el.hasAttribute('data-zahl')) zaehlen(el); }
    });
  };
  window.sfAnimieren();
  window.sfKarussell();
  window.sfSprung();
})();
