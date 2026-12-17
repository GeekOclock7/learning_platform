COURS.registre.chapitre({
  id: 'migration', projet: 'pokebot', titre: 'Changing machines',
  resume: 'You’ll learn how to plan a site move step by step, with a way back.',
  notions: ['deploiement', 'service', 'sauvegarde', 'installer-logiciel', 'arret-propre', 'script', 'tache-de-fond'],
  exemples: {
    deploiement: { section: 'the-order-of-operations', texte: 'a plan that keeps the site online as long as possible.' },
    service: { section: 'windows-has-no-systemd', texte: 'a small program that plays the caretaker’s role on Windows.' },
    sauvegarde: { section: 'keeping-an-exit-door', texte: 'the old machine stays untouched for a few days.' },
    'installer-logiciel': { section: 'preparing-the-pc', texte: 'three pieces of software installed by name.' },
    'arret-propre': { section: 'what-the-supervisor-does', texte: 'a program that restarts another depending on its exit code.' },
    'script': { section: 'everyday-actions', texte: 'a single script for five common actions.' },
    'tache-de-fond': { section: 'starting-with-nobody-around', texte: 'a scheduled task that starts when the machine turns on.' }
  },
  html: String.raw`
<p>The Raspberry Pi kept freezing. The project prepared the move to a laptop running Windows: more memory, a real disk, and a battery that protects against short power cuts.</p>
<div class="note"><p>This chapter describes the plan prepared in December 2026. At that date, the Windows scripts hadn’t yet been tried on a real machine.</p></div>
<h2>What changes, what stays</h2>
<p>The code, the database and the site’s address stay the same. Only the machine changes. This is the benefit of having separated three things: the <b>code</b> on GitHub, the <b>data</b> in a file, and the <b>settings</b> in <code>.env</code>.</p>
<h2>Preparing the PC</h2>
<pre>winget install --id OpenJS.NodeJS.LTS -e
winget install --id Git.Git -e
winget install --id Cloudflare.cloudflared -e
git clone https://github.com/… C:\pokebot</pre><p>Three pieces of software, then the code. You have to close and reopen PowerShell before going on, so it finds the new programs. The folder must not be in OneDrive: syncing would touch the database while it’s open, and could damage it.</p><p>The libraries are reinstalled on the spot: the processor isn’t from the same family.</p>
<h2>Windows has no systemd</h2>
<table><tr><th>On the Pi</th><th>On the PC</th></tr><tr><td>systemd service</td><td>scheduled task and supervisor</td></tr><tr><td>backup timer</td><td>scheduled task at the same time</td></tr><tr><td>systemd log</td><td>log files, one per day</td></tr></table>
<p>So the project contains a small <b>supervisor</b>, written in JavaScript. Windows starts it at boot. It launches PokéBot, records what it writes, and restarts it if it stops on an error.</p>
<p>Another difference: Linux can politely ask a program to stop. Windows cuts it off more brutally. So the supervisor first sends a message, and PokéBot closes its database cleanly.</p>
<h2>What the supervisor does</h2>
<table><tr><th>The program stops with…</th><th>The supervisor…</th></tr><tr><td>code 0</td><td>leaves it stopped: it was intended</td></tr><tr><td>code 75</td><td>restarts it: someone clicked “Restart”</td></tr><tr><td>any other code</td><td>restarts it: it crashed</td></tr></table><p>It writes one log per day and runs the site check after every startup. It also receives orders, only from the machine itself.</p><p>To stop, it sends a message to the program, its “child” (<code>arret</code> is French for “stop”):</p><pre>process.on('message', m =&gt; {
  if (m === 'arret') gracefulShutdown('stop requested');
});</pre>
<h2>Starting with nobody around</h2>
<p>A Windows <b>scheduled task</b> starts the supervisor when the machine turns on, even if nobody logs in. The account’s password isn’t stored. It works on battery and has no time limit. A second task makes the backup at 5:30 a.m.</p><p>Two settings are easy to forget: preventing <b>sleep</b>, and doing nothing when the lid is closed. A sleeping computer hosts nothing.</p>
<h2>The order of operations</h2>
<ol><li><b>Prepare</b> the PC while the Pi keeps serving the site.</li><li><b>Stop</b> the Pi: the downtime starts here.</li><li><b>Copy</b> the database and the settings.</li><li><b>Start</b> on the PC and check locally, with <code>localhost</code>.</li><li><b>Move the tunnel</b>: the public address now leads to the PC.</li><li><b>Check</b> from a phone, outside the home network.</li></ol>
<p>Everything that can be done before the cutover is done before. The downtime then lasts about twenty minutes instead of several hours.</p>
<h2>What the archive contains</h2>
<p>The export script stops the Pi’s services and notes which ones were running. Then it puts the checked database, the settings and the secrets into a single archive. Nothing is erased.</p><p>This archive contains passwords. It travels over an encrypted connection, with <code>scp</code>, and it is deleted on both sides at the end.</p>
<h2>Never both together</h2>
<p>If both machines run at the same time, there are two bots and two databases contradicting each other. So the export script stops the Pi and prevents it from restarting by itself.</p>
<h2>Keeping an exit door</h2>
<p>The Pi stays off but <b>intact</b> for a few days. If the PC causes trouble, you can go back. You only erase the old one once the new one has proven itself.</p>
<h2>If the Pi no longer starts</h2>
<p>The fallback plan starts from the latest backup. You lose what happened since. The secrets aren’t in it: you have to get them elsewhere. A good plan covers the case where the old machine is already dead.</p>
<h2>Really checking</h2>
<ol><li>The site responds locally.</li><li>The check script reports nothing.</li><li>The site opens from a phone, off the home Wi-Fi.</li><li>The bot answers a command.</li><li>After a full restart, everything comes back without touching the keyboard.</li><li>The next day, a backup was made.</li></ol>
<h2>Going back</h2>
<p>The way back is prepared too: stop the PC, copy its new data to the Pi, then turn the services noted at the start back on. The order stays the same: <b>stop one before starting the other</b>.</p>
<h2>Everyday actions</h2>
<table><tr><th>To…</th><th>Command on the PC</th></tr><tr><td>see the state</td><td><code>pokebot.ps1 etat</code></td></tr><tr><td>follow the log</td><td><code>pokebot.ps1 journal</code></td></tr><tr><td>restart</td><td><code>pokebot.ps1 redemarrer</code></td></tr><tr><td>back up right away</td><td><code>pokebot.ps1 sauvegarder</code></td></tr><tr><td>update</td><td><code>mettre-a-jour.ps1</code></td></tr></table><p>A single script with a few simple words, French ones here: no need to remember long commands.</p>`,
  ateliers: [{ id: 'demenager', type: 'terminal', systeme: 'linux', titre: 'A mini move', consigne: '<p>The <code>old</code> folder contains the project. Prepare <code>new</code> with a copy of <code>prices.db</code> and <code>.env</code>, <b>without removing anything</b> from the old one. First stop the <code>old</code> service, and start the <code>new</code> service at the end.</p>',
    indice: '<code>sudo systemctl stop old</code>, <code>mkdir new</code>, <code>cp old/prices.db old/.env new</code>, then <code>sudo systemctl start new</code>.',
    fichiers: { 'old/prices.db': 'sales: 1250\n', 'old/.env': 'PORT=3333\n' }, machine: { services: { old: { etat: 'active', port: 3333, reponse: 'old', journal: ['Service started'] }, new: { etat: 'inactive', port: 3333, reponse: 'new', journal: ['Never started'], si: { fichier: 'new/.env', contient: 'PORT=3333' }, panne: 'Error: new/.env not found' } } },
    solution: ['sudo systemctl stop old', 'mkdir new', 'cp old/prices.db old/.env new', 'sudo systemctl start new'], attendu: [{ contient: ['new/prices.db', '1250'] }, { contient: ['new/.env', 'PORT=3333'] }, { existe: 'old/prices.db' }, { service: ['old', 'inactive'] }, { service: ['new', 'active'] }] }],
  questions: [
    { id: 'avant', q: 'Why prepare the new machine before stopping the old one?', choix: ['To shorten the downtime', 'To wear out both', 'Because Windows requires it'], bonne: 0, explication: 'The site stays online during the whole preparation.' },
    { id: 'deux', q: 'Why never run both machines together?', choix: ['It uses too much power', 'Two bots and two different databases', 'The domain name disappears'], bonne: 1, explication: 'The data would diverge, and alerts would arrive in duplicate.' },
    { id: 'garder', q: 'When should you erase the old machine?', choix: ['Right away', 'After a few days without problems', 'Before starting'], bonne: 1, explication: 'As long as it’s intact, going back is possible.' },
    { id: 's4u', q: 'Why keep the PC from going to sleep?', choix: ['A sleeping computer no longer hosts the site', 'To save power', 'To protect the screen'], bonne: 0, explication: 'The site must respond day and night.' },
    { id: 'secours', q: 'What is missing from a daily backup to rebuild everything?', choix: ['The database', 'The secrets', 'The sales'], bonne: 1, explication: 'They are kept apart.' },
    { id: 'retour', q: 'In which order do you go back to the Pi?', choix: ['Start the Pi, then stop the PC', 'Both at the same time', 'Stop the PC, then start the Pi'], bonne: 2, explication: 'Never two machines at once.' }
  ]
});
