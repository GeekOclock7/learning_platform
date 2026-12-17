COURS.registre.chapitre({
  id: 'serveur', projet: 'pokebot', titre: 'The server',
  resume: 'You’ll know what happens when PokéBot starts, and why reading a file once froze the whole site.',
  notions: ['nodejs', 'bibliotheque', 'reglages-secrets', 'asynchrone'],
  exemples: {
    nodejs: { section: 'a-real-route', texte: 'a three-line route, protected by a check.' },
    bibliotheque: { section: 'not-rewriting-everything', texte: 'the project’s libraries and their roles.' },
    'reglages-secrets': { section: 'settings-on-the-machine', texte: 'the site refuses to start if a secret is missing.' },
    asynchrone: { section: 'the-day-the-site-froze', texte: 'a file read was blocking every visitor.' }
  },
  html: String.raw`
<h2>A real route</h2>
<p>The file <code>server.js</code> contains more than a hundred routes. Here is the shape of one of them, simplified:</p>
<pre>app.get('/api/stock', requireAdmin, async (req, res) =&gt; {
  const rows = await dbAll('SELECT * FROM stock_items');
  res.json(rows);
});</pre>
<ul><li>the requested address is <code>/api/stock</code>;</li><li><code>requireAdmin</code> is a check: without an administrator account, the request stops there;</li><li><code>dbAll</code> reads the database, and <code>res.json</code> answers in JSON.</li></ul>
<h2>Not rewriting everything</h2>
<table><tr><th>Library</th><th>Role in PokéBot</th></tr><tr><td><code>express</code></td><td>receiving requests and answering them</td></tr><tr><td><code>sqlite3</code></td><td>reading and writing the database</td></tr><tr><td><code>bcryptjs</code></td><td>protecting passwords</td></tr><tr><td><code>axios</code></td><td>querying other sites</td></tr><tr><td><code>discord.js</code></td><td>making the bot talk</td></tr><tr><td><code>sharp</code></td><td>preparing images</td></tr></table>
<p>Some of them, like <code>sqlite3</code> and <code>sharp</code>, contain <b>native code</b>, built for one type of processor. So you can’t copy <code>node_modules</code> from a PC to a Raspberry Pi: you have to redo the installation on the spot.</p>
<h2>Settings on the machine</h2>
<pre>const PORT = process.env.PORT || 3333;</pre>
<p>The port has a fallback value. The secrets don’t: on the real site, if the administrator’s password or the sessions secret is missing, the server <b>refuses to start</b>. A stopped site is better than a site open with a password everyone knows.</p>
<h2>Startup</h2>
<ol><li>Read the settings and load the libraries.</li><li>Open the database, create the missing tables.</li><li>Declare the checks, then the routes.</li><li>Schedule the background tasks.</li><li>Listen on the port, then connect the Discord bot.</li></ol>
<p>Shutdown is just as careful: no new tasks, a few seconds’ wait for the ones in progress, then the database is closed. Before this, every restart left errors in the log.</p>
<h2>The day the site froze</h2>
<p>On the old Raspberry Pi, the site sometimes froze for more than 10 seconds, for everyone. One cause: a file read with <code>readFileSync</code>. That <i>Sync</i> means “I wait without doing anything else”. On a slow memory card, Node stood in front of the oven.</p>
<p>The fix: keep small files in memory, and read the others asynchronously.</p>`,
  ateliers: [{ id: 'demarrage', type: 'javascript', titre: 'Refuse to start without a secret', consigne: '<p>Complete <code>start</code>: if <code>settings.SECRET</code> is missing, it returns <code>"Stopped: SECRET missing"</code>. Otherwise, it returns <code>"Started on port …"</code> with the port, or <code>3333</code> by default.</p>',
    indice: 'At the beginning: <code>if (!settings.SECRET) { return "Stopped: SECRET missing"; }</code>. The <code>!</code> means “not”.',
    depart: 'function start(settings) {\n  const port = settings.PORT || 3333;\n  return "Started on port " + port;\n}\n\nconsole.log(start({}));\nconsole.log(start({ SECRET: "example" }));', solution: 'function start(settings) {\n  if (!settings.SECRET) { return "Stopped: SECRET missing"; }\n  const port = settings.PORT || 3333;\n  return "Started on port " + port;\n}\n\nconsole.log(start({}));\nconsole.log(start({ SECRET: "example" }));',
    attendu: { tests: [{ expression: 'start({ PORT: 80 })', vaut: 'Stopped: SECRET missing', message: 'Without SECRET, the program must not start.' }, { expression: 'start({ SECRET: "x" })', vaut: 'Started on port 3333', message: 'With a SECRET, it must start on 3333 by default.' }, { expression: 'start({ SECRET: "x", PORT: 80 })', vaut: 'Started on port 80', message: 'The chosen port must be respected.' }] } }],
  questions: [
    { id: 'garde', q: 'What does <code>requireAdmin</code> do in the route?', choix: ['It creates an administrator', 'It stops the request if the person isn’t an administrator', 'It sorts the stock'], bonne: 1, explication: 'The next function only runs if this check is passed.' },
    { id: 'natif', q: 'Why not copy <code>node_modules</code> from a PC to a Raspberry Pi?', choix: ['It’s forbidden', 'Part of the code is built for one type of processor', 'The folder is empty'], bonne: 1, explication: 'You rerun the installation on each machine.' },
    { id: 'secret', q: 'Why refuse to start without a secret?', choix: ['To avoid a site open with a guessable value', 'To save memory', 'To warn eBay'], bonne: 0, explication: 'The mistake shows up right away, instead of being found by a stranger.' }
  ]
});
