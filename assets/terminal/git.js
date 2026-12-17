/* Git simulé, pour le terminal Linux. Messages en anglais comme en vrai, explications en français.
 * Le dépôt est gardé dans t.git ; un « arbre » est une copie des fichiers : { 'a.txt': 'contenu' }. */
(function (g) {
  'use strict';
  var C = g.COURS = g.COURS || {}, T = function () { return C.T.apply(C, arguments); };

  function fichiers(t, racine) {
    var out = {};
    (function voir(segs, nom) {
      if (!t.f.estDossier(segs)) return;
      t.f.lister(segs).forEach(function (n) {
        if (n === '.git') return;
        var s = segs.concat(n), p = nom + n;
        if (t.f.estDossier(s)) voir(s, p + '/'); else out[p] = t.f.noeud(s).contenu;
      });
    })(racine, '');
    return out;
  }
  // .gitignore : la dernière règle qui correspond l'emporte ; « ! » fait une exception, « / » au début vise la racine.
  function ignores(arbre) {
    var regles = (arbre['.gitignore'] || '').split('\n').map(function (l) { return l.trim(); }).filter(function (l) { return l && l[0] !== '#'; }).map(function (l) {
      var sauf = l[0] === '!'; if (sauf) l = l.slice(1);
      var racine = l[0] === '/'; if (racine) l = l.slice(1);
      var dossier = /\/$/.test(l); if (dossier) l = l.slice(0, -1);
      return { sauf: sauf, racine: racine || l.indexOf('/') >= 0, dossier: dossier, re: C.motifNom(l) };
    });
    return function (p) {
      var morceaux = p.split('/'), ignore = false;
      regles.forEach(function (r) {
        var ok = morceaux.some(function (m, i) {
          if (r.dossier && i === morceaux.length - 1) return false;
          return r.re.test(r.racine ? morceaux.slice(0, i + 1).join('/') : m);
        });
        if (ok) ignore = !r.sauf;
      });
      return ignore;
    };
  }
  // Fichiers de travail, sans ceux que .gitignore écarte (sauf s'ils étaient déjà suivis).
  function travail(t, G) {
    var a = fichiers(t, G.racine), ign = ignores(a);
    Object.keys(a).forEach(function (p) { if (ign(p) && !(p in G.index)) delete a[p]; });
    return a;
  }
  function tete(G) { return G.branches[G.branche] || null; }
  function arbre(G, id) { return id ? G.commits[id].arbre : {}; }
  function differences(a, b) {
    var out = [];
    Object.keys(Object.assign({}, a, b)).sort().forEach(function (p) {
      if (!(p in a)) out.push({ p: p, type: 'new file' }); else if (!(p in b)) out.push({ p: p, type: 'deleted' }); else if (a[p] !== b[p]) out.push({ p: p, type: 'modified' });
    });
    return out;
  }
  function egal(a, b) { return !differences(a, b).length; }
  function ancetres(G, id) { var vus = {}, pile = [id]; while (pile.length) { var c = pile.pop(); if (c && !vus[c]) { vus[c] = true; pile = pile.concat(G.commits[c].parents); } } return vus; }
  function liste(G, id) { var v = ancetres(G, id); return Object.keys(v).sort(function (a, b) { return G.commits[b].n - G.commits[a].n; }); }
  function creer(G, message, arb, parents) {
    var n = ++G.n, h = 2166136261;
    (n + message + JSON.stringify(arb)).split('').forEach(function (c) { h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; });
    var id = ('0000000' + h.toString(16)).slice(-7);
    G.commits[id] = { id: id, n: n, message: message, arbre: Object.assign({}, arb), parents: parents };
    return id;
  }
  // Remplace les fichiers suivis par ceux d'un autre arbre.
  function poser(t, G, avant, apres) {
    Object.keys(avant).forEach(function (p) { if (!(p in apres) && t.f.noeud(G.racine.concat(p.split('/')))) t.f.supprimer(G.racine.concat(p.split('/'))); });
    Object.keys(apres).forEach(function (p) { var s = G.racine.concat(p.split('/')); t.f.creerDossier(s.slice(0, -1)); t.f.ecrire(s, apres[p]); });
    G.index = Object.assign({}, apres);
  }
  function nouveau(racine) { return { racine: racine, commits: {}, branches: {}, branche: 'main', index: {}, n: 0, distant: null, vuDistant: {} }; }

  // Prépare un dépôt d'exercice : git: { commits: [{ message, fichiers, branche? }], distant: true, avance: {…}, branche }
  C.preparerGit = function (t, o) {
    var G = t.git = nouveau(t.resoudre(o.dossier || '.', t.maison));
    t.f.creerDossier(G.racine.concat('.git'));
    (o.commits || []).forEach(function (c) {
      var b = c.branche || 'main', base = G.branches[b] || G.branches.main;
      G.branches[b] = creer(G, c.message, Object.assign({}, arbre(G, base), c.fichiers), base ? [base] : []);
    });
    G.branche = o.branche || 'main';
    if (o.distant) { G.distant = { main: G.branches.main }; G.vuDistant = { main: G.branches.main }; }
    if (o.avance) G.distant.main = creer(G, o.avance.message, Object.assign({}, arbre(G, G.distant.main), o.avance.fichiers), [G.distant.main]);
    poser(t, G, {}, arbre(G, tete(G)));
  };
  C.nombreCommits = function (t) { return t.git && tete(t.git) ? liste(t.git, tete(t.git)).length : 0; };
  C.gitPropre = function (t) { var G = t.git; return !!G && !G.conflit && egal(arbre(G, tete(G)), G.index) && egal(G.index, travail(t, G)); };
  // Changements locaux qui empêcheraient de remplacer les fichiers par « cible ». Un fichier non suivi ne gêne que s'il serait écrasé.
  function gene(t, G, cible) {
    var h = arbre(G, tete(G)), w = fichiers(t, G.racine);
    if (G.conflit || !egal(h, G.index)) return true;
    return Object.keys(h).some(function (p) { return w[p] !== h[p]; }) || Object.keys(cible).some(function (p) { return !(p in h) && p in w && w[p] !== cible[p]; });
  }
  C.gitFusionnee = function (t, b) { var G = t.git; return !!G && !!G.branches[b] && G.branches[b] in ancetres(G, tete(G)); };
  // Pour le dessin de l'historique, du plus récent au plus ancien.
  C.historiqueGit = function (t) {
    var G = t.git; if (!G) return [];
    var ids = {}; Object.keys(G.branches).forEach(function (b) { Object.assign(ids, ancetres(G, G.branches[b])); });
    return Object.keys(ids).sort(function (a, b) { return G.commits[b].n - G.commits[a].n; }).map(function (id) {
      return { id: id, message: G.commits[id].message, parents: G.commits[id].parents, ici: id === tete(G) && G.branche, branches: Object.keys(G.branches).filter(function (b) { return G.branches[b] === id; }) };
    });
  };

  function EDITEUR() { return T('Un vrai Git ouvrirait ici un éditeur de texte pour relire le message.'); }
  function SAUVE() { return T('Enregistre d’abord ton travail avec git add puis git commit, ou annule-le avec git restore.'); }
  var sous = {
    status: function (x, G) {
      var w = travail(x.t, G), prets = differences(arbre(G, tete(G)), G.index), ch = differences(G.index, w), l = ['On branch ' + G.branche];
      var suivis = ch.filter(function (d) { return d.type !== 'new file'; }), neufs = ch.filter(function (d) { return d.type === 'new file'; });
      if (!tete(G)) l.push('', 'No commits yet');
      if (G.conflit) {
        var enConflit = G.conflit.fichiers.filter(function (p) { return G.index[p] === G.conflit.texte[p]; });
        prets = prets.filter(function (d) { return enConflit.indexOf(d.p) < 0; }); ch = ch.filter(function (d) { return enConflit.indexOf(d.p) < 0; }); suivis = suivis.filter(function (d) { return enConflit.indexOf(d.p) < 0; });
        if (enConflit.length) l = l.concat('You have unmerged paths.', '  (fix conflicts and run "git commit")', 'Unmerged paths:', enConflit.map(function (p) { return '\tboth modified:   ' + p; }));
        else l.push('All conflicts fixed but you are still merging.', '  (use "git commit" to conclude merge)');
      }
      if (prets.length) l = l.concat('Changes to be committed:', prets.map(function (d) { return '\t' + d.type + ':   ' + d.p; }));
      if (suivis.length) l = l.concat('Changes not staged for commit:', suivis.map(function (d) { return '\t' + d.type + ':   ' + d.p; }));
      if (neufs.length) l = l.concat('Untracked files:', neufs.map(function (d) { return '\t' + d.p; }));
      if (!prets.length && !ch.length && !G.conflit) l.push('nothing to commit, working tree clean');
      x.note(G.conflit ? T('Une fusion est en cours. Corrige les fichiers en conflit, puis git add et git commit.') : !prets.length && !ch.length ? T('Tout est enregistré : rien de nouveau.') : [prets.length ? T('Prêt à être enregistré : {0}.', prets.length) : '', suivis.length ? T('Modifié mais pas encore ajouté : {0}.', suivis.length) : '', neufs.length ? T('Nouveau, pas encore suivi : {0}.', neufs.length) : ''].filter(Boolean).join(' '));
      return l.join('\n') + '\n';
    },
    add: function (x, G, a) {
      if (!a.length) { x.erreur('Nothing specified, nothing added.', T('Indique un fichier, ou un point pour tout ajouter : git add .')); return ''; }
      var w = travail(x.t, G), tout = fichiers(x.t, G.racine);
      a.forEach(function (n) {
        var prefixe = n === '-A' || n === '--all' ? '' : x.t.resoudre(n).slice(G.racine.length).join('/'), ok = false;
        Object.keys(Object.assign({}, w, G.index)).forEach(function (p) {
          if (prefixe && p !== prefixe && p.indexOf(prefixe + '/') !== 0) return;
          ok = true; if (p in w) G.index[p] = w[p]; else delete G.index[p];
        });
        if (!ok && prefixe in tout && prefixe) x.erreur('The following paths are ignored by one of your .gitignore files:\n' + n, T('Ce fichier est écarté par .gitignore : Git refuse de l’enregistrer, et c’est voulu.'));
        else if (!ok && prefixe) x.erreur("fatal: pathspec '" + n + "' did not match any files", T('Aucun fichier de ce nom. Vérifie avec ls.'));
      });
      return '';
    },
    commit: function (x, G, a) {
      var messages = [], tout = false, pb = null;
      for (var i = 0; i < a.length; i++) {
        var o = a[i], r;
        if (o === '-a' || o === '--all') tout = true;
        else if ((r = /^-(a?)m([\s\S]*)$/.exec(o))) { if (r[1]) tout = true; messages.push(r[2] || a[++i]); }
        else if (o === '--message') messages.push(a[++i]);
        else if (o.indexOf('--message=') === 0) messages.push(o.slice(10));
        else if (o !== '--no-edit') pb = o;
      }
      if (pb !== null) { x.erreur(T('git commit : « {0} » n’est pas pris en charge par le simulateur.', pb), /^-/.test(pb) ? T('Ici, tu as -m pour le message et -a pour ajouter les fichiers déjà suivis.') : T('Si c’est la suite du message, mets tout le message entre guillemets.')); return ''; }
      var m = messages.filter(Boolean).join('\n\n');
      if (!m && G.conflit) { m = "Merge branch '" + G.conflit.nom + "'"; if (a.indexOf('--no-edit') < 0) x.note(EDITEUR() + ' ' + T('Pour l’éviter, donne le message : git commit -m "…".')); }
      if (!m) { x.erreur(T('git commit : il manque le message.'), T('Écris : git commit -m "ce que tu as changé". Sans -m, un vrai Git ouvrirait un éditeur de texte.')); return ''; }
      if (tout) { var w = travail(x.t, G); Object.keys(G.index).forEach(function (p) { if (p in w) G.index[p] = w[p]; else delete G.index[p]; }); }
      if (Object.keys(G.index).some(function (p) { return /^<<<<<<< /m.test(G.index[p]); }) || (G.conflit && !G.conflit.fichiers.every(function (p) { return G.index[p] !== G.conflit.texte[p]; }))) { x.erreur('error: Committing is not possible because you have unmerged files.', T('Il reste un conflit. Écris la bonne version du fichier, puis git add, puis git commit.')); return ''; }
      var d = differences(arbre(G, tete(G)), G.index);
      if (!d.length && !G.conflit) { x.erreur('nothing to commit', T('Rien n’est prêt à être enregistré. Ajoute d’abord tes changements avec git add.')); return ''; }
      var premier = !tete(G), id = creer(G, m, G.index, (premier ? [] : [tete(G)]).concat(G.conflit ? [G.conflit.id] : []));
      G.branches[G.branche] = id; G.conflit = null;
      return '[' + G.branche + (premier ? ' (root-commit)' : '') + ' ' + id + '] ' + m + '\n ' + d.length + ' file' + (d.length > 1 ? 's' : '') + ' changed\n';
    },
    log: function (x, G, a) {
      if (!tete(G)) { x.erreur("fatal: your current branch '" + G.branche + "' does not have any commits yet", T('Aucun commit pour l’instant. Crées-en un avec git commit.')); return ''; }
      var court = a.indexOf('--oneline') >= 0;
      return liste(G, tete(G)).map(function (id, i) {
        var c = G.commits[id], ici = i ? '' : ' (HEAD -> ' + G.branche + ')';
        return court ? id + ici + ' ' + c.message : 'commit ' + id + ici + '\nAuthor: ' + C.sim().user + ' <' + C.sim().mail + '>\n\n    ' + c.message + '\n';
      }).join('\n') + '\n';
    },
    diff: function (x, G, a) {
      var pret = a.indexOf('--staged') >= 0 || a.indexOf('--cached') >= 0, av = pret ? arbre(G, tete(G)) : G.index, ap = pret ? G.index : travail(x.t, G);
      var d = differences(av, ap).filter(function (k) { return pret || k.type !== 'new file'; });
      if (!d.length) x.note(T('Aucune différence à montrer.'));
      else x.note(T('Une ligne avec - a été retirée, une ligne avec + a été ajoutée.'));
      return d.map(function (k) {
        return 'diff --git a/' + k.p + ' b/' + k.p + '\n' + comparer(C.lignesTexte(av[k.p] || ''), C.lignesTexte(ap[k.p] || '')).join('\n') + '\n';
      }).join('');
    },
    branch: function (x, G, a) {
      if (!a.length) return Object.keys(G.branches).sort().map(function (b) { return (b === G.branche ? '* ' : '  ') + b; }).join('\n') + '\n';
      if (a[0] === '-a') return sous.branch(x, G, []) + (G.vuDistant ? Object.keys(G.vuDistant).map(function (b) { return '  remotes/origin/' + b + '\n'; }).join('') : '');
      if (a[0] === '-m' || a[0] === '-M') {
        var vieux = a[2] ? a[1] : G.branche, nom = a[2] || a[1];
        if (!nom || !/^[\w./-]+$/.test(nom)) x.erreur('fatal: branch name required', T('Donne le nouveau nom : git branch -M main'));
        else if (vieux !== G.branche && !G.branches[vieux]) x.erreur("fatal: no branch named '" + vieux + "'", T('Cette branche n’existe pas. Liste-les avec git branch.'));
        else if (nom !== vieux && G.branches[nom] && a[0] === '-m') x.erreur("fatal: a branch named '" + nom + "' already exists", T('Choisis un autre nom.'));
        else if (nom !== vieux) { if (G.branches[vieux]) G.branches[nom] = G.branches[vieux]; delete G.branches[vieux]; if (G.branche === vieux) G.branche = nom; }
        return '';
      }
      if (a[0] === '-d' || a[0] === '-D') {
        if (!G.branches[a[1]]) x.erreur("error: branch '" + a[1] + "' not found.", T('Cette branche n’existe pas. Liste-les avec git branch.'));
        else if (a[1] === G.branche) x.erreur("error: Cannot delete branch '" + a[1] + "' checked out", T('Tu es sur cette branche. Change d’abord avec git switch main.'));
        else if (a[0] === '-d' && !C.gitFusionnee(x.t, a[1])) x.erreur("error: The branch '" + a[1] + "' is not fully merged.", T('Son travail n’est pas encore fusionné : Git évite de le perdre.'));
        else { delete G.branches[a[1]]; return 'Deleted branch ' + a[1] + '.\n'; }
        return '';
      }
      return creerBranche(x, G, a[0]) ? (x.note(T('La branche est créée, mais tu es toujours sur {0}. Va dessus avec git switch {1}.', G.branche, a[0])), '') : '';
    },
    switch: function (x, G, a) {
      var cree = a[0] === '-c' || a[0] === '-b', b = cree ? a[1] : a[0];
      if (!b) { x.erreur('fatal: missing branch or commit argument', T('Indique le nom de la branche : git switch main')); return ''; }
      if (cree) { if (!creerBranche(x, G, b)) return ''; G.branche = b; return "Switched to a new branch '" + b + "'\n"; }
      if (!G.branches[b]) { x.erreur('fatal: invalid reference: ' + b, T('Cette branche n’existe pas. Pour la créer et y aller : git switch -c {0}', b)); return ''; }
      if (b === G.branche) return "Already on '" + b + "'\n";
      var av = arbre(G, tete(G)), ap = arbre(G, G.branches[b]), w = travail(x.t, G);
      var gene = differences(av, ap).filter(function (d) { return w[d.p] !== av[d.p]; });
      if (gene.length || !egal(av, G.index)) { x.erreur('error: Your local changes to the following files would be overwritten by checkout:\n\t' + (gene[0] || differences(av, G.index)[0]).p, SAUVE()); return ''; }
      var locaux = differences(av, w).filter(function (d) { return d.type !== 'new file'; }).map(function (d) { return [d.p, w[d.p]]; });
      poser(x.t, G, av, ap); G.branche = b;
      locaux.forEach(function (l) { var s = G.racine.concat(l[0].split('/')); if (l[1] !== undefined) x.t.f.ecrire(s, l[1]); else if (x.t.f.noeud(s)) x.t.f.supprimer(s); });
      return "Switched to branch '" + b + "'\n";
    },
    merge: function (x, G, a) {
      var b = a[0];
      if (b === '--abort') {
        if (!G.conflit) { x.erreur('fatal: There is no merge to abort (MERGE_HEAD missing).', T('Aucune fusion n’est en cours.')); return ''; }
        var res = {}; G.conflit.fichiers.concat(Object.keys(G.index)).forEach(function (p) { res[p] = ''; });
        G.conflit = null; poser(x.t, G, res, arbre(G, tete(G))); x.note(T('La fusion est annulée : tu retrouves l’état d’avant.')); return '';
      }
      if (G.conflit) { x.erreur('error: Merging is not possible because you have unmerged files.', T('Une fusion est déjà en cours. Termine-la, ou annule-la avec git merge --abort.')); return ''; }
      if (!b || !G.branches[b]) { x.erreur('merge: ' + (b || '') + ' - not something we can merge', T('Indique une branche qui existe. Liste-les avec git branch.')); return ''; }
      return fusionner(x, G, G.branches[b], b);
    },
    restore: function (x, G, a) {
      var pret = a[0] === '--staged'; if (pret) a = a.slice(1);
      if (!a.length) { x.erreur('fatal: you must specify path(s) to restore', T('Indique le fichier à remettre dans son état enregistré.')); return ''; }
      a.forEach(function (n) {
        var p = x.t.resoudre(n).slice(G.racine.length).join('/'), h = arbre(G, tete(G)), src = pret ? h : G.index, l = Object.keys(Object.assign({}, src, pret ? G.index : {})).filter(function (k) { return !p || k === p || k.indexOf(p + '/') === 0; });
        if (!l.length) { x.erreur("error: pathspec '" + n + "' did not match any file(s) known to git", T('Git ne connaît pas ce fichier : il n’a jamais été enregistré.')); return; }
        l.forEach(function (k) {
          if (pret) { if (k in h) G.index[k] = h[k]; else delete G.index[k]; } else { var s = G.racine.concat(k.split('/')); x.t.f.creerDossier(s.slice(0, -1)); x.t.f.ecrire(s, src[k]); }
        });
      });
      return '';
    },
    revert: function (x, G, a) {
      var v = a.filter(function (m) { return m[0] !== '-'; })[0], id = v === 'HEAD' ? tete(G) : Object.keys(G.commits).find(function (k) { return v && v.length > 3 && k.indexOf(v) === 0; });
      if (!id) { x.erreur("fatal: bad revision '" + (v || '') + "'", T('Donne le numéro d’un commit, visible avec git log --oneline, ou HEAD pour le dernier.')); return ''; }
      var c = G.commits[id], av = arbre(G, c.parents[0]), ici = Object.assign({}, arbre(G, tete(G))), d = differences(av, c.arbre);
      if (d.some(function (k) { return ici[k.p] !== c.arbre[k.p]; })) { x.erreur('error: could not revert ' + id, T('Ces lignes ont encore changé depuis. Le simulateur ne gère pas ce conflit.')); return ''; }
      d.forEach(function (k) { if (k.p in av) ici[k.p] = av[k.p]; else delete ici[k.p]; });
      if (gene(x.t, G, ici)) { x.erreur('error: your local changes would be overwritten by revert.', SAUVE()); return ''; }
      var neuf = creer(G, 'Revert "' + c.message + '"', ici, [tete(G)]);
      poser(x.t, G, arbre(G, tete(G)), ici); G.branches[G.branche] = neuf;
      x.note(T('Un nouveau commit annule l’ancien. L’historique est conservé.') + (a.indexOf('--no-edit') < 0 ? ' ' + EDITEUR() : ''));
      return '[' + G.branche + ' ' + neuf + '] Revert "' + c.message + '"\n';
    },
    push: function (x, G, a) {
      if (!G.distant) { x.erreur('fatal: No configured push destination.', T('Ce dépôt n’est relié à aucun dépôt en ligne.')); return ''; }
      var d = G.distant[G.branche], id = tete(G);
      if (!id) { x.erreur('error: src refspec ' + G.branche + ' does not match any', T('Il n’y a encore aucun commit à envoyer.')); return ''; }
      if (!d && a.indexOf(G.branche) < 0) { x.erreur('fatal: The current branch ' + G.branche + ' has no upstream branch.', T('Cette branche n’existe pas encore en ligne. La première fois, écris : git push -u origin {0}', G.branche)); return ''; }
      if (d === id) return 'Everything up-to-date\n';
      if (d && !(d in ancetres(G, id))) { x.erreur(' ! [rejected]        ' + G.branche + ' -> ' + G.branche + ' (fetch first)', T('Le dépôt en ligne contient du travail que tu n’as pas. Récupère-le d’abord avec git pull.')); return ''; }
      G.distant[G.branche] = G.vuDistant[G.branche] = id;
      return 'To ' + C.sim().depot + '\n   ' + (d || '* [new branch]') + ' -> ' + id + '  ' + G.branche + '\n';
    },
    pull: function (x, G) {
      if (!G.distant) { x.erreur('fatal: No remote repository specified.', T('Ce dépôt n’est relié à aucun dépôt en ligne.')); return ''; }
      var d = G.distant[G.branche]; G.vuDistant[G.branche] = d;
      return d ? fusionner(x, G, d, 'origin/' + G.branche) : 'Already up to date.\n';
    },
    remote: function (x, G) { return G.distant ? 'origin  ' + C.sim().depot + '\n' : ''; }
  };
  sous.checkout = sous.switch;

  // Lignes retirées et ajoutées, dans l'ordre : on cherche la plus longue suite de lignes communes.
  function comparer(a, b) {
    if (a.length * b.length > 250000) return [T('(fichier trop long pour être comparé dans le simulateur)')];
    var n = a.map(function () { return []; }).concat([[]]), i, j, out = [];
    for (i = a.length; i >= 0; i--) for (j = b.length; j >= 0; j--) n[i][j] = i === a.length || j === b.length ? 0 : a[i] === b[j] ? n[i + 1][j + 1] + 1 : Math.max(n[i + 1][j], n[i][j + 1]);
    for (i = j = 0; i < a.length || j < b.length;) {
      if (i < a.length && j < b.length && a[i] === b[j]) { i++; j++; }
      else if (j >= b.length || (i < a.length && n[i + 1][j] >= n[i][j + 1])) out.push('-' + a[i++]); else out.push('+' + b[j++]);
    }
    return out;
  }

  function creerBranche(x, G, b) {
    if (!b || !/^[\w./-]+$/.test(b) || b[0] === '-') { x.erreur("fatal: '" + (b || '') + "' is not a valid branch name", T('Un nom de branche n’a pas d’espace : utilise un tiret, comme nouvelle-page.')); return false; }
    if (G.branches[b]) { x.erreur("fatal: a branch named '" + b + "' already exists", T('Pour aller dessus : git switch {0}', b)); return false; }
    if (tete(G)) G.branches[b] = tete(G);
    return true;
  }
  function fusionner(x, G, id, nom) {
    var ici = tete(G);
    if (id in ancetres(G, ici)) return 'Already up to date.\n';
    if (ici in ancetres(G, id)) {
      if (gene(x.t, G, arbre(G, id))) return refus();
      poser(x.t, G, arbre(G, ici), arbre(G, id)); G.branches[G.branche] = id;
      return 'Updating ' + ici + '..' + id + '\nFast-forward\n';
    }
    var la = ancetres(G, ici), base = liste(G, id).find(function (c) { return la[c]; }), o = arbre(G, base), a = arbre(G, ici), b = arbre(G, id), res = Object.assign({}, a), conf = [], texte = {};
    differences(o, b).forEach(function (d) {
      var p = d.p;
      if (a[p] === o[p] || a[p] === b[p]) { if (p in b) res[p] = b[p]; else delete res[p]; }
      else { conf.push(p); res[p] = texte[p] = '<<<<<<< HEAD\n' + (a[p] || '') + '=======\n' + (b[p] || '') + '>>>>>>> ' + nom + '\n'; }
    });
    if (gene(x.t, G, res)) return refus();
    poser(x.t, G, a, res);
    if (conf.length) {
      G.conflit = { id: id, nom: nom, fichiers: conf, texte: texte };
      x.note(T('Conflit : les deux branches ont changé le même fichier. Lis-le avec cat, réécris la version voulue, puis git add et git commit.'));
      return conf.map(function (p) { return 'CONFLICT (content): Merge conflict in ' + p; }).join('\n') + '\nAutomatic merge failed; fix conflicts and then commit the result.\n';
    }
    G.branches[G.branche] = creer(G, "Merge branch '" + nom + "'", res, [ici, id]);
    return "Merge made by the 'ort' strategy.\n";
    function refus() { x.erreur('error: Your local changes would be overwritten by merge.', SAUVE()); return ''; }
  }

  C.commandeGit = function (x, a) {
    var t = x.t, nom = a[0];
    if (!nom) { x.note(T('Commandes du simulateur : init, status, add, commit, log, diff, branch, switch, merge, restore, revert, push, pull.')); return ''; }
    if (t.git && !t.f.estDossier(t.git.racine.concat('.git'))) t.git = null;   // le dossier .git a été supprimé
    if (nom === 'init') {
      if (t.git) return 'Reinitialized existing Git repository in ' + t.afficher(t.git.racine) + '/.git/\n';
      var r = a[1] ? t.resoudre(a[1]) : t.cwd; t.f.creerDossier(r.concat('.git')); t.git = nouveau(r);
      x.note(T('Le simulateur te connaît déjà et nomme la branche main. Un vrai Git te demandera d’abord ton nom et ton adresse, et peut nommer la branche master. La leçon « Git et les commits » explique quoi faire.'));
      return 'Initialized empty Git repository in ' + t.afficher(r) + '/.git/\n';
    }
    if (!Object.prototype.hasOwnProperty.call(sous, nom)) { x.erreur(T('git {0} n’est pas pris en charge par le simulateur.', nom), T('Cette commande existe peut-être dans un vrai Git. Ici, tu as : init, status, add, commit, log, diff, branch, switch, merge, restore, revert, push, pull.')); return ''; }
    if (!t.git || !C.contientChemin(t.git.racine, t.cwd, true)) { x.erreur('fatal: not a git repository (or any of the parent directories): .git', T('Ce dossier n’est pas suivi par Git. Entre dans le bon dossier, ou crée un dépôt avec git init.')); return ''; }
    return sous[nom](x, t.git, a.slice(1));
  };
})(globalThis);
