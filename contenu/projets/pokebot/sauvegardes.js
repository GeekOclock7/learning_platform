COURS.registre.chapitre({
  id: 'sauvegardes', projet: 'pokebot', titre: 'Les sauvegardes',
  resume: 'Tu sauras copier une base sans l’abîmer, et savoir si la sauvegarde a vraiment eu lieu.',
  notions: ['sauvegarde', 'base-de-donnees', 'tache-de-fond'],
  exemples: {
    sauvegarde: { section: 'garder-les-bonnes-dates', texte: '14 jours, 12 semaines et 12 mois : la rotation du projet.' },
    'base-de-donnees': { section: 'pourquoi-un-simple-copier-ne-suffit-pas', texte: 'une base en cours d’utilisation ne se copie pas comme une photo.' },
    'tache-de-fond': { section: 'surveiller-le-silence', texte: 'une alerte si aucune copie n’a réussi depuis 48 heures.' }
  },
  html: String.raw`
<h2>Que faut-il sauver ?</h2>
<table><tr><th>Élément</th><th>Copie</th></tr><tr><td>le code</td><td>déjà sur GitHub</td></tr><tr><td>les bibliothèques</td><td>inutile : <code>npm ci</code> les réinstalle</td></tr><tr><td>la base de données</td><td><b>indispensable</b> : des mois de ventes, impossibles à recréer</td></tr><tr><td>les secrets</td><td>à part, jamais avec le reste</td></tr></table>
<h2>Pourquoi un simple copier ne suffit pas</h2>
<p>Pendant que le site tourne, les dernières écritures sont dans un fichier voisin, <code>prices.db-wal</code>. Copier seulement <code>prices.db</code> donne une base incomplète, parfois abîmée. Le pire : on ne s’en aperçoit qu’en voulant la restaurer.</p>
<p>SQLite a une commande faite pour cela :</p>
<pre>VACUUM INTO 'copie.db'</pre>
<p>Elle écrit une copie complète et cohérente, même si le site est en train d’écrire. En prime, la copie est plus petite, car les espaces vides ont disparu.</p>
<h2>Chaque matin à 5 h 30</h2>
<ol><li>Vérifier que la destination est bien branchée.</li><li>Faire la copie avec <code>VACUUM INTO</code>.</li><li>La compresser : 200 Mo deviennent environ 15 Mo.</li><li>Supprimer les copies trop anciennes.</li><li>Noter le résultat.</li></ol>
<p>La première étape cache un piège. Sous Linux, une clé USB apparaît dans un dossier. Si elle est débranchée, le dossier existe toujours, mais vide, <b>sur le disque de la machine</b>. Le script aurait alors rempli ce disque en croyant écrire sur la clé. Il contrôle donc que la clé est vraiment là.</p>
<h2>Garder les bonnes dates</h2>
<pre>const KEEP = { days: 14, weeks: 12, months: 12 };</pre>
<p>Toutes les copies des 14 derniers jours, puis une par semaine pendant 12 semaines, puis une par mois pendant 12 mois. Moins de 40 copies suffisent pour revenir à hier ou à il y a six mois.</p>
<h2>Surveiller le silence</h2>
<p>Une sauvegarde qui échoue ne fait pas de bruit. Le script regarde donc la date de la dernière copie réussie. Après 48 heures sans copie, un message part sur Discord.</p>
<h2>Restaurer</h2>
<ol><li>Arrêter le site : on ne remplace pas une base ouverte.</li><li>Mettre la copie à la place de <code>prices.db</code>.</li><li>Supprimer les anciens fichiers <code>-wal</code> et <code>-shm</code>, qui appartiennent à l’ancienne base.</li><li>Redémarrer, puis vérifier.</li></ol>`,
  ateliers: [{ id: 'restaurer', type: 'terminal', systeme: 'linux', titre: 'Restaurer la base', consigne: '<p>La base <code>prices.db</code> est abîmée. Arrête le service <code>bot</code>, remets la copie <code>sauvegardes/prices.db</code> à sa place, supprime <code>prices.db-wal</code>, puis redémarre le service.</p>',
    indice: '<code>sudo systemctl stop bot</code>, <code>cp sauvegardes/prices.db prices.db</code>, <code>rm prices.db-wal</code>, <code>sudo systemctl start bot</code>.',
    fichiers: { 'prices.db': '##abîmée##\n', 'prices.db-wal': 'reste de l’ancienne base\n', 'sauvegardes/prices.db': 'ventes : 1250\n' }, machine: { services: { bot: { etat: 'active', port: 3333, reponse: 'PokéBot', journal: ['Service démarré', 'Erreur : base abîmée'] } } },
    solution: ['sudo systemctl stop bot', 'cp sauvegardes/prices.db prices.db', 'rm prices.db-wal', 'sudo systemctl start bot'], attendu: [{ contient: ['prices.db', 'ventes : 1250'] }, { absent: 'prices.db-wal' }, { existe: 'sauvegardes/prices.db' }, { service: ['bot', 'active'] }], bravo: 'Tu as gardé la copie d’origine : en cas d’erreur, tu peux recommencer.' }],
  questions: [
    { id: 'copier', q: 'Pourquoi ne pas copier <code>prices.db</code> pendant que le site tourne ?', choix: ['La copie peut être incomplète', 'Le fichier est trop petit', 'C’est trop rapide'], bonne: 0, explication: 'Les dernières écritures sont dans un autre fichier.' },
    { id: 'cle', q: 'Pourquoi vérifier que la clé USB est branchée ?', choix: ['Pour ne pas écrire sur le disque de la machine sans le savoir', 'Pour la recharger', 'Pour l’afficher'], bonne: 0, explication: 'Le dossier existe même sans la clé.' },
    { id: 'alerte', q: 'Quelle est la sauvegarde la plus dangereuse ?', choix: ['Celle qui échoue avec un message', 'Celle qui échoue sans que personne le sache', 'Celle qui est lente'], bonne: 1, explication: 'On se croit protégé jusqu’au jour où on en a besoin.' }
  ]
});
