COURS.registre.notion({
  id: 'sql-lire', titre: 'Reading data with SQL', synonymes: ['sql', 'select', 'where'],
  theme: 'donnees', niveau: 'débutant', duree: '10 min', avant: ['base-de-donnees', 'condition'],
  resume: 'You’ll be able to ask a database for exactly the information you need.',
  html: String.raw`
<p><b>SQL</b> is a language made for querying a database. A request is called a <b>query</b>. It reads almost like a sentence:</p>
<pre>SELECT title, pages
FROM books
WHERE pages &lt; 200;</pre>
<ul><li><code>SELECT</code>: show these columns;</li><li><code>FROM</code>: from this table;</li><li><code>WHERE</code>: only the rows where this condition is true.</li></ul>
<p>So: “show the title and the number of pages of the books with fewer than 200 pages”.</p>
<div class="analogie"><p>At the market: “Give me <i>the name and the price</i> (SELECT) <i>of the fruits</i> (FROM) <i>that cost less than 3 dollars</i> (WHERE).”</p></div>
<h2>Conditions</h2>
<table><tr><th>You write</th><th>You get</th></tr>
<tr><td><code>price &lt;= 10</code></td><td>10 or less</td></tr><tr><td><code>author = 'Zola'</code></td><td>exactly Zola</td></tr>
<tr><td><code>title LIKE '%Prince%'</code></td><td>the titles that contain “Prince”; <code>%</code> stands for any text</td></tr><tr><td><code>date IS NULL</code></td><td>the rows where the date is empty</td></tr></table>
<p>You combine them with <code>AND</code> and <code>OR</code>. Text goes between <b>single quotes</b>. In SQL, a single <code>=</code> sign is used to compare.</p>
<p><code>SELECT *</code> means “all the columns”. It’s handy for discovering a table.</p>`,
  ateliers: [
    { id: 'colonnes', type: 'sql', titre: 'Choose and filter', consigne: '<p>Display the <b>name</b> and the <b>price</b> of the games that cost <b>20 dollars or less</b>.</p>',
      indice: 'Start with <code>SELECT name, price FROM games</code>, then add <code>WHERE</code> and your condition.',
      base: "CREATE TABLE games (id INTEGER PRIMARY KEY, name TEXT, price REAL, players INTEGER); INSERT INTO games VALUES (1,'Chess',20,2),(2,'Werewolf',12.5,18),(3,'Castles',35,4),(4,'Checkers',9,2);",
      depart: 'SELECT * FROM games;', solution: 'SELECT name, price FROM games WHERE price <= 20;', attendu: { resultat: [['Chess', 20], ['Werewolf', 12.5], ['Checkers', 9]] } },
    { id: 'deux', type: 'sql', titre: 'Two conditions at once', consigne: '<p>Display only the <b>name</b> of the games for <b>2 players</b> that cost <b>less than 15 dollars</b>.</p>',
      indice: 'Join the two conditions with <code>AND</code>: <code>WHERE players = 2 AND …</code>',
      base: "CREATE TABLE games (id INTEGER PRIMARY KEY, name TEXT, price REAL, players INTEGER); INSERT INTO games VALUES (1,'Chess',20,2),(2,'Werewolf',12.5,18),(3,'Castles',35,4),(4,'Checkers',9,2);",
      depart: 'SELECT name FROM games WHERE players = 2;', solution: 'SELECT name FROM games WHERE players = 2 AND price < 15;', attendu: { resultat: [['Checkers']] } }
  ],
  pieges: String.raw`<ul><li><b>Forgetting the quotes.</b> <code>author = Zola</code> makes the database look for a column named Zola.</li>
<li><b><code>= NULL</code> never finds anything.</b> For an empty cell, you write <code>IS NULL</code>.</li></ul>`,
  questions: [
    { id: 'where', q: 'Which word is used to choose the rows?', choix: ['<code>SELECT</code>', '<code>FROM</code>', '<code>WHERE</code>'], bonne: 2, explication: '<code>SELECT</code> chooses the columns, <code>WHERE</code> chooses the rows.' },
    { id: 'lire', q: 'What does <code>SELECT name FROM customers WHERE city = \'Boston\'</code> do?', choix: ['Displays the name of the customers in Boston', 'Moves the customers to Boston', 'Displays all the cities'], bonne: 0, explication: 'A <code>SELECT</code> query only reads: it changes nothing.' },
    { id: 'vide', q: 'How do you find the customers with no phone number?', choix: ['<code>WHERE phone = 0</code>', '<code>WHERE phone IS NULL</code>', '<code>WHERE phone = NULL</code>'], bonne: 1, explication: '<code>NULL</code> means “unknown”: it can’t be compared with <code>=</code>.' }
  ],
  retenir: ['<code>SELECT</code> the columns, <code>FROM</code> the table, <code>WHERE</code> the rows.', 'Text goes between single quotes.', 'Reading never changes the database.']
});
