COURS.registre.chapitre({
  id: 'vue-ensemble', projet: 'site-notation', titre: 'Vue d’ensemble',
  resume: 'Tu sauras nommer les parties du site et suivre une visite du début à la fin.',
  notions: ['client-serveur', 'framework-web', 'reglages-secrets'],
  exemples: {
    'client-serveur': { section: 'le-chemin-d-une-visite', texte: 'cinq étapes entre ton clic et la page.' },
    'framework-web': { section: 'les-dossiers-du-projet', texte: 'un dossier par adresse, et les règles à part.' },
    'reglages-secrets': { section: 'ce-qui-ne-quitte-pas-la-machine', texte: 'un modèle partagé, des valeurs gardées secrètes.' }
  },
  html: String.raw`
<h2>Quatre sortes de visiteurs</h2>
<table><tr><th>Qui</th><th>Ce qu’il peut faire</th></tr>
<tr><td>Visiteur</td><td>lire les tests, le classement et les articles</td></tr>
<tr><td>Lecteur inscrit</td><td>tenir ses listes, commenter, voter, noter à son tour</td></tr>
<tr><td>Testeur</td><td>ajouter des jeux, écrire des tests et des articles</td></tr>
<tr><td>Administrateur</td><td>tout gérer</td></tr></table>
<p>Un <b>test</b> est ici un avis détaillé sur un jeu. Ce mot a un autre sens en programmation : un contrôle automatique du code. Le contexte fait la différence.</p>
<h2>Les pièces du site</h2>
<table><tr><th>Pièce</th><th>Son rôle</th></tr>
<tr><td>Le navigateur</td><td>affiche les pages</td></tr>
<tr><td>Le garde d’entrée</td><td>regarde chaque demande avant de la laisser passer</td></tr>
<tr><td>Next.js</td><td>fabrique les pages</td></tr>
<tr><td>Les règles</td><td>calculent la note, vérifient les textes</td></tr>
<tr><td>La base SQLite</td><td>garde les jeux, les notes et les comptes, dans un seul fichier</td></tr>
<tr><td>Les services extérieurs</td><td>fiches de jeux, traduction, orthographe, prix, e-mails</td></tr>
<tr><td>Une petite machine à la maison</td><td>vérifie que le site répond</td></tr></table>
<h2>Le chemin d’une visite</h2>
<ol><li>Tu ouvres <code>https://exemple.fr/classement</code>.</li>
<li>Ta demande passe par un tunnel jusqu’au serveur loué.</li>
<li>Le garde d’entrée vérifie que tu as le droit de voir cette page.</li>
<li>Next.js lit les notes dans la base et fabrique la page.</li>
<li>Ton navigateur l’affiche.</li></ol>
<h2>Les dossiers du projet</h2>
<table><tr><th>Dossier</th><th>Contenu</th></tr>
<tr><td><code>app/</code></td><td>les pages : un dossier par adresse</td></tr>
<tr><td><code>components/</code></td><td>les morceaux d’écran réutilisés</td></tr>
<tr><td><code>lib/</code></td><td>les règles, l’accès à la base, les services extérieurs</td></tr>
<tr><td><code>deploiement/</code></td><td>mise en ligne, sauvegardes, surveillance</td></tr>
<tr><td><code>scripts/</code></td><td>petits outils en ligne de commande</td></tr>
<tr><td><code>data/</code></td><td>la base et les images ajoutées, jamais dans Git</td></tr></table>
<p>Séparer les <b>règles</b> de l’<b>affichage</b> a un grand intérêt : on peut tester le calcul d’une note sans lancer le site.</p>
<p>Le projet utilise peu de bibliothèques : Next.js, React, TypeScript, Tailwind, et une pour les e-mails. La base et les tests utilisent ce que Node.js fournit déjà.</p>
<h2>Ce qui ne quitte pas la machine</h2>
<p>Les clés et les mots de passe sont dans un fichier de réglages, ignoré par Git. Un modèle, sans aucune valeur, donne la liste des réglages possibles.</p>
<p>Chaque service extérieur est <b>facultatif</b>. Sans clé de traduction ou de prix, le site marche quand même, avec une fonction en moins.</p>`,
  ateliers: [],
  questions: [
    { id: 'role', q: 'Que fait le garde d’entrée ?', choix: ['Il dessine les pages', 'Il regarde chaque demande avant de la laisser passer', 'Il sauvegarde la base'], bonne: 1, explication: 'Il passe avant toutes les pages.' },
    { id: 'lib', q: 'Pourquoi séparer les règles de l’affichage ?', choix: ['Pour les tester sans lancer le site', 'Pour que le site soit plus joli', 'Parce que React l’exige'], bonne: 0, explication: 'Une règle seule se vérifie en une ligne.' },
    { id: 'facultatif', q: 'Le site marche même si le service de traduction est en panne.', vf: true, explication: 'Chaque service extérieur est facultatif.' }
  ]
});
