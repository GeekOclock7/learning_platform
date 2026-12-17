COURS.registre.notion({
  id: 'depannage', titre: 'Troubleshooting', synonymes: ['debugging', 'diagnosis'],
  theme: 'exploitation', niveau: 'intermédiaire', duree: '14 min', avant: ['service', 'ssh', 'tube-redirection'],
  resume: 'You’ll be able to track down the cause of a failure methodically, instead of trying things at random.',
  html: String.raw`
<p>Faced with a failure, the urge is to restart everything. Sometimes that works, but you learn nothing and the failure comes back. Here is a method that works everywhere.</p>
<ol><li><b>Observe.</b> What exactly is happening? Since when? For everyone?</li><li><b>Ask what changed.</b> An update, a setting, a disk filling up?</li><li><b>Split the problem in two.</b> Does the site respond from its own machine? If yes, the failure is on the path. If not, it’s inside the machine.</li>
<li><b>Read the log.</b> The first error is often the real one; the following ones are consequences.</li><li><b>Change only one thing at a time</b>, then check.</li><li><b>Write down</b> the cause and the fix.</li></ol>
<div class="analogie"><p>A lamp won’t turn on. You don’t replace the whole electrical system: you try the bulb elsewhere, then another lamp on the same outlet. Each test rules out one possibility.</p></div>
<h2>The right questions, the right commands</h2>
<table><tr><th>Question</th><th>Command</th></tr><tr><td>Is the service running?</td><td><code>systemctl status site</code></td></tr><tr><td>What does it say?</td><td><code>journalctl -u site -n 20</code></td></tr><tr><td>Does it respond locally?</td><td><code>curl http://localhost:3000</code></td></tr><tr><td>Is the disk full?</td><td><code>df -h</code></td></tr></table>
<p>Your turn: two classic real-world failures are waiting for you.</p>`,
  ateliers: [
    { id: 'disque', type: 'terminal', systeme: 'linux', titre: 'Failure no. 1: the site won’t start anymore', consigne: '<p>The <code>site</code> service is down, and restarting it isn’t enough. Find the cause, fix it without touching the <code>data</code> folder, then get the site running again.</p>',
      indice: 'The log talks about the disk. <code>df -h</code> shows how full it is. Look in <code>logs</code>: an old file takes up all the space. Delete it with <code>rm logs/old.log</code>, then <code>sudo systemctl restart site</code>.',
      fichiers: { 'data/customers.db': 'keep this\n', 'logs/old.log': 'very old log\n', 'logs/today.log': '08:00 Startup\n' },
      machine: { disque: { base: 38, fichiers: { 'logs/old.log': 55, 'logs/today.log': 1, 'data/customers.db': 6 } }, services: { site: { etat: 'failed', port: 3000, reponse: 'Welcome', journal: ['Service started', 'Error: cannot write, no space left on disk'], si: { disque: 90 }, panne: 'Error: cannot write, no space left on disk' } } },
      solution: ['systemctl status site', 'journalctl -u site -n 5', 'df -h', 'ls -l logs', 'rm logs/old.log', 'sudo systemctl restart site', 'curl http://localhost:3000'], attendu: [{ service: ['site', 'active'] }, { existe: 'data/customers.db' }], bravo: 'To keep this from coming back, a real system deletes old logs automatically.' },
    { id: 'reglage', type: 'terminal', systeme: 'linux', titre: 'Failure no. 2: after a settings change', consigne: '<p>Since this morning, the site has been down. Someone modified <code>settings.txt</code>. Find the error in the log, fix the file, then get the site running again.</p>',
      indice: 'The log says which setting is rejected. The file contains only one line: rewrite it with <code>echo "language = en" &gt; settings.txt</code>, then restart.',
      fichiers: { 'settings.txt': 'language = en-US-x\n' }, machine: { services: { site: { etat: 'failed', port: 3000, reponse: 'Welcome', journal: ['Reading settings.txt', 'Error: unknown language “en-US-x”. Accepted values: en, fr'], si: { fichier: 'settings.txt', contient: 'language = en' }, panne: 'Error: unknown language. Accepted values: en, fr' } } },
      solution: ['journalctl -u site -n 5', 'cat settings.txt', 'echo "language = en" > settings.txt', 'sudo systemctl restart site', 'curl http://localhost:3000'], attendu: [{ service: ['site', 'active'] }], bravo: 'Observe, read, fix just one thing, check: that’s the whole method.' }
  ],
  pieges: String.raw`<ul><li><b>Changing three things at once.</b> If it works again, you won’t know which one was the right one.</li>
<li><b>Only looking for what you already believe.</b> Let the log prove you wrong.</li></ul>`,
  questions: [
    { id: 'premier', q: 'The log shows five errors in a row. Which one do you look at first?', choix: ['The first', 'The longest', 'None'], bonne: 0, explication: 'The following ones are often a consequence of it.' },
    { id: 'deux', q: 'The site responds on its own machine, but not from the Internet. Where is the problem?', choix: ['In the site’s program', 'On the path between the two', 'Nowhere'], bonne: 1, explication: 'The program works. That leaves the network, the domain name or the intermediary.' },
    { id: 'une', q: 'Why change only one thing at a time?', choix: ['To know what really fixed it', 'To make it last longer', 'Because the terminal requires it'], bonne: 0, explication: 'Otherwise you don’t know the cause, and the failure can come back.' }
  ],
  retenir: ['Observe, split in two, read the log.', 'One change at a time, then check.', 'The first error is often the real one.']
});
