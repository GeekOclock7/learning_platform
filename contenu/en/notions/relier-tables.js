COURS.registre.notion({
  id: 'relier-tables', titre: 'Linking several tables', synonymes: ['join', 'foreign key', 'group by', 'constraint', 'relationship'],
  theme: 'donnees', niveau: 'intermédiaire', duree: '10 min', avant: ['sql-trier', 'sql-modifier'],
  resume: 'You’ll be able to bring together information from two tables and prevent inconsistent data.',
  html: String.raw`
<p>A store records its orders. If every row repeats the customer’s name and address, a change of address means fixing it everywhere. So customers go in one table and orders in another. Each order only keeps the customer’s <b>number</b>.</p>
<pre>CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER REFERENCES customers(id),
  amount INTEGER CHECK (amount &gt;= 0)
);</pre>
<p><code>customer_id</code> is a <b>foreign key</b>: it holds the primary key of another table.</p>
<div class="analogie"><p>On a loan slip, the library writes your card number. Your address is in another file, only once.</p></div>
<h2>Bringing two tables together</h2>
<pre>SELECT customers.name, orders.amount
FROM orders
JOIN customers ON customers.id = orders.customer_id;</pre>
<p><code>JOIN</code> matches rows up, and <code>ON</code> says how they correspond. An order without a known customer doesn’t appear.</p>
<h2>One result per group</h2>
<p><code>GROUP BY</code> gathers similar rows before calculating:</p>
<pre>SELECT customers.name, SUM(orders.amount)
FROM orders JOIN customers ON customers.id = orders.customer_id
GROUP BY customers.id;</pre>
<h2>Refusing impossible data</h2>
<p>A <b>constraint</b> is a rule the database enforces. <code>CHECK (amount &gt;= 0)</code> refuses a negative amount. <code>ON DELETE CASCADE</code>, added to a foreign key, also deletes the linked rows: erasing a customer erases their orders.</p>
<p>SQLite only checks foreign keys if you ask for it on each connection, with <code>PRAGMA foreign_keys = ON</code>.</p>`,
  ateliers: [
    { id: 'reunir', type: 'sql', titre: 'Books and their authors', consigne: '<p>Display the <b>title</b> of each book and the <b>name</b> of its author, sorted by title.</p>', indice: '<code>SELECT books.title, authors.name FROM books JOIN authors ON authors.id = books.author_id ORDER BY books.title;</code>', base: 'CREATE TABLE authors (id INTEGER PRIMARY KEY, name TEXT); CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, author_id INTEGER REFERENCES authors(id)); INSERT INTO authors VALUES (1,\'Emma\'),(2,\'Noah\'); INSERT INTO books VALUES (1,\'The Lighthouse\',2),(2,\'The Hill\',1),(3,\'Clear Night\',2);', depart: 'SELECT title FROM books;', solution: 'SELECT books.title, authors.name\nFROM books\nJOIN authors ON authors.id = books.author_id\nORDER BY books.title;', attendu: { resultat: [['Clear Night', 'Noah'], ['The Hill', 'Emma'], ['The Lighthouse', 'Noah']] } },
    { id: 'grouper', type: 'sql', titre: 'How many books each?', consigne: '<p>Display the <b>name</b> of each author and their <b>number of books</b>, sorted by name.</p>', indice: '<code>COUNT(*)</code> counts the rows in the group, and <code>GROUP BY authors.id</code> makes one group per author.', base: 'CREATE TABLE authors (id INTEGER PRIMARY KEY, name TEXT); CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, author_id INTEGER REFERENCES authors(id)); INSERT INTO authors VALUES (1,\'Emma\'),(2,\'Noah\'); INSERT INTO books VALUES (1,\'The Lighthouse\',2),(2,\'The Hill\',1),(3,\'Clear Night\',2);', depart: 'SELECT authors.name\nFROM books JOIN authors ON authors.id = books.author_id;', solution: 'SELECT authors.name, COUNT(*)\nFROM books JOIN authors ON authors.id = books.author_id\nGROUP BY authors.id\nORDER BY authors.name;', attendu: { resultat: [['Emma', 1], ['Noah', 2]] } }
  ],
  pieges: String.raw`<ul><li><b>Forgetting <code>ON</code>.</b> Every row is paired with all the others: 100 customers and 100 orders give 10,000 rows.</li>
<li><b>Using <code>CASCADE</code> without thinking.</b> A single deletion can trigger thousands.</li></ul>`,
  questions: [
    { id: 'pourquoi', q: 'Why keep customers in a separate table?', choix: ['To have more files', 'To fix an address in a single place', 'Because SQL requires it'], bonne: 1, explication: 'Each piece of information is written only once.' },
    { id: 'join', q: 'What does <code>JOIN … ON</code> do?', choix: ['It matches up the rows that correspond', 'It removes duplicates', 'It sorts the rows'], bonne: 0, explication: '<code>ON</code> gives the matching rule.' },
    { id: 'cascade', q: 'With <code>ON DELETE CASCADE</code>, what happens if you delete a customer?', choix: ['Nothing', 'The database stops', 'Their orders are deleted too'], bonne: 2, explication: 'Linked rows follow the main row.' }
  ],
  retenir: ['A foreign key points to a row in another table.', '<code>JOIN</code> brings together, <code>GROUP BY</code> calculates per group.', 'A constraint makes the database refuse impossible data.']
});
