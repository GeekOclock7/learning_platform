COURS.registre.notion({
  id: 'sql-modifier', titre: 'Adding, changing, deleting', synonymes: ['insert', 'update', 'delete', 'create table'],
  theme: 'donnees', niveau: 'débutant', duree: '11 min', avant: ['sql-lire'],
  resume: 'You’ll be able to change the contents of a database, and avoid the mistake that wipes everything.',
  html: String.raw`
<p>Three commands change the rows of a table:</p>
<pre>INSERT INTO tasks (text, done) VALUES ('Tidy up', 0);
UPDATE tasks SET done = 1 WHERE id = 3;
DELETE FROM tasks WHERE id = 3;</pre>
<ul><li><code>INSERT</code> <b>adds</b> a row. The values follow the order of the columns you name;</li>
<li><code>UPDATE</code> <b>changes</b>: here, task 3 becomes done;</li><li><code>DELETE</code> <b>removes</b>: here, task 3.</li></ul>
<div class="analogie"><p>A class roster: <code>INSERT</code> writes in a new student, <code>UPDATE</code> corrects a line in pencil, <code>DELETE</code> erases it.</p></div>
<div class="attention"><p>Without <code>WHERE</code>, <code>UPDATE</code> and <code>DELETE</code> act on <b>all</b> the rows. <code>DELETE FROM tasks;</code> empties the whole table, without asking for confirmation.</p></div>
<h2>Adding or updating</h2>
<p>Sometimes you don’t know whether the row already exists. SQLite offers <code>INSERT OR REPLACE</code>: it adds the row, or replaces the one with the same primary key. This idea is called an <b>upsert</b>, a mix of <i>update</i> and <i>insert</i>. Careful: the row is replaced <b>entirely</b>, not filled in.</p>
<h2>The right habit</h2>
<p>First write a <code>SELECT</code> with the same condition. If it shows exactly the rows you want, replace it with <code>DELETE</code>:</p>
<pre>SELECT * FROM tasks WHERE done = 1;
DELETE FROM tasks WHERE done = 1;</pre>
<h2>Creating a table</h2>
<pre>CREATE TABLE tasks (
  id INTEGER PRIMARY KEY,
  text TEXT NOT NULL,
  done INTEGER DEFAULT 0
);</pre>
<p>Each column has a <b>type</b>: <code>INTEGER</code> for a whole number, <code>REAL</code> for a number with a decimal point, <code>TEXT</code> for text. <code>NOT NULL</code> makes it required. <code>DEFAULT 0</code> gives the value used if you don’t specify anything.</p>`,
  ateliers: [
    { id: 'ajouter', type: 'sql', titre: 'Add, then correct', consigne: '<p>Add the task <code>Water plants</code>, not done (<code>0</code>). Then mark task <b>1</b> as done (<code>1</code>). Write both commands, each ending with a semicolon.</p>',
      indice: '<code>INSERT INTO tasks (text, done) VALUES (\'Water plants\', 0);</code> then <code>UPDATE tasks SET done = 1 WHERE id = 1;</code>',
      base: "CREATE TABLE tasks (id INTEGER PRIMARY KEY, text TEXT NOT NULL, done INTEGER DEFAULT 0); INSERT INTO tasks VALUES (1,'Tidy up',0),(2,'Cook',0);",
      depart: '', solution: "INSERT INTO tasks (text, done) VALUES ('Water plants', 0);\nUPDATE tasks SET done = 1 WHERE id = 1;",
      attendu: { etat: [{ requete: "SELECT COUNT(*) FROM tasks WHERE text = 'Water plants' AND done = 0", vaut: [[1]], message: 'The task “Water plants”, not done, is missing.' }, { requete: 'SELECT done FROM tasks WHERE id = 1', vaut: [[1]], message: 'Task 1 isn’t done yet.' }, { requete: 'SELECT done FROM tasks WHERE id = 2', vaut: [[0]], message: 'Task 2 changed too: you probably forgot a WHERE.' }] } },
    { id: 'supprimer', type: 'sql', titre: 'Delete without erasing everything', consigne: '<p>This command would empty the whole table. Fix it to delete only the messages from <b>Advertising</b>.</p>',
      indice: 'Add a condition on the <code>author</code> column: <code>WHERE author = \'Advertising\'</code>.',
      base: "CREATE TABLE messages (id INTEGER PRIMARY KEY, author TEXT, text TEXT); INSERT INTO messages VALUES (1,'Emma','See you tomorrow'),(2,'Advertising','Win everything'),(3,'Noah','Thanks'),(4,'Advertising','Sale');",
      depart: 'DELETE FROM messages;', solution: "DELETE FROM messages WHERE author = 'Advertising';", attendu: { etat: [{ requete: 'SELECT id FROM messages ORDER BY id', vaut: [[1], [3]], message: 'Exactly the messages from Emma and Noah must remain.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Forgetting <code>WHERE</code>.</b> It’s the best-known mistake, and often the costliest.</li>
<li><b>The same row twice.</b> To prevent it, a column can be declared <code>UNIQUE</code>: the database then refuses duplicates.</li></ul>`,
  questions: [
    { id: 'tout', q: 'What does <code>UPDATE products SET price = 5</code> do?', choix: ['Sets one product to 5', 'Sets all the products to 5', 'Nothing, a word is missing'], bonne: 1, explication: 'The command is correct, and that’s the problem: without <code>WHERE</code>, it touches all the rows.' },
    { id: 'reflexe', q: 'Before a <code>DELETE</code>, what should you do?', choix: ['A <code>SELECT</code> with the same condition', 'A second <code>DELETE</code>', 'Close the database'], bonne: 0, explication: 'That way you see the rows that are about to disappear before deleting them.' },
    { id: 'ajout', q: 'Which command adds a row?', choix: ['<code>UPDATE</code>', '<code>INSERT</code>', '<code>SELECT</code>'], bonne: 1, explication: '<i>Insert</i> means to put something in.' }
  ],
  retenir: ['<code>INSERT</code> adds, <code>UPDATE</code> changes, <code>DELETE</code> removes.', 'Without <code>WHERE</code>, all the rows are affected.', 'Check with <code>SELECT</code> before deleting.']
});
