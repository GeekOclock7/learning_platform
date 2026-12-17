/* Questions « Vérifie-toi » : la correction s'affiche juste après la réponse. */
(function (g) {
  'use strict';
  var C = g.COURS = g.COURS || {}, T = function () { return C.T.apply(C, arguments); };

  // Mélange toujours identique pour une question donnée : la bonne réponse change de place d'une question à l'autre.
  function ordre(q) {
    if (q.vf !== undefined) return [0, 1];
    var idx = q.choix.map(function (_, i) { return i; }), h = 7;
    (q.id + q.q).split('').forEach(function (c) { h = (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0; });
    for (var m = idx.length - 1; m > 0; m--) { h = Math.imul(h ^ (h >>> 13), 1540483477) >>> 0; var r = h % (m + 1), t = idx[m]; idx[m] = idx[r]; idx[r] = t; }
    return idx;
  }
  C.monterQuiz = function (el, page, questions, prog, change) {
    function dessiner() {
      var rep = prog.reponses(page);
      el.innerHTML = '<h2>' + T('Vérifie-toi') + '</h2>' + questions.map(function (q, n) {
        var r = rep[q.id], fait = r !== undefined, libelles = q.vf !== undefined ? [T('Vrai'), T('Faux')] : q.choix;
        return '<fieldset class="question" data-q="' + n + '"><legend>' + (n + 1) + '. ' + (q.vf !== undefined ? T('Vrai ou faux ? ') : '') + q.q + '</legend>' +
          '<div class="choix">' + ordre(q).map(function (i) {
            var bon = fait && C.estBonne(q, i), mauvais = fait && i === r && !bon;
            return '<button type="button" class="opt' + (bon ? ' bon' : mauvais ? ' mauvais' : '') + '" data-i="' + i + '"' + (fait ? ' disabled' : '') + '>' + libelles[i] +
              (bon ? ' <b>(' + T('bonne réponse') + ')</b>' : mauvais ? ' <b>(' + T('ta réponse') + ')</b>' : '') + '</button>';
          }).join('') + '</div>' +
          (fait ? '<div class="correction ' + (C.estBonne(q, r) ? 'juste' : 'faux') + '" tabindex="-1"><b>' + (C.estBonne(q, r) ? T('Bonne réponse.') : T('Pas tout à fait.')) + '</b> ' + q.explication + '</div>' : '') + '</fieldset>';
      }).join('') + bilan();
    }
    function bilan() {
      var s = prog.score(page, questions), n = questions.length;
      if (s.faites < n) return '<p class="bilan mute">' + C.TP(s.faites, '{0} question sur {1}', '{0} questions sur {1}', s.faites, n) + '</p>';
      return '<p class="bilan"><span><b>' + T('{0} sur {1}.', s.bonnes, n) + '</b> ' + (s.bonnes === n ? T('Tout est juste.') : s.bonnes / n >= C.SEUIL ? T('C’est acquis.') : T('Relis les corrections, puis réessaie.')) +
        '</span> <button type="button" class="btn refaire">' + T('Recommencer les questions') + '</button></p>';
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('.opt'), refaire = e.target.closest('.refaire');
      if (b && !b.disabled) {
        var k = +b.closest('.question').getAttribute('data-q');
        prog.repondre(page, questions[k].id, +b.getAttribute('data-i'), questions);
        dessiner(); change();
        el.querySelectorAll('.question')[k].querySelector('.correction').focus({ preventScroll: true });
      } else if (refaire) {
        prog.recommencer(page); dessiner(); change();
        el.querySelector('.opt').focus();
      }
    });
    dessiner();
  };
})(globalThis);
