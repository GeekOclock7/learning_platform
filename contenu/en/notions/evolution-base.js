COURS.registre.notion({
  id: 'evolution-base', titre: 'Changing a database over time', synonymes: ['database migration', 'alter table', 'database schema', 'add a column'],
  theme: 'donnees', niveau: 'intermédiaire', duree: '8 min', avant: ['sql-modifier'],
  resume: 'You’ll be able to add a column to a full table without losing its data.',
  html: String.raw`
<p>Your program grows. You need one more piece of information, but the table already holds ten thousand rows. Recreating it is out of the question: you <b>alter</b> it.</p>
<pre>ALTER TABLE customers ADD COLUMN phone TEXT;
ALTER TABLE customers ADD COLUMN active INTEGER DEFAULT 1;</pre>
<ul><li><code>ALTER TABLE</code>: “change the table”;</li><li><code>ADD COLUMN</code>: “add a column”, with its type;</li><li><code>DEFAULT 1</code>: the value given to rows that already exist. Without it, the cell contains <code>NULL</code>, “nothing”.</li></ul>
<div class="analogie"><p>You add a column to an address book that is already full. The pages stay, there is just an empty box next to each name.</p></div>
<h2>A migration</h2>
<p>The description of the tables and columns is called the <b>schema</b>. Moving it from one version to the next is a <b>migration</b>. A program can do it by itself at startup:</p>
<ol><li>it checks whether the column exists;</li><li>if it’s missing, it adds it;</li><li>otherwise, it carries on.</li></ol>
<p>That way, an old database updates itself, whatever its version.</p>
<h2>Moving forward without breaking</h2>
<p><b>Adding</b> is safe. <b>Deleting</b> or <b>renaming</b> isn’t: an older program will still look for the old name. So you add first, adapt the program, and remove the old part later.</p>`,
  ateliers: [
    { id: 'colonne', type: 'sql', titre: 'One more column', consigne: '<p>Add to <code>books</code> a column named <code>read</code>, of type <code>INTEGER</code>, with a default value of <code>0</code>. Then mark book <b>2</b> as read (<code>1</code>).</p>', indice: '<code>ALTER TABLE books ADD COLUMN read INTEGER DEFAULT 0;</code> then <code>UPDATE books SET read = 1 WHERE id = 2;</code>', base: 'CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT); INSERT INTO books VALUES (1,\'The Garden\'),(2,\'The Storm\'),(3,\'The Lighthouse\');', depart: '', solution: 'ALTER TABLE books ADD COLUMN read INTEGER DEFAULT 0;\nUPDATE books SET read = 1 WHERE id = 2;', attendu: { etat: [{ requete: 'SELECT title FROM books ORDER BY id', vaut: [['The Garden'], ['The Storm'], ['The Lighthouse']], message: 'All three books must still be there.' }, { requete: 'SELECT read FROM books ORDER BY id', vaut: [[0], [1], [0]], message: 'The “read” column should be 0, 1, 0.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Migrating without a backup.</b> A wrong command on a real database can’t always be undone.</li>
<li><b>Adding the same column twice.</b> The database refuses, with the error <i>duplicate column name</i>. First check that it’s missing.</li></ul>`,
  questions: [
    { id: 'perte', q: 'What happens to existing rows when you add a column?', choix: ['They are erased', 'They stay, with one more cell', 'They are sorted'], bonne: 1, explication: 'The cell contains the default value, or <code>NULL</code>.' },
    { id: 'defaut', q: 'What is <code>DEFAULT 1</code> for?', choix: ['Filling the cell when nothing is specified', 'Limiting the table to one row', 'Sorting'], bonne: 0, explication: 'Existing rows get this value too.' },
    { id: 'ordre', q: 'Deleting a column is riskier than adding one.', vf: true, explication: 'Its data disappears, and a program may still look for it.' }
  ],
  retenir: ['<code>ALTER TABLE … ADD COLUMN</code> adds a column without loss.', 'A migration moves a database from one version to the next.', 'Back up first, then add, and delete last.']
});
