COURS.registre.notion({
  id: 'ecritures-simultanees', titre: 'Reading while writing', synonymes: ['wal', 'vacuum', 'database is locked', 'integrity check', 'database connection'],
  theme: 'donnees', niveau: 'avancé', duree: '9 min', avant: ['transaction', 'index-base'],
  resume: 'You’ll know how a database stays readable during a write, and how to check that it’s healthy.',
  html: String.raw`
<p>A program records a sale while a visitor looks at the list. If writing blocks reading, the site seems frozen. Databases have solutions for this. Here is SQLite’s.</p>
<h2>The log first</h2>
<p>In <b>WAL</b> mode (<i>write-ahead log</i>), new data goes into a neighboring file. It is moved into the database from time to time.</p>
<div class="analogie"><p>At the office, new mail goes into a tray. Meanwhile, anyone can consult the binder. In the evening, someone files the tray into the binder.</p></div>
<p>You can then read and write <b>at the same time</b>. There is still only one write at a time: the next one waits its turn. You set how long it waits before giving up with the error <i>database is locked</i>.</p>
<h2>What it means for copies</h2>
<p>While it is open, the database lives in three files: <code>notes.db</code>, <code>notes.db-wal</code> and <code>notes.db-shm</code>. Copying only the first one misses the latest writes.</p>
<h2>Cleaning up</h2>
<p>When you delete rows, the file doesn’t shrink: it keeps holes for later. The <code>VACUUM</code> command rewrites the database without the holes. It needs free space, because it builds a copy before replacing the old one.</p>
<h2>Is it healthy?</h2>
<pre>PRAGMA quick_check;</pre>
<p><code>PRAGMA</code> introduces a setting or a check specific to SQLite. If all is well, the answer is <code>ok</code>. Run this check after a restore or a power cut.</p>`,
  ateliers: [
    { id: 'controle', type: 'sql', titre: 'A health check', consigne: '<p>Ask SQLite to check this database. The expected answer is <code>ok</code>.</p>', indice: '<code>PRAGMA quick_check;</code>', base: 'CREATE TABLE notes (id INTEGER PRIMARY KEY, text TEXT); INSERT INTO notes VALUES (1,\'Water the plants\'),(2,\'Call Emma\');', depart: '', solution: 'PRAGMA quick_check;', attendu: { resultat: [['ok']] } }
  ],
  pieges: String.raw`<ul><li><b>Copying an open database with the file explorer.</b> The copy may be incomplete. Use the copy command the database provides.</li>
<li><b>Keeping a transaction open too long.</b> Every other write waits behind it.</li></ul>`,
  questions: [
    { id: 'wal', q: 'What does WAL mode allow?', choix: ['Ten writes at the same time', 'Reading during a write', 'Doing without backups'], bonne: 1, explication: 'Writes still go one after another, but they no longer block reads.' },
    { id: 'copie', q: 'Why is copying only <code>notes.db</code> risky?', choix: ['The latest writes may be in <code>notes.db-wal</code>', 'The file is too large', 'It is secret'], bonne: 0, explication: 'The copy would be incomplete.' },
    { id: 'vacuum', q: 'You delete half the rows. The file…', choix: ['becomes half as big', 'is damaged', 'keeps its size'], bonne: 2, explication: '<code>VACUUM</code> rewrites it without the holes.' }
  ],
  retenir: ['WAL lets you read while writing.', 'You don’t copy an open database like an ordinary file.', '<code>VACUUM</code> removes the holes, <code>PRAGMA quick_check</code> checks its health.']
});
