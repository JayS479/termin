/* Gemeinsame Teile aller Seiten: Kopfzeile, Fußzeile, Call-Knopf, Animationen. Braucht konfig.js. */
(function () {
  var seite = document.body.getAttribute('data-seite') || '';
  var callLink = '/buchen/?art=' + encodeURIComponent(SF.CALL_ART);

  // Demo-Anmeldung (nur in diesem Browser, keine echten Daten)
  var angemeldet = false;
  try { angemeldet = localStorage.getItem('sf_demo_login') === '1'; } catch (e) { /* privat / gesperrt */ }

  // ---------- Kopfzeile ----------
  var kopf = document.getElementById('kopf');
  if (kopf) {
    var punkte = [
      ['start', '/', 'Start'],
      ['buchen', '/buchen/', 'Termin buchen'],
      ['partner', '/partner/', 'Partner'],
      ['business', '/businesspartner/', 'Businesspartner'],
    ];
    kopf.className = 'kopf';
    kopf.innerHTML =
      '<div class="weite">' +
      '<a class="marke" href="/"><img src="/bilder/logo-ss.png" alt="" width="22" height="34"><span>Sabo Finanzen</span></a>' +
      '<nav class="nav" aria-label="Bereiche">' + punkte.map(function (p) {
        return '<a href="' + p[1] + '"' + (p[0] === seite ? ' class="an" aria-current="page"' : '') + '>' + p[2] + '</a>';
      }).join('') + '</nav>' +
      '<span class="powered">powered by <img src="/bilder/koenigswege.png" alt="Königswege" width="114" height="17"></span>' +
      (angemeldet ? '<a class="login-knopf an" href="/bereich/">Mein Bereich</a>' : '<a class="login-knopf' + (seite === 'login' ? ' an' : '') + '" href="/login/">Login</a>') +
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

  // ---------- Animationen ----------
  var ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
      if (!e.isIntersecting) return;
      e.target.classList.add('sichtbar');
      if (e.target.hasAttribute('data-zahl')) zaehlen(e.target);
      beobachter.unobserve(e.target);
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' }) : null;

  /** Elemente (neu) für Einblend-Animationen anmelden – auch nach dem Umschalten aufrufbar. */
  window.sfAnimieren = function (wurzel) {
    (wurzel || document).querySelectorAll('.zeigen, .karte.linie, [data-zahl], .anim').forEach(function (el) {
      if (beobachter) { el.classList.remove('sichtbar'); beobachter.observe(el); }
      else { el.classList.add('sichtbar'); if (el.hasAttribute('data-zahl')) zaehlen(el); }
    });
  };
  window.sfAnimieren();
})();
