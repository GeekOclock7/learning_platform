COURS.registre.notion({
  id: 'ecritures-simultanees', titre: 'Lire pendant qu’on écrit', synonymes: ['wal', 'vacuum', 'base occupée', 'intégrité', 'connexion à la base'],
  theme: 'donnees', niveau: 'avancé', duree: '9 min', avant: ['transaction', 'index-base'],
  resume: 'Tu sauras comment une base reste lisible pendant une écriture, et comment vérifier qu’elle est saine.',
  html: String.raw`
<p>Un programme enregistre une vente pendant qu’un visiteur consulte la liste. Si l’écriture bloque la lecture, le site paraît figé. Les bases ont des solutions à cela. Voici celle de SQLite.</p>
<h2>Le journal d’abord</h2>
<p>En mode <b>WAL</b> (<i>write-ahead log</i>, « journal écrit d’abord »), les nouveautés vont dans un fichier voisin. Elles sont reversées dans la base de temps en temps.</p>
<div class="analogie"><p>Au bureau, les nouveaux courriers vont dans une corbeille. Chacun peut consulter le classeur pendant ce temps. Le soir, quelqu’un range la corbeille dans le classeur.</p></div>
<p>On peut alors lire et écrire <b>en même temps</b>. Il n’y a toujours qu’une écriture à la fois : la suivante attend son tour. On fixe combien de temps elle patiente avant d’abandonner avec l’erreur <i>database is locked</i>.</p>
<h2>La conséquence pour les copies</h2>
<p>Pendant qu’elle est ouverte, la base tient dans trois fichiers : <code>notes.db</code>, <code>notes.db-wal</code> et <code>notes.db-shm</code>. Copier seulement le premier oublie les dernières écritures.</p>
<h2>Faire le ménage</h2>
<p>Quand on supprime des lignes, le fichier ne rétrécit pas : il garde des trous pour la suite. La commande <code>VACUUM</code> réécrit la base sans les trous. Elle a besoin de place libre, car elle fabrique une copie avant de remplacer l’ancienne.</p>
<h2>Est-elle en bonne santé ?</h2>
<pre>PRAGMA quick_check;</pre>
<p><code>PRAGMA</code> introduit un réglage ou un contrôle propre à SQLite. Si tout va bien, la réponse est <code>ok</code>. Lance ce contrôle après une restauration ou une coupure de courant.</p>`,
  ateliers: [
    { id: 'controle', type: 'sql', titre: 'Un contrôle de santé', consigne: '<p>Demande à SQLite de vérifier cette base. La réponse attendue est <code>ok</code>.</p>', indice: '<code>PRAGMA quick_check;</code>', base: 'CREATE TABLE notes (id INTEGER PRIMARY KEY, texte TEXT); INSERT INTO notes VALUES (1,\'Arroser les plantes\'),(2,\'Appeler Léa\');', depart: '', solution: 'PRAGMA quick_check;', attendu: { resultat: [['ok']] } }
  ],
  pieges: String.raw`<ul><li><b>Copier une base ouverte avec l’explorateur de fichiers.</b> La copie peut être incomplète. Utilise la commande de copie prévue par la base.</li>
<li><b>Garder une transaction ouverte trop longtemps.</b> Toutes les autres écritures attendent derrière.</li></ul>`,
  questions: [
    { id: 'wal', q: 'Que permet le mode WAL ?', choix: ['D’écrire à dix en même temps', 'De lire pendant une écriture', 'De se passer de sauvegarde'], bonne: 1, explication: 'Les écritures restent l’une après l’autre, mais ne bloquent plus les lectures.' },
    { id: 'copie', q: 'Pourquoi copier seulement <code>notes.db</code> est-il risqué ?', choix: ['Les dernières écritures sont peut-être dans <code>notes.db-wal</code>', 'Le fichier est trop gros', 'Il est secret'], bonne: 0, explication: 'La copie serait incomplète.' },
    { id: 'vacuum', q: 'Tu supprimes la moitié des lignes. Le fichier…', choix: ['devient deux fois plus petit', 'est abîmé', 'garde sa taille'], bonne: 2, explication: '<code>VACUUM</code> le réécrit sans les trous.' }
  ],
  retenir: ['Le WAL permet de lire pendant qu’on écrit.', 'Une base ouverte ne se copie pas comme un simple fichier.', '<code>VACUUM</code> enlève les trous, <code>PRAGMA quick_check</code> vérifie la santé.']
});
