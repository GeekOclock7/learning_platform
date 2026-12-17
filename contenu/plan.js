/* Ordre des thèmes et des projets. Le parcours conseillé suit les thèmes, de haut en bas.
 * Une notion <id> est dans contenu/notions/<id>.js ; un projet <id> dans contenu/projets/<id>/projet.js. */
(function () {
  var themes = [
    { id: 'debuter', titre: 'Pour débuter', notions: ['fichier-dossier', 'programme', 'materiel'] },
    { id: 'terminal', titre: 'Terminal', notions: ['terminal', 'chemin', 'se-deplacer', 'modifier-fichiers', 'tube-redirection', 'lire-commande', 'script', 'installer-logiciel'] },
    { id: 'web', titre: 'Web et réseau', notions: ['client-serveur', 'adresse-ip', 'port', 'nom-de-domaine', 'http', 'langages-web', 'adresse-web', 'json', 'api'] },
    { id: 'programmation', titre: 'Programmation', notions: ['variable', 'texte', 'condition', 'fonction', 'liste', 'boucle', 'objet', 'lire-code', 'gerer-erreurs', 'tester', 'typescript', 'dichotomie', 'dates-fuseaux', 'expression-reguliere', 'asynchrone', 'nodejs', 'modules', 'bibliotheque', 'fils-travail'] },
    { id: 'page-web', titre: 'Créer une page web', notions: ['page-html', 'mise-en-forme-css', 'css-adaptable', 'accessibilite', 'graphique-svg', 'evenement', 'demander-donnees', 'page-unique', 'cache', 'compression', 'plusieurs-langues', 'seo', 'site-installable', 'react', 'framework-web'] },
    { id: 'donnees', titre: 'Données', notions: ['base-de-donnees', 'sql-lire', 'sql-trier', 'sql-modifier', 'relier-tables', 'transaction', 'index-base', 'evolution-base', 'ecritures-simultanees', 'mediane', 'dispersion'] },
    { id: 'services', titre: 'Services et automatisation', notions: ['reglages-secrets', 'tache-de-fond', 'file-attente', 'jeton-acces', 'scraping', 'bot', 'comparer-images', 'ia-locale'] },
    { id: 'securite', titre: 'Sécurité', notions: ['authentification', 'hachage', 'session-cookie', 'jeton-signe', 'envoi-emails', 'injection', 'validation', 'recevoir-fichiers', 'entetes-securite', 'limiter-essais', 'demandes-piegees'] },
    { id: 'communaute', titre: 'Faire vivre une communauté', notions: ['donnees-personnelles', 'mesure-audience', 'notifications-accord', 'moderation'] },
    { id: 'exploitation', titre: 'Faire tourner un site', notions: ['droits-linux', 'service', 'ssh', 'disque-montage', 'sauvegarde', 'memoire-pleine', 'arret-propre', 'pare-feu', 'louer-serveur', 'proxy-tunnel', 'surveillance', 'depannage'] },
    { id: 'git', titre: 'Git et mise en ligne', notions: ['git', 'historique-git', 'branche', 'github', 'deploiement'] }
  ];
  COURS.registre.definirPlan({ themes: themes, parcours: themes.flatMap(function (t) { return t.notions; }), projets: ['pokebot', 'site-notation'] });
})();
