COURS.registre.chapitre({
  id: 'sauvegardes', projet: 'pokebot', titre: 'Les sauvegardes',
  resume: 'Tu sauras copier une base sans l’abîmer, et savoir si la sauvegarde a vraiment eu lieu.',
  notions: ['sauvegarde', 'base-de-donnees', 'tache-de-fond', 'disque-montage', 'ecritures-simultanees', 'compression', 'arret-propre'],
  exemples: {
    sauvegarde: { section: 'garder-les-bonnes-dates', texte: '14 jours, 12 semaines et 12 mois : la rotation du projet.' },
    'base-de-donnees': { section: 'pourquoi-un-simple-copier-ne-suffit-pas', texte: 'une base en cours d’utilisation ne se copie pas comme une photo.' },
    'tache-de-fond': { section: 'surveiller-le-silence', texte: 'une alerte si aucune copie n’a réussi depuis 48 heures.' },
    'disque-montage': { section: 'la-cle-est-elle-vraiment-la', texte: 'la ligne qui évite de remplir le mauvais disque.' },
    'ecritures-simultanees': { section: 'le-script-ligne-par-ligne', texte: 'une copie faite pendant que le site écrit.' },
    'compression': { section: 'chaque-matin-a-5-h-30', texte: '200 Mo qui deviennent environ 15 Mo.' },
    'arret-propre': { section: 'le-script-ligne-par-ligne', texte: 'un code de sortie qui annonce l’échec.' }
  },
  html: String.raw`
<h2>Que faut-il sauver ?</h2>
<table><tr><th>Élément</th><th>Copie</th></tr><tr><td>le code</td><td>déjà sur GitHub</td></tr><tr><td>les bibliothèques</td><td>inutile : <code>npm ci</code> les réinstalle</td></tr><tr><td>la base de données</td><td><b>indispensable</b> : des mois de ventes, impossibles à recréer</td></tr><tr><td>les secrets</td><td>à part, jamais avec le reste</td></tr></table>
<h2>Pourquoi un simple copier ne suffit pas</h2>
<p>Pendant que le site tourne, les dernières écritures sont dans un fichier voisin, <code>prices.db-wal</code>. Copier seulement <code>prices.db</code> donne une base incomplète, parfois abîmée. Le pire : on ne s’en aperçoit qu’en voulant la restaurer.</p>
<p>SQLite a une commande faite pour cela :</p>
<pre>VACUUM INTO 'copie.db'</pre>
<p>Elle écrit une copie complète et cohérente, même si le site est en train d’écrire. En prime, la copie est plus petite, car les espaces vides ont disparu.</p>
<h2>Le script, ligne par ligne</h2>
<pre>const db = new sqlite3.Database(path.join(__dirname, '..', 'prices.db'));
db.configure('busyTimeout', 30000);
db.run('VACUUM INTO ?', [out], err =&gt; {
  if (err) { console.error(err.message); process.exit(1); }
  db.close();
});</pre><ol><li>Ouvrir la base.</li><li>Si elle est occupée, attendre jusqu’à 30 secondes.</li><li>Écrire la copie dans le fichier <code>out</code>.</li><li>En cas d’erreur, l’afficher et sortir avec le code 1 : celui qui a lancé le script sait alors que la copie a échoué.</li></ol>
<h2>Chaque matin à 5 h 30</h2>
<ol><li>Vérifier que la destination est bien branchée.</li><li>Faire la copie avec <code>VACUUM INTO</code>.</li><li>La compresser : 200 Mo deviennent environ 15 Mo.</li><li>Supprimer les copies trop anciennes.</li><li>Noter le résultat.</li></ol>
<p>La première étape cache un piège. Sous Linux, une clé USB apparaît dans un dossier. Si elle est débranchée, le dossier existe toujours, mais vide, <b>sur le disque de la machine</b>. Le script aurait alors rempli ce disque en croyant écrire sur la clé. Il contrôle donc que la clé est vraiment là.</p>
<h2>La clé est-elle vraiment là ?</h2>
<p>Linux tient une liste des disques montés. Le script la lit, et cherche le dossier de la clé :</p><pre>fs.readFileSync('/proc/self/mounts', 'utf8').split('\n')
  .some(ligne =&gt; ligne.split(' ')[1] === dossierDeLaCle);</pre><p>La clé est montée au moment de s’en servir, puis démontée après deux minutes. En cas de coupure de courant, il y a donc très peu de chances qu’elle soit en train d’écrire. Sur le PC, la destination est un dossier du disque de Windows, toujours présent.</p>
<h2>Garder les bonnes dates</h2>
<pre>const KEEP = { days: 14, weeks: 12, months: 12 };</pre>
<p>Toutes les copies des 14 derniers jours, puis une par semaine pendant 12 semaines, puis une par mois pendant 12 mois. Moins de 40 copies suffisent pour revenir à hier ou à il y a six mois.</p>
<h2>Surveiller le silence</h2>
<p>Une sauvegarde qui échoue ne fait pas de bruit. Le script regarde donc la date de la dernière copie réussie. Après 48 heures sans copie, un message part sur Discord.</p>
<h2>Une copie ailleurs</h2>
<p>Au début, les copies étaient sur la même carte mémoire que la base. Si la carte mourait, tout disparaissait. Elles sont ensuite parties sur une clé USB, puis aussi sur un autre ordinateur, qui vient les chercher par SSH.</p><p>Les secrets ne sont pas dans ces copies. Il faut les garder à part : sans eux, le site restauré ne pourrait pas se connecter à ses services.</p>
<h2>Restaurer</h2>
<ol><li>Arrêter le site : on ne remplace pas une base ouverte.</li><li>Mettre la copie à la place de <code>prices.db</code>.</li><li>Supprimer les anciens fichiers <code>-wal</code> et <code>-shm</code>, qui appartiennent à l’ancienne base.</li><li>Redémarrer, puis vérifier.</li></ol>
<h2>Les commandes de la restauration</h2>
<pre>sudo systemctl stop pokebot
gunzip -c copie/prices.db.gz &gt; prices.db
rm -f prices.db-wal prices.db-shm
sudo systemctl start pokebot</pre><p><code>gunzip -c</code> décompresse et envoie le résultat dans le tube ou, ici, dans le fichier. Attention au signe <code>&gt;</code> : il remplace la base actuelle. On vérifie donc la date de la copie <b>avant</b>.</p><p>Enfin, le contrôle d’intégrité dit si la base est saine, et affiche la date de la dernière vente. Une sauvegarde jamais restaurée n’est qu’un espoir : essaie-la un jour où tout va bien.</p>`,
  ateliers: [{ id: 'restaurer', type: 'terminal', systeme: 'linux', titre: 'Restaurer la base', consigne: '<p>La base <code>prices.db</code> est abîmée. Arrête le service <code>bot</code>, remets la copie <code>sauvegardes/prices.db</code> à sa place, supprime <code>prices.db-wal</code>, puis redémarre le service.</p>',
    indice: '<code>sudo systemctl stop bot</code>, <code>cp sauvegardes/prices.db prices.db</code>, <code>rm prices.db-wal</code>, <code>sudo systemctl start bot</code>.',
    fichiers: { 'prices.db': '##abîmée##\n', 'prices.db-wal': 'reste de l’ancienne base\n', 'sauvegardes/prices.db': 'ventes : 1250\n' }, machine: { services: { bot: { etat: 'active', port: 3333, reponse: 'PokéBot', journal: ['Service démarré', 'Erreur : base abîmée'] } } },
    solution: ['sudo systemctl stop bot', 'cp sauvegardes/prices.db prices.db', 'rm prices.db-wal', 'sudo systemctl start bot'], attendu: [{ contient: ['prices.db', 'ventes : 1250'] }, { absent: 'prices.db-wal' }, { existe: 'sauvegardes/prices.db' }, { service: ['bot', 'active'] }], bravo: 'Tu as gardé la copie d’origine : en cas d’erreur, tu peux recommencer.' }],
  questions: [
    { id: 'copier', q: 'Pourquoi ne pas copier <code>prices.db</code> pendant que le site tourne ?', choix: ['La copie peut être incomplète', 'Le fichier est trop petit', 'C’est trop rapide'], bonne: 0, explication: 'Les dernières écritures sont dans un autre fichier.' },
    { id: 'cle', q: 'Pourquoi vérifier que la clé USB est branchée ?', choix: ['Pour ne pas écrire sur le disque de la machine sans le savoir', 'Pour la recharger', 'Pour l’afficher'], bonne: 0, explication: 'Le dossier existe même sans la clé.' },
    { id: 'alerte', q: 'Quelle est la sauvegarde la plus dangereuse ?', choix: ['Celle qui échoue avec un message', 'Celle qui échoue sans que personne le sache', 'Celle qui est lente'], bonne: 1, explication: 'On se croit protégé jusqu’au jour où on en a besoin.' },
    { id: 'wal', q: 'Pourquoi supprimer le fichier <code>-wal</code> pendant une restauration ?', choix: ['Pour gagner de la place', 'Il appartient à l’ancienne base', 'Il est secret'], bonne: 1, explication: 'SQLite essaierait d’y lire des écritures qui ne concernent pas la copie.' },
    { id: 'essai', q: 'Une sauvegarde doit être essayée avant d’en avoir besoin.', vf: true, explication: 'Sinon, tu découvres le problème le pire jour possible.' }
  ]
});
