COURS.registre.chapitre({
  id: 'base', projet: 'pokebot', titre: 'The database',
  resume: 'You’ll know where PokéBot keeps its sales, and how it finds them among hundreds of thousands of rows.',
  notions: ['base-de-donnees', 'sql-lire', 'sql-modifier', 'transaction', 'index-base'],
  exemples: {
    'base-de-donnees': { section: 'one-file', texte: 'the whole memory of the site fits in a single SQLite file.' },
    'sql-lire': { section: 'reading-recent-sales', texte: 'the real query that loads the sales of the last 200 days.' },
    'sql-modifier': { section: 'preventing-duplicates', texte: 'the sales table refuses to record the same link twice.' },
    transaction: { section: 'all-or-nothing', texte: '20,000 prices rewritten with no risk of being left half-done.' },
    'index-base': { section: 'finding-things-fast', texte: 'an index that contains only the useful listings.' }
  },
  html: String.raw`
<h2>One file</h2>
<p>PokéBot uses SQLite. All of its memory is in the file <code>prices.db</code>, about 200 MB. For a personal site on a small machine, that’s ideal: no extra program to run.</p>
<p>Its main tables:</p>
<table><tr><th>Table</th><th>Contents</th></tr><tr><td><code>sold_items</code></td><td>the sales: price, date, title, condition</td></tr><tr><td><code>tracked_listings</code></td><td>the listings being followed, to know whether they sell</td></tr><tr><td><code>card_cotes</code></td><td>the market values already calculated, one row per card (<i>cote</i> is the French word for market value)</td></tr><tr><td><code>stock_items</code></td><td>the cards to resell</td></tr></table>
<h2>Reading recent sales</h2>
<p>Here is a query from the project, shortened:</p>
<pre>SELECT card_name, card_number, title, price, sold_date
FROM sold_items
WHERE created_at &gt; datetime('now', '-200 days')
  AND (excluded IS NULL OR excluded = 0)</pre>
<p>It asks for the sales recorded less than 200 days ago, except those that were set aside by hand. A set-aside sale isn’t deleted: the <code>excluded</code> column becomes 1. So you can change your mind.</p>
<h2>Preventing duplicates</h2>
<p>The same sale can be found twice. The table forbids it:</p>
<pre>CREATE TABLE IF NOT EXISTS sold_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  card_name TEXT NOT NULL,
  price REAL NOT NULL,
  …
  UNIQUE(link)
)</pre>
<p><code>UNIQUE(link)</code> refuses two rows with the same link. To add a sale, the code uses <code>INSERT OR IGNORE</code>: if it’s already there, nothing happens, with no error. <code>IF NOT EXISTS</code> creates the table only at the first startup.</p>
<h2>All or nothing</h2>
<p>Every night, PokéBot recalculates the market value of about 20,000 cards. It writes them in groups, inside transactions. If the machine stops in the middle of a group, none of its cards is left half-modified. It’s also much faster: the disk works once per group, instead of once per card.</p>
<h2>Finding things fast</h2>
<p>The listings table has hundreds of thousands of rows. Finding the next Vinted listing to check used to mean reading all of them. An index solved the problem:</p>
<pre>CREATE INDEX IF NOT EXISTS idx_tl_vinted_check
  ON tracked_listings (checked_at)
  WHERE source = 'vinted' AND status = 'active'</pre>
<p>The <code>WHERE</code> makes it a <b>partial</b> index: it contains only the Vinted listings that are still online, so it stays small.</p>
<h2>Reading while writing</h2>
<p>The background tasks write constantly, but the site has to stay readable. SQLite has a mode for this called <b>WAL</b>: new changes go first into a neighboring file, then are merged back into the database. You can then read and write at the same time. The catch: copying only <code>prices.db</code> gives an incomplete copy. The chapter <a href="#/projet/pokebot/sauvegardes">Backups</a> shows the right method.</p>`,
  ateliers: [{ id: 'ventes', type: 'sql', titre: 'Search like PokéBot', consigne: '<p>Display the <b>title</b> and the <b>price</b> of the <code>Pikachu</code> sales that are not set aside (<code>excluded</code> is 0), from the <b>most recent</b> to the oldest. The data is made up.</p>',
    indice: 'Two conditions joined by <code>AND</code>, then <code>ORDER BY sold_date DESC</code>.',
    base: "CREATE TABLE sold_items (id INTEGER PRIMARY KEY, card_name TEXT, title TEXT, price REAL, sold_date TEXT, excluded INTEGER DEFAULT 0); INSERT INTO sold_items VALUES (1,'Pikachu','Pikachu 25 FR',12,'2026-11-02',0),(2,'Pikachu','Lot of 10 cards',40,'2026-11-20',1),(3,'Charizard','Charizard 4/102',245,'2026-11-21',0),(4,'Pikachu','Brand new Pikachu',14,'2026-12-01',0);",
    depart: "SELECT * FROM sold_items WHERE card_name = 'Pikachu';", solution: "SELECT title, price FROM sold_items\nWHERE card_name = 'Pikachu' AND excluded = 0\nORDER BY sold_date DESC;", attendu: { resultat: [['Brand new Pikachu', 14], ['Pikachu 25 FR', 12]] } }],
  questions: [
    { id: 'ecarter', q: 'Why mark a sale <code>excluded = 1</code> instead of deleting it?', choix: ['So you can put it back', 'To save space', 'SQLite can’t delete'], bonne: 0, explication: 'The decision stays reversible, and you keep a trace.' },
    { id: 'lien', q: 'What does <code>INSERT OR IGNORE</code> do if the link already exists?', choix: ['It replaces the sale', 'Nothing', 'It stops the site'], bonne: 1, explication: 'The row is ignored, with no error.' },
    { id: 'partiel', q: 'What is the advantage of a partial index?', choix: ['It’s smaller, because it only contains the useful rows', 'It fixes mistakes', 'It replaces the table'], bonne: 0, explication: 'Finished listings aren’t in it: you never search for them here.' }
  ]
});
