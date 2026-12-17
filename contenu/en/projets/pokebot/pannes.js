COURS.registre.chapitre({
  id: 'pannes', projet: 'pokebot', titre: 'Troubleshooting PokéBot',
  resume: 'You’ll learn to start from a symptom and trace it back to the cause, with real failures from the project.',
  notions: ['depannage', 'service', 'http'],
  exemples: {
    depannage: { section: 'real-failures', texte: 'six real failures, their cause and their fix.' },
    service: { section: 'four-windows-into-the-site', texte: 'the service’s log, the first place to look.' },
    http: { section: 'starting-from-the-symptom', texte: 'an error code that says where to look.' }
  },
  html: String.raw`
<h2>Four windows into the site</h2>
<ol><li><b>The “Task health” page</b>: each task, its last run, its errors.</li><li><b>The log</b>: an “alive” line every two minutes. If they stop, you know what time the failure began.</li><li><b>A check script</b>: does the site respond? does it serve the right version? is the bot connected?</li><li><b>Discord</b>: the site warns you itself when the disk is filling up or a backup is missing.</li></ol>
<h2>Starting from the symptom</h2>
<pre>Does the site open on its own machine?
 ├─ no ► the service: state, then log
 └─ yes ► does it open from the Internet?
           ├─ error 530 ► the tunnel
           ├─ error 502 ► the link between tunnel and site
           └─ yes ► the problem comes from a specific function</pre>
<p>Each question eliminates half of the possibilities.</p>
<h2>Real failures</h2>
<table><tr><th>Symptom</th><th>Cause</th><th>Fix</th></tr>
<tr><td>A page no longer opens after an update</td><td>old file in the cache</td><td>reload without cache, then hashes in the addresses</td></tr>
<tr><td>The site freezes at times</td><td>blocking file read</td><td>asynchronous read</td></tr>
<tr><td>Stops every 1 hour 35 minutes</td><td>memory never returned: a <b>memory leak</b></td><td>keep only the useful part of each page</td></tr>
<tr><td>“0 listings” for three days</td><td>Vinted’s page had changed</td><td>adapt the reading, watch for zeros</td></tr>
<tr><td>Duplicate alerts</td><td>two copies of the program</td><td>stop one</td></tr>
<tr><td>The program no longer starts after a power cut</td><td>damaged library</td><td>reinstall it with <code>npm ci</code></td></tr></table>
<h2>What these failures have in common</h2>
<ul><li>The most visible message isn’t always the cause.</li><li>A <b>regular</b> stop, like every 1 hour 35 minutes, gives away something that’s filling up.</li><li>After each failure, the project added a safeguard or an alert. A failure that’s understood must not come back silently.</li></ul>`,
  ateliers: [{ id: 'enquete', type: 'terminal', systeme: 'linux', titre: 'The full investigation', consigne: '<p>The bot sends nothing anymore and the site doesn’t respond. Find the cause with the log, free up space <b>without touching <code>prices.db</code></b>, restart the <code>bot</code> service and check with <code>curl http://localhost:3333</code>.</p>',
    indice: '<code>journalctl -u bot -n 5</code>, then <code>df -h</code>, then <code>ls -l</code>. The culprit is <code>old-log.log</code>.',
    fichiers: { 'prices.db': 'sales: 1250\n', 'old-log.log': 'lots of lines\n', 'server.js': '// the site\n' }, machine: { disque: { base: 30, fichiers: { 'old-log.log': 58, 'prices.db': 12 } }, services: { bot: { etat: 'failed', port: 3333, reponse: 'PokéBot is online', journal: ['Alive', 'Alive', 'Error: disk full, cannot write'], si: { disque: 90 }, panne: 'Error: disk full, cannot write' } } },
    solution: ['systemctl status bot', 'journalctl -u bot -n 5', 'df -h', 'ls -l', 'rm old-log.log', 'sudo systemctl restart bot', 'curl http://localhost:3333'], attendu: [{ service: ['bot', 'active'] }, { existe: 'prices.db' }, { affiche: 'PokéBot is online' }], bravo: 'You just troubleshot a site, from observation to verification.' }],
  questions: [
    { id: 'regulier', q: 'A program stops about every 95 minutes. What do you suspect?', choix: ['Something that’s gradually filling up', 'A hacker', 'Chance'], bonne: 0, explication: 'A memory leak reaches the limit at a regular pace.' },
    { id: 'vie', q: 'What is an “alive” line every two minutes for?', choix: ['To fill the log', 'To know when the program stopped', 'To keep it company'], bonne: 1, explication: 'The last line gives the time of the failure, to within two minutes.' },
    { id: 'apres', q: 'What should you do after fixing it?', choix: ['Forget it', 'Add something to prevent or detect the same failure', 'Change languages'], bonne: 1, explication: 'That’s how a project becomes solid.' }
  ]
});
