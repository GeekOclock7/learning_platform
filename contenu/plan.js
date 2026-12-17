/* Ordre des thèmes et des projets. Le parcours conseillé suit les thèmes, de haut en bas.
 * Une notion <id> est dans contenu/notions/<id>.js ; un projet <id> dans contenu/projets/<id>/projet.js. */
(function () {
  var themes = [
    { id: 'debuter', titre: 'Pour débuter', notions: ['fichier-dossier', 'programme'] },
    { id: 'terminal', titre: 'Terminal', notions: ['terminal', 'chemin', 'se-deplacer', 'modifier-fichiers', 'tube-redirection', 'lire-commande'] },
    { id: 'web', titre: 'Web et réseau', notions: ['client-serveur', 'adresse-ip', 'port', 'nom-de-domaine', 'http', 'langages-web', 'json', 'api'] },
    { id: 'programmation', titre: 'Programmation', notions: ['variable', 'condition', 'fonction', 'liste', 'boucle', 'objet', 'asynchrone', 'expression-reguliere', 'nodejs', 'bibliotheque'] },
    { id: 'page-web', titre: 'Créer une page web', notions: ['page-html', 'mise-en-forme-css', 'evenement', 'demander-donnees'] },
    { id: 'donnees', titre: 'Données', notions: ['base-de-donnees', 'sql-lire', 'sql-trier', 'sql-modifier', 'transaction', 'index-base', 'mediane'] },
    { id: 'services', titre: 'Services et automatisation', notions: ['reglages-secrets', 'tache-de-fond', 'jeton-acces', 'bot'] },
    { id: 'securite', titre: 'Sécurité', notions: ['authentification', 'hachage', 'session-cookie', 'injection', 'limiter-essais'] },
    { id: 'exploitation', titre: 'Faire tourner un site', notions: ['droits-linux', 'service', 'ssh', 'sauvegarde', 'proxy-tunnel', 'depannage'] },
    { id: 'git', titre: 'Git et mise en ligne', notions: ['git', 'historique-git', 'branche', 'github', 'deploiement'] }
  ];
  COURS.registre.definirPlan({ themes: themes, parcours: themes.flatMap(function (t) { return t.notions; }), projets: ['pokebot'] });
})();
