/* Order of the topics and projects (English version). It must list the same ids as contenu/plan.js.
 * A concept <id> is in contenu/en/notions/<id>.js; a project <id> is in contenu/en/projets/<id>/projet.js. */
(function () {
  var themes = [
    { id: 'debuter', titre: 'Getting started', notions: ['fichier-dossier', 'programme', 'materiel', 'binaire', 'chercher-aide'] },
    { id: 'terminal', titre: 'Terminal', notions: ['terminal', 'chemin', 'se-deplacer', 'modifier-fichiers', 'tube-redirection', 'lire-commande', 'script', 'processus', 'sed', 'installer-logiciel'] },
    { id: 'web', titre: 'Web and networks', notions: ['client-serveur', 'adresse-ip', 'port', 'nom-de-domaine', 'http', 'curl', 'langages-web', 'trajet-adresse', 'adresse-web', 'json', 'api', 'pagination'] },
    { id: 'programmation', titre: 'Programming', notions: ['variable', 'types-conversions', 'texte', 'condition', 'fonction', 'portee', 'liste', 'boucle', 'recursivite', 'objet', 'js-moderne', 'map-set', 'classes', 'trier', 'lire-code', 'gerer-erreurs', 'tester', 'typescript', 'dichotomie', 'cout-algorithme', 'dates-fuseaux', 'encodage', 'expression-reguliere', 'asynchrone', 'delai-depasse', 'nodejs', 'modules', 'bibliotheque', 'fils-travail', 'profilage', 'autres-langages'] },
    { id: 'page-web', titre: 'Building a web page', notions: ['page-html', 'formulaires', 'mise-en-forme-css', 'css-adaptable', 'accessibilite', 'graphique-svg', 'evenement', 'outils-navigateur', 'demander-donnees', 'page-unique', 'cache', 'compression', 'plusieurs-langues', 'seo', 'site-installable', 'react', 'framework-web'] },
    { id: 'donnees', titre: 'Data', notions: ['base-de-donnees', 'csv', 'sql-lire', 'sql-trier', 'sql-modifier', 'relier-tables', 'transaction', 'index-base', 'evolution-base', 'ecritures-simultanees', 'nosql', 'mediane', 'dispersion'] },
    { id: 'services', titre: 'Services and automation', notions: ['reglages-secrets', 'tache-de-fond', 'file-attente', 'jeton-acces', 'scraping', 'bot', 'comparer-images', 'ia-locale', 'consignes-ia'] },
    { id: 'securite', titre: 'Security', notions: ['authentification', 'se-proteger', 'hachage', 'chiffrement', 'hasard', 'session-cookie', 'jeton-signe', 'envoi-emails', 'injection', 'validation', 'recevoir-fichiers', 'entetes-securite', 'limiter-essais', 'demandes-piegees', 'cors', 'bac-a-sable'] },
    { id: 'communaute', titre: 'Running a community', notions: ['donnees-personnelles', 'mesure-audience', 'notifications-accord', 'moderation'] },
    { id: 'exploitation', titre: 'Running a website', notions: ['droits-linux', 'service', 'virtualisation', 'conteneurs', 'ssh', 'disque-montage', 'sauvegarde', 'memoire-pleine', 'arret-propre', 'pare-feu', 'louer-serveur', 'proxy-tunnel', 'surveillance', 'depannage'] },
    { id: 'git', titre: 'Git and deployment', notions: ['git', 'historique-git', 'branche', 'github', 'markdown', 'licences', 'integration-continue', 'deploiement'] }
  ];
  COURS.registre.definirPlan({ themes: themes, parcours: themes.flatMap(function (t) { return t.notions; }), projets: ['pokebot', 'site-notation'] });
})();
