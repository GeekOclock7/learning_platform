COURS.registre.notion({
  id: 'processus', titre: 'Seeing and stopping a running program', synonymes: ['process', 'ps', 'top', 'kill', 'PID', 'task manager'],
  theme: 'terminal', niveau: 'intermédiaire', duree: '7 min', avant: ['programme', 'lire-commande', 'service'],
  resume: 'You’ll be able to see the programs running on a machine, and stop the one that’s stuck.',
  html: String.raw`
<p>A program that’s started becomes a <b>process</b>: it has its own space in memory and gets a number, the <b>PID</b>. The same program started twice gives two processes.</p>
<h2>Seeing what runs</h2>
<table><tr><th>Linux command</th><th>Effect</th></tr><tr><td><code>ps aux</code></td><td>the list of all processes, with their PID</td></tr><tr><td><code>ps aux | grep node</code></td><td>only those containing “node”: the <code>|</code> passes the list to <code>grep</code>, which filters it</td></tr><tr><td><code>top</code></td><td>the live list, sorted by processor use; <code>q</code> to quit</td></tr></table>
<p>On Windows, the <b>Task Manager</b> (Ctrl + Shift + Esc) shows the same thing.</p>
<h2>Stopping a process</h2>
<pre>kill 4127       # politely asks process 4127 to stop
kill -9 4127    # cuts it off, without giving it time to tidy up</pre>
<p><code>kill</code> sends a <b>signal</b>, a short message from the system to the program. The first lets the program close its files cleanly. <code>-9</code> cuts it off without warning: keep it for a program that’s really stuck, because a database being written can get damaged.</p>
<p>In the terminal, <b>Ctrl + C</b> stops the program running in the foreground.</p>
<h2>And a service?</h2>
<p>A program watched by systemd can be restarted if it stops: that’s the case if its <code>Restart</code> setting asks for it. To really stop it, you go through <code>systemctl stop</code>, not <code>kill</code>.</p>`,
  ateliers: [
    { id: 'bloque', type: 'terminal', systeme: 'linux', titre: 'A runaway program', consigne: '<p>The machine is sluggish: a program is taking almost all the processor. Find it with <code>top</code>, then stop it. The site must keep running.</p>', indice: '<code>top</code> shows the culprit first, with its PID. Try <code>kill</code> followed by the PID; if it doesn’t respond, <code>kill -9</code> followed by the PID.', machine: { services: { site: { etat: 'active', port: 3000, reponse: 'Welcome', journal: ['Service started'], pid: 2000, relance: true } }, processus: [{ pid: 4127, commande: 'bash loop.sh', cpu: 98, tenace: true }] }, solution: ['top', 'kill 4127', 'kill -9 4127'], attendu: [{ processus: ['loop.sh', false] }, { service: ['site', 'active'] }], bravo: 'The polite signal first, the hard cut second: that’s the right order.' }
  ],
  pieges: String.raw`<ul><li><b>Starting with <code>kill -9</code>.</b> Try plain <code>kill</code> first: the program can tidy up.</li>
<li><b>Killing a service with <code>kill</code>.</b> systemd may restart it right away. Use <code>systemctl stop</code>.</li></ul>`,
  questions: [
    { id: 'pid', q: 'What is a PID?', choix: ['A password', 'A process’s number', 'A folder'], bonne: 1, explication: 'Each process has its own.' },
    { id: 'top', q: 'Which command shows processes live?', choix: ['<code>top</code>', '<code>ls</code>', '<code>cd</code>'], bonne: 0, explication: 'Sorted by processor use.' },
    { id: 'kill9', q: '<code>kill -9</code> lets the program close its files cleanly.', vf: false, explication: 'It cuts it off. Plain <code>kill</code> is the one that gives time to tidy up.' }
  ],
  retenir: ['A running program is a process, with a PID.', '<code>ps</code> and <code>top</code> show what runs.', '<code>kill</code> first, <code>kill -9</code> as a last resort.']
});
