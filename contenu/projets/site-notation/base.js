COURS.registre.chapitre({
  id: 'base', projet: 'site-notation', titre: 'La base de données',
  resume: 'Tu sauras comment les jeux, les notes et les comptes sont reliés et protégés des erreurs.',
  notions: ['relier-tables', 'evolution-base', 'ecritures-simultanees', 'json'],
  exemples: {
    'relier-tables': { section: 'les-tables-et-leurs-liens', texte: 'un jeu, son test, et une ligne par question notée.' },
    'evolution-base': { section: 'une-base-qui-se-met-a-jour-seule', texte: 'deux colonnes ajoutées au démarrage, si elles manquent.' },
    'ecritures-simultanees': { section: 'ouvrir-la-base', texte: 'les visiteurs lisent pendant qu’un testeur écrit.' },
    'json': { section: 'les-tables-et-leurs-liens', texte: 'une liste de genres rangée dans une seule case.' }
  },
  html: String.raw`
<h2>Ouvrir la base</h2>
<p>Toute la base tient dans un fichier SQLite, lu par un module fourni avec Node.js. À l’ouverture, le site règle deux choses :</p>
<pre>PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;</pre><ul><li>le mode WAL laisse les visiteurs lire pendant qu’un testeur enregistre ;</li>
<li>SQLite ne vérifie les liens entre tables que si on le demande : la deuxième ligne le demande.</li></ul>
<p>Un réglage permet de choisir un autre fichier. On peut ainsi essayer une nouveauté sur une <b>copie</b>, sans toucher aux vraies données.</p>
<h2>Les tables et leurs liens</h2>
<table><tr><th>Table</th><th>Contenu</th></tr>
<tr><td><code>games</code></td><td>les jeux</td></tr>
<tr><td><code>reviews</code></td><td>les tests, chacun relié à un jeu</td></tr>
<tr><td><code>scores</code></td><td>une ligne par question notée</td></tr>
<tr><td><code>users</code>, <code>sessions</code></td><td>les comptes et les connexions ouvertes</td></tr>
<tr><td><code>user_lists</code></td><td>les listes personnelles</td></tr>
<tr><td><code>articles</code>, <code>comments</code></td><td>les textes</td></tr></table>
<p>Des contraintes empêchent l’impossible. Un test ne peut avoir que deux états :</p>
<pre>status TEXT NOT NULL DEFAULT 'brouillon' CHECK (status IN ('brouillon', 'publie'))</pre>
<p>Les genres d’un jeu sont rangés en JSON dans une seule colonne : <code>["RPG","Aventure"]</code>. C’est pratique pour une petite liste qu’on lit toujours en entier. Pour chercher souvent dedans, une table à part serait meilleure.</p>
<h2>Une base qui se met à jour seule</h2>
<p>Quand le site a demandé une adresse e-mail, la table des comptes existait déjà. Au démarrage, le programme regarde si la colonne est là, et l’ajoute seulement si elle manque :</p>
<pre>if (!colonnes.some((c) =&gt; c.name === "email")) {
  db.exec("ALTER TABLE users ADD COLUMN email TEXT");
}</pre>
<p>On peut redémarrer cent fois : la colonne n’est ajoutée qu’une fois. (Extrait raccourci pour le cours.)</p>
<h2>Deux comptes pour une même boîte</h2>
<p>Une même boîte e-mail peut parfois avoir plusieurs écritures. Une personne pouvait donc créer plusieurs comptes. Le site garde maintenant, en plus de l’adresse, une forme <b>simplifiée</b> qui sert à comparer.</p>
<p>Un <b>index unique</b> sur cette colonne interdit les doublons. Pourquoi dans la base, et pas seulement dans le code ? Deux inscriptions peuvent arriver au même instant. Le code les vérifierait toutes les deux avant que l’une soit enregistrée. La base, elle, refuse la seconde.</p>
<h2>Une copie par jour</h2>
<p>Au premier accès de la journée, le site copie sa base avec <code>VACUUM INTO</code>, et garde les 30 dernières copies. D’autres copies partent ailleurs : c’est le sujet du chapitre <a href="#/projet/site-notation/sauvegardes">Sauvegarder et surveiller</a>.</p>`,
  ateliers: [
    { id: 'publies', type: 'sql', titre: 'Le classement', consigne: '<p>Affiche le <b>titre</b> et la <b>note</b> des tests <b>publiés</b>, du mieux noté au moins bien noté. Les jeux sont inventés.</p>', indice: '<code>SELECT games.titre, reviews.note FROM reviews JOIN games ON games.id = reviews.game_id WHERE reviews.status = \'publie\' ORDER BY reviews.note DESC;</code>', base: 'CREATE TABLE games (id INTEGER PRIMARY KEY, titre TEXT); CREATE TABLE reviews (id INTEGER PRIMARY KEY, game_id INTEGER REFERENCES games(id), note INTEGER, status TEXT); INSERT INTO games VALUES (1,\'Île perdue\'),(2,\'Nuit d’acier\'),(3,\'Petit Phare\'); INSERT INTO reviews VALUES (1,1,64,\'publie\'),(2,2,91,\'brouillon\'),(3,3,82,\'publie\');', depart: 'SELECT * FROM reviews;', solution: 'SELECT games.titre, reviews.note\nFROM reviews\nJOIN games ON games.id = reviews.game_id\nWHERE reviews.status = \'publie\'\nORDER BY reviews.note DESC;', attendu: { resultat: [['Petit Phare', 82], ['Île perdue', 64]] } }
  ],
  questions: [
    { id: 'verif', q: 'Que fait <code>PRAGMA foreign_keys = ON</code> ?', choix: ['Il demande à SQLite de vérifier les liens entre tables', 'Il chiffre la base', 'Il supprime les doublons'], bonne: 0, explication: 'Sans cette ligne, un test pourrait pointer vers un jeu qui n’existe pas.' },
    { id: 'copie', q: 'Pourquoi essayer une nouveauté sur une copie de la base ?', choix: ['C’est plus rapide', 'Les vraies données ne risquent rien', 'SQLite l’exige'], bonne: 1, explication: 'Une erreur n’abîme alors que la copie.' },
    { id: 'boite', q: 'Deux inscriptions arrivent au même instant avec la même boîte. Qui empêche le doublon ?', choix: ['L’index unique de la base', 'Le navigateur', 'Personne'], bonne: 0, explication: 'La base accepte la première et refuse la seconde.' }
  ]
});
