/* Cadre commun à tous les ateliers : consigne, indice, solution, recommencer, réussite. */
(function (g) {
  'use strict';
  var C = g.COURS = g.COURS || {}, types = {}, T = function () { return C.T.apply(C, arguments); };
  C.typeAtelier = function (nom, def) { types[nom] = def; };

  C.monterAtelier = function (el, page, a, prog, change) {
    var def = types[a.type], reel = def && def.nature === 'reel';
    if (!def) { el.textContent = T('Cet atelier n’est pas disponible.'); return; }
    var solution = [].concat(a.solution).join('\n');
    el.className = 'atelier';
    el.innerHTML = '<div class="atelier-tete"><h3></h3><span class="nature" title="' +
      (reel ? T('Ton code est vraiment exécuté, par ton navigateur.') : T('Une imitation fidèle pour s’entraîner : rien ne touche ton ordinateur.')) + '">' + (reel ? T('Réel') : T('Simulé')) + '</span></div>' +
      '<div class="consigne">' + a.consigne + '</div><div class="zone"></div><p class="reussite" role="status"></p>' +
      '<div class="aides"><details><summary>' + T('Indice') + '</summary><div>' + a.indice + '</div></details>' +
      '<details><summary>' + T('Solution') + '</summary><pre><code></code></pre></details>' +
      '<button type="button" class="btn">' + T('Recommencer') + '</button></div>';
    el.querySelector('h3').textContent = a.titre;
    el.querySelector('pre code').textContent = solution;
    var message = el.querySelector('.reussite');
    function dire(nouveau) {
      var fait = prog.ateliers(page)[a.id];
      el.classList.toggle('fait', !!fait);
      message.textContent = nouveau ? T('Réussi.') + ' ' + (a.bravo || '') : fait ? T('Déjà réussi. Tu peux t’entraîner encore.') : '';
    }
    function lancer() {
      var zone = document.createElement('div'); zone.className = 'zone';
      el.replaceChild(zone, el.querySelector('.zone'));
      def.monter(zone, a, function () { prog.reussirAtelier(page, a.id); dire(true); change(); });
      dire(false);
    }
    el.querySelector('.aides > .btn').addEventListener('click', function () {
      lancer();
      var champ = el.querySelector('.zone input, .zone textarea'); if (champ) champ.focus();
    });
    lancer();
  };
})(globalThis);
