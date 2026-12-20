/* Corrige un exercice de terminal en regardant le résultat, pas la commande tapée. */
(function (g) {
  'use strict';
  var C = g.COURS = g.COURS || {}, T = function () { return C.T.apply(C, arguments); };
  C.corrigerTerminal = function (t, attendu) {
    var manque = [];
    attendu.forEach(function (c) {
      if (c.sur) { if (!t.sur(c.sur, function () { return verifier(c); })) manque.push(c.message || T('Le travail sur la machine « {0} » n’est pas terminé.', c.sur)); }
      else verifier(c);
    });
    return { reussi: !manque.length, manque: manque };

    function verifier(c) {
      var avant = manque.length, G = t.git, tete = G && G.branches[G.branche];
      if (c.existe !== undefined && !t.existe(c.existe)) manque.push(T('« {0} » n’existe pas encore.', c.existe));
      if (c.absent !== undefined && t.existe(c.absent)) manque.push(T('« {0} » est encore là.', c.absent));
      if (c.contient && (t.lire(c.contient[0]) || '').indexOf(c.contient[1]) < 0) manque.push(T('« {0} » ne contient pas encore « {1} ».', c.contient[0], c.contient[1]));
      if (c.dossier !== undefined && t.dossierCourant() !== t.afficher(t.resoudre(c.dossier, t.maison))) manque.push(T('Tu n’es pas encore dans le bon dossier.'));
      if (c.affiche !== undefined && !t.historique.some(function (h) { return !h.erreur && h.sortie.indexOf(c.affiche) >= 0; })) manque.push(T('Le résultat demandé n’a pas encore été affiché.'));
      if (c.hote !== undefined && t.hote() !== c.hote) manque.push(T('Tu n’es pas sur la bonne machine.'));
      if (c.service && !(t.machine && t.machine.services[c.service[0]] && t.machine.services[c.service[0]].etat === c.service[1])) manque.push(T('Le service « {0} » n’est pas dans l’état demandé.', c.service[0]));
      if (c.processus && C.listeProcessus(t).some(function (p) { return p.commande.indexOf(c.processus[0]) >= 0; }) !== c.processus[1]) manque.push(c.processus[1] ? T('« {0} » ne tourne pas.', c.processus[0]) : T('« {0} » tourne encore.', c.processus[0]));
      if (c.disque !== undefined && C.disqueOccupe(t) > c.disque) manque.push(T('Le disque est encore trop plein.'));
      if (c.mode && C.modeFichier(t, t.resoudre(c.mode[0], t.maison)) !== c.mode[1]) manque.push(T('Les droits de « {0} » ne sont pas encore les bons.', c.mode[0]));
      if (c.depot && !G) manque.push(T('Le dossier n’est pas encore suivi par Git.'));
      if (c.commits !== undefined && C.nombreCommits(t) < c.commits) manque.push(T('Il manque un commit.'));
      if (c.branche !== undefined && !(G && G.branche === c.branche)) manque.push(T('Tu n’es pas sur la bonne branche.'));
      if (c.fusionnee !== undefined && !C.gitFusionnee(t, c.fusionnee)) manque.push(T('La branche « {0} » n’est pas encore fusionnée.', c.fusionnee));
      if (c.propre && !C.gitPropre(t)) manque.push(T('Des changements ne sont pas encore enregistrés.'));
      if (c.envoye && !(G && G.distant && tete && G.distant[G.branche] === tete)) manque.push(T('Ton travail n’est pas encore envoyé.'));
      if (c.suivi !== undefined && !(tete && c.suivi in G.commits[tete].arbre)) manque.push(T('« {0} » n’est pas encore enregistré dans un commit.', c.suivi));
      if (c.nonSuivi !== undefined && tete && c.nonSuivi in G.commits[tete].arbre) manque.push(T('« {0} » ne devrait pas être enregistré.', c.nonSuivi));
      if (c.sur) { var ok = manque.length === avant; manque.length = avant; return ok; }
    }
  };
})(globalThis);
