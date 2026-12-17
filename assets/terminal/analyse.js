/* Découpe une ligne de commande : mots, guillemets, tubes et redirection. */
(function (g) {
  'use strict';
  var C = g.COURS = g.COURS || {}, T = function () { return C.T.apply(C, arguments); };
  C.analyser = function (ligne, powershell) {
    var etapes = [{ mots: [], proteges: [] }], redirection = null, attendCible = false;
    var mot = null, protege = false, i = 0;
    function echec(erreur, explication) { return { etapes: [], redirection: null, erreur: erreur, explication: explication }; }
    function finir() {
      if (mot === null) return;
      var e = etapes[etapes.length - 1];
      if (attendCible) { redirection.cible = mot; attendCible = false; }
      else { e.mots.push(mot); e.proteges.push(protege); }
      mot = null; protege = false;
    }
    var variable = T('Le simulateur ne gère pas les variables (un nom précédé de $). Mets le texte entre apostrophes si tu veux écrire un vrai $.');
    while (i < ligne.length) {
      var c = ligne[i];
      if (c === '"' || c === "'") {
        var fin = ligne.indexOf(c, i + 1);
        if (fin < 0) return echec(T('Guillemet non fermé.'), T('Un guillemet ouvert doit être refermé. Ajoute {0} à la fin du nom ou du texte.', c));
        var dedans = ligne.slice(i + 1, fin);
        if (c === '"' && /\$[A-Za-z({]/.test(dedans)) return echec(T('Variable non prise en charge.'), variable);
        mot = (mot || '') + dedans; protege = true; i = fin + 1; continue;
      }
      if (c === '\\' && !powershell) { mot = (mot || '') + (ligne[i + 1] || ''); protege = true; i += 2; continue; }
      if (/\s/.test(c)) { finir(); i++; continue; }
      if (c === '#' && mot === null) break;
      if (c === '$' && /[A-Za-z({]/.test(ligne[i + 1] || '')) return echec(T('Variable non prise en charge.'), variable);
      if (c === ';' || c === '&' || c === '<' || c === '`' || ligne.slice(i, i + 2) === '||')
        return echec(T('« {0} » n’est pas pris en charge.', c), T('Ce signe existe dans un vrai terminal, mais pas dans le simulateur. Tape une seule commande à la fois.'));
      if (c === '|') {
        finir();
        if (attendCible || redirection || !etapes[etapes.length - 1].mots.length) return echec(T('Le tube | est mal placé.'), T('Il faut une commande avant et après le tube : commande1 | commande2.'));
        etapes.push({ mots: [], proteges: [] }); i++; continue;
      }
      if (c === '>') {
        if (mot === '2' && !protege) return echec(T('« 2> » n’est pas pris en charge.'), T('Le simulateur sait rediriger le résultat (>), pas les erreurs (2>).'));
        finir();
        if (redirection) return echec(T('Deux redirections.'), T('Le simulateur accepte une seule redirection par ligne.'));
        var double = ligne[i + 1] === '>';
        redirection = { type: double ? '>>' : '>', cible: null }; attendCible = true; i += double ? 2 : 1; continue;
      }
      mot = (mot || '') + c; i++;
    }
    finir();
    if (attendCible) return echec(T('Il manque le nom du fichier après {0}.', redirection.type), T('Écris par exemple : echo bonjour > note.txt'));
    if (redirection && !etapes[0].mots.length && powershell) return echec(T('Il manque une commande avant {0}.', redirection.type), T('La redirection enregistre le résultat d’une commande : echo bonjour > note.txt'));
    if (etapes.length > 1 && !etapes[etapes.length - 1].mots.length) return echec(T('Il manque une commande après le tube |.'), T('Le tube envoie un résultat à une autre commande, par exemple : ls | grep photo'));
    return { etapes: etapes[0].mots.length ? etapes : [], redirection: redirection, erreur: null };
  };
})(globalThis);
