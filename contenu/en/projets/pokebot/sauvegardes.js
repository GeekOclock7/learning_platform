COURS.registre.chapitre({
  id: 'sauvegardes', projet: 'pokebot', titre: 'Backups',
  resume: 'You’ll learn how to copy a database without damaging it, and how to know the backup really happened.',
  notions: ['sauvegarde', 'base-de-donnees', 'tache-de-fond', 'disque-montage', 'ecritures-simultanees', 'compression', 'arret-propre'],
  exemples: {
    sauvegarde: { section: 'keeping-the-right-dates', texte: '14 days, 12 weeks and 12 months: the project’s rotation.' },
    'base-de-donnees': { section: 'why-a-simple-copy-isn-t-enough', texte: 'a database in use can’t be copied like a photo.' },
    'tache-de-fond': { section: 'watching-for-silence', texte: 'an alert if no copy has succeeded in 48 hours.' },
    'disque-montage': { section: 'is-the-drive-really-there', texte: 'the line that avoids filling the wrong disk.' },
    'ecritures-simultanees': { section: 'the-script-line-by-line', texte: 'a copy made while the site is writing.' },
    'compression': { section: 'every-morning-at-5-30-a-m', texte: '200 MB that become about 15 MB.' },
    'arret-propre': { section: 'the-script-line-by-line', texte: 'an exit code that announces the failure.' }
  },
  html: String.raw`
<h2>What needs to be saved?</h2>
<table><tr><th>Item</th><th>Copy</th></tr><tr><td>the code</td><td>already on GitHub</td></tr><tr><td>the libraries</td><td>unnecessary: <code>npm ci</code> reinstalls them</td></tr><tr><td>the database</td><td><b>essential</b>: months of sales, impossible to recreate</td></tr><tr><td>the secrets</td><td>separately, never with the rest</td></tr></table>
<h2>Why a simple copy isn’t enough</h2>
<p>While the site is running, the latest writes are in a neighboring file, <code>prices.db-wal</code>. Copying only <code>prices.db</code> gives an incomplete database, sometimes a damaged one. Worst of all: you only notice when you try to restore it.</p>
<p>SQLite has a command made for this:</p>
<pre>VACUUM INTO 'copy.db'</pre>
<p>It writes a complete, consistent copy, even if the site is in the middle of writing. As a bonus, the copy is smaller, because the empty spaces are gone.</p>
<h2>The script, line by line</h2>
<pre>const db = new sqlite3.Database(path.join(__dirname, '..', 'prices.db'));
db.configure('busyTimeout', 30000);
db.run('VACUUM INTO ?', [out], err =&gt; {
  if (err) { console.error(err.message); process.exit(1); }
  db.close();
});</pre><ol><li>Open the database.</li><li>If it is busy, wait up to 30 seconds.</li><li>Write the copy to the file <code>out</code>.</li><li>On error, display it and exit with code 1: whoever started the script then knows the copy failed.</li></ol>
<h2>Every morning at 5:30 a.m.</h2>
<ol><li>Check that the destination is really plugged in.</li><li>Make the copy with <code>VACUUM INTO</code>.</li><li>Compress it: 200 MB becomes about 15 MB.</li><li>Delete copies that are too old.</li><li>Note the result.</li></ol>
<p>The first step hides a trap. On Linux, a USB drive appears in a folder. If it’s unplugged, the folder still exists, but empty, <b>on the machine’s own disk</b>. The script would then have filled that disk, thinking it was writing to the drive. So it checks that the drive is really there.</p>
<h2>Is the drive really there?</h2>
<p>Linux keeps a list of mounted disks. The script reads it and looks for the drive’s folder:</p><pre>fs.readFileSync('/proc/self/mounts', 'utf8').split('\n')
  .some(line =&gt; line.split(' ')[1] === driveFolder);</pre><p>The drive is mounted when it’s needed, then unmounted after two minutes. So if the power goes out, there is very little chance that it is being written to. On the PC, the destination is a folder on the Windows disk, always there.</p>
<h2>Keeping the right dates</h2>
<pre>const KEEP = { days: 14, weeks: 12, months: 12 };</pre>
<p>All the copies from the last 14 days, then one per week for 12 weeks, then one per month for 12 months. Fewer than 40 copies are enough to go back to yesterday or to six months ago.</p>
<h2>Watching for silence</h2>
<p>A backup that fails makes no noise. So the script looks at the date of the last successful copy. After 48 hours without a copy, a message goes out on Discord.</p>
<h2>A copy somewhere else</h2>
<p>At first, the copies were on the same memory card as the database. If the card died, everything was gone. They then moved to a USB drive, and also to another computer that fetches them over SSH.</p><p>The secrets are not in these copies. They have to be kept apart: without them, the restored site couldn’t connect to its services.</p>
<h2>Restoring</h2>
<ol><li>Stop the site: you don’t replace an open database.</li><li>Put the copy in place of <code>prices.db</code>.</li><li>Delete the old <code>-wal</code> and <code>-shm</code> files, which belong to the old database.</li><li>Restart, then check.</li></ol>
<h2>The restore commands</h2>
<pre>sudo systemctl stop pokebot
gunzip -c copy/prices.db.gz &gt; prices.db
rm -f prices.db-wal prices.db-shm
sudo systemctl start pokebot</pre><p><code>gunzip -c</code> decompresses and sends the result into a pipe or, here, into the file. Watch the <code>&gt;</code> sign: it replaces the current database. So you check the date of the copy <b>first</b>.</p><p>Finally, the integrity check says whether the database is healthy, and shows the date of the last sale. A backup that was never restored is only a hope: try it on a day when all is well.</p>`,
  ateliers: [{ id: 'restaurer', type: 'terminal', systeme: 'linux', titre: 'Restore the database', consigne: '<p>The <code>prices.db</code> database is damaged. Stop the <code>bot</code> service, put the copy <code>backups/prices.db</code> in its place, delete <code>prices.db-wal</code>, then restart the service.</p>',
    indice: '<code>sudo systemctl stop bot</code>, <code>cp backups/prices.db prices.db</code>, <code>rm prices.db-wal</code>, <code>sudo systemctl start bot</code>.',
    fichiers: { 'prices.db': '##damaged##\n', 'prices.db-wal': 'leftover from the old database\n', 'backups/prices.db': 'sales: 1250\n' }, machine: { services: { bot: { etat: 'active', port: 3333, reponse: 'PokéBot', journal: ['Service started', 'Error: damaged database'] } } },
    solution: ['sudo systemctl stop bot', 'cp backups/prices.db prices.db', 'rm prices.db-wal', 'sudo systemctl start bot'], attendu: [{ contient: ['prices.db', 'sales: 1250'] }, { absent: 'prices.db-wal' }, { existe: 'backups/prices.db' }, { service: ['bot', 'active'] }], bravo: 'You kept the original copy: if something goes wrong, you can start over.' }],
  questions: [
    { id: 'copier', q: 'Why not copy <code>prices.db</code> while the site is running?', choix: ['The copy may be incomplete', 'The file is too small', 'It’s too fast'], bonne: 0, explication: 'The latest writes are in another file.' },
    { id: 'cle', q: 'Why check that the USB drive is plugged in?', choix: ['To avoid writing to the machine’s disk without knowing', 'To recharge it', 'To display it'], bonne: 0, explication: 'The folder exists even without the drive.' },
    { id: 'alerte', q: 'Which backup is the most dangerous?', choix: ['One that fails with a message', 'One that fails without anyone knowing', 'One that is slow'], bonne: 1, explication: 'You think you’re protected until the day you need it.' },
    { id: 'wal', q: 'Why delete the <code>-wal</code> file during a restore?', choix: ['To save space', 'It belongs to the old database', 'It is secret'], bonne: 1, explication: 'SQLite would try to read writes from it that don’t concern the copy.' },
    { id: 'essai', q: 'A backup should be tried before you need it.', vf: true, explication: 'Otherwise, you discover the problem on the worst possible day.' }
  ]
});
