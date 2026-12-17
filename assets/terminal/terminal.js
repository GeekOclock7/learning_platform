/* Session de terminal simulé : chemins, exécution d'une ligne, invite et complétion. */
(function (g) {
  'use strict';
  var C = g.COURS = g.COURS || {}, T = function () { return C.T.apply(C, arguments); };
  C.systemes = C.systemes || {};

  C.creerTerminal = function (o) {
    var ps = o.systeme === 'powershell', sys = C.systemes[o.systeme], f = C.creerFichiers(!ps);
    var moi = C.sim().user, maison = ps ? ['C:', 'Users', moi] : ['home', moi], mini = ps ? 1 : 0;
    f.creerDossier(maison);
    if (!ps) f.creerDossier(['tmp']);

    var hote = C.sim().hote, pile = [], distants = {};
    var t = {
      systeme: o.systeme, f: f, cwd: maison.slice(), maison: maison, historique: [],
      resoudre: function (chemin, depuis) {
        var s = ps ? chemin.replace(/\\/g, '/') : chemin, segs;
        if (s === '~' || s.indexOf('~/') === 0) { segs = maison.slice(); s = s.slice(2); }
        else if (ps && /^[a-z]:/i.test(s)) { segs = [s.slice(0, 2).toUpperCase()]; s = s.slice(2); }
        else if (s[0] === '/') segs = ps ? ['C:'] : [];
        else segs = (depuis || t.cwd).slice();
        s.split('/').forEach(function (p) {
          if (p === '..') { if (segs.length > mini) segs.pop(); }
          else if (p && p !== '.') segs.push(p);
        });
        return ps ? f.vrai(segs) : segs;
      },
      afficher: function (segs) { return ps ? (segs.length === 1 ? segs[0] + '\\' : segs.join('\\')) : '/' + segs.join('/'); },
      invite: function () {
        if (ps) return 'PS ' + t.afficher(t.cwd) + '> ';
        var chez = C.contientChemin(maison, t.cwd, true);
        return moi + '@' + hote + ':' + (chez ? ['~'].concat(t.cwd.slice(maison.length)).join('/') : t.afficher(t.cwd)) + '$ ';
      },
      dossierCourant: function () { return t.afficher(t.cwd); },
      // Pour la correction : toujours par rapport au dossier personnel.
      existe: function (c) { return !!f.noeud(t.resoudre(c, maison)); },
      lire: function (c) { var n = f.noeud(t.resoudre(c, maison)); return n && !n.enfants ? n.contenu : null; },
      jokers: jokers, executer: executer, completer: completer,
      // Connexion à une autre machine : elle a ses propres fichiers et services, gardés d'une visite à l'autre.
      connecter: function (nom, def) {
        pile.push({ f: f, cwd: t.cwd, machine: t.machine, git: t.git, hote: hote });
        if (!distants[nom]) {
          f = t.f = C.creerFichiers(true); t.cwd = maison.slice(); t.git = null; t.machine = null;
          f.creerDossier(maison); f.creerDossier(['tmp']); remplir(def);
          distants[nom] = { f: f, machine: t.machine, git: t.git };
        }
        f = t.f = distants[nom].f; t.machine = distants[nom].machine; t.git = distants[nom].git; t.cwd = maison.slice(); hote = nom;
      },
      deconnecter: function () {
        var p = pile.pop(); if (!p) return false;
        if (distants[hote]) distants[hote].git = t.git;
        f = t.f = p.f; t.cwd = p.cwd; t.machine = p.machine; t.git = p.git; hote = p.hote;
        return true;
      },
      hote: function () { return hote; },
      // Regarde l'état d'une machine distante sans déplacer l'élève (pour la correction).
      sur: function (nom, fn) {
        if (hote === nom) return fn();
        var d = distants[nom]; if (!d) return false;
        var garde = { f: f, machine: t.machine, git: t.git };
        f = t.f = d.f; t.machine = d.machine; t.git = d.git;
        try { return fn(); } finally { f = t.f = garde.f; t.machine = garde.machine; t.git = garde.git; }
      }
    };

    remplir(o);
    if (o.depart) t.cwd = t.resoudre(o.depart, maison);
    return t;

    function remplir(d) {
      if (d.git) C.preparerGit(t, d.git);
      Object.keys(d.fichiers || {}).forEach(function (c) {
        var segs = t.resoudre(c, maison);
        if (d.fichiers[c] === null) f.creerDossier(segs);
        else { f.creerDossier(segs.slice(0, -1)); f.ecrire(segs, d.fichiers[c]); }
      });
      if (d.machine) C.preparerMachine(t, d.machine);
    }

    // Remplace * et ? par les noms qui correspondent ; liste vide si rien ne correspond.
    function jokers(mot) {
      var parts = (ps ? mot.replace(/\\/g, '/') : mot).split('/'), trouves = [''];
      parts.forEach(function (p, i) {
        var fin = i < parts.length - 1 ? '/' : '';
        if (!/[*?]/.test(p)) { trouves = trouves.map(function (b) { return b + p + fin; }); return; }
        var re = C.motifNom(p, ps);
        trouves = trouves.flatMap(function (b) {
          var d = t.resoudre(b || '.');
          if (!f.estDossier(d)) return [];
          return f.lister(d).filter(function (n) { return re.test(n) && (ps || p[0] === '.' || n[0] !== '.'); })
            .map(function (n) { return b + n + fin; });
        });
      });
      return trouves.filter(function (c) { return f.noeud(t.resoudre(c)); }).map(function (c) { return ps ? c.replace(/\//g, '\\') : c; });
    }

    function executer(ligne) {
      var a = C.analyser(ligne, ps), r = { sortie: '', erreur: null, explication: null, effacer: false }, rang = t.historique.length;
      if (a.erreur) { r.erreur = a.erreur; r.explication = a.explication; }
      else if (a.etapes.length || a.redirection) lancer(a, r);
      r.sortie = r.sortie.replace(/\n$/, '');
      if (ligne.trim()) t.historique.splice(rang, 0, { ligne: ligne, sortie: r.sortie, erreur: r.erreur });
      return r;
    }
    function lancer(a, r) {
      var erreurs = [], notes = [], cible = null, flux = null, objets = null;
      if (a.redirection) {
        cible = t.resoudre(a.redirection.cible);
        var pb = f.estDossier(cible) ? 'dossier' : !f.estDossier(cible.slice(0, -1)) ? 'absent' : null;
        if (pb) {
          r.erreur = sys.erreurRedirection(a.redirection.cible, pb);
          r.explication = pb === 'dossier' ? T('La cible est un dossier. Il faut un nom de fichier.') : T('Le dossier qui doit recevoir ce fichier n’existe pas.');
          return;
        }
        // Comme dans un vrai bash, « > » vide le fichier avant de lancer la commande.
        if (!ps && a.redirection.type === '>') f.ecrire(cible, '');
      }
      a.etapes.forEach(function (e, i) {
        var nom = e.mots[0], fn = sys.trouver(nom);
        var ctx = {
          t: t, f: f, nom: nom, entree: flux, objets: objets, sortieObjets: null,
          dernier: i === a.etapes.length - 1 && !a.redirection,
          erreur: function (m, x) { erreurs.push(m); if (x) notes.push(x); },
          note: function (x) { notes.push(x); },
          effacer: function () { r.effacer = true; }
        };
        flux = '';
        if (!fn) { var inc = sys.inconnue(nom); ctx.erreur(inc[0], inc[1]); }
        else flux = fn(ctx, e.mots.slice(1), e.proteges.slice(1)) || '';
        objets = ctx.sortieObjets;
      });
      if (cible) {
        var avant = a.redirection.type === '>>' && f.noeud(cible) ? f.noeud(cible).contenu : '';
        f.ecrire(cible, avant + (flux || ''));   // « > fichier » seul vide le fichier
      } else r.sortie = flux;
      r.erreur = erreurs.length ? erreurs.join('\n') : null;
      r.explication = notes.length ? notes.filter(function (n, k) { return notes.indexOf(n) === k; }).join('\n') : null;
    }

    function completer(ligne) {
      var debut = 0, guillemet = null, brut = '', premier = true, vuMot = false;
      for (var i = 0; i < ligne.length; i++) {
        var c = ligne[i];
        if (guillemet) { if (c === guillemet) guillemet = null; else brut += c; }
        else if (c === '"' || c === "'") { guillemet = c; vuMot = true; }
        else if (c === '\\' && !ps && i + 1 < ligne.length) { brut += ligne[++i]; vuMot = true; }
        else if (/\s/.test(c)) { if (vuMot) premier = false; debut = i + 1; brut = ''; vuMot = false; }
        else if (c === '|') { premier = true; debut = i + 1; brut = ''; vuMot = false; }
        else { brut += c; vuMot = true; }
      }
      var commande = ligne.slice(ligne.lastIndexOf('|') + 1).trim().split(/\s+/)[0] || '', noms, tete = '', sep = ps ? '\\' : '/';
      if (premier) noms = sys.noms().map(function (n) { return { nom: n, fin: ' ' }; });
      else {
        var coupe = Math.max(brut.lastIndexOf('/'), ps ? brut.lastIndexOf('\\') : -1) + 1;
        tete = brut.slice(0, coupe); brut = brut.slice(coupe);
        var d = t.resoudre(tete || '.'), quDossiers = /^(cd|set-location|mkdir)$/i.test(commande);
        noms = !f.estDossier(d) ? [] : f.lister(d).map(function (n) {
          return { nom: n, fin: f.estDossier(d.concat(n)) ? sep : '' };
        }).filter(function (n) { return (n.fin || !quDossiers) && (ps || n.nom[0] !== '.' || brut[0] === '.'); });
      }
      var bas = function (s) { return ps ? s.toLowerCase() : s; };
      noms = noms.filter(function (n) { return bas(n.nom).indexOf(bas(brut)) === 0; });
      if (!noms.length) return { ligne: ligne, propositions: [] };
      var seul = noms.length === 1, commun = noms[0].nom;
      noms.forEach(function (n) { while (bas(n.nom).indexOf(bas(commun)) !== 0) commun = commun.slice(0, -1); });
      var texte = tete + (seul ? commun + noms[0].fin : commun);
      if (!premier && /\s/.test(texte)) texte = '"' + texte + (seul ? '"' : '');
      return { ligne: ligne.slice(0, debut) + texte, propositions: seul ? [] : noms.map(function (n) { return n.nom + n.fin.trim(); }) };
    }
  };

  // Transforme un motif de nom (*.txt) en expression régulière.
  C.motifNom = function (motif, sansCasse) {
    return new RegExp('^' + motif.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*+/g, '.*').replace(/\?/g, '.') + '$', sansCasse ? 'i' : '');
  };
})(globalThis);
