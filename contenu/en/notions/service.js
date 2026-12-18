COURS.registre.notion({
  id: 'service', titre: 'Services', synonymes: ['systemd', 'systemctl', 'journalctl'],
  theme: 'exploitation', niveau: 'intermédiaire', duree: '10 min', avant: ['programme', 'lire-commande'],
  resume: 'You’ll be able to keep a program running all the time, and read what it says.',
  html: String.raw`
<p>A site must work day and night, even if nobody is sitting at the computer. You hand it to the system as a <b>service</b>: a program that the system can start by itself, watch, and restart after a failure, if you ask it to.</p>
<div class="analogie"><p>A building caretaker turns on the lights every evening. If a bulb burns out, he replaces it. You don’t have to think about it.</p></div>
<p>On most Linux systems, this caretaker is called <b>systemd</b>. You talk to it with <code>systemctl</code>:</p>
<table><tr><th>Command</th><th>Effect</th></tr><tr><td><code>systemctl status site</code></td><td>shows the state of the “site” service</td></tr><tr><td><code>sudo systemctl restart site</code></td><td>stops it, then starts it again</td></tr><tr><td><code>sudo systemctl stop site</code></td><td>stops it</td></tr><tr><td><code>sudo systemctl start site</code></td><td>starts it now</td></tr><tr><td><code>sudo systemctl enable site</code></td><td>makes it start at every boot</td></tr></table>
<p><code>start</code> and <code>enable</code> go together: the first acts right away, the second for future boots.</p>
<p><code>active (running)</code> means “it works,” <code>failed</code> means “it crashed.”</p>
<h2>Reading the log</h2>
<p>Everything a service writes goes into a log:</p>
<pre>journalctl -u site -n 20</pre>
<p><code>-u site</code> picks the service, <code>-n 20</code> shows the last 20 lines. The cause of a failure is most often found there.</p>
<p>Windows has the equivalent: its own services, and Task Scheduler.</p>
<h2>The file that describes a service</h2>
<p>systemd reads a small unit file per service, for example <code>/etc/systemd/system/site.service</code>:</p>
<pre>[Unit]
Description=My site
After=network-online.target

[Service]
User=site
WorkingDirectory=/home/site/app
ExecStart=/usr/bin/node server.js
Restart=always

[Install]
WantedBy=multi-user.target</pre>
<p>You read in it: who runs the program, from which folder, with which command, and “always restart it if it stops”. After each change, <code>sudo systemctl daemon-reload</code> makes systemd reread the unit files.</p>
<h2>Adding to it without touching the file</h2>
<p>To adjust a service on a single machine, you don’t edit the shared unit file: you add a <b>drop-in</b> in a <code>site.service.d/</code> folder. systemd reads it after the unit file, and its lines win:</p>
<pre># /etc/systemd/system/site.service.d/small-machine.conf
[Service]
MemoryMax=3G</pre>
<p><code>MemoryMax</code> caps the service’s memory: if it goes over, the service is stopped, not the whole machine.</p>
<h2>A timer rather than cron</h2>
<p>A systemd <b>timer</b> starts a service at a fixed time:</p>
<pre>[Timer]
OnCalendar=*-*-* 05:30:00
Persistent=true</pre>
<p><code>OnCalendar</code> means “every day at 5:30”. <code>Persistent=true</code> catches up on the missed time if the machine was off at that moment.</p>`,
  ateliers: [{ id: 'relancer', type: 'terminal', systeme: 'linux', titre: 'A stopped site', consigne: '<p><code>curl http://localhost:3000</code> asks the site for its page. Try it: nobody answers. Look at the state of the <code>site</code> service, start it, then check with <code>curl</code>.</p>',
    indice: '<code>systemctl status site</code>, then <code>sudo systemctl start site</code>, then <code>curl http://localhost:3000</code>.',
    machine: { services: { site: { etat: 'inactive', port: 3000, reponse: '<h1>Welcome</h1>', journal: ['Service started', 'Service stopped'] } } },
    solution: ['curl http://localhost:3000', 'systemctl status site', 'sudo systemctl start site', 'curl http://localhost:3000'], peutEchouer: true, attendu: [{ service: ['site', 'active'] }, { affiche: 'Welcome' }] }],
  pieges: String.raw`<ul><li><b>Restarting without reading the log.</b> If the cause is still there, the failure comes back.</li>
<li><b>“Active” doesn’t mean “everything works.”</b> The program is running, but the site may still answer with an error. Check by opening it.</li></ul>`,
  questions: [
    { id: 'role', q: 'What is the benefit of a service?', choix: ['It starts by itself and can be restarted after a failure', 'It makes the program free', 'It hides the program'], bonne: 0, explication: 'The system takes care of it, even with nobody in front of the screen.' },
    { id: 'failed', q: 'A service is <code>failed</code>. What do you do first?', choix: ['I reinstall Linux', 'I read its log', 'I delete it'], bonne: 1, explication: 'The last lines often say why it stopped.' },
    { id: 'sudo', q: 'Why <code>sudo</code> before <code>systemctl restart</code>?', choix: ['To go faster', 'Because you need administrator rights', 'To see the log'], bonne: 1, explication: 'Stopping or starting a service affects the whole machine. Looking at its state doesn’t.' }
  ],
  retenir: ['A service is watched by the system.', '<code>systemctl</code> acts, <code>journalctl</code> tells.', 'Read the log before restarting.']
});
