COURS.registre.notion({
  id: 'reglages-secrets', titre: 'Settings and secrets', synonymes: ['.env', 'environment variable', 'secret'],
  theme: 'services', niveau: 'débutant', duree: '8 min', avant: ['api', 'nodejs'],
  resume: 'You’ll be able to keep settings separate from code, and keep a password out of the project.',
  html: String.raw`
<p>The same program runs on your computer and on a server. The port or the location of the files can change from one machine to another. You don’t change the code because of that. Instead, you give it <b>settings</b> from the outside.</p>
<p>These settings are called <b>environment variables</b>. They are often written in a file named <code>.env</code>:</p>
<pre>PORT=3000
WEATHER_KEY=example-key</pre>
<p>Node.js doesn’t open this file by itself. You point it to the file at launch, with <code>node --env-file=.env server.js</code>, or the program uses a library such as <code>dotenv</code>. After that, it reads the settings like this:</p>
<pre>const port = process.env.PORT || 8080;</pre>
<p>“The PORT setting, or 8080 if it doesn’t exist.”</p>
<div class="analogie"><p>A lamp is the same everywhere. You adjust the height and the bulb at home, without sending the lamp back to the factory.</p></div>
<h2>Secrets</h2>
<p>A <b>secret</b> gives access to something: a password, an API key, a token. It is <b>never written in the code</b>, because code gets shared. It goes in <code>.env</code>, and that file never leaves the machine.</p>
<p>What you share instead is a template, <code>.env.example</code>, with the names but without the values.</p>
<div class="attention"><p>If a secret is published, even for a minute, you must <b>replace</b> it with the service it belongs to. Deleting it is not enough: it may have been copied.</p></div>`,
  ateliers: [{ id: 'modele', type: 'terminal', systeme: 'linux', titre: 'Change a setting without touching the code', consigne: '<p>In the <code>site</code> folder, the <code>.env</code> file is missing. Create it from the <code>.env.example</code> template, then add the line <code>PORT=4000</code> at the end.</p>',
    indice: 'A file whose name starts with a dot is hidden: <code>ls -a</code> shows it. Copy with <code>cp .env.example .env</code>, then <code>echo PORT=4000 &gt;&gt; .env</code>.',
    fichiers: { 'site/server.js': 'const port = process.env.PORT || 8080;\n', 'site/.env.example': 'WEATHER_KEY=\n' }, depart: 'site', solution: ['ls -a', 'cp .env.example .env', 'echo PORT=4000 >> .env'],
    attendu: [{ contient: ['site/.env', 'WEATHER_KEY='] }, { contient: ['site/.env', 'PORT=4000'] }, { contient: ['site/server.js', '|| 8080'] }] }],
  pieges: String.raw`<ul><li><b>Forgetting to restart.</b> Settings are read when the program starts.</li>
<li><b>Sharing a screenshot.</b> Check that no secret appears in it.</li></ul>`,
  questions: [
    { id: 'ou', q: 'Where should you store an API key?', choix: ['In the code, with a comment', 'In <code>.env</code>, which stays on the machine', 'In the HTML page'], bonne: 1, explication: 'Code gets shared; <code>.env</code> must never be.' },
    { id: 'defaut', q: 'What is <code>process.env.PORT || 8080</code> if no setting exists?', choix: ['8080', '0', 'An error'], bonne: 0, explication: '<code>||</code> provides the fallback value.' },
    { id: 'fuite', q: 'A key was published, then deleted five minutes later. It is still safe.', vf: false, explication: 'Bots constantly scan for published keys. You need to create a new one and disable the old one.' }
  ],
  retenir: ['Settings stay out of the code.', 'A secret never goes in the code or in a message.', 'A published secret must be replaced.']
});
