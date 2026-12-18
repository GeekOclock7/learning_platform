COURS.registre.chapitre({
  id: 'mise-a-jour', projet: 'pokebot', titre: 'De l’idée au site en ligne',
  resume: 'Tu sauras quel chemin suit chaque modification avant d’arriver sur le vrai site.',
  notions: ['git', 'branche', 'github', 'deploiement', 'historique-git', 'tester', 'script', 'arret-propre', 'markdown'],
  exemples: {
    git: { section: 'ce-qui-reste-a-la-maison', texte: 'le vrai .gitignore qui protège les secrets et les données.' },
    branche: { section: 'le-chemin-d-une-modification', texte: 'aucun changement ne se fait directement sur main.' },
    github: { section: 'le-chemin-d-une-modification', texte: 'chaque changement est relu dans une pull request.' },
    deploiement: { section: 'un-script-qui-n-oublie-rien', texte: 'un script qui sauvegarde, vérifie et revient en arrière seul.' },
    'historique-git': { section: 'revenir-a-la-version-d-avant', texte: 'le retour en arrière prévu avant même la mise à jour.' },
    'tester': { section: 'les-commandes-du-script', texte: 'un contrôle de chaque fichier avant de redémarrer.' },
    'script': { section: 'les-commandes-du-script', texte: 'une boucle qui vérifie tout et annule au premier problème.' },
    'arret-propre': { section: 'faut-il-redemarrer', texte: 'pourquoi un programme en marche garde son ancien code.' },
    'markdown': { section: 'le-readme', texte: 'la vitrine du dépôt, avec un schéma écrit en texte.' }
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
<h2>Public ne veut pas dire libre</h2>
<p>Tout le monde peut lire le code de PokéBot sur GitHub. Mais le projet n’a pas de <b>licence</b>, le texte qui dit ce que les autres ont le droit de faire. Sans licence, on peut regarder, pas réutiliser. Une licence comme MIT, elle, l’autorise en gardant le nom de l’auteur.</p>
<h2>Un script qui n’oublie rien</h2>
<p>La mise à jour est un script, lancé à la main. Il fait toujours la même chose, dans le même ordre :</p>
<ol><li>il s’arrête si des fichiers ont été modifiés directement sur la machine ;</li><li>il télécharge et affiche les nouveautés ;</li><li>il sauvegarde la base si la dernière copie est trop ancienne ;</li><li>il applique les nouveautés ;</li><li>il réinstalle les bibliothèques, seulement si leur liste a changé ;</li><li>il contrôle que chaque fichier JavaScript est bien écrit ;</li><li>il propose de redémarrer, puis vérifie que le site répond.</li></ol>
<h2>Les commandes du script</h2>
<table><tr><th>Commande</th><th>Rôle</th></tr><tr><td><code>git fetch origin main</code></td><td>télécharger les nouveautés, sans toucher aux fichiers</td></tr><tr><td><code>git rev-parse HEAD</code></td><td>noter la version actuelle</td></tr><tr><td><code>git merge --ff-only origin/main</code></td><td>avancer jusqu’à la nouvelle version, et refuser si les deux histoires ont divergé</td></tr><tr><td><code>node --check fichier.js</code></td><td>vérifier l’écriture d’un fichier</td></tr><tr><td><code>git reset --hard VERSION</code></td><td>revenir exactement à une version</td></tr></table><pre>for f in *.js deploy/*.js; do
  if ! node --check "$f"; then
    git reset -q --hard "$AVANT"
    exit 1
  fi
done</pre><p>En français : « pour chaque fichier, si l’écriture est fausse, reviens à la version d’avant et arrête-toi ». <code>$AVANT</code> est la version notée au départ. Le code de sortie 1 annonce l’échec.</p>
<h2>Revenir à la version d’avant</h2>
<p>Avant de commencer, le script note l’identifiant de la version actuelle. Si un fichier contient une erreur d’écriture, il y revient <b>tout seul</b>, avant même de redémarrer le site. Les visiteurs ne voient rien.</p>
<p>Il utilise <code>git reset --hard</code>. C’est la commande dangereuse dont parle la notion : ici elle est sans risque, car la première étape a vérifié qu’aucun travail local ne serait perdu.</p>
<p>Le contrôle de l’écriture ne prouve pas que le programme <i>marche</i>. Il évite seulement l’erreur la plus bête. D’où la vérification finale, sur le vrai site.</p>
<h2>Faut-il redémarrer ?</h2>
<p>Si seules les pages ont changé, non : il suffit de les recharger dans le navigateur. Si <code>server.js</code> a changé, oui : le programme en marche est encore l’ancien, lu au démarrage.</p>
<h2>Ce qui manque encore</h2>
<p>Le projet n’a pas de tests automatiques lancés à chaque proposition. La protection repose sur la relecture, le contrôle de l’écriture et la vérification du site. C’est un choix de petit projet. À plusieurs, des tests seraient la première chose à ajouter.</p>
<h2>Le contrôle relit le JavaScript</h2>
<p>Le script de contrôle vérifie aussi que chaque fichier JavaScript servi est lisible :</p><pre>try { new vm.Script(code, { filename: name }); }
catch (e) { errors.push(name + " est illisible (" + e.message + ")."); }</pre><p>Le module <code>vm</code> <b>compile</b> le code sans l’exécuter : une erreur de syntaxe est signalée, avec le nom du fichier. Le contrôle est fait sur la copie locale et sur l’adresse publique, ce qui repère aussi une vieille version gardée par un cache.</p>
<h2>Le README</h2>
<p>Sur GitHub, la page du dépôt affiche d’abord <code>README.md</code> : présentation, captures, tableau des réglages, et un schéma écrit en <code>mermaid</code>, que GitHub dessine. Attention : à la mi-décembre 2026, ce README décrivait encore l’ancien hébergement. Un document se met à jour avec le projet, sinon il trompe.</p>`,
  ateliers: [{ id: 'protege', type: 'terminal', systeme: 'linux', titre: 'Publier sans rien laisser fuir', consigne: '<p>Dans <code>bot</code>, enregistre le projet dans un commit, <b>sans</b> le fichier <code>.env</code> ni <code>prices.db</code>. Le modèle <code>.env.example</code> doit être enregistré.</p>',
    indice: 'Deux lignes dans <code>.gitignore</code> : <code>echo .env &gt; .gitignore</code>, puis <code>echo "*.db" &gt;&gt; .gitignore</code> (avec les guillemets). Ensuite <code>git add .</code> et <code>git commit -m "…"</code>.',
    git: { dossier: 'bot' }, fichiers: { 'bot/server.js': 'console.log("ok")\n', 'bot/.env': 'JETON=exemple\n', 'bot/.env.example': 'JETON=\n', 'bot/prices.db': 'données\n' }, depart: 'bot',
    solution: ['echo .env > .gitignore', 'echo "*.db" >> .gitignore', 'git add .', 'git status', 'git commit -m "Première version"'], attendu: [{ suivi: 'server.js' }, { suivi: '.env.example' }, { nonSuivi: '.env' }, { nonSuivi: 'prices.db' }, { commits: 1 }] }],
  questions: [
    { id: 'arret', q: 'Pourquoi le script s’arrête-t-il si un fichier a été modifié sur la machine ?', choix: ['Cette modification serait perdue', 'Par politesse', 'Le disque est plein'], bonne: 0, explication: 'Elle n’existe nulle part ailleurs. Il faut d’abord décider quoi en faire.' },
    { id: 'syntaxe', q: 'Un fichier « bien écrit » est forcément un fichier qui marche.', vf: false, explication: 'Le contrôle repère une parenthèse oubliée, pas une erreur de raisonnement.' },
    { id: 'exception', q: 'Dans <code>.gitignore</code>, que fait <code>!.env.example</code> ?', choix: ['Il supprime ce fichier', 'Il fait une exception : ce fichier est suivi', 'Il le chiffre'], bonne: 1, explication: 'Le modèle ne contient aucune valeur secrète.' },
    { id: 'licence', q: 'Un projet public sans licence peut-il être réutilisé librement ?', choix: ['Oui, puisqu’il est public', 'Non : on peut seulement le lire', 'Oui, après un an'], bonne: 1, explication: 'La licence donne ce droit. Sans elle, l’auteur garde tous les droits.' },
    { id: 'avance', q: 'Que fait <code>git merge --ff-only</code> si les deux histoires ont divergé ?', choix: ['Elle refuse', 'Elle efface la plus ancienne', 'Elle mélange au hasard'], bonne: 0, explication: 'Le script s’arrête, et un humain regarde.' },
    { id: 'vm-script', q: 'Que fait <code>new vm.Script(code)</code> ?', choix: ['Il exécute le code', 'Il compile le code sans l’exécuter', 'Il le supprime'], bonne: 1, explication: 'C’est un contrôle de syntaxe.' },
    { id: 'readme-ancien', q: 'Le README du projet décrivait l’hébergement actuel.', vf: false, explication: 'Il parlait encore de l’ancien.' }
  ]
});
