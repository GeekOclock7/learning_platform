COURS.registre.chapitre({
  id: 'serveur', projet: 'pokebot', titre: 'Le serveur',
  resume: 'Tu sauras ce qui se passe quand PokéBot démarre, et pourquoi une lecture de fichier a pu figer tout le site.',
  notions: ['nodejs', 'bibliotheque', 'reglages-secrets', 'asynchrone', 'modules', 'arret-propre', 'fils-travail', 'lire-code', 'cors', 'compression'],
  exemples: {
    nodejs: { section: 'une-vraie-route', texte: 'une route de trois lignes, protégée par un contrôle.' },
    bibliotheque: { section: 'ne-pas-tout-reecrire', texte: 'les bibliothèques du projet et leur rôle.' },
    'reglages-secrets': { section: 'les-reglages-de-la-machine', texte: 'le site refuse de démarrer si un secret manque.' },
    asynchrone: { section: 'le-jour-ou-le-site-se-figeait', texte: 'une lecture de fichier bloquait tous les visiteurs.' },
    'modules': { section: 'la-carte-d-identite-du-projet', texte: 'le fichier qui décrit le projet et ses bibliothèques.' },
    'arret-propre': { section: 's-arreter-proprement', texte: 'les quatre étapes d’un arrêt sans erreur.' },
    'fils-travail': { section: 'des-commis-pour-les-lectures', texte: 'seize fils d’aide au lieu de quatre.' },
    'lire-code': { section: 's-y-retrouver-dans-un-long-fichier', texte: 'que chercher dans un fichier de 9 000 lignes.' },
    'cors': { section: 'les-regles-cors', texte: 'seules les adresses locales du site sont autorisées.' },
    'compression': { section: 'exporter-une-serie-en-zip', texte: 'un ZIP sans compression, car les images le sont déjà.' }
  },
  html: String.raw`
<h2>La carte d’identité du projet</h2>
<pre>"engines": { "node": "&gt;=22" },
"main": "server.js",
"scripts": { "start": "node server.js" }</pre><p>Cet extrait de <code>package.json</code> dit quelle version de Node.js il faut, quel fichier est le principal, et ce que lance <code>npm start</code>. Un deuxième fichier, <code>package-lock.json</code>, fige la version exacte de chaque bibliothèque : toutes les machines installent la même chose.</p><p>Les bibliothèques utiles seulement pendant l’écriture du code sont rangées à part, dans <code>devDependencies</code>. Le vrai site ne les installe pas.</p>
<h2>Une vraie route</h2>
<p>Le fichier <code>server.js</code> contient plus de cent routes. Voici la forme de l’une d’elles, simplifiée :</p>
<pre>app.get('/api/stock', requireAdmin, async (req, res) =&gt; {
  const lignes = await dbAll('SELECT * FROM stock_items');
  res.json(lignes);
});</pre>
<ul><li>l’adresse demandée est <code>/api/stock</code> ;</li><li><code>requireAdmin</code> est un contrôle : sans compte administrateur, la demande s’arrête là ;</li><li><code>dbAll</code> lit la base, et <code>res.json</code> répond en JSON.</li></ul>
<h2>Le trajet d’une demande</h2>
<p>Avant d’atteindre sa route, une demande traverse une chaîne de petites fonctions, les <b>middlewares</b>. Chacune peut la compléter, la refuser ou la passer à la suivante.</p><ol><li>Ajouter les consignes de sécurité pour le navigateur.</li><li>Si c’est un simple fichier, l’envoyer et s’arrêter là.</li><li>Compresser les réponses longues.</li><li>Retrouver la session : qui est-ce ?</li><li>Vérifier le droit d’entrer.</li><li>Exécuter la route.</li></ol><p>Une seule ligne suffit pour envoyer tout le dossier des pages :</p><pre>app.use(express.static(PUBLIC_DIR, { cacheControl: false }));</pre><p>Une autre route répond aux robots des moteurs de recherche, à l’adresse <code>/robots.txt</code>. Elle leur demande de ne rien enregistrer : c’est un site personnel.</p>
<h2>Ne pas tout réécrire</h2>
<table><tr><th>Bibliothèque</th><th>Rôle dans PokéBot</th></tr><tr><td><code>express</code></td><td>recevoir les demandes et y répondre</td></tr><tr><td><code>sqlite3</code></td><td>lire et écrire la base</td></tr><tr><td><code>bcryptjs</code></td><td>protéger les mots de passe</td></tr><tr><td><code>axios</code></td><td>interroger d’autres sites</td></tr><tr><td><code>discord.js</code></td><td>faire parler le bot</td></tr><tr><td><code>sharp</code></td><td>préparer les images</td></tr></table>
<p>Certaines, comme <code>sqlite3</code> et <code>sharp</code>, contiennent du <b>code natif</b>, fabriqué pour un type de processeur. On ne peut donc pas copier <code>node_modules</code> d’un PC vers un Raspberry Pi : il faut refaire l’installation sur place.</p>
<h2>Les réglages de la machine</h2>
<pre>const PORT = process.env.PORT || 3333;</pre>
<p>Le port a une valeur de secours. Les secrets, non : sur le vrai site, si le mot de passe de l’administrateur ou le secret des sessions manque, le serveur <b>refuse de démarrer</b>. Mieux vaut un site arrêté qu’un site ouvert avec un mot de passe connu de tous.</p>
<h2>Le démarrage</h2>
<ol><li>Lire les réglages et charger les bibliothèques.</li><li>Ouvrir la base, créer les tables qui manquent.</li><li>Déclarer les contrôles, puis les routes.</li><li>Programmer les tâches de fond.</li><li>Écouter sur le port, puis connecter le bot Discord.</li></ol>
<p>L’arrêt est tout aussi soigné : plus de nouvelle tâche, on attend celles en cours quelques secondes, puis on ferme la base. Avant cela, chaque redémarrage laissait des erreurs dans le journal.</p>
<h2>S’arrêter proprement</h2>
<p>Quand on lui demande de s’arrêter, le serveur :</p><ol><li>ne démarre plus aucune tâche ;</li><li>attend celles en cours, cinq secondes au plus ;</li><li>ferme le navigateur qu’il pilote ;</li><li>ferme les bases.</li></ol><p>Avant cela, chaque redémarrage laissait des erreurs « base fermée » dans le journal.</p>
<h2>Le jour où le site se figeait</h2>
<p>Sur l’ancien Raspberry Pi, le site se bloquait parfois plus de 10 secondes, pour tout le monde. Une des causes : un fichier lu avec <code>readFileSync</code>. Ce <i>Sync</i> veut dire « j’attends sans rien faire d’autre ». Sur une carte mémoire lente, Node restait planté devant le four.</p>
<p>Le correctif : garder les petits fichiers en mémoire, et lire les autres de façon asynchrone.</p>
<h2>Des commis pour les lectures</h2>
<p>Ton code tourne sur un seul fil, mais Node.js a aussi quelques <b>fils d’aide</b>, pour lire les fichiers et la base. Il n’y en a que quatre au départ. De longues lectures pouvaient les occuper tous, et même une petite page attendait. PokéBot en demande donc 16 :</p><pre>process.env.UV_THREADPOOL_SIZE = process.env.UV_THREADPOOL_SIZE || '16';</pre>
<h2>S’y retrouver dans un long fichier</h2>
<p><code>server.js</code> compte plus de 9 000 lignes. Personne ne le lit d’un bout à l’autre. On y <b>cherche</b> :</p><table><tr><th>Chercher</th><th>Pour trouver</th></tr><tr><td><code>app.get(</code>, <code>app.post(</code></td><td>les adresses du site</td></tr><tr><td><code>CREATE TABLE</code></td><td>les tables</td></tr><tr><td><code>healthTask(</code></td><td>les tâches de fond</td></tr><tr><td><code>process.env.</code></td><td>les réglages</td></tr></table><p>De grands commentaires datés ouvrent chaque partie et expliquent <b>pourquoi</b> elle existe. Le code dit ce qu’il fait ; le commentaire dit la raison.</p>
<h2>Les règles CORS</h2>
<p>Le serveur n’autorise les appels venus d’une autre origine que pour ses adresses locales, <code>localhost</code> et <code>127.0.0.1</code> sur son port : pour le navigateur, ce sont deux origines différentes. Les pages du site sont de la même origine que l’API et n’ont pas besoin de CORS. La vraie protection reste la connexion obligatoire et les gardes sur les routes.</p>
<h2>Exporter une série en ZIP</h2>
<p>Un onglet permet de télécharger une série entière : l’image de chaque carte et un fichier <code>cartes.csv</code>, dans un ZIP. Le fichier est écrit à la main, sans bibliothèque, avec <code>zlib.crc32</code> pour la somme de contrôle.</p><ul><li>Le ZIP est « stocké », sans compression : les images PNG sont déjà compressées, recompresser coûterait du temps pour rien.</li><li>Chaque image est téléchargée en entier avant d’être écrite : sa taille et sa somme de contrôle, qui vont dans l’en-tête, sont donc connues.</li><li>Le fichier part vers le navigateur dès la première carte : le tunnel coupe une réponse qui reste trop longtemps silencieuse.</li></ul>`,
  ateliers: [{ id: 'demarrage', type: 'javascript', titre: 'Refuser de démarrer sans secret', consigne: '<p>Complète <code>demarrer</code> : si <code>reglages.SECRET</code> est absent, elle renvoie <code>"Arrêt : SECRET manquant"</code>. Sinon, elle renvoie <code>"Démarré sur le port …"</code> avec le port, ou <code>3333</code> par défaut.</p>',
    indice: 'Au début : <code>if (!reglages.SECRET) { return "Arrêt : SECRET manquant"; }</code>. Le <code>!</code> veut dire « pas ».',
    depart: 'function demarrer(reglages) {\n  const port = reglages.PORT || 3333;\n  return "Démarré sur le port " + port;\n}\n\nconsole.log(demarrer({}));\nconsole.log(demarrer({ SECRET: "exemple" }));', solution: 'function demarrer(reglages) {\n  if (!reglages.SECRET) { return "Arrêt : SECRET manquant"; }\n  const port = reglages.PORT || 3333;\n  return "Démarré sur le port " + port;\n}\n\nconsole.log(demarrer({}));\nconsole.log(demarrer({ SECRET: "exemple" }));',
    attendu: { tests: [{ expression: 'demarrer({ PORT: 80 })', vaut: 'Arrêt : SECRET manquant', message: 'Sans SECRET, le programme ne doit pas démarrer.' }, { expression: 'demarrer({ SECRET: "x" })', vaut: 'Démarré sur le port 3333', message: 'Avec un SECRET, il doit démarrer sur 3333 par défaut.' }, { expression: 'demarrer({ SECRET: "x", PORT: 80 })', vaut: 'Démarré sur le port 80', message: 'Le port choisi doit être respecté.' }] } }],
  questions: [
    { id: 'garde', q: 'Que fait <code>requireAdmin</code> dans la route ?', choix: ['Il crée un administrateur', 'Il arrête la demande si la personne n’est pas administrateur', 'Il trie le stock'], bonne: 1, explication: 'La fonction suivante ne s’exécute que si ce contrôle est passé.' },
    { id: 'natif', q: 'Pourquoi ne pas copier <code>node_modules</code> d’un PC vers un Raspberry Pi ?', choix: ['C’est interdit', 'Une partie du code est fabriquée pour un type de processeur', 'Le dossier est vide'], bonne: 1, explication: 'On relance l’installation sur chaque machine.' },
    { id: 'secret', q: 'Pourquoi refuser de démarrer sans secret ?', choix: ['Pour éviter un site ouvert avec une valeur devinable', 'Pour économiser la mémoire', 'Pour prévenir eBay'], bonne: 0, explication: 'L’erreur se voit tout de suite, au lieu d’être découverte par un inconnu.' },
    { id: 'chaine', q: 'Que fait un middleware ?', choix: ['Il complète, refuse ou transmet une demande', 'Il dessine la page', 'Il remplace la base'], bonne: 0, explication: 'C’est un maillon de la chaîne, avant la route.' },
    { id: 'fils', q: 'Pourquoi figer la version exacte des bibliothèques ?', choix: ['Pour gagner de la place', 'Pour que chaque machine installe la même chose', 'Pour les garder secrètes'], bonne: 1, explication: 'Sinon, un programme peut marcher ici et pas là.' },
    { id: 'cors-pages', q: 'Les pages du site ont besoin de CORS pour appeler l’API.', vf: false, explication: 'Elles sont de la même origine.' },
    { id: 'zip-stocke', q: 'Pourquoi un ZIP sans compression ?', choix: ['Les images PNG sont déjà compressées', 'C’est interdit', 'Pour cacher les fichiers'], bonne: 0, explication: 'Recompresser ne ferait rien gagner.' },
    { id: 'zip-tot', q: 'Pourquoi envoyer le fichier dès la première carte ?', choix: ['Pour aller plus vite sur le disque', 'Pour que le tunnel ne coupe pas une réponse silencieuse', 'Pour économiser eBay'], bonne: 1, explication: 'Un intermédiaire n’attend pas indéfiniment.' }
  ]
});
