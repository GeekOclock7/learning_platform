/* Registre : garde les notions, projets et définitions, et calcule les liens entre eux.
 * Ne touche jamais à la page : il sert aussi aux tests et au script de contrôle. */
(function (g) {
  'use strict';
  var C = g.COURS = g.COURS || {};

  C.norm = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim(); };
  C.slug = function (s) { return C.norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 's'; };

  C.creerRegistre = function () {
    var plan = { themes: [], parcours: [], projets: [] };
    var notions = {}, projets = {}, chapitres = {}, mots = [], doublons = [];

    function ajouter(table, cle, valeur) {
      if (table[cle]) doublons.push(cle);
      table[cle] = valeur;
    }
    var r = {
      definirPlan: function (p) { plan = p; },
      plan: function () { return plan; },
      notion: function (n) { ajouter(notions, n.id, n); },
      projet: function (p) { ajouter(projets, p.id, p); },
      chapitre: function (c) { ajouter(chapitres, c.projet + '/' + c.id, c); },
      glossaire: function (liste) { mots = mots.concat(liste); },
      uneNotion: function (id) { return notions[id] || null; },
      unProjet: function (id) { return projets[id] || null; },
      unChapitre: function (projet, id) { return chapitres[projet + '/' + id] || null; },
      notions: function () { return Object.values(notions); },
      projets: function () { return Object.values(projets); },
      chapitres: function () { return Object.values(chapitres); },
      mots: function () { return mots.slice().sort(function (a, b) { return a.mot.localeCompare(b.mot, C.langue || 'fr'); }); },
      trouver: function (texte) {
        var t = C.norm(texte);
        return r.notions().find(function (n) { return noms(n).indexOf(t) >= 0; }) || null;
      },
      utiliseDans: function (id) {
        return r.chapitres().filter(function (c) { return (c.notions || []).indexOf(id) >= 0; })
          .map(function (c) { return { projet: c.projet, chapitre: c.id }; });
      },
      // Exemples concrets d'une notion, écrits dans les chapitres : exemples: { port: { texte, section } }
      exemples: function (id) {
        return r.chapitres().filter(function (c) { return c.exemples && c.exemples[id]; }).map(function (c) {
          return { projet: c.projet, chapitre: c.id, texte: c.exemples[id].texte, section: c.exemples[id].section };
        });
      },
      controler: controler
    };
    function noms(n) { return [n.id, n.titre].concat(n.synonymes || []).map(C.norm); }

    function controler() {
      var out = [];
      function erreur(ou, message) { out.push({ gravite: 'erreur', ou: ou, message: message }); }
      doublons.forEach(function (d) { erreur(d, 'identifiant en double : ' + d); });

      var pris = {};
      r.notions().forEach(function (n) {
        new Set(noms(n)).forEach(function (nom) {
          if (pris[nom]) erreur(n.id, '« ' + nom + ' » désigne déjà la notion ' + pris[nom]);
          else pris[nom] = n.id;
        });
        (n.avant || []).forEach(function (a) { if (!notions[a]) erreur(n.id, 'notion préalable absente : ' + a); });
        if (!(n.retenir || []).length) erreur(n.id, 'rien à retenir');
        if ((n.retenir || []).length > 3) erreur(n.id, 'plus de 3 points à retenir');
        page(n, n.id);
      });
      r.chapitres().forEach(function (c) {
        var ou = c.projet + '/' + c.id;
        if (!projets[c.projet]) erreur(ou, 'projet absent : ' + c.projet);
        (c.notions || []).forEach(function (id) { if (!notions[id]) erreur(ou, 'notion absente : ' + id); });
        var titres = (String(c.html).match(/<h2>.*?<\/h2>/g) || []).map(function (t) { return C.slug(t.replace(/<[^>]*>/g, '')); });
        (c.notions || []).forEach(function (id) { if (!(c.exemples || {})[id]) erreur(ou, 'notion sans exemple : ' + id); });
        Object.keys(c.exemples || {}).forEach(function (id) {
          if ((c.notions || []).indexOf(id) < 0) erreur(ou, 'exemple pour une notion non citée : ' + id);
          if (!c.exemples[id].texte) erreur(ou, 'exemple sans texte : ' + id);
          if (titres.indexOf(c.exemples[id].section) < 0) erreur(ou, 'section absente : ' + c.exemples[id].section);
        });
        page(c, ou);
      });
      r.projets().forEach(function (p) {
        (p.chapitres || []).forEach(function (id) { if (!r.unChapitre(p.id, id)) erreur(p.id, 'chapitre absent : ' + id); });
        (p.competences || []).forEach(function (k) {
          (k.notions || []).forEach(function (id) { if (!notions[id]) erreur(p.id, 'notion absente : ' + id); });
        });
        liens(p.html, p.id);
      });

      var ranges = {};
      plan.themes.forEach(function (t) {
        t.notions.forEach(function (id) {
          if (!notions[id]) erreur('plan', 'notion absente : ' + id);
          if (ranges[id]) erreur('plan', 'notion rangée deux fois : ' + id);
          ranges[id] = true;
        });
      });
      if (plan.themes.length) r.notions().forEach(function (n) { if (!ranges[n.id]) erreur('plan', 'notion sans thème : ' + n.id); });
      plan.parcours.forEach(function (id) { if (!notions[id]) erreur('plan', 'parcours, notion absente : ' + id); });
      plan.projets.forEach(function (id) { if (!projets[id]) erreur('plan', 'projet absent : ' + id); });

      var vus = {};
      mots.forEach(function (m) {
        var s = C.slug(m.mot);
        if (vus[s]) erreur('glossaire', 'mot en double : ' + m.mot);
        vus[s] = true;
        if (m.notion && !notions[m.notion]) erreur('glossaire', m.mot + ', notion absente : ' + m.notion);
      });
      return out;

      function page(p, ou) {
        var ids = {};
        (p.questions || []).concat(p.ateliers || []).forEach(function (q) {
          if (!q.id) erreur(ou, 'question ou atelier sans identifiant');
          if (ids[q.id]) erreur(ou, 'question ou atelier en double : ' + q.id);
          ids[q.id] = true;
        });
        (p.questions || []).forEach(function (q) {
          if (!q.explication) erreur(ou, 'question sans explication : ' + q.id);
          if (q.vf === undefined && !(q.choix && q.bonne >= 0 && q.bonne < q.choix.length)) erreur(ou, 'bonne réponse hors des choix : ' + q.id);
          liens(q.explication, ou);
        });
        (p.ateliers || []).forEach(function (a) { liens(a.consigne, ou); liens(a.indice, ou); });
        liens(p.html, ou); liens(p.pieges, ou);
      }
      function liens(html, ou) {
        var re = /href="#\/([^"]*)"/g, m;
        while ((m = re.exec(html || ''))) if (!cibleValide(m[1])) erreur(ou, 'lien cassé : #/' + m[1]);
      }
      function cibleValide(c) {
        var s = c.split('/');
        if (s[0] === 'notion') return !!notions[s[1]];
        if (s[0] === 'projet') return s[2] ? !!r.unChapitre(s[1], s[2]) : !!projets[s[1]];
        if (s[0] === 'glossaire' && s[1]) return mots.some(function (m) { return C.slug(m.mot) === s[1]; });
        return ['', 'notions', 'projets', 'glossaire', 'progression'].indexOf(c) >= 0;
      }
    }
    return r;
  };

  C.registre = C.creerRegistre();
})(globalThis);
