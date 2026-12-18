COURS.registre.chapitre({
  id: 'serveur', projet: 'pokebot', titre: 'The server',
  resume: 'You’ll know what happens when PokéBot starts, and why reading a file once froze the whole site.',
  notions: ['nodejs', 'bibliotheque', 'reglages-secrets', 'asynchrone', 'modules', 'arret-propre', 'fils-travail', 'lire-code', 'cors', 'compression'],
  exemples: {
    nodejs: { section: 'a-real-route', texte: 'a three-line route, protected by a check.' },
    bibliotheque: { section: 'not-rewriting-everything', texte: 'the project’s libraries and their roles.' },
    'reglages-secrets': { section: 'settings-on-the-machine', texte: 'the site refuses to start if a secret is missing.' },
    asynchrone: { section: 'the-day-the-site-froze', texte: 'a file read was blocking every visitor.' },
    'modules': { section: 'the-project-s-id-card', texte: 'the file that describes the project and its libraries.' },
    'arret-propre': { section: 'stopping-cleanly', texte: 'the four steps of an error-free stop.' },
    'fils-travail': { section: 'helpers-for-reading', texte: 'sixteen helper threads instead of four.' },
    'lire-code': { section: 'finding-your-way-in-a-long-file', texte: 'what to search for in a 9,000-line file.' },
    'cors': { section: 'the-cors-rules', texte: 'only the site’s local addresses are allowed.' },
    'compression': { section: 'exporting-a-set-as-a-zip', texte: 'a ZIP without compression, because the images already are.' }
  },
  html: String.raw`
<h2>The project’s ID card</h2>
<pre>"engines": { "node": "&gt;=22" },
"main": "server.js",
"scripts": { "start": "node server.js" }</pre><p>This excerpt from <code>package.json</code> says which version of Node.js is needed, which file is the main one, and what <code>npm start</code> runs. A second file, <code>package-lock.json</code>, locks the exact version of each library: every machine installs the same thing.</p><p>Libraries that are only useful while writing code are kept apart, in <code>devDependencies</code>. The real site doesn’t install them.</p>
<h2>A real route</h2>
<p>The file <code>server.js</code> contains more than a hundred routes. Here is the shape of one of them, simplified:</p>
<pre>app.get('/api/stock', requireAdmin, async (req, res) =&gt; {
  const rows = await dbAll('SELECT * FROM stock_items');
  res.json(rows);
});</pre>
<ul><li>the requested address is <code>/api/stock</code>;</li><li><code>requireAdmin</code> is a check: without an administrator account, the request stops there;</li><li><code>dbAll</code> reads the database, and <code>res.json</code> answers in JSON.</li></ul>
<h2>The route of a request</h2>
<p>Before reaching its route, a request goes through a chain of small functions, the <b>middleware</b>. Each one can add to it, refuse it or pass it on.</p><ol><li>Add the security instructions for the browser.</li><li>If it’s a simple file, send it and stop there.</li><li>Compress long responses.</li><li>Find the session: who is this?</li><li>Check the right to enter.</li><li>Run the route.</li></ol><p>A single line is enough to send the whole folder of pages:</p><pre>app.use(express.static(PUBLIC_DIR, { cacheControl: false }));</pre><p>Another route answers search engine robots at <code>/robots.txt</code>. It asks them not to record anything: it’s a personal site.</p>
<h2>Not rewriting everything</h2>
<table><tr><th>Library</th><th>Role in PokéBot</th></tr><tr><td><code>express</code></td><td>receiving requests and answering them</td></tr><tr><td><code>sqlite3</code></td><td>reading and writing the database</td></tr><tr><td><code>bcryptjs</code></td><td>protecting passwords</td></tr><tr><td><code>axios</code></td><td>querying other sites</td></tr><tr><td><code>discord.js</code></td><td>making the bot talk</td></tr><tr><td><code>sharp</code></td><td>preparing images</td></tr></table>
<p>Some of them, like <code>sqlite3</code> and <code>sharp</code>, contain <b>native code</b>, built for one type of processor. So you can’t copy <code>node_modules</code> from a PC to a Raspberry Pi: you have to redo the installation on the spot.</p>
<h2>Settings on the machine</h2>
<pre>const PORT = process.env.PORT || 3333;</pre>
<p>The port has a fallback value. The secrets don’t: on the real site, if the administrator’s password or the sessions secret is missing, the server <b>refuses to start</b>. A stopped site is better than a site open with a password everyone knows.</p>
<h2>Startup</h2>
<ol><li>Read the settings and load the libraries.</li><li>Open the database, create the missing tables.</li><li>Declare the checks, then the routes.</li><li>Schedule the background tasks.</li><li>Listen on the port, then connect the Discord bot.</li></ol>
<p>Shutdown is just as careful: no new tasks, a few seconds’ wait for the ones in progress, then the database is closed. Before this, every restart left errors in the log.</p>
<h2>Stopping cleanly</h2>
<p>When asked to stop, the server:</p><ol><li>starts no more tasks;</li><li>waits for the current ones, five seconds at most;</li><li>closes the browser it controls;</li><li>closes the databases.</li></ol><p>Before that, every restart left “database is closed” errors in the log.</p>
<h2>The day the site froze</h2>
<p>On the old Raspberry Pi, the site sometimes froze for more than 10 seconds, for everyone. One cause: a file read with <code>readFileSync</code>. That <i>Sync</i> means “I wait without doing anything else”. On a slow memory card, Node stood in front of the oven.</p>
<p>The fix: keep small files in memory, and read the others asynchronously.</p>
<h2>Helpers for reading</h2>
<p>Your code runs on a single thread, but Node.js also has a few <b>helper threads</b> to read files and the database. There are only four by default. Long reads could keep them all busy, and even a small page had to wait. So PokéBot asks for 16:</p><pre>process.env.UV_THREADPOOL_SIZE = process.env.UV_THREADPOOL_SIZE || '16';</pre>
<h2>Finding your way in a long file</h2>
<p><code>server.js</code> has more than 9,000 lines. Nobody reads it from start to finish. You <b>search</b> it:</p><table><tr><th>Search for</th><th>To find</th></tr><tr><td><code>app.get(</code>, <code>app.post(</code></td><td>the site’s addresses</td></tr><tr><td><code>CREATE TABLE</code></td><td>the tables</td></tr><tr><td><code>healthTask(</code></td><td>the background tasks</td></tr><tr><td><code>process.env.</code></td><td>the settings</td></tr></table><p>Large dated comments open each part and explain <b>why</b> it exists. The code says what it does; the comment gives the reason.</p>
<h2>The CORS rules</h2>
<p>The server only allows calls from another origin for its local addresses, <code>localhost</code> and <code>127.0.0.1</code> on its port: for the browser, these are two different origins. The site’s pages share the API’s origin and don’t need CORS. The real protection remains the required login and the guards on the routes.</p>
<h2>Exporting a set as a ZIP</h2>
<p>A tab lets you download a whole set: each card’s image and a <code>cartes.csv</code> file, in a ZIP. The file is written by hand, without a library, with <code>zlib.crc32</code> for the checksum.</p><ul><li>The ZIP is “stored”, without compression: PNG images are already compressed, recompressing would cost time for nothing.</li><li>Each image is downloaded in full before being written: its size and checksum, which go in the header, are therefore known.</li><li>The file starts going to the browser from the first card: the tunnel cuts a response that stays silent too long.</li></ul>`,
  ateliers: [{ id: 'demarrage', type: 'javascript', titre: 'Refuse to start without a secret', consigne: '<p>Complete <code>start</code>: if <code>settings.SECRET</code> is missing, it returns <code>"Stopped: SECRET missing"</code>. Otherwise, it returns <code>"Started on port …"</code> with the port, or <code>3333</code> by default.</p>',
    indice: 'At the beginning: <code>if (!settings.SECRET) { return "Stopped: SECRET missing"; }</code>. The <code>!</code> means “not”.',
    depart: 'function start(settings) {\n  const port = settings.PORT || 3333;\n  return "Started on port " + port;\n}\n\nconsole.log(start({}));\nconsole.log(start({ SECRET: "example" }));', solution: 'function start(settings) {\n  if (!settings.SECRET) { return "Stopped: SECRET missing"; }\n  const port = settings.PORT || 3333;\n  return "Started on port " + port;\n}\n\nconsole.log(start({}));\nconsole.log(start({ SECRET: "example" }));',
    attendu: { tests: [{ expression: 'start({ PORT: 80 })', vaut: 'Stopped: SECRET missing', message: 'Without SECRET, the program must not start.' }, { expression: 'start({ SECRET: "x" })', vaut: 'Started on port 3333', message: 'With a SECRET, it must start on 3333 by default.' }, { expression: 'start({ SECRET: "x", PORT: 80 })', vaut: 'Started on port 80', message: 'The chosen port must be respected.' }] } }],
  questions: [
    { id: 'garde', q: 'What does <code>requireAdmin</code> do in the route?', choix: ['It creates an administrator', 'It stops the request if the person isn’t an administrator', 'It sorts the stock'], bonne: 1, explication: 'The next function only runs if this check is passed.' },
    { id: 'natif', q: 'Why not copy <code>node_modules</code> from a PC to a Raspberry Pi?', choix: ['It’s forbidden', 'Part of the code is built for one type of processor', 'The folder is empty'], bonne: 1, explication: 'You rerun the installation on each machine.' },
    { id: 'secret', q: 'Why refuse to start without a secret?', choix: ['To avoid a site open with a guessable value', 'To save memory', 'To warn eBay'], bonne: 0, explication: 'The mistake shows up right away, instead of being found by a stranger.' },
    { id: 'chaine', q: 'What does middleware do?', choix: ['It adds to, refuses or passes on a request', 'It draws the page', 'It replaces the database'], bonne: 0, explication: 'It’s a link in the chain, before the route.' },
    { id: 'fils', q: 'Why lock the exact version of the libraries?', choix: ['To save space', 'So every machine installs the same thing', 'To keep them secret'], bonne: 1, explication: 'Otherwise, a program may work here and not there.' },
    { id: 'cors-pages', q: 'The site’s pages need CORS to call the API.', vf: false, explication: 'They share the same origin.' },
    { id: 'zip-stocke', q: 'Why a ZIP without compression?', choix: ['PNG images are already compressed', 'It’s forbidden', 'To hide the files'], bonne: 0, explication: 'Recompressing would gain nothing.' },
    { id: 'zip-tot', q: 'Why send the file from the first card?', choix: ['To go faster on disk', 'So the tunnel doesn’t cut a silent response', 'To save eBay requests'], bonne: 1, explication: 'An intermediary doesn’t wait forever.' }
  ]
});
