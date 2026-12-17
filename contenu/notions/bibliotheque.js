COURS.registre.notion({
  id: 'bibliotheque', titre: 'Les bibliothèques et npm', synonymes: ['npm', 'paquet', 'dépendance'],
  theme: 'programmation', niveau: 'débutant', duree: '7 min', avant: ['nodejs'],
  resume: 'Tu sauras réutiliser du code écrit par d’autres, et pourquoi on note les versions exactes.',
  html: String.raw`
<p>Redimensionner une image ou parler à une base de données demande beaucoup de code. D’autres l’ont déjà écrit et partagé : c’est une <b>bibliothèque</b>.</p>
<div class="analogie"><p>Pour faire une tarte, tu peux acheter la farine au lieu de cultiver le blé. Tu gagnes du temps, mais tu dépends du fournisseur.</p></div>
<h2>npm</h2>
<p><b>npm</b> est l’outil qui télécharge les bibliothèques pour <a href="#/notion/nodejs">Node.js</a>.</p>
<pre>npm install express</pre>
<p>Trois choses apparaissent dans le projet :</p>
<table><tr><th>Nom</th><th>Rôle</th></tr><tr><td><code>package.json</code></td><td>la liste des bibliothèques voulues</td></tr><tr><td><code>package-lock.json</code></td><td>les versions exactes installées</td></tr><tr><td><code>node_modules</code></td><td>le dossier où elles sont téléchargées</td></tr></table>
<p>Pour refaire la même installation sur une autre machine, on utilise <code>npm ci</code> : il reprend exactement les versions notées.</p>
<h2>Lire une version</h2>
<p>Dans <code>4.2.1</code>, le premier nombre change quand la bibliothèque n’est plus compatible avec ton ancien code, le deuxième pour une nouveauté, le troisième pour une correction. Le signe <code>^</code> dans <code>^4.2.1</code> accepte les versions compatibles plus récentes.</p>
<h2>Des raccourcis de commandes</h2>
<p>Le fichier <code>package.json</code> peut aussi donner un nom à une commande :</p>
<pre>"scripts": { "demarrer": "node serveur.js", "test": "node --test" }</pre>
<p><code>npm run demarrer</code> lance alors la première. <code>npm test</code> est un raccourci pour le script nommé <code>test</code>.</p>
<h2>Déjà fourni avec Node.js</h2>
<p>Avant d’ajouter une bibliothèque, regarde si Node.js n’a pas déjà ce qu’il faut. Son nom commence par <code>node:</code>, comme <code>node:fs</code> pour les fichiers, <code>node:test</code> pour les tests ou <code>node:sqlite</code> pour une base de données, que tu verras plus loin. Moins de bibliothèques, c’est moins de mises à jour à suivre.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Enregistrer <code>node_modules</code> avec le projet.</b> Ce dossier est énorme, et <code>npm ci</code> le recrée.</li>
<li><b>Installer sans regarder.</b> Une bibliothèque exécute du code chez toi. Vérifie l’orthographe de son nom et qu’elle est connue et entretenue.</li></ul>`,
  questions: [
    { id: 'lock', q: 'À quoi sert <code>package-lock.json</code> ?', choix: ['À protéger le projet par un mot de passe', 'À noter les versions exactes', 'À supprimer les bibliothèques'], bonne: 1, explication: 'Toutes les machines installent ainsi la même chose.' },
    { id: 'modules', q: 'Tu as supprimé <code>node_modules</code>. Que faire ?', choix: ['Le projet est perdu', 'Lancer <code>npm ci</code>', 'Recréer chaque fichier à la main'], bonne: 1, explication: 'Ce dossier peut toujours être recréé à partir des fichiers du projet.' },
    { id: 'majeur', q: 'Une bibliothèque passe de 4.9.0 à 5.0.0. Il faut s’attendre à…', choix: ['une simple correction', 'des changements qui peuvent casser ton code', 'rien du tout'], bonne: 1, explication: 'Le premier nombre annonce un changement non compatible.' }
  ],
  retenir: ['Une bibliothèque est du code prêt à réutiliser.', '<code>npm ci</code> réinstalle les versions exactes.', 'Chaque bibliothèque ajoutée est une dépendance à surveiller.']
});
