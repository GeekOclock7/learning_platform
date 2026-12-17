/* Progression de l'élève. Elle reste dans le navigateur et n'est envoyée nulle part.
 * Forme : { page: { rep: {idQuestion: choix}, ateliers: {idAtelier: true}, best: 0.8 } } */
(function (g) {
  'use strict';
  var C = g.COURS = g.COURS || {}, CLE = 'plateforme-cours-progression', SEUIL = 0.8;
  C.estBonne = function (q, choix) { return q.vf !== undefined ? (choix === 0) === q.vf : choix === q.bonne; };
  C.SEUIL = SEUIL;

  function objet(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); }
  // Ne garde que ce qui a la bonne forme : le fichier importé peut contenir n'importe quoi.
  function nettoyer(pages) {
    var out = {};
    if (!objet(pages)) return out;
    Object.keys(pages).forEach(function (id) {
      var p = pages[id], n = { rep: {}, ateliers: {} };
      if (!objet(p) || id === '__proto__') return;
      if (objet(p.rep)) Object.keys(p.rep).forEach(function (q) { if (Number.isInteger(p.rep[q])) n.rep[q] = p.rep[q]; });
      if (objet(p.ateliers)) Object.keys(p.ateliers).forEach(function (a) { if (p.ateliers[a] === true) n.ateliers[a] = true; });
      if (typeof p.best === 'number' && p.best >= 0 && p.best <= 1) n.best = p.best;
      out[id] = n;
    });
    return out;
  }

  C.creerProgression = function (stockage) {
    var pages = {}, p;
    function page(id) { return pages[id] || (pages[id] = { rep: {}, ateliers: {} }); }
    function garder() {
      try { stockage.setItem(CLE, JSON.stringify(pages)); } catch (e) { p.disponible = false; }
    }
    p = {
      disponible: true,
      reponses: function (id) { return (pages[id] || { rep: {} }).rep; },
      ateliers: function (id) { return (pages[id] || { ateliers: {} }).ateliers; },
      meilleur: function (id) { return (pages[id] || {}).best; },
      // « questions » : toutes les questions de la page, pour noter le score quand elles sont finies.
      repondre: function (id, question, valeur, questions) {
        var e = page(id); e.rep[question] = valeur;
        var s = p.score(id, questions || []);
        if (questions && s.faites === questions.length) e.best = Math.max(e.best || 0, s.bonnes / questions.length);
        garder();
      },
      score: function (id, questions) {
        var rep = p.reponses(id), s = { faites: 0, bonnes: 0 };
        questions.forEach(function (q) { if (rep[q.id] !== undefined) { s.faites++; if (C.estBonne(q, rep[q.id])) s.bonnes++; } });
        return s;
      },
      reussirAtelier: function (id, atelier) { page(id).ateliers[atelier] = true; garder(); },
      recommencer: function (id) { page(id).rep = {}; garder(); },
      etat: function (id, contenu) {
        var e = pages[id], q = contenu.questions || [], a = contenu.ateliers || [];
        if (!e || (!Object.keys(e.rep).length && !Object.keys(e.ateliers).length && e.best === undefined)) return 'vide';
        var quiz = !q.length || (e.best !== undefined && e.best >= SEUIL);
        return quiz && a.every(function (x) { return e.ateliers[x.id]; }) ? 'acquis' : 'encours';
      },
      effacer: function () { pages = {}; garder(); },
      exporter: function () { return JSON.stringify({ version: 1, pages: pages }, null, 1); },
      importer: function (texte) {
        var d;
        try { d = JSON.parse(texte); } catch (e) { d = null; }
        if (!objet(d) || d.version !== 1 || !objet(d.pages)) return { ok: false, erreur: C.T('Ce fichier n’est pas une progression exportée depuis ces cours.') };
        var lues = nettoyer(d.pages);
        Object.keys(lues).forEach(function (id) {
          var e = page(id), n = lues[id];
          if ((n.best || 0) > (e.best || 0) || !Object.keys(e.rep).length) e.rep = n.rep;
          Object.assign(e.ateliers, n.ateliers);
          if (n.best !== undefined) e.best = Math.max(e.best || 0, n.best);
        });
        garder();
        return { ok: true };
      }
    };
    try { pages = nettoyer(JSON.parse(stockage.getItem(CLE) || '{}')); } catch (e) { pages = {}; }
    try { stockage.setItem(CLE + '-essai', '1'); stockage.removeItem(CLE + '-essai'); } catch (e) { p.disponible = false; }
    return p;
  };
})(globalThis);
