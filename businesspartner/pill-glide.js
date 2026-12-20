/* Tab Pill Glide (Jay 20.12.): Die Auswahl-Pille gleitet von Reiter zu Reiter und dehnt sich dabei wie ein Tropfen
 * (vordere Kante zuerst, hintere zieht nach). Eine weiche Hover-Pille gleitet hinter dem Reiter unter der Maus mit.
 * Gilt für .schalter (Zielplanung / Beratung / Partnerentwicklung). Auswahl kommt aus data-an bzw. aria-selected. */
(function () {
  var ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var st = document.createElement('style');
  st.textContent = '.schalter.glide .pille{width:auto;transform:none}' +
    '.schalter .pille-hover{position:absolute;z-index:0;top:5px;bottom:5px;left:5px;right:5px;border-radius:999px;background:rgba(204,155,0,.12);opacity:0;pointer-events:none;transition:opacity .25s}' +
    '.schalter.hover-an .pille-hover{opacity:1}';
  document.head.appendChild(st);
  document.querySelectorAll('.schalter').forEach(function (s) {
    var pille = s.querySelector('.pille'); if (!pille) return;
    var hover = document.createElement('span'); hover.className = 'pille-hover'; hover.setAttribute('aria-hidden', 'true');
    s.insertBefore(hover, pille);
    s.classList.add('glide');
    var letzte = null;
    var knopf = function () { return s.querySelector('button[aria-selected="true"]'); };
    var sichtbar = function (b) { return b && b.offsetWidth > 0; };
    function setze(el, b, sanft, richtung) {
      var l = b.offsetLeft, r = s.clientWidth - (b.offsetLeft + b.offsetWidth);
      if (!sanft || ruhig) el.style.transition = 'none';
      else if (richtung > 0) el.style.transition = 'right .38s cubic-bezier(.5, 0, .2, 1), left .5s .1s cubic-bezier(.5, 0, .2, 1), opacity .25s, box-shadow .4s';
      else if (richtung < 0) el.style.transition = 'left .38s cubic-bezier(.5, 0, .2, 1), right .5s .1s cubic-bezier(.5, 0, .2, 1), opacity .25s, box-shadow .4s';
      else el.style.transition = '';
      el.style.left = l + 'px'; el.style.right = r + 'px';
      if (!sanft || ruhig) { void el.offsetWidth; el.style.transition = ''; }
    }
    function auswahl(sanft) {
      var b = knopf(); if (!sichtbar(b)) return;
      var richtung = letzte && sichtbar(letzte) ? Math.sign(b.offsetLeft - letzte.offsetLeft) : 0;
      setze(pille, b, sanft && letzte, richtung);
      letzte = b;
    }
    pille.style.transform = 'none'; pille.style.width = 'auto';
    auswahl(false);
    new MutationObserver(function () { auswahl(true); }).observe(s, { attributes: true, subtree: true, attributeFilter: ['data-an', 'aria-selected'] });
    var hoverAn = null;
    s.addEventListener('pointerover', function (e) {
      var b = e.target.closest('button'); if (!b || !s.contains(b) || e.pointerType === 'touch') return;
      var war = hoverAn; hoverAn = b;
      setze(hover, b, !!war, war ? Math.sign(b.offsetLeft - war.offsetLeft) : 0);
      s.classList.add('hover-an');
    });
    s.addEventListener('pointerleave', function () { s.classList.remove('hover-an'); hoverAn = null; });
    window.addEventListener('resize', function () { auswahl(false); if (hoverAn) setze(hover, hoverAn, false, 0); });
    // Schriften/Abschnitte können die Breiten nach dem Laden noch ändern
    window.addEventListener('load', function () { auswahl(false); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { auswahl(false); });
  });
})();
