COURS.registre.notion({
  id: 'nosql', titre: 'Non-relational databases (NoSQL)', synonymes: ['NoSQL', 'document database', 'MongoDB', 'Redis', 'key-value'],
  theme: 'donnees', niveau: 'intermédiaire', duree: '8 min', avant: ['base-de-donnees', 'json'],
  resume: 'You’ll know there are other databases than SQL tables, and when they’re chosen.',
  html: String.raw`
<p>The databases you’ve seen so far store data in <b>tables</b>, with fixed columns, and are read with SQL. They’re called <b>relational</b>. Other databases work differently: they’re grouped under the name <b>NoSQL</b>, “not only SQL”.</p>
<h2>The most common families</h2>
<table><tr><th>Family</th><th>Stores</th><th>Example</th></tr><tr><td>Documents</td><td>objects close to JSON, each with its own fields</td><td>MongoDB</td></tr><tr><td>Key-value</td><td>a value under a key, like a huge <code>Map</code> (a box where each key gives a value), often in memory</td><td>Redis</td></tr><tr><td>Graphs</td><td>items and the links between them</td><td>Neo4j</td></tr></table>
<h2>A document</h2>
<pre>{
  "title": "The Hill",
  "author": { "name": "Emma Martin" },
  "genres": ["adventure", "youth"]
}</pre>
<p>Everything is in a single object: no need to join three tables to display the book. And another document can have extra fields, without changing the structure.</p>
<h2>When to choose what</h2>
<ul><li><b>SQL</b> remains the default choice: well-organized data, links between it, safe transactions (several changes made together, or not at all). SQLite, PostgreSQL and MySQL are examples.</li><li><b>Documents</b>: data of varied shapes, read in one block.</li><li><b>Key-value</b>: a cache, sessions, counters, anything that must answer in a fraction of a millisecond.</li></ul>
<p>Many sites use both: an SQL database for the essentials, and Redis as a cache.</p>`,
  ateliers: [
    { id: 'documents', type: 'javascript', titre: 'Searching documents', consigne: '<p>A document database looks like a list of objects. Complete <code>byGenre</code>: it returns the titles of the books whose <code>genres</code> list contains the requested genre.</p>', indice: '<code>return books.filter(b =&gt; b.genres.includes(genre)).map(b =&gt; b.title);</code>', depart: 'const books = [\n  { title: "The Hill", genres: ["adventure", "youth"] },\n  { title: "Clear Night", genres: ["crime"] },\n  { title: "The Lighthouse", genres: ["adventure"] }\n];\n\nfunction byGenre(genre) {\n  return [];\n}\n\nconsole.log(byGenre("adventure"));', solution: 'const books = [\n  { title: "The Hill", genres: ["adventure", "youth"] },\n  { title: "Clear Night", genres: ["crime"] },\n  { title: "The Lighthouse", genres: ["adventure"] }\n];\n\nfunction byGenre(genre) {\n  return books.filter(b => b.genres.includes(genre)).map(b => b.title);\n}\n\nconsole.log(byGenre("adventure"));', attendu: { tests: [{ expression: 'byGenre("adventure")', vaut: ['The Hill', 'The Lighthouse'], message: 'Two books are adventures.' }, { expression: 'byGenre("crime")', vaut: ['Clear Night'], message: 'Only one crime novel.' }, { expression: 'byGenre("poetry")', vaut: [], message: 'No poetry book: the list is empty.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Choosing NoSQL because it’s trendy.</b> If the data is linked, an SQL database is often simpler and safer.</li>
<li><b>Copying the same information into a thousand documents.</b> The day it changes, you have to fix it everywhere.</li></ul>`,
  questions: [
    { id: 'document', q: 'What does a document database store?', choix: ['Objects close to JSON', 'Tables with fixed columns', 'Only images'], bonne: 0, explication: 'Each document can have its own fields.' },
    { id: 'cle', q: 'What is a key-value database like Redis often used for?', choix: ['Replacing HTML', 'Writing letters', 'Keeping a cache, sessions, counters'], bonne: 2, explication: 'It answers very fast, often from memory.' },
    { id: 'choisir', q: 'What’s the default choice for linked data?', choix: ['A graph database', 'An SQL database', 'A text file'], bonne: 1, explication: 'Relations and transactions are its strength.' }
  ],
  retenir: ['NoSQL groups the databases that don’t store everything in tables.', 'Documents for varied shapes, key-value for speed.', 'SQL remains the default choice for linked data.']
});
