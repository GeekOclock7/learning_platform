COURS.registre.chapitre({
  id: 'mise-a-jour', projet: 'pokebot', titre: 'De l’idée au site en ligne',
  resume: 'Tu sauras quel chemin suit chaque modification avant d’arriver sur le vrai site.',
  notions: ['git', 'branche', 'github', 'deploiement', 'historique-git'],
  exemples: {
    git: { section: 'ce-qui-reste-a-la-maison', texte: 'le vrai .gitignore qui protège les secrets et les données.' },
    branche: { section: 'le-chemin-d-une-modification', texte: 'aucun changement ne se fait directement sur main.' },
    github: { section: 'le-chemin-d-une-modification', texte: 'chaque changement est relu dans une pull request.' },
    deploiement: { section: 'un-script-qui-n-oublie-rien', texte: 'un script qui sauvegarde, vérifie et revient en arrière seul.' },
    'historique-git': { section: 'revenir-a-la-version-d-avant', texte: 'le retour en arrière prévu avant même la mise à jour.' }
  },
  html: String.raw`
<h2>Le chemin d’une modification</h2>
<pre>Branche → Commits → Pull request → Fusion → Mise à jour du site</pre>
<p>Au début, les fichiers étaient copiés à la main vers la machine du site. Personne ne savait plus quelle version tournait. Depuis, tout changement passe par GitHub : il est proposé, relu, puis accepté. La version de référence est toujours la branche <code>main</code>.</p>
<p>Même seul sur un projet, une pull request est utile. Elle oblige à regarder ce qui change <b>avant</b> que cela arrive sur le site, et son texte explique pourquoi.</p>
<h2>Ce qui reste à la maison</h2>
<p>Le dépôt est public. Le fichier <code>.gitignore</code> protège donc le reste :</p>
<pre># Secrets
.env
.env.*
!.env.example
# Données
*.db
config.json
# Sauvegardes et journaux
*.log
*.zip</pre>
<p><code>*.db</code> écarte toutes les bases. <code>.env.*</code> écarte aussi les copies comme <code>.env.ancien</code>, mais il écarterait le modèle <code>.env.example</code>. La ligne suivante, avec <code>!</code>, fait donc une exception : ce modèle, sans valeurs, est bien publié.</p>
<h2>Un script qui n’oublie rien</h2>
<p>La mise à jour est un script, lancé à la main. Il fait toujours la même chose, dans le même ordre :</p>
<ol><li>il s’arrête si des fichiers ont été modifiés directement sur la machine ;</li><li>il télécharge et affiche les nouveautés ;</li><li>il sauvegarde la base si la dernière copie est trop ancienne ;</li><li>il applique les nouveautés ;</li><li>il réinstalle les bibliothèques, seulement si leur liste a changé ;</li><li>il contrôle que chaque fichier JavaScript est bien écrit ;</li><li>il propose de redémarrer, puis vérifie que le site répond.</li></ol>
<h2>Revenir à la version d’avant</h2>
<p>Avant de commencer, le script note l’identifiant de la version actuelle. Si un fichier contient une erreur d’écriture, il y revient <b>tout seul</b>, avant même de redémarrer le site. Les visiteurs ne voient rien.</p>
<p>Il utilise <code>git reset --hard</code>. C’est la commande dangereuse dont parle la notion : ici elle est sans risque, car la première étape a vérifié qu’aucun travail local ne serait perdu.</p>
<p>Le contrôle de l’écriture ne prouve pas que le programme <i>marche</i>. Il évite seulement l’erreur la plus bête. D’où la vérification finale, sur le vrai site.</p>`,
  ateliers: [{ id: 'protege', type: 'terminal', systeme: 'linux', titre: 'Publier sans rien laisser fuir', consigne: '<p>Dans <code>bot</code>, enregistre le projet dans un commit, <b>sans</b> le fichier <code>.env</code> ni <code>prices.db</code>. Le modèle <code>.env.example</code> doit être enregistré.</p>',
    indice: 'Deux lignes dans <code>.gitignore</code> : <code>echo .env &gt; .gitignore</code>, puis <code>echo "*.db" &gt;&gt; .gitignore</code> (avec les guillemets). Ensuite <code>git add .</code> et <code>git commit -m "…"</code>.',
    git: { dossier: 'bot' }, fichiers: { 'bot/server.js': 'console.log("ok")\n', 'bot/.env': 'JETON=exemple\n', 'bot/.env.example': 'JETON=\n', 'bot/prices.db': 'données\n' }, depart: 'bot',
    solution: ['echo .env > .gitignore', 'echo "*.db" >> .gitignore', 'git add .', 'git status', 'git commit -m "Première version"'], attendu: [{ suivi: 'server.js' }, { suivi: '.env.example' }, { nonSuivi: '.env' }, { nonSuivi: 'prices.db' }, { commits: 1 }] }],
  questions: [
    { id: 'arret', q: 'Pourquoi le script s’arrête-t-il si un fichier a été modifié sur la machine ?', choix: ['Cette modification serait perdue', 'Par politesse', 'Le disque est plein'], bonne: 0, explication: 'Elle n’existe nulle part ailleurs. Il faut d’abord décider quoi en faire.' },
    { id: 'syntaxe', q: 'Un fichier « bien écrit » est forcément un fichier qui marche.', vf: false, explication: 'Le contrôle repère une parenthèse oubliée, pas une erreur de raisonnement.' },
    { id: 'exception', q: 'Dans <code>.gitignore</code>, que fait <code>!.env.example</code> ?', choix: ['Il supprime ce fichier', 'Il fait une exception : ce fichier est suivi', 'Il le chiffre'], bonne: 1, explication: 'Le modèle ne contient aucune valeur secrète.' }
  ]
});
