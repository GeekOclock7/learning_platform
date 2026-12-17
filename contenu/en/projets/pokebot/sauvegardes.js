COURS.registre.chapitre({
  id: 'sauvegardes', projet: 'pokebot', titre: 'Backups',
  resume: 'You’ll learn how to copy a database without damaging it, and how to know the backup really happened.',
  notions: ['sauvegarde', 'base-de-donnees', 'tache-de-fond'],
  exemples: {
    sauvegarde: { section: 'keeping-the-right-dates', texte: '14 days, 12 weeks and 12 months: the project’s rotation.' },
    'base-de-donnees': { section: 'why-a-simple-copy-isn-t-enough', texte: 'a database in use can’t be copied like a photo.' },
    'tache-de-fond': { section: 'watching-for-silence', texte: 'an alert if no copy has succeeded in 48 hours.' }
  },
  html: String.raw`
<h2>What needs to be saved?</h2>
<table><tr><th>Item</th><th>Copy</th></tr><tr><td>the code</td><td>already on GitHub</td></tr><tr><td>the libraries</td><td>unnecessary: <code>npm ci</code> reinstalls them</td></tr><tr><td>the database</td><td><b>essential</b>: months of sales, impossible to recreate</td></tr><tr><td>the secrets</td><td>separately, never with the rest</td></tr></table>
<h2>Why a simple copy isn’t enough</h2>
<p>While the site is running, the latest writes are in a neighboring file, <code>prices.db-wal</code>. Copying only <code>prices.db</code> gives an incomplete database, sometimes a damaged one. Worst of all: you only notice when you try to restore it.</p>
<p>SQLite has a command made for this:</p>
<pre>VACUUM INTO 'copy.db'</pre>
<p>It writes a complete, consistent copy, even if the site is in the middle of writing. As a bonus, the copy is smaller, because the empty spaces are gone.</p>
<h2>Every morning at 5:30 a.m.</h2>
<ol><li>Check that the destination is really plugged in.</li><li>Make the copy with <code>VACUUM INTO</code>.</li><li>Compress it: 200 MB becomes about 15 MB.</li><li>Delete copies that are too old.</li><li>Note the result.</li></ol>
<p>The first step hides a trap. On Linux, a USB drive appears in a folder. If it’s unplugged, the folder still exists, but empty, <b>on the machine’s own disk</b>. The script would then have filled that disk, thinking it was writing to the drive. So it checks that the drive is really there.</p>
<h2>Keeping the right dates</h2>
<pre>const KEEP = { days: 14, weeks: 12, months: 12 };</pre>
<p>All the copies from the last 14 days, then one per week for 12 weeks, then one per month for 12 months. Fewer than 40 copies are enough to go back to yesterday or to six months ago.</p>
<h2>Watching for silence</h2>
<p>A backup that fails makes no noise. So the script looks at the date of the last successful copy. After 48 hours without a copy, a message goes out on Discord.</p>
<h2>Restoring</h2>
<ol><li>Stop the site: you don’t replace an open database.</li><li>Put the copy in place of <code>prices.db</code>.</li><li>Delete the old <code>-wal</code> and <code>-shm</code> files, which belong to the old database.</li><li>Restart, then check.</li></ol>`,
  ateliers: [{ id: 'restaurer', type: 'terminal', systeme: 'linux', titre: 'Restore the database', consigne: '<p>The <code>prices.db</code> database is damaged. Stop the <code>bot</code> service, put the copy <code>backups/prices.db</code> in its place, delete <code>prices.db-wal</code>, then restart the service.</p>',
    indice: '<code>sudo systemctl stop bot</code>, <code>cp backups/prices.db prices.db</code>, <code>rm prices.db-wal</code>, <code>sudo systemctl start bot</code>.',
    fichiers: { 'prices.db': '##damaged##\n', 'prices.db-wal': 'leftover from the old database\n', 'backups/prices.db': 'sales: 1250\n' }, machine: { services: { bot: { etat: 'active', port: 3333, reponse: 'PokéBot', journal: ['Service started', 'Error: damaged database'] } } },
    solution: ['sudo systemctl stop bot', 'cp backups/prices.db prices.db', 'rm prices.db-wal', 'sudo systemctl start bot'], attendu: [{ contient: ['prices.db', 'sales: 1250'] }, { absent: 'prices.db-wal' }, { existe: 'backups/prices.db' }, { service: ['bot', 'active'] }], bravo: 'You kept the original copy: if something goes wrong, you can start over.' }],
  questions: [
    { id: 'copier', q: 'Why not copy <code>prices.db</code> while the site is running?', choix: ['The copy may be incomplete', 'The file is too small', 'It’s too fast'], bonne: 0, explication: 'The latest writes are in another file.' },
    { id: 'cle', q: 'Why check that the USB drive is plugged in?', choix: ['To avoid writing to the machine’s disk without knowing', 'To recharge it', 'To display it'], bonne: 0, explication: 'The folder exists even without the drive.' },
    { id: 'alerte', q: 'Which backup is the most dangerous?', choix: ['One that fails with a message', 'One that fails without anyone knowing', 'One that is slow'], bonne: 1, explication: 'You think you’re protected until the day you need it.' }
  ]
});
