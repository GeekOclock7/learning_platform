COURS.registre.chapitre({
  id: 'pannes', projet: 'pokebot', titre: 'Dépanner PokéBot',
  resume: 'Tu sauras partir d’un symptôme et remonter jusqu’à la cause, avec de vraies pannes du projet.',
  notions: ['depannage', 'service', 'http', 'surveillance', 'memoire-pleine', 'disque-montage', 'tube-redirection', 'profilage'],
  exemples: {
    depannage: { section: 'de-vraies-pannes', texte: 'six pannes réelles, leur cause et leur remède.' },
    service: { section: 'quatre-fenetres-sur-le-site', texte: 'le journal du service, premier endroit où regarder.' },
    http: { section: 'partir-du-symptome', texte: 'un code d’erreur qui dit où chercher.' },
    'surveillance': { section: 'lire-le-journal-de-pokebot', texte: 'une ligne « en vie » dont l’absence est un signal.' },
    'memoire-pleine': { section: 'de-vraies-pannes', texte: 'un arrêt toutes les 1 h 35, trahi par sa régularité.' },
    'disque-montage': { section: 'quand-le-disque-se-remplit', texte: 'que supprimer, et que ne jamais toucher.' },
    'tube-redirection': { section: 'lire-le-journal-de-pokebot', texte: 'garder seulement les lignes importantes d’un long journal.' },
    'profilage': { section: 'la-boite-noire-des-blocages', texte: 'un profil presque vide, qui désignait le disque.' }
  },
  html: String.raw`
<h2>Quatre fenêtres sur le site</h2>
<ol><li><b>La page « Santé des tâches »</b> : chaque tâche, son dernier passage, ses erreurs.</li><li><b>Le journal</b> : une ligne « en vie » toutes les deux minutes. Si elles s’arrêtent, on sait à quelle heure la panne a commencé.</li><li><b>Un script de contrôle</b> : le site répond-il ? sert-il la bonne version ? le bot est-il connecté ?</li><li><b>Discord</b> : le site prévient lui-même quand le disque se remplit ou qu’une sauvegarde manque.</li></ol>
<h2>Lire le journal de PokéBot</h2>
<table><tr><th>Ligne</th><th>Sens</th></tr><tr><td>« en vie », avec la mémoire utilisée</td><td>tout va bien ; si ces lignes s’arrêtent, le programme est figé</td></tr><tr><td>« Blocage 850 ms »</td><td>rien n’a avancé pendant ce temps ; la ligne nomme les tâches en cours</td></tr><tr><td>« Cotes calculées »</td><td>le calcul de la nuit est fait</td></tr><tr><td>« Redémarrage demandé »</td><td>quelqu’un a utilisé le bouton</td></tr></table><pre>journalctl -u pokebot --since "-2 h" | grep -E "Blocage|Error"</pre><p>« Les deux dernières heures, mais seulement les lignes qui contiennent l’un de ces mots. »</p>
<h2>Partir du symptôme</h2>
<pre>Le site s’ouvre-t-il sur sa propre machine ?
 ├─ non ► le service : état, puis journal
 └─ oui ► s’ouvre-t-il depuis Internet ?
           ├─ erreur 530 ► le tunnel
           ├─ erreur 502 ► le lien entre tunnel et site
           └─ oui ► le problème vient d’une fonction précise</pre>
<p>Chaque question élimine la moitié des possibilités.</p>
<h2>De vraies pannes</h2>
<table><tr><th>Symptôme</th><th>Cause</th><th>Remède</th></tr>
<tr><td>Une fiche ne s’ouvre plus après une mise à jour</td><td>ancien fichier dans le cache</td><td>recharger sans cache, puis des empreintes dans les adresses</td></tr>
<tr><td>Le site se fige par moments</td><td>lecture de fichier bloquante</td><td>lecture asynchrone</td></tr>
<tr><td>Arrêt toutes les 1 h 35</td><td>mémoire jamais rendue : une <b>fuite mémoire</b></td><td>ne garder que le morceau utile de chaque page</td></tr>
<tr><td>« 0 annonce » pendant trois jours</td><td>la page de Vinted avait changé</td><td>adapter la lecture, surveiller les zéros</td></tr>
<tr><td>Alertes en double</td><td>deux copies du programme</td><td>en arrêter une</td></tr>
<tr><td>Le programme ne démarre plus après une coupure</td><td>bibliothèque abîmée</td><td>la réinstaller avec <code>npm ci</code></td></tr></table>
<h2>D’autres symptômes</h2>
<table><tr><th>Symptôme</th><th>Cause probable</th><th>Que faire</th></tr><tr><td><code>Cannot find module</code></td><td>une bibliothèque absente ou abîmée</td><td>les réinstaller</td></tr><tr><td><code>Could not locate the bindings file</code></td><td>la partie compilée d’une bibliothèque manque</td><td>la reconstruire pour cette machine</td></tr><tr><td><code>heap out of memory</code></td><td>la mémoire est pleine</td><td>chercher la tâche qui gonfle</td></tr><tr><td>plus de demandes à eBay</td><td>le budget du jour est dépensé</td><td>rien : cela reprend le lendemain</td></tr><tr><td>« session expirée »</td><td>la connexion à eBay a pris fin</td><td>se reconnecter</td></tr><tr><td>le bot se tait</td><td>jeton ou salon incorrect</td><td>vérifier le réglage, sans jamais afficher le jeton</td></tr><tr><td>la machine répond au réseau, mais pas en SSH</td><td>le système est figé</td><td>couper le courant, attendre, puis lire la fin du journal précédent</td></tr></table>
<h2>Quand le disque se remplit</h2>
<p>Le site prévient avant qu’il soit plein. Un script efface seulement ce qui se recrée tout seul : vieux journaux, copies d’installation, cache du navigateur. Il ne touche jamais à la base ni aux sauvegardes.</p><p>Piège : la commande qui compacte la base a besoin de place pour travailler. Sur un disque plein, elle ne peut pas t’aider.</p>
<h2>Ce que ces pannes ont en commun</h2>
<ul><li>Le message le plus visible n’est pas toujours la cause.</li><li>Un arrêt <b>régulier</b>, comme toutes les 1 h 35, trahit quelque chose qui se remplit.</li><li>Après chaque panne, le projet a ajouté une protection ou une alerte. Une panne comprise ne doit pas revenir en silence.</li></ul>
<h2>Après la réparation</h2>
<p>Un redémarrage qui a l’air de marcher ne suffit pas. Attends la ligne « en vie », lance le script de contrôle, puis garde un œil sur le journal quelques minutes.</p>
<h2>Les règles d’or</h2>
<ol><li>Une seule machine fait tourner le site à la fois.</li><li>Jamais de copie à la main d’une base ouverte.</li><li>Jamais de modification directe du code sur la machine du site.</li><li>Avant une action risquée, une sauvegarde de moins de 24 heures.</li><li>Aucun secret dans un message, ni dans un journal que tu partages.</li></ol>
<h2>La boîte noire des blocages</h2>
<p>Pour trouver pourquoi le site se figeait, le serveur peut enregistrer un profil du processeur avec le module <code>inspector</code> de Node.js. Ce n’est actif que si un réglage le demande dans <code>.env</code>, puis après un redémarrage : profiler en permanence coûte des ressources.</p><p>Le résultat a surpris : pendant les blocages, presque aucun calcul. Node.js <b>attendait</b> la carte mémoire du Pi. La cause était le disque, pas le code. Mesurer d’abord, conclure ensuite.</p>`,
  ateliers: [{ id: 'enquete', type: 'terminal', systeme: 'linux', titre: 'L’enquête complète', consigne: '<p>Le bot n’envoie plus rien et le site ne répond pas. Trouve la cause avec le journal, libère de la place <b>sans toucher à <code>prices.db</code></b>, redémarre le service <code>bot</code> et vérifie avec <code>curl http://localhost:3333</code>.</p>',
    indice: '<code>journalctl -u bot -n 5</code>, puis <code>df -h</code>, puis <code>ls -l</code>. Le coupable est <code>vieux-journal.log</code>.',
    fichiers: { 'prices.db': 'ventes : 1250\n', 'vieux-journal.log': 'beaucoup de lignes\n', 'server.js': '// le site\n' }, machine: { disque: { base: 30, fichiers: { 'vieux-journal.log': 58, 'prices.db': 12 } }, services: { bot: { etat: 'failed', port: 3333, reponse: 'PokéBot est en ligne', journal: ['En vie', 'En vie', 'Erreur : disque plein, écriture impossible'], si: { disque: 90 }, panne: 'Erreur : disque plein, écriture impossible' } } },
    solution: ['systemctl status bot', 'journalctl -u bot -n 5', 'df -h', 'ls -l', 'rm vieux-journal.log', 'sudo systemctl restart bot', 'curl http://localhost:3333'], attendu: [{ service: ['bot', 'active'] }, { existe: 'prices.db' }, { affiche: 'PokéBot est en ligne' }], bravo: 'Tu viens de dépanner un site, de l’observation à la vérification.' }],
  questions: [
    { id: 'regulier', q: 'Un programme s’arrête toutes les 95 minutes environ. Que soupçonnes-tu ?', choix: ['Quelque chose qui se remplit peu à peu', 'Un pirate', 'Le hasard'], bonne: 0, explication: 'Une fuite mémoire atteint la limite à un rythme régulier.' },
    { id: 'vie', q: 'À quoi sert une ligne « en vie » toutes les deux minutes ?', choix: ['À remplir le journal', 'À savoir quand le programme s’est arrêté', 'À tenir compagnie'], bonne: 1, explication: 'La dernière ligne donne l’heure de la panne, à deux minutes près.' },
    { id: 'apres', q: 'Que faire après avoir réparé ?', choix: ['Oublier', 'Ajouter de quoi éviter ou détecter la même panne', 'Changer de langage'], bonne: 1, explication: 'C’est ainsi qu’un projet devient solide.' },
    { id: 'blocage', q: 'Que veut dire « Blocage 850 ms » ?', choix: ['Le programme n’a rien pu faire pendant ce temps', 'Le site est piraté', 'Le disque est plein'], bonne: 0, explication: 'La ligne nomme ce qui tournait à ce moment.' },
    { id: 'copier', q: 'Le disque est plein. Quoi supprimer en premier ?', choix: ['La base', 'Ce qui se recrée tout seul', 'Les sauvegardes'], bonne: 1, explication: 'Vieux journaux et fichiers temporaires.' },
    { id: 'verifier', q: 'Le site répond après un redémarrage. Est-ce fini ?', choix: ['Oui', 'Oui, si la page est jolie', 'Non : on contrôle encore quelques minutes'], bonne: 2, explication: 'La cause peut toujours être là.' },
    { id: 'boite-noire', q: 'Comment la boîte noire est-elle activée ?', choix: ['Par un réglage dans .env, puis un redémarrage', 'Elle tourne toujours', 'Par Discord'], bonne: 0, explication: 'Elle est désactivée par défaut.' },
    { id: 'profil-vide', q: 'Que voulait dire un profil presque vide pendant un blocage ?', choix: ['Que le code calculait trop', 'Que le programme attendait le disque', 'Que le profil était cassé'], bonne: 1, explication: 'La cause était dehors.' }
  ]
});
