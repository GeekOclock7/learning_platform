COURS.registre.notion({
  id: 'sql-trier', titre: 'Sorting, counting and summarizing', synonymes: ['order by', 'count', 'limit', 'avg'],
  theme: 'donnees', niveau: 'débutant', duree: '9 min', avant: ['sql-lire'],
  resume: 'You’ll be able to get a ranking, a total or an average without calculating by hand.',
  html: String.raw`
<h2>Sorting</h2>
<pre>SELECT name, price FROM games
ORDER BY price DESC
LIMIT 3;</pre>
<ul><li><code>ORDER BY price</code> arranges from smallest to largest;</li><li><code>DESC</code> reverses the order: from largest to smallest;</li><li><code>LIMIT 3</code> keeps the first three rows.</li></ul>
<p>So this query gives the three most expensive games.</p>
<h2>Summarizing</h2>
<p>A <b>calculation function</b> turns many rows into a single result:</p>
<table><tr><th>Function</th><th>Result</th></tr><tr><td><code>COUNT(*)</code></td><td>the number of rows</td></tr><tr><td><code>SUM(price)</code></td><td>the sum</td></tr>
<tr><td><code>AVG(price)</code></td><td>the average</td></tr><tr><td><code>MIN(price)</code>, <code>MAX(price)</code></td><td>the smallest, the largest</td></tr></table>
<h2>Summarizing by group</h2>
<pre>SELECT city, COUNT(*) FROM customers
GROUP BY city;</pre>
<div class="analogie"><p>You sort coins into small piles, by value, then count each pile. <code>GROUP BY</code> makes the piles, <code>COUNT</code> counts them.</p></div>
<p>You get one row per city, with its number of customers.</p>`,
  ateliers: [
    { id: 'classement', type: 'sql', titre: 'The two most recent sales', consigne: '<p>Display the <b>item</b> and the <b>date</b> of the <b>2 most recent sales</b>, the most recent first.</p>',
      indice: 'Written like this, year first, dates sort like text: <code>ORDER BY date DESC</code>, then <code>LIMIT 2</code>.',
      base: "CREATE TABLE sales (item TEXT, price REAL, date TEXT); INSERT INTO sales VALUES ('Lamp',30,'2026-03-02'),('Chair',45,'2026-05-20'),('Lamp',28,'2026-04-11'),('Table',120,'2026-01-15');",
      depart: 'SELECT item, date FROM sales;', solution: 'SELECT item, date FROM sales ORDER BY date DESC LIMIT 2;', attendu: { resultat: [['Chair', '2026-05-20'], ['Lamp', '2026-04-11']] } },
    { id: 'groupe', type: 'sql', titre: 'How many sales per item?', consigne: '<p>Display each <b>item</b> with its <b>number of sales</b>, in <b>alphabetical order</b> of the items.</p>',
      indice: '<code>SELECT item, COUNT(*) FROM sales</code>, then <code>GROUP BY item</code>, then <code>ORDER BY item</code>.',
      base: "CREATE TABLE sales (item TEXT, price REAL, date TEXT); INSERT INTO sales VALUES ('Lamp',30,'2026-03-02'),('Chair',45,'2026-05-20'),('Lamp',28,'2026-04-11'),('Table',120,'2026-01-15');",
      depart: 'SELECT item, COUNT(*) FROM sales;', solution: 'SELECT item, COUNT(*) FROM sales GROUP BY item ORDER BY item;', attendu: { resultat: [['Chair', 1], ['Lamp', 2], ['Table', 1]] } }
  ],
  pieges: String.raw`<ul><li><b>Without <code>ORDER BY</code>, the order isn’t guaranteed.</b> If it looks right to you today, it can change tomorrow.</li>
<li><b>Dates.</b> Write them year, month, day (<code>2026-05-20</code>). With <code>05/20/2026</code>, sorting as text would be wrong.</li></ul>`,
  questions: [
    { id: 'desc', q: 'What does <code>ORDER BY score DESC LIMIT 1</code> do?', choix: ['Gives the lowest score', 'Gives the best score', 'Counts the scores'], bonne: 1, explication: 'From largest to smallest, then you keep a single row.' },
    { id: 'count', q: 'What does <code>SELECT COUNT(*) FROM customers</code> return?', choix: ['The list of customers', 'The number of customers', 'The first customer'], bonne: 1, explication: '<code>COUNT</code> counts the rows and returns a single number.' },
    { id: 'ordre', q: 'A table always returns its rows in the order they were added.', vf: false, explication: 'Nothing guarantees that. If the order matters, ask for it with <code>ORDER BY</code>.' }
  ],
  retenir: ['<code>ORDER BY</code> sorts, <code>DESC</code> reverses, <code>LIMIT</code> cuts.', '<code>COUNT</code>, <code>SUM</code> and <code>AVG</code> summarize several rows.', '<code>GROUP BY</code> gives a summary per category.']
});
