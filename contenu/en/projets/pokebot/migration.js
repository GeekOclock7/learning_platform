COURS.registre.chapitre({
  id: 'migration', projet: 'pokebot', titre: 'Changing machines',
  resume: 'You’ll learn how the site moved from the Raspberry Pi to a Linux running inside Windows, step by step, with a way back.',
  notions: ['virtualisation', 'deploiement', 'service', 'sauvegarde', 'installer-logiciel', 'script', 'sed', 'bac-a-sable', 'tache-de-fond'],
  exemples: {
    'virtualisation': { section: 'preparing-windows-once', texte: 'Debian runs inside Windows, and stays on without anyone logging in.' },
    'deploiement': { section: 'moving-the-data', texte: 'a move in two scripts, without erasing anything.' },
    'service': { section: 'the-same-service-with-a-drop-in', texte: 'the Pi’s service file, extended without being edited.' },
    'sauvegarde': { section: 'the-backup-that-catches-up', texte: 'a backup made at the next startup if the PC was off.' },
    'installer-logiciel': { section: 'installing-in-debian', texte: 'a script that installs everything and can safely be run again.' },
    'script': { section: 'installing-in-debian', texte: 'a script that refuses a wrong folder before starting.' },
    'sed': { section: 'the-same-service-with-a-drop-in', texte: 'a service file template filled in with sed.' },
    'bac-a-sable': { section: 'installing-in-debian', texte: 'the bot’s browser is tried with its sandbox.' },
    'tache-de-fond': { section: 'night-time-schedules', texte: 'tasks counted from startup, not at a fixed time.' }
  },
  html: String.raw`
<p>The Raspberry Pi kept freezing. Since December 17, 2026, PokéBot has run on a Windows laptop: more memory, a real disk, and a battery that protects against short power cuts.</p>
<p>But it doesn’t run “on Windows” directly. It runs in <b>Debian</b>, a Linux, installed inside Windows with <a href="#/notion/virtualisation">WSL 2</a>. So the services, commands and scripts are the Pi’s.</p>
<div class="note"><p>A first plan replaced each Linux tool with a Windows tool: a home-made supervisor, scheduled tasks, PowerShell scripts. It was dropped before being used: keeping the same tools as on the Pi was simpler and safer.</p></div>
<h2>What changes, what stays</h2>
<p>The code, the database and the site’s address stay the same. That’s the benefit of separating three things: the <b>code</b> on GitHub, the <b>data</b> in a file, and the <b>settings</b> in <code>.env</code>.</p>
<table><tr><th></th><th>On the Pi</th><th>On the PC</th></tr><tr><td>System</td><td>Linux, directly</td><td>Debian in WSL 2</td></tr><tr><td>Startup</td><td>systemd services</td><td>the same services</td></tr><tr><td>Service memory</td><td>700 MB at most</td><td>3 GB at most</td></tr><tr><td>4:30 restart</td><td>yes</td><td>removed</td></tr><tr><td>Backup</td><td>USB stick</td><td>folder on the Windows side</td></tr><tr><td>Bot’s browser</td><td>the system’s Chromium</td><td>Debian’s Chromium</td></tr></table>
<h2>Preparing Windows, once</h2>
<p>A PowerShell script, run only once as administrator:</p><ul><li>sets the memory and processors Debian may take, in <code>.wslconfig</code>;</li><li>keeps Windows from shutting Debian down when nobody uses it, and turns on systemd;</li><li>turns off sleep, and the effect of closing the lid;</li><li>opens the site’s port to private networks only;</li><li>creates a scheduled task that starts Debian when Windows starts.</li></ul>
<p>The trick of that task fits in one line:</p><pre>$action = New-ScheduledTaskAction -Execute "$env:SystemRoot\System32\wsl.exe" -Argument "-d $Distro --exec sleep infinity"</pre>
<p>It starts Debian and makes it run <code>sleep infinity</code>, a wait that never ends. As long as it runs, the virtual machine stays on, and with it systemd and PokéBot. Nobody needs to log in.</p>
<h2>Installing in Debian</h2>
<p>In the Debian terminal, a bash script does the rest. It can safely be run again: it skips what’s already done. It turns on systemd if needed, installs Chromium, Node.js and the tunnel tool, reinstalls the libraries on the spot, then creates the services.</p><p>It starts by refusing a wrong location:</p><pre>case "$APP_DIR" in /mnt/*) echo "❌ The site is in a Windows folder ($APP_DIR): too slow, and the SQLite database gets damaged there."; exit 1 ;; esac</pre>
<p><code>/mnt/…</code> is the Windows disk seen from Linux. The project must be in Debian’s folders.</p>
<p>It also checks that Chromium starts <b>with its sandbox</b>. The bot visits pages written by others: the protection stays on. A fallback setting exists, but it’s only set if the test fails, with a warning in the log.</p>
<h2>The same service, with a drop-in</h2>
<p>The service file is the repository’s, shared by the Pi and the PC. The script fills it in with <code>sed</code>, then adds a <b>drop-in</b> specific to the PC:</p><pre>sed -e "s#__APP_DIR__#$APP_DIR#g" -e "s#__APP_USER__#$APP_USER#g" deploy/pokebot.service | sudo tee /etc/systemd/system/pokebot.service</pre><pre># /etc/systemd/system/pokebot.service.d/pc-portable.conf
[Service]
Environment=NODE_OPTIONS=--max-old-space-size=1536
MemoryHigh=2500M
MemoryMax=3G</pre>
<p>The shared file keeps the Pi’s limits: 384 MB for JavaScript, 700 MB in all. The drop-in raises them to 1.5 GB and 3 GB, without touching the shared file. <code>MemoryHigh</code> slows the service down before it reaches <code>MemoryMax</code>, the cap. The limit isn’t removed: if PokéBot runs away, it’s the one stopped, not the PC.</p>
<h2>The backup that catches up</h2>
<p>The backup keeps its time, 5:30, thanks to a systemd timer:</p><pre>[Timer]
OnCalendar=*-*-* 05:30:00
Persistent=true</pre>
<p><code>Persistent=true</code>: if the PC was off at 5:30, the backup is made at the next startup. On the Pi, the restart timer had <code>false</code>: a missed restart didn’t need catching up.</p>
<p>The copies go to a folder on the Windows side, synced with OneDrive when it exists. The <code>wslpath</code> command translates the Windows path into a Linux path. A folder on the same disk protects against a damaged database, not against a disk failure: online syncing adds a copy elsewhere.</p>
<h2>Moving the data</h2>
<ol><li><b>On the Pi</b>, the export script stops PokéBot and the tunnel, and keeps them from starting again. It copies the database cleanly, checks it, adds what isn’t on GitHub (settings, secrets, sessions) and packs everything into an archive on the USB stick.</li><li><b>In Debian</b>, the import script sets aside any data already there, in a dated folder: nothing is erased. It installs the archive, checks the database, then offers to delete the archive, which contains the secrets.</li></ol>
<p>Everything that can be prepared is prepared while the Pi still serves the site. The outage only starts with the export.</p>
<h2>Never both at once</h2>
<p>If both machines run at the same time, there are two bots and two databases contradicting each other. That’s why the export stops the Pi and keeps it from restarting on its own.</p>
<h2>If the Pi won’t start anymore</h2>
<p>The fallback plan starts from the latest backup. The USB stick is plugged into the PC, then made visible in Debian with a mount. You lose what happened since, and the secrets have to be recovered separately. A good plan covers the case where the old machine is already dead.</p>
<h2>Checking for real</h2>
<ol><li>The site answers on the PC, on <code>localhost</code>.</li><li>The check script reports nothing.</li><li>The site opens from a phone, off the home Wi-Fi.</li><li>The bot answers a command.</li><li>After a full Windows restart, everything comes back without touching the keyboard.</li><li>The next day, a backup was indeed made.</li></ol>
<p>The Pi stays off but <b>intact</b> for a few days. You only wipe the old one once the new one has proven itself.</p>
<h2>Going back</h2>
<p>The way back is ready too. First you stop everything in Debian:</p><pre>sudo systemctl disable --now pokebot cloudflared pokebot-sauvegarde.timer</pre><p>then you reactivate the Pi with its script. The order stays the same: <b>stop one before starting the other</b>.</p>
<h2>Everyday actions</h2>
<p>These are the Pi’s commands, typed in the Debian terminal:</p><table><tr><th>To…</th><th>Command</th></tr><tr><td>see the state</td><td><code>systemctl is-active pokebot cloudflared pokebot-sauvegarde.timer</code></td></tr><tr><td>follow the log</td><td><code>journalctl -u pokebot -f</code></td></tr><tr><td>restart</td><td><code>sudo systemctl restart pokebot</code></td></tr><tr><td>update</td><td><code>bash deploy/mettre-a-jour.sh</code>, from the project folder</td></tr></table>
<p>From Windows, the files show up in File Explorer, under <code>\\wsl$\Debian\</code>. Careful: <code>wsl --shutdown</code>, in PowerShell, turns Debian off, so PokéBot too. You start it again with the scheduled task.</p>
<p>To reconnect eBay, <code>node login-ebay.js</code> opens a Chromium window: under WSL, it shows up on the Windows desktop.</p>
<h2>Night-time schedules</h2>
<p>The price recalculation and the database maintenance have no time in the code. They’re counted <b>from startup</b>:</p><pre>setTimeout(recalculateAllPrices, 30 * 60000);   // 30 min after startup
setInterval(recalculateAllPrices, 24 * 3600000); // then every 24 h
setTimeout(maintenance, 20 * 60000);             // 20 min after startup
setInterval(maintenance, 24 * 3600000);</pre>
<p>On the Pi, the forced 4:30 restart put them around 4:50 and 5:00. On the PC, that restart no longer exists: their time depends on the last startup, after an update for example. The 5:30 backup stays fixed: a systemd timer starts it, not the server.</p>`,
  ateliers: [{ id: 'demenager', type: 'terminal', systeme: 'linux', titre: 'A mini move', consigne: '<p>The <code>old</code> folder contains the project. Prepare <code>new</code> with a copy of <code>prices.db</code> and <code>.env</code>, <b>without removing anything</b> from the old one. First stop the <code>old</code> service, and start the <code>new</code> service at the end.</p>',
    indice: '<code>sudo systemctl stop old</code>, <code>mkdir new</code>, <code>cp old/prices.db old/.env new</code>, then <code>sudo systemctl start new</code>.',
    fichiers: { 'old/prices.db': 'sales: 1250\n', 'old/.env': 'PORT=3333\n' }, machine: { services: { old: { etat: 'active', port: 3333, reponse: 'old', journal: ['Service started'] }, new: { etat: 'inactive', port: 3333, reponse: 'new', journal: ['Never started'], si: { fichier: 'new/.env', contient: 'PORT=3333' }, panne: 'Error: new/.env not found' } } },
    solution: ['sudo systemctl stop old', 'mkdir new', 'cp old/prices.db old/.env new', 'sudo systemctl start new'], attendu: [{ contient: ['new/prices.db', '1250'] }, { contient: ['new/.env', 'PORT=3333'] }, { existe: 'old/prices.db' }, { service: ['old', 'inactive'] }, { service: ['new', 'active'] }] }],
  questions: [
    { id: 'avant', q: 'Why prepare the new machine before stopping the old one?', choix: ['To shorten the outage', 'To wear both out', 'Because Windows requires it'], bonne: 0, explication: 'The site stays online during all the preparation.' },
    { id: 'deux', q: 'Why never run both machines together?', choix: ['It uses too much power', 'Two bots and two different databases', 'The domain name disappears'], bonne: 1, explication: 'The data would split, and alerts would arrive twice.' },
    { id: 'garder', q: 'When do you wipe the old machine?', choix: ['Right away', 'After a few days without problems', 'Before starting'], bonne: 1, explication: 'As long as it’s intact, going back is possible.' },
    { id: 'allume', q: 'What keeps Debian on without anyone logging in?', choix: ['A scheduled task that starts an endless wait', 'The screen being on', 'The Discord bot'], bonne: 0, explication: 'As long as <code>sleep infinity</code> runs, the virtual machine stays on.' },
    { id: 'complement', q: 'Why raise the memory in a drop-in rather than in the service file?', choix: ['The repository’s file stays shared by the Pi and the PC', 'It’s faster', 'systemd forbids changing a card'], bonne: 0, explication: 'The drop-in only applies to this machine.' },
    { id: 'horaire', q: 'On the PC, when does the database maintenance run?', choix: ['Always at 4:50', 'Twenty minutes after the last startup, then every 24 h', 'Never'], bonne: 1, explication: 'Without the 4:30 restart, the time varies.' },
    { id: 'retour', q: 'In what order do you go back to the Pi?', choix: ['Start the Pi, then stop the PC', 'Both at once', 'Stop the PC, then start the Pi'], bonne: 2, explication: 'Never two machines at the same time.' }
  ]
});
