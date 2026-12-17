/* Commandes du terminal Linux simulé. Messages d'erreur en anglais, comme dans un vrai bash. */
(function (g) {
  'use strict';
  var C = g.COURS = g.COURS || {};
  C.systemes = C.systemes || {};
  var T = function () { return C.T.apply(C, arguments); }, K = C.K;
  // Écrits comme des fonctions : le texte est choisi au moment de l'erreur, dans la langue du moment.
  function ABSENT() { return T('Ce nom n’existe pas à cet endroit. Vérifie l’orthographe et les majuscules, puis tape ls pour voir ce que contient le dossier.'); }
  function DOSSIER() { return T('C’est un dossier, pas un fichier. Utilise ls pour voir son contenu.'); }

  // Sépare options et noms. Renvoie null (et signale l'erreur) si une option n'est pas connue.
  function options(x, args, permises, avecValeur) {
    var o = { noms: [] }, fini = false;
    for (var i = 0; i < args.length; i++) {
      var a = args[i];
      if (fini || a === '-' || a[0] !== '-') { o.noms.push(a); continue; }
      if (a === '--') { fini = true; continue; }
      if (avecValeur === 'n' && /^-\d+$/.test(a)) { o.n = a.slice(1); continue; }
      for (var k = 1; k < a.length; k++) {
        if (a[k] === avecValeur) {
          o[a[k]] = a.slice(k + 1) || args[++i];
          if (o[a[k]] === undefined) { x.erreur(x.nom + ": option requires an argument -- '" + a[k] + "'", T('Cette option attend une valeur, par exemple -n 5.')); return null; }
          break;
        }
        if (permises.indexOf(a[k]) < 0) {
          x.erreur(T('{0} : l’option {1} n’est pas prise en charge par le simulateur.', x.nom, a), T('Elle existe peut-être dans un vrai terminal. Ici, tape help pour voir ce qui est disponible.'));
          return null;
        }
        o[a[k]] = true;
      }
    }
    return o;
  }
  // « phrase » : la phrase complète, avec {0} pour le nom de la commande.
  function manque(x, phrase) { x.erreur(x.nom + ': missing operand', T(phrase, x.nom)); return ''; }
  function lignes(texte) { return texte === '' ? [] : texte.replace(/\n$/, '').split('\n'); }
  function rendre(l) { return l.length ? l.join('\n') + '\n' : ''; }
  C.lignesTexte = lignes; C.rendreLignes = rendre;

  // Lit les fichiers demandés, ou ce qui arrive par le tube.
  function lire(x, noms) {
    if (!noms.length) {
      if (x.entree !== null) return [{ nom: null, texte: x.entree }];
      x.erreur(T('{0} : il manque un nom de fichier.', x.nom), T('Un vrai terminal attendrait que tu tapes du texte (Ctrl+C pour en sortir). Ici, donne un nom de fichier.'));
      return [];
    }
    return noms.flatMap(function (n) {
      var d = x.f.noeud(x.t.resoudre(n));
      if (!d) { x.erreur(x.nom + ': ' + n + ': No such file or directory', ABSENT()); return []; }
      if (d.enfants) { x.erreur(x.nom + ': ' + n + ': Is a directory', DOSSIER()); return []; }
      return [{ nom: n, texte: d.contenu }];
    });
  }
  function debutFin(x, args, couper) {
    var o = options(x, args, '', 'n'); if (!o) return '';
    var depuis = x.nom === 'tail' && /^\+\d+$/.test(o.n || '');   // tail -n +2 : à partir de la ligne 2
    var n = o.n === undefined ? 10 : Number(o.n);
    if (!(n >= 0) || n % 1) { x.erreur(x.nom + ": invalid number of lines: '" + o.n + "'", T('Après -n, il faut un nombre entier, par exemple -n 5.')); return ''; }
    var s = lire(x, o.noms);
    return s.map(function (d, i) {
      return (s.length > 1 ? (i ? '\n' : '') + '==> ' + d.nom + ' <==\n' : '') + rendre(depuis ? lignes(d.texte).slice(Math.max(0, n - 1)) : couper(lignes(d.texte), n));
    }).join('');
  }

  function transferer(x, args, deplacer) {
    var o = options(x, args, deplacer ? 'f' : 'r'); if (!o) return '';
    if (o.noms.length < 2) return manque(x, K('Il manque le nom de départ, puis la destination, après {0}.'));
    var dest = o.noms.pop(), vers = x.t.resoudre(dest), dansDossier = x.f.estDossier(vers);
    if (o.noms.length > 1 && !dansDossier) { x.erreur(x.nom + ": target '" + dest + "' is not a directory", T('Pour plusieurs fichiers, la destination doit être un dossier qui existe déjà.')); return ''; }
    o.noms.forEach(function (n) {
      var de = x.t.resoudre(n), d = x.f.noeud(de), cible = dansDossier ? vers.concat(de.slice(-1)) : vers, la = x.f.noeud(cible);
      if (!d) { x.erreur(x.nom + ": cannot stat '" + n + "': No such file or directory", ABSENT()); return; }
      if (d.enfants && !deplacer && !o.r) { x.erreur("cp: -r not specified; omitting directory '" + n + "'", T('Pour copier un dossier avec tout son contenu, ajoute -r : cp -r dossier copie')); return; }
      if (C.contientChemin(de, cible, true)) {
        if (de.length === cible.length) x.erreur(x.nom + ": '" + n + "' and '" + dest + "' are the same file", T('Le départ et l’arrivée sont identiques : il n’y a rien à faire.'));
        else x.erreur(x.nom + ': cannot ' + (deplacer ? "move '" + n + "' to a subdirectory of itself" : "copy a directory, '" + n + "', into itself") + ", '" + dest + "'", T('On ne peut pas ranger un dossier à l’intérieur de lui-même.'));
        return;
      }
      if (deplacer && C.contientChemin(de, x.t.cwd, true)) { x.erreur(T('mv : le simulateur ne déplace pas un dossier dans lequel tu te trouves.'), T('Sors-en d’abord avec cd, puis recommence.')); return; }
      if (!x.f.estDossier(cible.slice(0, -1)) || (/\/$/.test(dest) && !dansDossier && !d.enfants)) { x.erreur(x.nom + ": cannot create regular file '" + dest + "': No such file or directory", T('Le dossier de destination n’existe pas. Crée-le d’abord avec mkdir.')); return; }
      if (la && !!la.enfants !== !!d.enfants) { x.erreur(x.nom + ": cannot overwrite '" + dest + "'", T('Un dossier ne peut pas remplacer un fichier, ni l’inverse.')); return; }
      if (la && la.enfants && deplacer && Object.keys(la.enfants).length) { x.erreur("mv: cannot overwrite '" + dest + "': Directory not empty", T('Un dossier du même nom existe déjà à cet endroit, et il n’est pas vide.')); return; }
      if (deplacer) x.f.deplacer(de, cible);
      else if (d.enfants && la) C.fusionner(x.f, de, cible);
      else x.f.copier(de, cible);
    });
    return '';
  }
  C.fusionner = function (f, de, vers) {
    f.lister(de).forEach(function (n) {
      var a = de.concat(n), b = vers.concat(n);
      if (f.estDossier(a) && f.estDossier(b)) C.fusionner(f, a, b); else f.copier(a, b);
    });
  };

  function aide() {
    return [
      ['pwd', T('affiche le dossier où tu te trouves')], ['ls [-l] [-a]', T('liste le contenu du dossier')],
      ['cd dossier', T('entre dans un dossier (cd .. pour remonter)')], ['cat fichier', T('affiche un fichier')],
      ['head, tail [-n 5]', T('affiche le début ou la fin d’un fichier')], ['grep mot fichier', T('garde les lignes qui contiennent un mot')],
      ['find -name "*.txt"', T('cherche des fichiers par leur nom')], ['echo texte', T('affiche un texte')],
      ['mkdir dossier', T('crée un dossier')], ['touch fichier', T('crée un fichier vide')],
      [T('cp départ arrivée'), T('copie (-r pour un dossier)')], [T('mv départ arrivée'), T('déplace ou renomme')],
      ['rm fichier', T('supprime sans corbeille (-r pour un dossier)')], ['clear', T('vide l’écran')],
      ['git …', T('suit l’historique d’un dossier (tape git seul pour la liste)')], ['chmod 600 fichier', T('change les droits d’un fichier')],
      ['systemctl, journalctl', T('état et journal d’un service')], ['curl, df, ssh', T('interroge un site, le disque, une autre machine')]
    ];
  }
  C.rendreAide = function (l) { return T('Commandes du simulateur :') + '\n' + l.map(function (a) { return '  ' + a[0].padEnd(28) + a[1]; }).join('\n') + '\n'; };

  var cmd = {
    pwd: function (x) { return x.t.dossierCourant() + '\n'; },
    cd: function (x, a) {
      var n = a[0] || '~', s = x.t.resoudre(n), d = x.f.noeud(s);
      if (n === '-') x.erreur(T('cd - n’est pas pris en charge par le simulateur.'), T('Dans un vrai terminal, cette commande ramène au dossier précédent. Ici, donne le chemin.'));
      else if (a.length > 1) x.erreur('bash: cd: too many arguments', T('cd attend un seul dossier. Si son nom contient un espace, mets-le entre guillemets : cd "mes photos"'));
      else if (!d) x.erreur('bash: cd: ' + n + ': No such file or directory', ABSENT());
      else if (!d.enfants) x.erreur('bash: cd: ' + n + ': Not a directory', T('C’est un fichier. cd sert à entrer dans un dossier ; pour lire un fichier, utilise cat.'));
      else x.t.cwd = s;
      return '';
    },
    ls: function (x, a) {
      var o = options(x, a, 'la'); if (!o) return '';
      var f = x.f, fichiers = [], dossiers = [], moi = C.sim().user;
      (o.noms.length ? o.noms : ['.']).forEach(function (n) {
        var s = x.t.resoudre(n), d = f.noeud(s);
        if (!d) x.erreur("ls: cannot access '" + n + "': No such file or directory", ABSENT());
        else if (d.enfants) dossiers.push({ nom: n, segs: s }); else fichiers.push({ nom: n, noeud: d, segs: s });
      });
      function montrer(liste, total) {
        if (o.l) return (total ? 'total ' + 4 * liste.filter(function (e) { return e.noeud.enfants || e.noeud.contenu; }).length + '\n' : '') + rendre(liste.map(function (e) {
          var taille = e.noeud.enfants ? 4096 : new TextEncoder().encode(e.noeud.contenu).length;
          return (e.noeud.enfants ? 'd' : '-') + C.modeEnLettres(C.modeFichier(x.t, e.segs, e.noeud.enfants)) + ' 1 ' + moi + ' ' + moi + ' ' + String(taille).padStart(5) + ' Dec 16 10:00 ' + e.nom;
        }));
        if (!liste.length) return '';
        // Dans un tube ou un fichier, ls écrit un nom par ligne, comme en vrai.
        return x.dernier ? liste.map(function (e) { return /\s/.test(e.nom) ? "'" + e.nom + "'" : e.nom; }).join('  ') + '\n' : rendre(liste.map(function (e) { return e.nom; }));
      }
      var blocs = fichiers.length ? [montrer(fichiers)] : [], total = dossiers.length + fichiers.length;
      dossiers.forEach(function (d) {
        var l = f.lister(d.segs).filter(function (n) { return o.a || n[0] !== '.'; }).map(function (n) { return { nom: n, noeud: f.noeud(d.segs.concat(n)), segs: d.segs.concat(n) }; });
        if (o.a) l.unshift({ nom: '.', noeud: f.noeud(d.segs), segs: d.segs }, { nom: '..', noeud: f.noeud(d.segs.slice(0, -1)), segs: d.segs.slice(0, -1) });
        if (!l.length && total === 1 && x.dernier) x.note(T('Rien à afficher : ce dossier est vide.'));
        blocs.push((total > 1 ? d.nom + ':\n' : '') + montrer(l, true));
      });
      return blocs.join('\n');
    },
    cat: function (x, a) { var o = options(x, a, ''); return o ? lire(x, o.noms).map(function (d) { return d.texte; }).join('') : ''; },
    head: function (x, a) { return debutFin(x, a, function (l, n) { return l.slice(0, n); }); },
    tail: function (x, a) { return debutFin(x, a, function (l, n) { return n ? l.slice(-n) : []; }); },
    grep: function (x, a) {
      var o = options(x, a, 'in'); if (!o) return '';
      if (!o.noms.length) { x.erreur('Usage: grep [OPTION]... PATTERNS [FILE]...', T('Donne le mot à chercher, puis le fichier : grep Erreur journal.txt')); return ''; }
      var motif = o.noms.shift(), re;
      // Dans grep, les signes + ? | ( ) { } sont des caractères ordinaires.
      try { re = new RegExp(motif.replace(/[+?|(){}]/g, '\\$&'), o.i ? 'i' : ''); }
      catch (e) { re = new RegExp(motif.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), o.i ? 'i' : ''); }
      var s = lire(x, o.noms), out = [];
      s.forEach(function (d) {
        lignes(d.texte).forEach(function (l, i) { if (re.test(l)) out.push((s.length > 1 ? d.nom + ':' : '') + (o.n ? i + 1 + ':' : '') + l); });
      });
      if (!out.length && s.length) x.note(T('Aucune ligne ne contient « {0} ». grep distingue les majuscules des minuscules, sauf avec -i.', motif));
      return rendre(out);
    },
    find: function (x, a) {
      var depart = a.length && a[0][0] !== '-' ? a.shift() : '.', re = null, s = x.t.resoudre(depart), out = [];
      if (a.length) {
        if (a[0] !== '-name' || a.length !== 2) { x.erreur(T('find : le simulateur accepte seulement -name suivi d’un motif.'), T('Écris par exemple : find . -name "*.txt" (avec les guillemets).')); return ''; }
        re = C.motifNom(a[1]);
      }
      if (!x.f.noeud(s)) { x.erreur("find: '" + depart + "': No such file or directory", ABSENT()); return ''; }
      (function voir(chemin, segs, nom) {
        if (!re || re.test(nom)) out.push(chemin);
        if (x.f.estDossier(segs)) x.f.lister(segs).forEach(function (n) { voir(chemin.replace(/\/$/, '') + '/' + n, segs.concat(n), n); });
      })(depart, s, depart.replace(/\/$/, '').split('/').pop());
      if (!out.length) x.note(T('Aucun nom ne correspond à ce motif.'));
      return rendre(out);
    },
    echo: function (x, a) {
      if (a[0] === '-e') { x.erreur(T('echo : l’option -e n’est pas prise en charge par le simulateur.'), T('Elle sert à écrire des retours à la ligne avec \\n. Ici, utilise plusieurs echo avec >>.')); return ''; }
      var sans = a[0] === '-n'; return (sans ? a.slice(1) : a).join(' ') + (sans ? '' : '\n');
    },
    clear: function (x) { x.effacer(); return ''; },
    help: function () { return C.rendreAide(aide()); },
    mkdir: function (x, a) {
      var o = options(x, a, 'p'); if (!o) return '';
      if (!o.noms.length) return manque(x, K('Il manque le nom du dossier à créer après {0}.'));
      o.noms.forEach(function (n) {
        var s = x.t.resoudre(n), d = x.f.noeud(s), debut = "mkdir: cannot create directory '" + n + "': ";
        if (d && !(o.p && d.enfants)) x.erreur(debut + 'File exists', T('Ce nom est déjà pris dans ce dossier.'));
        else if (!d && !o.p && !x.f.estDossier(s.slice(0, -1))) x.erreur(debut + 'No such file or directory', T('Le dossier parent n’existe pas. Crée-le d’abord, ou ajoute -p pour créer toute la suite.'));
        else if (!x.f.creerDossier(s)) x.erreur(debut + 'Not a directory', T('Un élément de ce chemin est un fichier : on ne peut rien ranger dedans.'));
      });
      return '';
    },
    touch: function (x, a) {
      var o = options(x, a, ''); if (!o) return '';
      if (!o.noms.length) return manque(x, K('Il manque le nom du fichier à créer après {0}.'));
      o.noms.forEach(function (n) {
        var s = x.t.resoudre(n);
        if (!x.f.noeud(s) && (/\/$/.test(n) || !x.f.ecrire(s, ''))) x.erreur("touch: cannot touch '" + n + "': No such file or directory", T('Le dossier qui doit recevoir ce fichier n’existe pas.'));
      });
      return '';
    },
    cp: function (x, a) { return transferer(x, a, false); },
    mv: function (x, a) { return transferer(x, a, true); },
    rm: function (x, a) {
      var o = options(x, a, 'rf'); if (!o) return '';
      if (!o.noms.length) return o.f ? '' : manque(x, K('Il manque le nom de ce que tu veux supprimer après {0}.'));
      o.noms.forEach(function (n) {
        var s = x.t.resoudre(n), d = x.f.noeud(s);
        if (!d) { if (!o.f) x.erreur("rm: cannot remove '" + n + "': No such file or directory", ABSENT()); }
        else if (d.enfants && !o.r) x.erreur("rm: cannot remove '" + n + "': Is a directory", T('Pour supprimer un dossier et tout son contenu, il faut -r. Vérifie d’abord ce qu’il contient : il n’y a pas de corbeille.'));
        else if (/(^|\/)\.\.?\/*$/.test(n)) x.erreur("rm: refusing to remove '.' or '..' directory: skipping '" + n + "'", T('rm refuse de supprimer le dossier où tu te trouves, ou son parent, quand tu les désignes par . ou ..'));
        else if (!s.length) x.erreur("rm: it is dangerous to operate recursively on '/'", T('/ contient tout l’ordinateur. rm refuse, heureusement.'));
        else {
          x.f.supprimer(s);
          if (!x.f.noeud(x.t.maison)) x.note(T('Tu viens de supprimer ton dossier personnel, avec tout son contenu. En vrai, rien ne permettrait de revenir en arrière sans sauvegarde. Ici, clique sur Recommencer.'));
          else if (!x.f.noeud(x.t.cwd)) x.note(T('Tu viens de supprimer le dossier où tu te trouvais. Reviens chez toi avec cd ~, ou clique sur Recommencer.'));
        }
      });
      return '';
    }
  };
  cmd.git = function (x, a) { return C.commandeGit(x, a); };
  Object.keys(C.commandesMachine).forEach(function (n) { cmd[n] = C.commandesMachine[n]; });
  cmd.bash = function (x, a) {
    if (!a.length) { x.erreur(T('bash : indique le script à lancer.'), T('Par exemple : bash sauvegarde.sh')); return ''; }
    return script(x, a[0]);
  };
  // Lance un fichier de commandes, ligne par ligne.
  function script(x, n) {
    var d = x.f.noeud(x.t.resoudre(n)), profondeur = x.t.profondeur || 0;
    if (!d) { x.erreur('bash: ' + n + ': No such file or directory', ABSENT()); return ''; }
    if (d.enfants) { x.erreur('bash: ' + n + ': Is a directory', DOSSIER()); return ''; }
    if (profondeur > 5) { x.erreur(T('bash : trop de scripts lancés les uns dans les autres.'), T('Ce script se relance lui-même sans fin.')); return ''; }
    x.t.profondeur = profondeur + 1;
    var out = lignes(d.contenu).map(function (l) { var r = x.t.executer(l); if (r.erreur) x.erreur(r.erreur, r.explication); return r.sortie ? r.sortie + '\n' : ''; }).join('');
    x.t.profondeur = profondeur;
    return out;
  }
  function lancerFichier(x, n) {
    var s = x.t.resoudre(n), d = x.f.noeud(s);
    if (d && !d.enfants && !/[1357]/.test(C.modeFichier(x.t, s)[0])) { x.erreur('bash: ' + n + ': Permission denied', T('Ce fichier n’a pas le droit d’être lancé comme un programme. Ajoute ce droit : chmod +x {0}', n)); return ''; }
    return script(x, n);
  }
  var AILLEURS = {
    'get-childitem': 'ls', dir: 'ls', 'get-content': 'cat', type: 'cat', 'set-location': 'cd', 'select-string': 'grep',
    'remove-item': 'rm', del: 'rm', 'copy-item': 'cp', copy: 'cp', 'move-item': 'mv', move: 'mv', 'get-location': 'pwd',
    'new-item': K('touch ou mkdir'), cls: 'clear'
  };

  C.systemes.linux = {
    noms: function () { return Object.keys(cmd).concat('sudo').sort(); },
    trouver: function (n) {
      if (n === 'sudo') return function (x, args, proteges) {
        if (!args.length) { x.erreur('usage: sudo command', T('sudo se place devant une autre commande : sudo systemctl restart site')); return ''; }
        var fn = C.systemes.linux.trouver(args[0]);
        x.admin = true; x.nom = args[0];
        if (!fn) { var i = C.systemes.linux.inconnue(args[0]); x.erreur(i[0], i[1]); return ''; }
        return fn(x, args.slice(1), proteges.slice(1));
      };
      if (n.indexOf('/') >= 0) return function (x) { return lancerFichier(x, n); };
      if (!Object.prototype.hasOwnProperty.call(cmd, n)) return null;
      return function (x, args, proteges) {
        return cmd[n](x, args.flatMap(function (m, i) {
          // Comme bash, remplace ~ par le dossier personnel, sauf entre guillemets.
          if (!proteges[i] && /^~(\/|$)/.test(m)) m = '/' + x.t.maison.join('/') + m.slice(1);
          if (proteges[i] || !/[*?]/.test(m)) return [m];
          var l = x.t.jokers(m); return l.length ? l : [m];
        }));
      };
    },
    inconnue: function (n) {
      var eq = AILLEURS[n.toLowerCase()];
      return [T('{0} : cette commande n’existe pas dans le simulateur.', n),
        typeof eq === 'string' ? T('C’est une commande de Windows. Sous Linux, l’équivalent est {0}.', T(eq))
          : T('Vérifie l’orthographe, ou tape help pour voir les commandes disponibles. Dans un vrai terminal, une commande inconnue affiche « command not found ».')];
    },
    erreurRedirection: function (c, pb) { return 'bash: ' + c + ': ' + (pb === 'dossier' ? 'Is a directory' : 'No such file or directory'); }
  };
})(globalThis);
