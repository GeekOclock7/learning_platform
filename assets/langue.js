/* Langue de l'interface. Le français est la langue du code et le repli : une phrase française sert de clé,
 * et le dictionnaire anglais (assets/langues/en*.js) donne sa traduction. Ne touche jamais à la page :
 * il sert aussi aux tests et au script de contrôle. */
(function (g) {
  'use strict';
  var C = g.COURS = g.COURS || {};
  C.dico = C.dico || { en: {} };
  C.LANGUES = ['fr', 'en'];
  C.langue = 'fr';
  C.CLE_LANGUE = 'plateforme-cours-langue';

  // « {0} », « {1} »… sont remplacés par les paramètres. Une phrase absente du dictionnaire reste en français.
  C.T = function (cle) {
    var a = arguments, m = C.langue !== 'fr' && C.dico[C.langue] && C.dico[C.langue][cle] !== undefined ? C.dico[C.langue][cle] : cle;
    return m.replace(/\{(\d)\}/g, function (_, i) { return a[+i + 1] === undefined ? '' : a[+i + 1]; });
  };
  // Pluriel : en français 0 et 1 sont au singulier, en anglais seul 1 l'est.
  C.TP = function (n, singulier, pluriel) {
    var p = C.langue === 'fr' ? n > 1 : n !== 1, a = [p ? pluriel : singulier].concat([].slice.call(arguments, 3));
    return C.T.apply(C, a);
  };
  // Marque une phrase à traduire plus tard : C.T(cle) est appelé là où elle sert.
  C.K = function (cle) { return cle; };
  C.autreLangue = function (l) { return l === 'fr' ? 'en' : 'fr'; };
  C.choisirLangue = function (l) { if (C.LANGUES.indexOf(l) >= 0) C.langue = l; return C.langue; };
  // Priorité : adresse (?lang=en), choix gardé, langue du navigateur (français si elle commence par « fr »).
  C.detecterLangue = function (o) {
    var m = /[?&]lang=(fr|en)(?![\w-])/.exec((o && o.recherche) || '');
    if (m) return m[1];
    if (o && C.LANGUES.indexOf(o.stocke) >= 0) return o.stocke;
    return /^fr/i.test((o && o.navigateur) || '') ? 'fr' : 'en';
  };
  // Ce que le simulateur de terminal montre : nom d'utilisateur, machine, adresses fictives.
  C.sim = function () {
    return C.langue === 'en'
      ? { user: 'student', hote: 'course', serveur: 'server', mail: 'student@example.com', depot: 'https://example.com/student/project.git' }
      : { user: 'eleve', hote: 'cours', serveur: 'serveur', mail: 'eleve@exemple.fr', depot: 'https://exemple.fr/eleve/projet.git' };
  };
  // Tri alphabétique selon la langue.
  C.comparer = function (a, b) { return String(a).localeCompare(String(b), C.langue); };
})(globalThis);
