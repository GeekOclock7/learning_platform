/* Order of the topics and projects (English version). It must list the same ids as contenu/plan.js.
 * A concept <id> is in contenu/en/notions/<id>.js; a project <id> is in contenu/en/projets/<id>/projet.js. */
(function () {
  var themes = [
    { id: 'debuter', titre: 'Getting started', notions: ['fichier-dossier', 'programme'] },
    { id: 'terminal', titre: 'Terminal', notions: ['terminal', 'chemin', 'se-deplacer', 'modifier-fichiers', 'tube-redirection', 'lire-commande'] },
    { id: 'web', titre: 'Web and networks', notions: ['client-serveur', 'adresse-ip', 'port', 'nom-de-domaine', 'http', 'langages-web', 'json', 'api'] },
    { id: 'programmation', titre: 'Programming', notions: ['variable', 'condition', 'fonction', 'liste', 'boucle', 'objet', 'asynchrone', 'expression-reguliere', 'nodejs', 'bibliotheque'] },
    { id: 'page-web', titre: 'Building a web page', notions: ['page-html', 'mise-en-forme-css', 'evenement', 'demander-donnees'] },
    { id: 'donnees', titre: 'Data', notions: ['base-de-donnees', 'sql-lire', 'sql-trier', 'sql-modifier', 'transaction', 'index-base', 'mediane'] },
    { id: 'services', titre: 'Services and automation', notions: ['reglages-secrets', 'tache-de-fond', 'jeton-acces', 'bot'] },
    { id: 'securite', titre: 'Security', notions: ['authentification', 'hachage', 'session-cookie', 'injection', 'limiter-essais'] },
    { id: 'exploitation', titre: 'Running a website', notions: ['droits-linux', 'service', 'ssh', 'sauvegarde', 'proxy-tunnel', 'depannage'] },
    { id: 'git', titre: 'Git and deployment', notions: ['git', 'historique-git', 'branche', 'github', 'deploiement'] }
  ];
  COURS.registre.definirPlan({ themes: themes, parcours: themes.flatMap(function (t) { return t.notions; }), projets: ['pokebot'] });
})();
