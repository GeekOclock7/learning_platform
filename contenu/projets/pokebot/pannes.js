COURS.registre.chapitre({
  id: 'pannes', projet: 'pokebot', titre: 'Dépanner PokéBot',
  resume: 'Tu sauras partir d’un symptôme et remonter jusqu’à la cause, avec de vraies pannes du projet.',
  notions: ['depannage', 'service', 'http'],
  exemples: {
    depannage: { section: 'de-vraies-pannes', texte: 'six pannes réelles, leur cause et leur remède.' },
    service: { section: 'quatre-fenetres-sur-le-site', texte: 'le journal du service, premier endroit où regarder.' },
    http: { section: 'partir-du-symptome', texte: 'un code d’erreur qui dit où chercher.' }
  },
  html: String.raw`
<h2>Quatre fenêtres sur le site</h2>
<ol><li><b>La page « Santé des tâches »</b> : chaque tâche, son dernier passage, ses erreurs.</li><li><b>Le journal</b> : une ligne « en vie » toutes les deux minutes. Si elles s’arrêtent, on sait à quelle heure la panne a commencé.</li><li><b>Un script de contrôle</b> : le site répond-il ? sert-il la bonne version ? le bot est-il connecté ?</li><li><b>Discord</b> : le site prévient lui-même quand le disque se remplit ou qu’une sauvegarde manque.</li></ol>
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
<h2>Ce que ces pannes ont en commun</h2>
<ul><li>Le message le plus visible n’est pas toujours la cause.</li><li>Un arrêt <b>régulier</b>, comme toutes les 1 h 35, trahit quelque chose qui se remplit.</li><li>Après chaque panne, le projet a ajouté une protection ou une alerte. Une panne comprise ne doit pas revenir en silence.</li></ul>`,
  ateliers: [{ id: 'enquete', type: 'terminal', systeme: 'linux', titre: 'L’enquête complète', consigne: '<p>Le bot n’envoie plus rien et le site ne répond pas. Trouve la cause avec le journal, libère de la place <b>sans toucher à <code>prices.db</code></b>, redémarre le service <code>bot</code> et vérifie avec <code>curl http://localhost:3333</code>.</p>',
    indice: '<code>journalctl -u bot -n 5</code>, puis <code>df -h</code>, puis <code>ls -l</code>. Le coupable est <code>vieux-journal.log</code>.',
    fichiers: { 'prices.db': 'ventes : 1250\n', 'vieux-journal.log': 'beaucoup de lignes\n', 'server.js': '// le site\n' }, machine: { disque: { base: 30, fichiers: { 'vieux-journal.log': 58, 'prices.db': 12 } }, services: { bot: { etat: 'failed', port: 3333, reponse: 'PokéBot est en ligne', journal: ['En vie', 'En vie', 'Erreur : disque plein, écriture impossible'], si: { disque: 90 }, panne: 'Erreur : disque plein, écriture impossible' } } },
    solution: ['systemctl status bot', 'journalctl -u bot -n 5', 'df -h', 'ls -l', 'rm vieux-journal.log', 'sudo systemctl restart bot', 'curl http://localhost:3333'], attendu: [{ service: ['bot', 'active'] }, { existe: 'prices.db' }, { affiche: 'PokéBot est en ligne' }], bravo: 'Tu viens de dépanner un site, de l’observation à la vérification.' }],
  questions: [
    { id: 'regulier', q: 'Un programme s’arrête toutes les 95 minutes environ. Que soupçonnes-tu ?', choix: ['Quelque chose qui se remplit peu à peu', 'Un pirate', 'Le hasard'], bonne: 0, explication: 'Une fuite mémoire atteint la limite à un rythme régulier.' },
    { id: 'vie', q: 'À quoi sert une ligne « en vie » toutes les deux minutes ?', choix: ['À remplir le journal', 'À savoir quand le programme s’est arrêté', 'À tenir compagnie'], bonne: 1, explication: 'La dernière ligne donne l’heure de la panne, à deux minutes près.' },
    { id: 'apres', q: 'Que faire après avoir réparé ?', choix: ['Oublier', 'Ajouter de quoi éviter ou détecter la même panne', 'Changer de langage'], bonne: 1, explication: 'C’est ainsi qu’un projet devient solide.' }
  ]
});
