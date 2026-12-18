COURS.registre.chapitre({
  id: 'pannes', projet: 'pokebot', titre: 'Troubleshooting PokéBot',
  resume: 'You’ll learn to start from a symptom and trace it back to the cause, with real failures from the project.',
  notions: ['depannage', 'service', 'http', 'surveillance', 'memoire-pleine', 'disque-montage', 'tube-redirection', 'profilage'],
  exemples: {
    depannage: { section: 'real-failures', texte: 'six real failures, their cause and their fix.' },
    service: { section: 'four-windows-into-the-site', texte: 'the service’s log, the first place to look.' },
    http: { section: 'starting-from-the-symptom', texte: 'an error code that says where to look.' },
    'surveillance': { section: 'reading-pokebot-s-log', texte: 'an “alive” line whose absence is a signal.' },
    'memoire-pleine': { section: 'real-failures', texte: 'a crash every 1 hour 35, given away by its regularity.' },
    'disque-montage': { section: 'when-the-disk-fills-up', texte: 'what to delete, and what never to touch.' },
    'tube-redirection': { section: 'reading-pokebot-s-log', texte: 'keeping only the important lines of a long log.' },
    'profilage': { section: 'the-black-box-for-freezes', texte: 'an almost empty profile, pointing at the disk.' }
  },
  html: String.raw`
<h2>Four windows into the site</h2>
<ol><li><b>The “Task health” page</b>: each task, its last run, its errors.</li><li><b>The log</b>: an “alive” line every two minutes. If they stop, you know what time the failure began.</li><li><b>A check script</b>: does the site respond? does it serve the right version? is the bot connected?</li><li><b>Discord</b>: the site warns you itself when the disk is filling up or a backup is missing.</li></ol>
<h2>Reading PokéBot’s log</h2>
<p>The real lines are in French. Here they are, translated:</p><table><tr><th>Line</th><th>Meaning</th></tr><tr><td>“alive”, with the memory used</td><td>all is well; if these lines stop, the program is frozen</td></tr><tr><td>“Blocked for 850 ms”</td><td>nothing moved during that time; the line names the tasks under way</td></tr><tr><td>“Market values calculated”</td><td>the nightly calculation is done</td></tr><tr><td>“Restart requested”</td><td>someone used the button</td></tr></table><pre>journalctl -u pokebot --since "-2 h" | grep -E "Blocage|Error"</pre><p>“The last two hours, but only the lines that contain one of these words.” <code>Blocage</code> is the French word for a blocked moment.</p>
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
<h2>Other symptoms</h2>
<table><tr><th>Symptom</th><th>Likely cause</th><th>What to do</th></tr><tr><td><code>Cannot find module</code></td><td>a missing or damaged library</td><td>reinstall them</td></tr><tr><td><code>Could not locate the bindings file</code></td><td>the compiled part of a library is missing</td><td>rebuild it for this machine</td></tr><tr><td><code>heap out of memory</code></td><td>memory is full</td><td>look for the task that keeps growing</td></tr><tr><td>no more requests to eBay</td><td>the day’s budget is spent</td><td>nothing: it starts again the next day</td></tr><tr><td>“session expired”</td><td>the eBay login has ended</td><td>log in again</td></tr><tr><td>the bot is silent</td><td>wrong token or channel</td><td>check the setting, without ever displaying the token</td></tr><tr><td>the machine answers on the network, but not over SSH</td><td>the system is frozen</td><td>cut the power, wait, then read the end of the previous log</td></tr></table>
<h2>When the disk fills up</h2>
<p>The site warns before it is full. A script erases only what recreates itself: old logs, installation copies, the browser’s cache. It never touches the database or the backups.</p><p>A trap: the command that compacts the database needs room to work. On a full disk, it can’t help you.</p>
<h2>What these failures have in common</h2>
<ul><li>The most visible message isn’t always the cause.</li><li>A <b>regular</b> stop, like every 1 hour 35 minutes, gives away something that’s filling up.</li><li>After each failure, the project added a safeguard or an alert. A failure that’s understood must not come back silently.</li></ul>
<h2>After the repair</h2>
<p>A restart that seems to work isn’t enough. Wait for the “alive” line, run the check script, then keep an eye on the log for a few minutes.</p>
<h2>The golden rules</h2>
<ol><li>Only one machine runs the site at a time.</li><li>Never copy an open database by hand.</li><li>Never change the code directly on the site’s machine.</li><li>Before a risky action, have a backup less than 24 hours old.</li><li>No secrets in a message, or in a log you share.</li></ol>
<h2>The black box for freezes</h2>
<p>To find out why the site froze, the server can record a processor profile with Node.js’s <code>inspector</code> module. It’s only active if a setting asks for it in <code>.env</code>, then after a restart: profiling all the time costs resources.</p><p>The result was surprising: during freezes, almost no calculation. Node.js was <b>waiting</b> for the Pi’s memory card. The cause was the disk, not the code. Measure first, conclude after.</p>`,
  ateliers: [{ id: 'enquete', type: 'terminal', systeme: 'linux', titre: 'The full investigation', consigne: '<p>The bot sends nothing anymore and the site doesn’t respond. Find the cause with the log, free up space <b>without touching <code>prices.db</code></b>, restart the <code>bot</code> service and check with <code>curl http://localhost:3333</code>.</p>',
    indice: '<code>journalctl -u bot -n 5</code>, then <code>df -h</code>, then <code>ls -l</code>. The culprit is <code>old-log.log</code>.',
    fichiers: { 'prices.db': 'sales: 1250\n', 'old-log.log': 'lots of lines\n', 'server.js': '// the site\n' }, machine: { disque: { base: 30, fichiers: { 'old-log.log': 58, 'prices.db': 12 } }, services: { bot: { etat: 'failed', port: 3333, reponse: 'PokéBot is online', journal: ['Alive', 'Alive', 'Error: disk full, cannot write'], si: { disque: 90 }, panne: 'Error: disk full, cannot write' } } },
    solution: ['systemctl status bot', 'journalctl -u bot -n 5', 'df -h', 'ls -l', 'rm old-log.log', 'sudo systemctl restart bot', 'curl http://localhost:3333'], attendu: [{ service: ['bot', 'active'] }, { existe: 'prices.db' }, { affiche: 'PokéBot is online' }], bravo: 'You just troubleshot a site, from observation to verification.' }],
  questions: [
    { id: 'regulier', q: 'A program stops about every 95 minutes. What do you suspect?', choix: ['Something that’s gradually filling up', 'A hacker', 'Chance'], bonne: 0, explication: 'A memory leak reaches the limit at a regular pace.' },
    { id: 'vie', q: 'What is an “alive” line every two minutes for?', choix: ['To fill the log', 'To know when the program stopped', 'To keep it company'], bonne: 1, explication: 'The last line gives the time of the failure, to within two minutes.' },
    { id: 'apres', q: 'What should you do after fixing it?', choix: ['Forget it', 'Add something to prevent or detect the same failure', 'Change languages'], bonne: 1, explication: 'That’s how a project becomes solid.' },
    { id: 'blocage', q: 'What does “Blocked for 850 ms” mean?', choix: ['The program couldn’t do anything during that time', 'The site was hacked', 'The disk is full'], bonne: 0, explication: 'The line names what was running at that moment.' },
    { id: 'copier', q: 'The disk is full. What do you delete first?', choix: ['The database', 'What recreates itself', 'The backups'], bonne: 1, explication: 'Old logs and temporary files.' },
    { id: 'verifier', q: 'The site responds after a restart. Are you done?', choix: ['Yes', 'Yes, if the page looks nice', 'No: you keep checking for a few minutes'], bonne: 2, explication: 'The cause may still be there.' },
    { id: 'boite-noire', q: 'How is the black box turned on?', choix: ['With a setting in .env, then a restart', 'It always runs', 'Through Discord'], bonne: 0, explication: 'It’s off by default.' },
    { id: 'profil-vide', q: 'What did an almost empty profile during a freeze mean?', choix: ['The code calculated too much', 'The program was waiting for the disk', 'The profile was broken'], bonne: 1, explication: 'The cause was outside.' }
  ]
});
