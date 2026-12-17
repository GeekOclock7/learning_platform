/* Commandes du terminal PowerShell simulé (Windows en français). */
(function (g) {
  'use strict';
  var C = g.COURS = g.COURS || {};
  C.systemes = C.systemes || {};
  var T = function () { return C.T.apply(C, arguments); }, K = C.K;
  function ABSENT() { return T('Ce nom n’existe pas à cet endroit. Vérifie l’orthographe, puis tape ls pour voir ce que contient le dossier.'); }

  // Lit les paramètres (-Tail 5). Comme en vrai, la casse est ignorée et un début de nom suffit.
  function parametres(x, args, proteges, avecValeur, drapeaux) {
    var o = { noms: [], libres: [] };
    for (var i = 0; i < args.length; i++) {
      if (proteges[i] || !/^-[a-z]/i.test(args[i])) { o.noms.push(args[i]); o.libres.push(!proteges[i]); continue; }
      var d = args[i].slice(1).toLowerCase(), tous = avecValeur.concat(drapeaux);
      var p = tous.filter(function (n) { return n.toLowerCase().indexOf(d) === 0; });
      if (p.length !== 1) {
        x.erreur(T('{0} : le paramètre {1} n’est pas pris en charge par le simulateur.', x.nom, args[i]), tous.length ? T('Paramètres disponibles ici : {0}.', tous.map(function (n) { return '-' + n; }).join(', ')) : T('Cette commande s’utilise ici sans paramètre.'));
        return null;
      }
      if (drapeaux.indexOf(p[0]) >= 0) o[p[0]] = true;
      else if (++i >= args.length) { x.erreur(T('{0} : il manque un argument pour le paramètre « {1} ».', x.nom, p[0]), T('Ce paramètre attend une valeur juste après lui.')); return null; }
      else if (p[0] === 'Path') { o.noms.unshift(args[i]); o.libres.unshift(!proteges[i]); }
      else o[p[0]] = args[i];
    }
    return o;
  }
  function absent(x, n) { x.erreur(T('{0} : Impossible de trouver le chemin d’accès « {1} », car il n’existe pas.', x.nom, x.t.afficher(x.t.resoudre(n))), ABSENT()); }
  // Transforme les noms demandés en chemins qui existent.
  function cibles(x, o) {
    return o.noms.flatMap(function (n, i) {
      if (o.libres[i] && /[*?]/.test(n)) {
        var l = x.t.jokers(n);
        if (!l.length) x.note(T('Aucun nom ne correspond à « {0} ».', n));
        return l.map(function (c) { return x.t.resoudre(c); });
      }
      var s = x.t.resoudre(n);
      if (!x.f.noeud(s)) { absent(x, n); return []; }
      return [s];
    });
  }
  // « phrase » : la phrase complète, avec {0} pour le nom de la commande.
  function manque(x, phrase) { x.erreur(T(phrase, x.nom), T('Un vrai PowerShell te demanderait de le taper. Ici, écris toute la commande sur une ligne.')); return ''; }
  function tableau(x, dossier, noms) {
    if (!noms.length) return '';
    return '\n    ' + T('Répertoire : {0}', x.t.afficher(dossier)) + '\n\nMode          LastWriteTime      Length Name\n----          -------------      ------ ----\n' + noms.map(function (n) {
      var d = x.f.noeud(dossier.concat(n));
      return (d.enfants ? 'd-----' : '-a----') + '   ' + T('16/12/2026     10:00') + ' ' + (d.enfants ? '' : String(new TextEncoder().encode(d.contenu).length)).padStart(11) + ' ' + n;
    }).join('\n') + '\n';
  }
  function lireFichiers(x, o) {
    var segs = o.noms.length ? cibles(x, o) : x.objets ? x.objets.filter(function (s) { return !x.f.estDossier(s); }) : null;
    if (!segs) return null;
    return segs.flatMap(function (s) {
      var d = x.f.noeud(s);
      if (d.enfants) { x.erreur(T('{0} : L’accès au chemin d’accès « {1} » est refusé.', x.nom, x.t.afficher(s)), T('C’est un dossier, pas un fichier. Utilise ls pour voir son contenu.')); return []; }
      return [{ nom: s[s.length - 1], texte: d.contenu }];
    });
  }
  function transferer(x, args, proteges, deplacer) {
    var o = parametres(x, args, proteges, ['Path', 'Destination'], deplacer ? ['Force'] : ['Recurse', 'Force']); if (!o) return '';
    var dest = o.Destination;
    if (dest === undefined && o.noms.length > 1) { dest = o.noms.pop(); o.libres.pop(); }
    if (dest === undefined || !o.noms.length) return manque(x, K('{0} : il manque le départ ou la destination.'));
    var vers = x.t.resoudre(dest);
    cibles(x, o).forEach(function (de) {
      var d = x.f.noeud(de), dans = x.f.estDossier(vers), cible = dans ? vers.concat(de.slice(-1)) : vers, la = x.f.noeud(cible);
      if (C.contientChemin(de, cible, false)) x.erreur(T('{0} : Impossible de remplacer l’élément « {1} » par lui-même.', x.nom, x.t.afficher(de)), T('Le départ et l’arrivée sont identiques, ou l’un est à l’intérieur de l’autre.'));
      else if (!x.f.estDossier(cible.slice(0, -1)) || (/[\\/]$/.test(dest) && !dans && !d.enfants)) x.erreur(T('{0} : Impossible de trouver une partie du chemin d’accès « {1} ».', x.nom, x.t.afficher(cible)), T('Le dossier de destination n’existe pas. Crée-le d’abord avec mkdir.'));
      else if (deplacer && C.contientChemin(de, x.t.cwd, false)) x.erreur(T('{0} : L’élément « {1} » est en cours d’utilisation.', x.nom, x.t.afficher(de)), T('Tu te trouves dans ce dossier. Sors-en d’abord avec cd.'));
      else if (la && ((deplacer && !(o.Force && !la.enfants && !d.enfants)) || !!la.enfants !== !!d.enfants)) x.erreur(T('{0} : Impossible de créer un fichier déjà existant.', x.nom), T('Ce nom est déjà pris à l’arrivée. Choisis un autre nom, ou ajoute -Force pour remplacer un fichier.'));
      else if (deplacer) x.f.deplacer(de, cible);
      else if (d.enfants && !o.Recurse) { x.f.creerDossier(cible); x.note(T('Seul le dossier a été copié, vide. Ajoute -Recurse pour copier aussi son contenu.')); }
      else if (d.enfants && la) C.fusionner(x.f, de, cible);
      else x.f.copier(de, cible);
    });
    return '';
  }
  function nouveau(x, n, dossier, valeur) {
    var s = x.t.resoudre(n), d = x.f.noeud(s), parent = s.slice(0, -1);
    if (d) { x.erreur(T('{0} : Un élément avec le nom spécifié {1} existe déjà.', x.nom, x.t.afficher(s)), T('Ce nom est déjà pris dans ce dossier.')); return ''; }
    if (!(dossier ? x.f.creerDossier(s) : x.f.ecrire(s, valeur || ''))) { x.erreur(T('{0} : Impossible de trouver une partie du chemin d’accès « {1} ».', x.nom, x.t.afficher(s)), T('Le dossier qui doit recevoir cet élément n’existe pas.')); return ''; }
    return tableau(x, parent, [x.t.resoudre(n).pop()]);
  }

  var cmd = {
    'Get-Location': function (x) { return '\nPath\n----\n' + x.t.dossierCourant() + '\n'; },
    'Set-Location': function (x, a, p) {
      var o = parametres(x, a, p, ['Path'], []); if (!o || !o.noms.length) return '';
      if (o.noms.length > 1) { x.erreur(T('{0} : Impossible de trouver un paramètre positionnel acceptant l’argument « {1} ».', x.nom, o.noms[1]), T('cd attend un seul dossier. Si son nom contient un espace, mets-le entre guillemets : cd "mes photos"')); return ''; }
      var s = x.t.resoudre(o.noms[0]), d = x.f.noeud(s);
      if (!d) absent(x, o.noms[0]);
      else if (!d.enfants) x.erreur(T('{0} : « {1} » n’est pas un dossier.', x.nom, x.t.afficher(s)), T('cd sert à entrer dans un dossier ; pour lire un fichier, utilise cat.'));
      else x.t.cwd = s;
      return '';
    },
    'Get-ChildItem': function (x, a, p) {
      var o = parametres(x, a, p, ['Path'], ['Force']); if (!o) return '';
      var parDossier = {}, ordre = [], vides = 0;
      x.sortieObjets = [];
      function ajouter(dossier, n) {
        var k = x.t.afficher(dossier);
        if (!parDossier[k]) { parDossier[k] = { segs: dossier, noms: [] }; ordre.push(k); }
        parDossier[k].noms.push(n); x.sortieObjets.push(dossier.concat(n));
      }
      var avecJoker = o.noms.some(function (n, i) { return o.libres[i] && /[*?]/.test(n); });
      if (!o.noms.length) { o.noms = ['.']; o.libres = [false]; }
      cibles(x, o).forEach(function (s) {
        if (x.f.estDossier(s) && !avecJoker) { var l = x.f.lister(s); if (!l.length) vides++; l.forEach(function (n) { ajouter(s, n); }); }
        else ajouter(s.slice(0, -1), s[s.length - 1]);
      });
      if (vides && !ordre.length && x.dernier) x.note(T('Rien à afficher : ce dossier est vide.'));
      return ordre.map(function (k) { return tableau(x, parDossier[k].segs, parDossier[k].noms); }).join('');
    },
    'Get-Content': function (x, a, p) {
      var o = parametres(x, a, p, ['Path', 'Tail', 'TotalCount'], []); if (!o) return '';
      var s = lireFichiers(x, o), n = o.Tail !== undefined ? o.Tail : o.TotalCount;
      if (!s) return manque(x, K('{0} : il manque un nom de fichier.'));
      if (n !== undefined && !/^\d+$/.test(n)) { x.erreur(T('{0} : « {1} » n’est pas un nombre entier.', x.nom, n), T('Écris par exemple : Get-Content journal.txt -Tail 5')); return ''; }
      return s.map(function (d) {
        var l = C.lignesTexte(d.texte);
        if (o.Tail !== undefined) l = +n ? l.slice(-n) : []; else if (n !== undefined) l = l.slice(0, +n);
        return C.rendreLignes(l);
      }).join('');
    },
    'Select-String': function (x, a, p) {
      var o = parametres(x, a, p, ['Pattern', 'Path'], ['CaseSensitive']); if (!o) return '';
      var motif = o.Pattern;
      if (motif === undefined) {
        // Avec -Path, le chemin a été placé en premier : le motif est alors le dernier nom.
        var k = a.some(function (m, i) { return !p[i] && /^-pat?h?$/i.test(m); }) ? o.noms.length - 1 : 0;
        motif = o.noms.splice(k, 1)[0]; o.libres.splice(k, 1);
      }
      if (motif === undefined) return manque(x, K('{0} : il manque le mot à chercher.'));
      var re, drap = o.CaseSensitive ? '' : 'i';
      try { re = new RegExp(motif, drap); } catch (e) { re = new RegExp(motif.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), drap); }
      var s = lireFichiers(x, o), out = [];
      if (!s && x.entree === null) return manque(x, K('{0} : il manque un nom de fichier.'));
      (s || [{ nom: null, texte: x.entree }]).forEach(function (d) {
        C.lignesTexte(d.texte).forEach(function (l, i) { if (re.test(l)) out.push((d.nom ? d.nom + ':' + (i + 1) + ':' : '') + l); });
      });
      if (!out.length && (!s || s.length)) x.note(T('Aucune ligne ne contient « {0} ».', motif));
      if (x.objets) x.note(T('Après ls, Select-String cherche dans le contenu des fichiers, pas dans leurs noms. Pour filtrer les noms : ls *{0}*', motif));
      return C.rendreLignes(out);
    },
    'New-Item': function (x, a, p) {
      var o = parametres(x, a, p, ['Path', 'ItemType', 'Value'], []); if (!o) return '';
      var type = (o.ItemType || 'File').toLowerCase();
      if (!o.noms.length) return manque(x, K('{0} : il manque un nom.'));
      if (type !== 'file' && type !== 'directory') { x.erreur(T('{0} : le type « {1} » n’est pas pris en charge.', x.nom, o.ItemType), T('Utilise -ItemType File ou -ItemType Directory.')); return ''; }
      return nouveau(x, o.noms[0], type === 'directory', o.Value);
    },
    mkdir: function (x, a, p) {
      var o = parametres(x, a, p, ['Path'], []); if (!o) return '';
      if (o.noms.length > 1) { x.erreur(T('{0} : un seul dossier à la fois.', x.nom), T('Si le nom contient un espace, mets-le entre guillemets : mkdir "mes photos"')); return ''; }
      return o.noms.length ? nouveau(x, o.noms[0], true) : manque(x, K('{0} : il manque le nom du dossier à créer.'));
    },
    'Copy-Item': function (x, a, p) { return transferer(x, a, p, false); },
    'Move-Item': function (x, a, p) { return transferer(x, a, p, true); },
    'Remove-Item': function (x, a, p) {
      var o = parametres(x, a, p, ['Path'], ['Recurse', 'Force']); if (!o) return '';
      if (!o.noms.length) return manque(x, K('{0} : il manque le nom de ce que tu veux supprimer.'));
      cibles(x, o).forEach(function (s) {
        var d = x.f.noeud(s);
        if (C.contientChemin(s, x.t.cwd, false)) x.erreur(T('{0} : Impossible de supprimer l’élément « {1} », car il est en cours d’utilisation.', x.nom, x.t.afficher(s)), T('Tu te trouves dans ce dossier, ou dans un de ses sous-dossiers. Sors-en d’abord avec cd.'));
        else if (d.enfants && Object.keys(d.enfants).length && !o.Recurse) x.erreur(T('{0} : « {1} » n’est pas vide.', x.nom, x.t.afficher(s)), T('Un vrai PowerShell te demanderait de confirmer. Ici, ajoute -Recurse pour supprimer aussi le contenu. Il n’y a pas de corbeille.'));
        else x.f.supprimer(s);
      });
      return '';
    },
    'Write-Output': function (x, a) { return C.rendreLignes(a); },
    'Clear-Host': function (x) { x.effacer(); return ''; },
    help: function () {
      return C.rendreAide([
        ['pwd', T('affiche le dossier où tu te trouves')], ['ls', T('liste le contenu du dossier')], ['cd dossier', T('entre dans un dossier (cd .. pour remonter)')],
        ['cat fichier [-Tail 5]', T('affiche un fichier, ou seulement sa fin')], ['Select-String mot fichier', T('garde les lignes qui contiennent un mot')],
        ['echo texte', T('affiche un texte')], ['mkdir dossier', T('crée un dossier')], ['New-Item fichier', T('crée un fichier vide')],
        [T('cp départ arrivée'), T('copie (-Recurse pour un dossier)')], [T('mv départ arrivée'), T('déplace ou renomme')],
        ['rm fichier', T('supprime sans corbeille (-Recurse)')], ['clear', T('vide l’écran')]
      ]);
    }
  };
  var ALIAS = {
    pwd: 'Get-Location', ls: 'Get-ChildItem', dir: 'Get-ChildItem', cd: 'Set-Location', cat: 'Get-Content', type: 'Get-Content',
    cp: 'Copy-Item', copy: 'Copy-Item', mv: 'Move-Item', move: 'Move-Item', rm: 'Remove-Item', del: 'Remove-Item',
    echo: 'Write-Output', cls: 'Clear-Host', clear: 'Clear-Host'
  };
  var table = {}, AILLEURS = { grep: 'Select-String mot fichier', touch: 'New-Item fichier', head: 'Get-Content fichier -TotalCount 5', tail: 'Get-Content fichier -Tail 5' };
  Object.keys(cmd).forEach(function (k) { table['@' + k.toLowerCase()] = cmd[k]; });
  Object.keys(ALIAS).forEach(function (k) { table['@' + k] = cmd[ALIAS[k]]; });

  C.systemes.powershell = {
    noms: function () { return Object.keys(cmd).sort(); },
    trouver: function (n) { return table['@' + n.toLowerCase()] || null; },
    inconnue: function (n) {
      var eq = AILLEURS[n.toLowerCase()];
      return [T('{0} : cette commande n’existe pas dans le simulateur.', n),
        typeof eq === 'string' ? T('C’est une commande de Linux. Sous PowerShell, l’équivalent est : {0}', eq)
          : T('Vérifie l’orthographe, ou tape help pour voir les commandes disponibles. Dans un vrai PowerShell, une commande inconnue « n’est pas reconnue ».')];
    },
    erreurRedirection: function (c, pb) { return pb === 'dossier' ? T('L’accès au chemin d’accès « {0} » est refusé.', c) : T('Impossible de trouver une partie du chemin d’accès « {0} ».', c); }
  };
})(globalThis);
