/* Affichage du terminal simulé. Tout est inséré comme du texte, jamais comme du HTML. */
(function (g) {
  'use strict';
  var C = g.COURS, T = function () { return C.T.apply(C, arguments); };
  function monter(el, a, surReussite) {
    var t = C.creerTerminal(a), lignes = [], rang = 0, libre = false, reussi = false;
    el.innerHTML = '<div class="terminal"><div class="ecran" tabindex="0" aria-label="' + T('Écran du terminal') + '"><div class="log" aria-live="polite"></div>' +
      '<form class="saisie"><label></label><input type="text" aria-label="' + T('Commande') + '" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></form></div></div>' +
      (a.schema ? '<div class="schema-git" aria-label="' + T('Historique des commits') + '"></div>' : '') + '<p class="mute petit">' + T('Tape help pour voir les commandes. Tab complète un nom, flèche haut rappelle une commande, Échap puis Tab quitte le terminal.') + '</p>';
    var ecran = el.querySelector('.ecran'), log = el.querySelector('.log'), champ = el.querySelector('input'), invite = el.querySelector('label');
    function ecrire(texte, classe) {
      if (!texte) return;
      var d = document.createElement('div'); d.className = classe || ''; d.textContent = texte; log.appendChild(d);
    }
    var schema = el.querySelector('.schema-git');
    // Dessine les commits : un rond par commit, relié à ses parents ; main à gauche, les autres branches à droite.
    function dessinerSchema() {
      var h = C.historiqueGit(t), par = {}, colonne = {}, HAUT = 34;
      if (!h.length) { schema.innerHTML = '<p class="mute">' + T('Aucun commit pour l’instant.') + '</p>'; return; }
      h.forEach(function (c, i) { par[c.id] = Object.assign(c, { y: i * HAUT + 17 }); });
      var principal = h.find(function (c) { return c.branches.indexOf('main') >= 0; }), c = principal && principal.id;
      while (c && par[c]) { colonne[c] = 0; c = par[c].parents[0]; }
      var x = function (id) { return colonne[id] === 0 ? 12 : 34; }, traits = '', ronds = '';
      h.forEach(function (k) {
        k.parents.forEach(function (p) { if (par[p]) traits += '<path d="M' + x(k.id) + ' ' + k.y + ' L' + x(p) + ' ' + par[p].y + '"/>'; });
        ronds += '<circle cx="' + x(k.id) + '" cy="' + k.y + '" r="5"' + (k.ici ? ' class="ici"' : '') + '/>';
      });
      schema.innerHTML = '<svg width="46" height="' + h.length * HAUT + '" aria-hidden="true">' + traits + ronds + '</svg><ol></ol>';
      h.forEach(function (k) {
        var li = document.createElement('li'); li.textContent = k.message + ' ';
        k.branches.forEach(function (b) { var s = document.createElement('span'); s.textContent = b + (k.ici === b ? ' ' + T('(tu es ici)') : ''); li.appendChild(s); });
        schema.querySelector('ol').appendChild(li);
      });
    }
    function suite() { if (schema) dessinerSchema(); invite.textContent = t.invite(); ecran.scrollTop = ecran.scrollHeight; }
    function taper(v) { champ.value = v; champ.setSelectionRange(v.length, v.length); }

    el.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var l = champ.value; champ.value = '';
      ecrire(t.invite() + l, 'tapee');
      var r = t.executer(l);
      if (r.effacer) log.textContent = '';
      ecrire(r.sortie); ecrire(r.erreur, 'err'); ecrire(r.explication, 'expl');
      if (l.trim() && lignes[lignes.length - 1] !== l) lignes.push(l);
      rang = lignes.length;
      suite();
      if (!reussi && l.trim() && C.corrigerTerminal(t, a.attendu).reussi) { reussi = true; surReussite(); }
    });
    champ.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault();
        rang = Math.max(0, Math.min(lignes.length, rang + (e.key === 'ArrowUp' ? -1 : 1)));
        taper(lignes[rang] || '');
      } else if (e.key === 'Tab' && !e.shiftKey && !libre) {
        e.preventDefault();
        var c = t.completer(champ.value);
        if (c.propositions.length && c.ligne === champ.value) { ecrire(c.propositions.join('  '), 'mute'); suite(); }
        taper(c.ligne);
      } else if (e.key === 'c' && e.ctrlKey && champ.selectionStart === champ.selectionEnd && !String(getSelection())) {
        e.preventDefault(); ecrire(t.invite() + champ.value + '^C', 'tapee'); champ.value = ''; rang = lignes.length; suite();
      }
      if (e.key === 'Escape') libre = true;
      else if (e.key !== 'Tab' && e.key !== 'Shift') libre = false;
    });
    ecran.addEventListener('click', function () { if (!String(getSelection())) champ.focus({ preventScroll: true }); });
    suite();
  }
  C.typeAtelier('terminal', { nature: 'simule', monter: monter });
})(globalThis);
