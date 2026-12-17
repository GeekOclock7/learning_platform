COURS.registre.notion({
  id: 'index-base', titre: 'Indexes', synonymes: ['index'],
  theme: 'donnees', niveau: 'intermédiaire', duree: '6 min', avant: ['sql-lire'],
  resume: 'You’ll know why a search can be slow, and how an index speeds it up.',
  html: String.raw`
<p>To find the customers in Boston among a million, the database has to read all the rows, one by one. An <b>index</b> saves it that work.</p>
<div class="analogie"><p>At the back of a cookbook, the index says “Tomato: pages 12, 47, 90”. You go straight to the right pages instead of flipping through the whole book.</p></div>
<pre>CREATE INDEX idx_city ON customers (city);</pre>
<p>This line creates a sorted list of the cities, which leads to the right customers. The database then uses it on its own: your query doesn’t change.</p>
<h2>Why not put them everywhere?</h2>
<p>An index takes up space, and the database has to update it with every addition or change. So you create them for columns often used in <code>WHERE</code> or <code>ORDER BY</code>, in tables that have many rows.</p>`,
  ateliers: [{ id: 'plan', type: 'sql', titre: 'See the database choose the index', consigne: '<p><code>EXPLAIN QUERY PLAN</code> shows how the database intends to proceed. Run it first: <code>SCAN</code> means “I read the whole table”. Then add, <b>on the first line</b>, the creation of an index named <code>idx_city</code> on the <code>city</code> column.</p>',
    indice: 'The first line must be: <code>CREATE INDEX idx_city ON customers (city);</code>',
    base: "CREATE TABLE customers (name TEXT, city TEXT); INSERT INTO customers VALUES ('Emma','Boston'),('Noah','Denver'),('Zoe','Boston');",
    depart: "EXPLAIN QUERY PLAN SELECT * FROM customers WHERE city = 'Boston';", solution: "CREATE INDEX idx_city ON customers (city);\nEXPLAIN QUERY PLAN SELECT * FROM customers WHERE city = 'Boston';",
    attendu: { etat: [{ requete: "SELECT COUNT(*) FROM sqlite_master WHERE type = 'index' AND name = 'idx_city' AND tbl_name = 'customers'", vaut: [[1]], message: 'The index “idx_city” doesn’t exist yet.' }] }, bravo: 'SEARCH replaced SCAN: the database goes straight to the right rows.' }],
  pieges: String.raw`<ul><li><b>Adding an index “just in case”.</b> If it isn’t used, it slows down writes for nothing.</li>
<li><b>Blaming the index too quickly.</b> On a small table, reading all the rows is already very fast.</li></ul>`,
  questions: [
    { id: 'but', q: 'What is an index for?', choix: ['To find rows faster', 'To forbid mistakes', 'To back up the table'], bonne: 0, explication: 'It’s a sorted list that leads straight to the right rows.' },
    { id: 'cout', q: 'An index has only advantages.', vf: false, explication: 'It takes up space and slows down every addition or change a little.' },
    { id: 'ou', q: 'On which column would an index be the most useful?', choix: ['A column never used in searches', 'A column often used in <code>WHERE</code>', 'Any column'], bonne: 1, explication: 'The index helps when you search or sort with that column.' }
  ],
  retenir: ['An index saves reading the whole table.', 'The database uses it on its own.', 'You only create them for frequent searches.']
});
