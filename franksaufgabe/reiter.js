/* Umschalter „Aufgabe“ / „Zielplanung“. Adresse …/franksaufgabe/#zielplanung öffnet direkt den zweiten Reiter. */
(() => {
const App = window.AufgabenApp, tabs = [...document.querySelectorAll('[role=tab]')];
function zeige(z, oben) {
  tabs.forEach(t => { const an = t.dataset.reiter === z; t.setAttribute('aria-selected', an); t.tabIndex = an ? 0 : -1; document.getElementById(t.dataset.reiter).hidden = !an; });
  document.getElementById('standPille').hidden = z !== 'aufgabe';
  history.replaceState(null, '', z === 'aufgabe' ? location.pathname : '#' + z);
  if (oben) scrollTo({ top: 0, behavior: 'instant' });
}
document.addEventListener('click', e => { const t = e.target.closest('[data-reiter]'); if (t) zeige(t.dataset.reiter, true); });
document.querySelector('[role=tablist]').addEventListener('keydown', e => {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  const n = tabs.find(t => t.getAttribute('aria-selected') === 'false'); zeige(n.dataset.reiter); n.focus();
});
addEventListener('hashchange', () => { if (location.hash === '#zielplanung') zeige('zielplanung', true); });
const f = document.getElementById('zpFertig'), stand = () => { document.getElementById('zpStand').textContent = f.checked ? 'Erledigt' : 'Deine Ziele'; };
f.checked = !!App.S.ziele; stand();
f.addEventListener('change', () => { App.S.ziele = f.checked; App.sichern(); stand(); });
zeige(location.hash === '#zielplanung' ? 'zielplanung' : 'aufgabe');
})();
