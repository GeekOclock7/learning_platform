COURS.registre.notion({
  id: 'ssh', titre: 'SSH: working remotely', synonymes: ['remote login', 'remote access', 'scp'],
  theme: 'exploitation', niveau: 'débutant', duree: '8 min', avant: ['terminal', 'nom-de-domaine', 'service'],
  resume: 'You’ll be able to open a terminal on another machine, and avoid mixing up computers.',
  html: String.raw`
<p>A site’s machine is often somewhere else, with no screen or keyboard. <b>SSH</b> opens a terminal <i>on that machine</i>, from yours. Everything that passes between the two is encrypted.</p>
<pre>ssh student@server</pre>
<p>This reads: “connect me to the machine <code>server</code>, with the user <code>student</code>.”</p>
<div class="analogie"><p>It’s a very complete remote control. You’re sitting at home, but every button acts over there.</p></div>
<h2>Where am I?</h2>
<p>The prompt tells you. It changes from <code>student@course:~$</code> to <code>student@server:~$</code>. Look at it before every important command: deleting a file on the wrong machine is a classic mistake. <code>exit</code> brings you back home.</p>
<h2>Password or key</h2>
<p>SSH accepts a password, but a <b>key pair</b> is better. The <b>public key</b> is placed on the server, like a lock. The <b>private key</b> stays on your computer and opens it. You never share the private key.</p>
<p><code>scp file.txt student@server:</code> copies a file to the other machine, over the same secure path.</p>
<h2>Creating your key pair</h2>
<pre>ssh-keygen -t ed25519</pre>
<p>This command creates two files in your computer’s <code>.ssh</code> folder. The one ending in <code>.pub</code> is the public key. You add its content on the server, in <code>~/.ssh/authorized_keys</code>. The other one never leaves your machine.</p>
<h2>Copying only what changed</h2>
<p><code>scp</code> copies everything each time. <code>rsync</code> compares the two folders and only sends the differences. With the <code>--delete</code> option, it also deletes at the destination what no longer exists at the source: check the direction before running it.</p>`,
  ateliers: [{ id: 'distance', type: 'terminal', systeme: 'linux', titre: 'Troubleshoot remotely', consigne: '<p>Connect to <code>server</code> with the user <code>student</code>. There, restart the <code>site</code> service, which has crashed. Then come back to your own machine.</p>',
    indice: '<code>ssh student@server</code>, then <code>sudo systemctl restart site</code>, then <code>exit</code>. Watch the prompt change.',
    fichiers: { 'at-home.txt': 'This file is on your machine\n' }, machine: { distantes: { server: { fichiers: { 'over-there.txt': 'This file is on the server\n' }, machine: { services: { site: { etat: 'failed', port: 3000, reponse: 'Welcome', journal: ['Error: network missing at startup'] } } } } } },
    solution: ['ssh student@server', 'ls', 'systemctl status site', 'sudo systemctl restart site', 'exit'], attendu: [{ sur: 'server', service: ['site', 'active'], message: 'The “site” service on the server hasn’t restarted yet.' }, { hote: 'course' }] }],
  pieges: String.raw`<ul><li><b>Forgetting you’re connected.</b> Check the prompt before an <code>rm</code> or a <code>restart</code>.</li>
<li><b>Accepting a warning without reading it.</b> If SSH announces that the server’s identity has changed, find out why before continuing.</li></ul>`,
  questions: [
    { id: 'ou', q: 'The prompt shows <code>student@server:~$</code> and you type <code>rm notes.txt</code>. Where is the file deleted?', choix: ['On your computer', 'On the server', 'On both'], bonne: 1, explication: 'After connecting, every command runs over there.' },
    { id: 'cle', q: 'Which key can you put on a server?', choix: ['The public key', 'The private key', 'Both'], bonne: 0, explication: 'The private key never leaves your computer.' },
    { id: 'sortir', q: 'How do you get back to your own machine?', choix: ['<code>exit</code>', '<code>cd ..</code>', '<code>clear</code>'], bonne: 0, explication: '<code>cd ..</code> changes folder, but still on the server.' }
  ],
  retenir: ['SSH opens a terminal on another machine.', 'The prompt always tells you where you are.', 'The private key is never shared.']
});
