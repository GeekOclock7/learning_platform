/* Faux système de fichiers en mémoire. Un chemin est une liste de noms : ['home', 'eleve'].
 * Ne connaît aucune commande : il sert au terminal Linux comme à PowerShell. */
(function (g) {
  'use strict';
  var C = g.COURS = g.COURS || {};
  C.creerFichiers = function (sensible) {
    var racine = { enfants: {} };
    function cle(dossier, nom) {
      if (Object.prototype.hasOwnProperty.call(dossier.enfants, nom)) return nom;
      if (sensible) return null;
      var bas = nom.toLowerCase();
      return Object.keys(dossier.enfants).find(function (k) { return k.toLowerCase() === bas; }) || null;
    }
    function cloner(n) {
      if (!n.enfants) return { contenu: n.contenu };
      var d = { enfants: {} };
      Object.keys(n.enfants).forEach(function (k) { d.enfants[k] = cloner(n.enfants[k]); });
      return d;
    }
    var f = {
      noeud: function (segs) {
        var n = racine;
        for (var i = 0; i < segs.length; i++) {
          var k = n.enfants ? cle(n, segs[i]) : null;
          if (k === null) return null;
          n = n.enfants[k];
        }
        return n;
      },
      // Même chemin, avec les majuscules telles qu'elles sont enregistrées.
      vrai: function (segs) {
        var n = racine;
        return segs.map(function (s) {
          var k = n && n.enfants ? cle(n, s) : null;
          n = k === null ? null : n.enfants[k];
          return k === null ? s : k;
        });
      },
      estDossier: function (segs) { var n = f.noeud(segs); return !!(n && n.enfants); },
      lister: function (segs) {
        return Object.keys(f.noeud(segs).enfants).sort(function (a, b) { return a.localeCompare(b, C.langue || 'fr'); });
      },
      poser: function (segs, noeud) {
        var parent = f.noeud(segs.slice(0, -1)), nom = segs[segs.length - 1];
        if (!segs.length || !parent || !parent.enfants) return false;
        parent.enfants[cle(parent, nom) || nom] = noeud;
        return true;
      },
      ecrire: function (segs, contenu) { return f.poser(segs, { contenu: contenu }); },
      creerDossier: function (segs) {
        for (var i = 1; i <= segs.length; i++) {
          var n = f.noeud(segs.slice(0, i));
          if (!n) f.poser(segs.slice(0, i), { enfants: {} });
          else if (!n.enfants) return false;
        }
        return true;
      },
      supprimer: function (segs) {
        var parent = f.noeud(segs.slice(0, -1));
        delete parent.enfants[cle(parent, segs[segs.length - 1])];
      },
      copier: function (de, vers) { return f.poser(vers, cloner(f.noeud(de))); },
      deplacer: function (de, vers) { var n = f.noeud(de); f.supprimer(de); return f.poser(vers, n); }
    };
    return f;
  };
  // « a » est-il « b », ou un de ses dossiers parents ?
  C.contientChemin = function (a, b, sensible) {
    return a.length <= b.length && a.every(function (s, i) { return sensible ? s === b[i] : s.toLowerCase() === b[i].toLowerCase(); });
  };
})(globalThis);
