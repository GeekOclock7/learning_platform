// francais-permis: Amélie | Saint-Exupéry
COURS.registre.notion({
  id: 'base-de-donnees', titre: 'Databases', synonymes: ['db', 'table', 'sqlite', 'primary key'],
  theme: 'donnees', niveau: 'débutant', duree: '9 min', avant: ['programme', 'fichier-dossier'],
  resume: 'You’ll know what a database is for and how information is organized in it.',
  html: String.raw`
<p>A program loses everything it holds in memory when it stops. To keep thousands of pieces of information and find them quickly, you use a <b>database</b>.</p>
<p>It stores information in <b>tables</b>. A table looks like a spreadsheet:</p>
<table><tr><th>id</th><th>title</th><th>author</th><th>pages</th></tr><tr><td>1</td><td>The Little Prince</td><td>Saint-Exupéry</td><td>96</td></tr><tr><td>2</td><td>Germinal</td><td>Zola</td><td>592</td></tr></table>
<ul><li>a <b>column</b> is one kind of information: the title, the number of pages;</li><li>a <b>row</b> is one complete item: a book.</li></ul>
<div class="analogie"><p>A librarian doesn’t let you rummage through the shelves. You ask for “the books by Zola”, and they bring them to you. The database is that librarian: it stores, searches and answers.</p></div>
<h2>The primary key</h2>
<p>Two books can have the same title. To never mix them up, each row gets a unique number, often named <code>id</code>. It’s called the <b>primary key</b>.</p>
<h2>Why not a simple file?</h2>
<ul><li>It finds one row among millions without reading everything.</li><li>It can refuse a mistake, for example a book with no title.</li><li>Several programs can use it without damaging the data.</li></ul>
<h2>Two families</h2>
<p>Some databases are separate programs that run all the time, like <b>PostgreSQL</b> or <b>MySQL</b>. <b>SQLite</b> is simpler: the whole database fits in a single file. It suits a small application very well.</p>
<p>You talk to all these databases with the same language, or nearly: <b>SQL</b>. Try your first request.</p>`,
  ateliers: [{ id: 'premiere', type: 'sql', titre: 'Your first question to a database',
    consigne: '<p>The command below means “show all the columns of the <code>movies</code> table”. Change the table name to see the <b>books</b>.</p>',
    indice: 'Replace the word <code>movies</code> with <code>books</code>, and keep the rest.',
    base: "CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, pages INTEGER); INSERT INTO books VALUES (1,'The Little Prince',96),(2,'Germinal',592); CREATE TABLE movies (id INTEGER PRIMARY KEY, title TEXT); INSERT INTO movies VALUES (1,'Amélie');",
    depart: 'SELECT * FROM movies;', solution: 'SELECT * FROM books;', attendu: { resultat: [[1, 'The Little Prince', 96], [2, 'Germinal', 592]] }, bravo: 'A real database engine has just answered you.' }],
  pieges: String.raw`<ul><li><b>Empty is not zero.</b> A cell with no value holds <code>NULL</code>, which means “unknown”. It’s neither 0 nor an empty text.</li>
<li><b>Copying the file of a database that’s in use</b> can give a damaged copy. You have to go through a backup tool.</li></ul>`,
  questions: [
    { id: 'ligne', q: 'In a table of customers, what does a row represent?', choix: ['One customer', 'The name of all the customers', 'A table'], bonne: 0, explication: 'A row is one complete item. “The name” would be a column.' },
    { id: 'cle', q: 'What is the primary key for?', choix: ['To encrypt the table', 'To identify each row without confusion', 'To sort alphabetically'], bonne: 1, explication: 'Two customers can both be named Smith, but their numbers are different.' },
    { id: 'sqlite', q: 'With SQLite, the whole database can fit in a single file.', vf: true, explication: 'That’s what makes it simple to use for a small application.' }
  ],
  retenir: ['A database stores information in tables, made of rows and columns.', 'The primary key identifies each row.', 'You query it with the SQL language.']
});
