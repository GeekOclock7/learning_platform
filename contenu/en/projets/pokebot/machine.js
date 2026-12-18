COURS.registre.chapitre({
  id: 'machine', projet: 'pokebot', titre: 'The Raspberry Pi',
  resume: 'You’ll learn how to keep a site alive on a computer the size of a credit card, and recognize its limits.',
  notions: ['service', 'ssh', 'droits-linux', 'tache-de-fond', 'materiel', 'installer-logiciel', 'memoire-pleine', 'surveillance'],
  exemples: {
    service: { section: 'the-service-file', texte: 'the file that asks Linux to keep PokéBot alive.' },
    ssh: { section: 'no-screen-or-keyboard', texte: 'a machine controlled only remotely.' },
    'droits-linux': { section: 'to-each-their-own-permissions', texte: 'the site runs without administrator rights.' },
    'tache-de-fond': { section: 'a-well-run-night', texte: 'restart, maintenance, then backup, in that order.' },
    'materiel': { section: 'its-parts', texte: 'what 1 GB of memory and a slow card force you to do.' },
    'installer-logiciel': { section: 'installing-what-s-needed', texte: 'the first lines of the install script.' },
    'memoire-pleine': { section: 'the-limits', texte: 'a machine frozen because it overflows onto its disk.' },
    'surveillance': { section: 'three-safety-nets', texte: 'a chip that restarts the machine if it stops responding.' }
  },
  html: String.raw`
<p>For its first two months online, PokéBot ran on a <b>Raspberry Pi 3</b>, a small low-cost computer. It uses a few watts, so it can stay on day and night.</p>
<h2>Its parts</h2>
<table><tr><th>Part</th><th>On the Pi</th><th>Consequence</th></tr><tr><td>Memory</td><td>1 GB</td><td>everything must be spread out; two browser tabs at most</td></tr><tr><td>Processor</td><td>4 ARM cores, fairly slow</td><td>an analysis takes longer than on a PC</td></tr><tr><td>Disk</td><td>an 8 GB memory card</td><td>slow, almost full, fragile if the power goes out</td></tr><tr><td>USB drive</td><td>4 GB</td><td>the backups, then the database itself</td></tr><tr><td>Power supply</td><td>5 volts</td><td>too weak, it causes freezes</td></tr></table>
<h2>No screen or keyboard</h2>
<p>The Pi sits in a corner, plugged into the wall. You control it over SSH from a PC. Its system is a version of Linux with no desktop or windows, which leaves more memory for the site.</p>
<h2>Installing what’s needed</h2>
<pre>sudo apt-get update
sudo apt-get install -y chromium build-essential python3 curl</pre><p>The install script starts like this. <code>-y</code> answers “yes” to every question. <code>build-essential</code> contains the tools that build compiled libraries for this processor. Node.js and <code>cloudflared</code> are installed next.</p>
<h2>The important folders</h2>
<table><tr><th>Folder</th><th>Contents</th></tr><tr><td><code>~</code></td><td>the home folder, with the site’s code</td></tr><tr><td><code>/etc/systemd/system/</code></td><td>the descriptions of the services</td></tr><tr><td><code>/mnt/</code></td><td>added disks, like the USB drive</td></tr><tr><td><code>/var/log/</code></td><td>the logs</td></tr><tr><td><code>/tmp</code></td><td>temporary files, erased at restart</td></tr></table>
<h2>The service file</h2>
<p>For PokéBot to start on its own and be restarted after a failure, a small file describes it to Linux. Here is the essential part:</p>
<pre>[Unit]
After=network-online.target

[Service]
ExecStart=/usr/bin/node server.js
Restart=on-failure
RestartSec=5
MemoryMax=700M

[Install]
WantedBy=multi-user.target</pre>
<ul><li><code>After</code>: wait for the network to be ready;</li><li><code>ExecStart</code>: the command to run;</li><li><code>Restart=on-failure</code>: restart if the program stops on an error, after 5 seconds;</li><li><code>MemoryMax</code>: beyond 700 MB, it’s PokéBot that gets stopped, not the whole machine;</li><li><code>WantedBy</code>: the point in the boot process at which to start it. This line takes effect once the service has been enabled with <code>systemctl enable</code>.</li></ul>
<p>A program that stops returns a number, the <b>exit code</b>. Zero means “all is well.” The site’s “Restart” button uses this rule: it deliberately exits with a different number, 75, and Linux restarts it.</p>
<h2>Controlling the service</h2>
<table><tr><th>Command</th><th>Effect</th></tr><tr><td><code>systemctl status pokebot</code></td><td>its state and its latest lines</td></tr><tr><td><code>sudo systemctl restart pokebot</code></td><td>restart it</td></tr><tr><td><code>sudo systemctl enable pokebot</code></td><td>start it whenever the machine turns on</td></tr><tr><td><code>sudo systemctl daemon-reload</code></td><td>read its description again after a change</td></tr><tr><td><code>journalctl -u pokebot -f</code></td><td>follow its log live</td></tr><tr><td><code>journalctl -b -1 -n 30</code></td><td>read the end of the <b>previous</b> boot</td></tr></table><p>The last command is precious after a sudden crash. At first, the system kept its log in memory only: it vanished with the crash. It is now written to disk.</p>
<h2>To each their own permissions</h2>
<p>The site runs under an ordinary account, not as administrator. If it were hacked, the attacker wouldn’t immediately control the whole machine.</p>
<h2>A well-run night</h2>
<table><tr><th>Time</th><th>Task</th></tr><tr><td>4:30 a.m.</td><td>restart, to start again with clean memory</td></tr><tr><td>around 4:50 a.m.</td><td>database maintenance</td></tr><tr><td>5:30 a.m.</td><td>backup</td></tr></table>
<p>The order matters: you back up a database that has just been cleaned, while nobody is using the site. On the PC, the 4:30 restart no longer exists.</p>
<h2>A task at a set time</h2>
<p>On Linux, a <b>timer</b> starts a service at a given time:</p><pre>[Timer]
OnCalendar=*-*-* 04:30:00
Persistent=false</pre><p>The stars mean “any year, any month, any day”. <code>Persistent=false</code>: if the machine was off at that time, it doesn’t make up for it later.</p>
<h2>The limits</h2>
<p>The Pi eventually froze. The suspects: a slow memory card and an underpowered power supply. When memory is full, Linux uses the disk instead: that’s the <b>swap</b>. On a memory card, it’s so slow that everything stops.</p>
<p>So the site moved to a laptop on December 17, 2026: that’s the subject of the chapter <a href="#/projet/pokebot/migration">Changing machines</a>.</p>
<h2>Three safety nets</h2>
<ol><li>A log kept after a restart.</li><li>A memory cap for the service.</li><li>A <b>hardware watchdog</b>: a chip waits for a sign of life every 15 seconds. Without an answer, it restarts the machine.</li></ol><p>The third wasn’t always enough. One day, the Pi had to be unplugged by hand. A protection must be tested for real, not just in its settings.</p>
<h2>Power, the quiet culprit</h2>
<p>When the voltage drops, the Pi slows down and can damage a file being written. A command tells you:</p><pre>vcgencmd get_throttled     # throttled=0x0: no problem</pre><p>One day, the kernel recorded more than a thousand voltage drops. Another time, damaged libraries kept the site from starting: they had to be reinstalled. Before blaming the program, check the cable and the power supply.</p>`,
  ateliers: [{ id: 'pi', type: 'terminal', systeme: 'linux', titre: 'The site stopped responding', consigne: '<p>Connect to the machine <code>pi</code> with the user <code>student</code>. Look at the state of the <code>bot</code> service, read its log, restart it, then come back.</p>',
    indice: '<code>ssh student@pi</code>, <code>systemctl status bot</code>, <code>journalctl -u bot -n 10</code>, <code>sudo systemctl restart bot</code>, <code>exit</code>.',
    machine: { distantes: { pi: { fichiers: { 'bot/server.js': '// the site\n' }, machine: { services: { bot: { etat: 'failed', port: 3333, reponse: 'PokéBot', journal: ['Starting', 'Site open on port 3333', 'Maximum memory reached', 'Program stopped'] } } } } } },
    solution: ['ssh student@pi', 'systemctl status bot', 'journalctl -u bot -n 10', 'sudo systemctl restart bot', 'exit'], attendu: [{ affiche: 'Maximum memory reached' }, { sur: 'pi', service: ['bot', 'active'], message: 'The “bot” service hasn’t restarted yet on the “pi” machine.' }, { hote: 'course' }], bravo: 'The site works again, but the log gave you the real lead: memory.' }],
  questions: [
    { id: 'limite', q: 'Why limit the service’s memory?', choix: ['So the whole machine doesn’t freeze', 'To pay less', 'To speed up the Wi-Fi'], bonne: 0, explication: 'Better a program that gets restarted than a computer that’s stuck.' },
    { id: 'sortie', q: 'A program exits with code 0. What does the system understand?', choix: ['Everything went well', 'There were zero visits', 'It’s a serious error'], bonne: 0, explication: 'With <code>Restart=on-failure</code>, it therefore doesn’t restart it.' },
    { id: 'admin', q: 'Why doesn’t the site run as administrator?', choix: ['It’s slower', 'To limit the damage if it’s hacked', 'Linux forbids it'], bonne: 1, explication: 'You always give the minimum permissions.' },
    { id: 'journal', q: 'Why keep the log on disk?', choix: ['To save memory', 'To share it', 'To read what happened before a sudden crash'], bonne: 2, explication: 'In memory, it vanishes with the crash.' },
    { id: 'commande', q: 'After changing a service’s description, what do you do first?', choix: ['<code>systemctl daemon-reload</code>', '<code>rm</code>', 'Reinstall Linux'], bonne: 0, explication: 'systemd then reads the files again.' }
  ]
});
