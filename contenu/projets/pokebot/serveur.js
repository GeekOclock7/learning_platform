COURS.registre.chapitre({
  id: 'serveur', projet: 'pokebot', titre: 'Le serveur',
  resume: 'Tu sauras ce qui se passe quand PokéBot démarre, et pourquoi une lecture de fichier a pu figer tout le site.',
  notions: ['nodejs', 'bibliotheque', 'reglages-secrets', 'asynchrone'],
  exemples: {
    nodejs: { section: 'une-vraie-route', texte: 'une route de trois lignes, protégée par un contrôle.' },
    bibliotheque: { section: 'ne-pas-tout-reecrire', texte: 'les bibliothèques du projet et leur rôle.' },
    'reglages-secrets': { section: 'les-reglages-de-la-machine', texte: 'le site refuse de démarrer si un secret manque.' },
    asynchrone: { section: 'le-jour-ou-le-site-se-figeait', texte: 'une lecture de fichier bloquait tous les visiteurs.' }
  },
  html: String.raw`
<h2>Une vraie route</h2>
<p>Le fichier <code>server.js</code> contient plus de cent routes. Voici la forme de l’une d’elles, simplifiée :</p>
<pre>app.get('/api/stock', requireAdmin, async (req, res) =&gt; {
  const lignes = await dbAll('SELECT * FROM stock_items');
  res.json(lignes);
});</pre>
<ul><li>l’adresse demandée est <code>/api/stock</code> ;</li><li><code>requireAdmin</code> est un contrôle : sans compte administrateur, la demande s’arrête là ;</li><li><code>dbAll</code> lit la base, et <code>res.json</code> répond en JSON.</li></ul>
<h2>Ne pas tout réécrire</h2>
<table><tr><th>Bibliothèque</th><th>Rôle dans PokéBot</th></tr><tr><td><code>express</code></td><td>recevoir les demandes et y répondre</td></tr><tr><td><code>sqlite3</code></td><td>lire et écrire la base</td></tr><tr><td><code>bcryptjs</code></td><td>protéger les mots de passe</td></tr><tr><td><code>axios</code></td><td>interroger d’autres sites</td></tr><tr><td><code>discord.js</code></td><td>faire parler le bot</td></tr><tr><td><code>sharp</code></td><td>préparer les images</td></tr></table>
<p>Certaines, comme <code>sqlite3</code> et <code>sharp</code>, contiennent du <b>code natif</b>, fabriqué pour un type de processeur. On ne peut donc pas copier <code>node_modules</code> d’un PC vers un Raspberry Pi : il faut refaire l’installation sur place.</p>
<h2>Les réglages de la machine</h2>
<pre>const PORT = process.env.PORT || 3333;</pre>
<p>Le port a une valeur de secours. Les secrets, non : sur le vrai site, si le mot de passe de l’administrateur ou le secret des sessions manque, le serveur <b>refuse de démarrer</b>. Mieux vaut un site arrêté qu’un site ouvert avec un mot de passe connu de tous.</p>
<h2>Le démarrage</h2>
<ol><li>Lire les réglages et charger les bibliothèques.</li><li>Ouvrir la base, créer les tables qui manquent.</li><li>Déclarer les contrôles, puis les routes.</li><li>Programmer les tâches de fond.</li><li>Écouter sur le port, puis connecter le bot Discord.</li></ol>
<p>L’arrêt est tout aussi soigné : plus de nouvelle tâche, on attend celles en cours quelques secondes, puis on ferme la base. Avant cela, chaque redémarrage laissait des erreurs dans le journal.</p>
<h2>Le jour où le site se figeait</h2>
<p>Sur l’ancien Raspberry Pi, le site se bloquait parfois plus de 10 secondes, pour tout le monde. Une des causes : un fichier lu avec <code>readFileSync</code>. Ce <i>Sync</i> veut dire « j’attends sans rien faire d’autre ». Sur une carte mémoire lente, Node restait planté devant le four.</p>
<p>Le correctif : garder les petits fichiers en mémoire, et lire les autres de façon asynchrone.</p>`,
  ateliers: [{ id: 'demarrage', type: 'javascript', titre: 'Refuser de démarrer sans secret', consigne: '<p>Complète <code>demarrer</code> : si <code>reglages.SECRET</code> est absent, elle renvoie <code>"Arrêt : SECRET manquant"</code>. Sinon, elle renvoie <code>"Démarré sur le port …"</code> avec le port, ou <code>3333</code> par défaut.</p>',
    indice: 'Au début : <code>if (!reglages.SECRET) { return "Arrêt : SECRET manquant"; }</code>. Le <code>!</code> veut dire « pas ».',
    depart: 'function demarrer(reglages) {\n  const port = reglages.PORT || 3333;\n  return "Démarré sur le port " + port;\n}\n\nconsole.log(demarrer({}));\nconsole.log(demarrer({ SECRET: "exemple" }));', solution: 'function demarrer(reglages) {\n  if (!reglages.SECRET) { return "Arrêt : SECRET manquant"; }\n  const port = reglages.PORT || 3333;\n  return "Démarré sur le port " + port;\n}\n\nconsole.log(demarrer({}));\nconsole.log(demarrer({ SECRET: "exemple" }));',
    attendu: { tests: [{ expression: 'demarrer({ PORT: 80 })', vaut: 'Arrêt : SECRET manquant', message: 'Sans SECRET, le programme ne doit pas démarrer.' }, { expression: 'demarrer({ SECRET: "x" })', vaut: 'Démarré sur le port 3333', message: 'Avec un SECRET, il doit démarrer sur 3333 par défaut.' }, { expression: 'demarrer({ SECRET: "x", PORT: 80 })', vaut: 'Démarré sur le port 80', message: 'Le port choisi doit être respecté.' }] } }],
  questions: [
    { id: 'garde', q: 'Que fait <code>requireAdmin</code> dans la route ?', choix: ['Il crée un administrateur', 'Il arrête la demande si la personne n’est pas administrateur', 'Il trie le stock'], bonne: 1, explication: 'La fonction suivante ne s’exécute que si ce contrôle est passé.' },
    { id: 'natif', q: 'Pourquoi ne pas copier <code>node_modules</code> d’un PC vers un Raspberry Pi ?', choix: ['C’est interdit', 'Une partie du code est fabriquée pour un type de processeur', 'Le dossier est vide'], bonne: 1, explication: 'On relance l’installation sur chaque machine.' },
    { id: 'secret', q: 'Pourquoi refuser de démarrer sans secret ?', choix: ['Pour éviter un site ouvert avec une valeur devinable', 'Pour économiser la mémoire', 'Pour prévenir eBay'], bonne: 0, explication: 'L’erreur se voit tout de suite, au lieu d’être découverte par un inconnu.' }
  ]
});
