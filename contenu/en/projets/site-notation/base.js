COURS.registre.chapitre({
  id: 'base', projet: 'site-notation', titre: 'The database',
  resume: 'You’ll know how games, ratings and accounts are linked and protected from mistakes.',
  notions: ['relier-tables', 'evolution-base', 'ecritures-simultanees', 'json'],
  exemples: {
    'relier-tables': { section: 'the-tables-and-their-links', texte: 'a game, its review, and one row per scored question.' },
    'evolution-base': { section: 'a-database-that-updates-itself', texte: 'two columns added at startup, if they are missing.' },
    'ecritures-simultanees': { section: 'opening-the-database', texte: 'visitors read while a reviewer writes.' },
    'json': { section: 'the-tables-and-their-links', texte: 'a list of genres stored in a single cell.' }
  },
  html: String.raw`
<h2>Opening the database</h2>
<p>The whole database fits in one SQLite file, read by a module included with Node.js. When opening it, the site sets two things:</p>
<pre>PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;</pre><ul><li>WAL mode lets visitors read while a reviewer is saving;</li>
<li>SQLite only checks links between tables if you ask for it: the second line asks.</li></ul>
<p>A setting lets you choose another file. That way, you can try something new on a <b>copy</b>, without touching the real data.</p>
<h2>The tables and their links</h2>
<table><tr><th>Table</th><th>Contents</th></tr>
<tr><td><code>games</code></td><td>the games</td></tr>
<tr><td><code>reviews</code></td><td>the reviews, each linked to a game</td></tr>
<tr><td><code>scores</code></td><td>one row per scored question</td></tr>
<tr><td><code>users</code>, <code>sessions</code></td><td>accounts and open logins</td></tr>
<tr><td><code>user_lists</code></td><td>personal lists</td></tr>
<tr><td><code>articles</code>, <code>comments</code></td><td>the texts</td></tr></table>
<p>Constraints prevent the impossible. A review can only have two states, <code>brouillon</code> (draft) and <code>publie</code> (published):</p>
<pre>status TEXT NOT NULL DEFAULT 'brouillon' CHECK (status IN ('brouillon', 'publie'))</pre>
<p>A game’s genres are stored as JSON in a single column: <code>["RPG","Adventure"]</code>. It’s handy for a short list you always read in full. To search inside it often, a separate table would be better.</p>
<h2>A database that updates itself</h2>
<p>When the site started asking for an email address, the accounts table already existed. At startup, the program checks whether the column is there, and only adds it if it’s missing:</p>
<pre>if (!columns.some((c) =&gt; c.name === "email")) {
  db.exec("ALTER TABLE users ADD COLUMN email TEXT");
}</pre>
<p>You can restart a hundred times: the column is only added once. (Excerpt shortened for the course.)</p>
<h2>Two accounts for one mailbox</h2>
<p>A single mailbox can sometimes be written in several ways. So one person could create several accounts. Besides the address, the site now keeps a <b>simplified</b> form used for comparing.</p>
<p>A <b>unique index</b> on this column forbids duplicates. Why in the database, and not only in the code? Two sign-ups can arrive at the same instant. The code would check both before either one is saved. The database refuses the second one.</p>
<h2>One copy a day</h2>
<p>On the first access of the day, the site copies its database with <code>VACUUM INTO</code>, and keeps the last 30 copies. Other copies go elsewhere: that’s the subject of the chapter <a href="#/projet/site-notation/sauvegardes">Backing up and monitoring</a>.</p>`,
  ateliers: [
    { id: 'publies', type: 'sql', titre: 'The rankings', consigne: '<p>Display the <b>title</b> and the <b>rating</b> of the <b>published</b> reviews, from best to worst. The games are made up.</p>', indice: '<code>SELECT games.title, reviews.rating FROM reviews JOIN games ON games.id = reviews.game_id WHERE reviews.status = \'published\' ORDER BY reviews.rating DESC;</code>', base: 'CREATE TABLE games (id INTEGER PRIMARY KEY, title TEXT); CREATE TABLE reviews (id INTEGER PRIMARY KEY, game_id INTEGER REFERENCES games(id), rating INTEGER, status TEXT); INSERT INTO games VALUES (1,\'Lost Island\'),(2,\'Steel Night\'),(3,\'Little Lighthouse\'); INSERT INTO reviews VALUES (1,1,64,\'published\'),(2,2,91,\'draft\'),(3,3,82,\'published\');', depart: 'SELECT * FROM reviews;', solution: 'SELECT games.title, reviews.rating\nFROM reviews\nJOIN games ON games.id = reviews.game_id\nWHERE reviews.status = \'published\'\nORDER BY reviews.rating DESC;', attendu: { resultat: [['Little Lighthouse', 82], ['Lost Island', 64]] } }
  ],
  questions: [
    { id: 'verif', q: 'What does <code>PRAGMA foreign_keys = ON</code> do?', choix: ['It asks SQLite to check links between tables', 'It encrypts the database', 'It removes duplicates'], bonne: 0, explication: 'Without this line, a review could point to a game that doesn’t exist.' },
    { id: 'copie', q: 'Why try something new on a copy of the database?', choix: ['It’s faster', 'The real data is never at risk', 'SQLite requires it'], bonne: 1, explication: 'A mistake then only damages the copy.' },
    { id: 'boite', q: 'Two sign-ups arrive at the same instant with the same mailbox. What prevents the duplicate?', choix: ['The database’s unique index', 'The browser', 'Nothing'], bonne: 0, explication: 'The database accepts the first and refuses the second.' }
  ]
});
