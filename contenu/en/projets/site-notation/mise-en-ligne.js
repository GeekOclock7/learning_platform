COURS.registre.chapitre({
  id: 'mise-en-ligne', projet: 'site-notation', titre: 'Going live',
  resume: 'You’ll be able to update a site with a double-click, without taking it down.',
  notions: ['louer-serveur', 'deploiement', 'script', 'pare-feu', 'service', 'installer-logiciel'],
  exemples: {
    'louer-serveur': { section: 'a-server-prepared-once', texte: 'a script that sets everything up, and can be run again.' },
    'deploiement': { section: 'five-safeguards', texte: 'the worst case: nothing changed.' },
    'script': { section: 'with-a-double-click', texte: 'long commands hidden behind a clear name.' },
    'pare-feu': { section: 'a-server-prepared-once', texte: 'a machine with no web port open.' },
    'service': { section: 'a-well-contained-program', texte: 'a site that can’t change the rest of the system.' },
    'installer-logiciel': { section: 'preparing-a-new-server', texte: 'packages, automatic updates and a signed repository.' }
  },
  html: String.raw`
<div class="note"><p>This chapter explains the method. Details specific to the real server are not given.</p></div>
<h2>Preparing a new server</h2>
<p>A script, run once on a new Ubuntu server, goes through:</p><pre>apt-get install -yq curl ca-certificates gnupg ufw fail2ban unattended-upgrades sqlite3 rsync unzip
dpkg-reconfigure -f noninteractive unattended-upgrades
fallocate -l 2G /swapfile &amp;&amp; chmod 600 /swapfile &amp;&amp; mkswap /swapfile &amp;&amp; swapon /swapfile
timedatectl set-timezone Europe/Paris</pre><ul><li>the tools (firewall, SQLite, rsync) and <b>automatic security updates</b>;</li><li>a 2 GB <b>swap space</b>, so a hungry build doesn’t get killed for lack of memory;</li><li>the Paris time zone, so scheduled tasks run on French time;</li><li>Node.js installed from its publisher’s signed repository, declared with <code>signed-by=</code>;</li><li>a system user that can’t log in, to run the site.</li></ul><p>The French grammar checker, a Java program, also runs as a service, with a memory cap: it mustn’t take all of the small server’s memory. The server is reproducible: it can be rebuilt identically.</p>
<h2>A server prepared once</h2>
<p>The site runs on a rented server, on Linux. A script prepared it: security updates, an account reserved for the site, key login, firewall. You can run it again safely: what is already done isn’t redone.</p>
<p>Visitors come through a <b>tunnel</b>. The site only listens on <code>127.0.0.1</code>, the machine itself. So no web port is open on the Internet.</p>
<h2>A well-contained program</h2>
<p>The site is a service: it starts with the machine and comes back if it goes down. Its description also limits it:</p>
<pre>Restart=always
NoNewPrivileges=true
ProtectSystem=strict</pre>
<p>It can’t gain rights, and the rest of the system is read-only for it. If someone found a flaw in the site, they couldn’t change the rest of the system. It limits the damage, without preventing everything.</p>
<h2>Five safeguards</h2>
<p>The update script announces them itself, in order:</p>
<ol><li>the tests run on the computer: at the first failure, nothing is sent;</li>
<li>the new version is built <b>on the side</b>: if that fails, the old one keeps going;</li>
<li>the database is copied right before the change;</li>
<li>the old version is kept;</li>
<li>after the restart, the site must respond: otherwise, the old version comes back by itself.</li></ol>
<p>The code is copied with <code>rsync</code>, without ever touching the data, the backups or the secret settings. Overwriting the database while updating the code would be the worst mistake of all.</p>
<h2>Going back, and back again</h2>
<p>Another script swaps the live version and the one kept aside. It’s a neat idea: since it’s a <b>swap</b>, running it a second time cancels the first.</p>
<h2>With a double-click</h2>
<p>Each common task has its own <code>.bat</code> file with a clear name: “Update the live site”, “Go back to the previous version”. The file does almost nothing (the script’s name is French for “update”):</p>
<pre>@echo off
rem Sends the changes to the site, without touching the data.
"C:\Program Files\Git\bin\bash.exe" "%~dp0deploiement\mettre-a-jour.sh"
pause</pre>
<p>A simple gesture prevents typos, and you do it more often.</p>`,
  ateliers: [
    { id: 'bascule', type: 'javascript', titre: 'Decide whether to keep or go back', consigne: '<p>Complete <code>afterUpdate</code>. It receives the code the site returns after the restart. From 200 to 399, return <code>"keep"</code>. Otherwise, <code>"go back"</code>.</p>', indice: '<code>return code &gt;= 200 &amp;&amp; code &lt; 400 ? "keep" : "go back";</code>', depart: 'function afterUpdate(code) {\n  return "keep";\n}\n\nconsole.log(afterUpdate(200), afterUpdate(502));', solution: 'function afterUpdate(code) {\n  return code >= 200 && code < 400 ? "keep" : "go back";\n}\n\nconsole.log(afterUpdate(200), afterUpdate(502));', attendu: { tests: [{ expression: 'afterUpdate(200)', vaut: 'keep', message: 'The site responds: keep the new version.' }, { expression: 'afterUpdate(302)', vaut: 'keep', message: 'A redirect is a good response too.' }, { expression: 'afterUpdate(502)', vaut: 'go back', message: 'The site doesn’t respond: go back.' }, { expression: 'afterUpdate(0)', vaut: 'go back', message: 'Without any response (0), go back.' }] } }
  ],
  questions: [
    { id: 'cote', q: 'Building the new version fails. What do visitors see?', choix: ['An error page', 'The old version, as before', 'A blank page'], bonne: 1, explication: 'It’s built next to the running site.' },
    { id: 'deuxfois', q: 'What happens if you run the rollback twice?', choix: ['You return to the most recent version', 'The site is erased', 'You go back two versions'], bonne: 0, explication: 'It’s a swap: the second cancels the first.' },
    { id: 'donnees', q: 'Updating the code must never replace the database.', vf: true, explication: 'It contains all the members’ work.' },
    { id: 'prep-maj', q: 'What is <code>unattended-upgrades</code> for?', choix: ['Installing security updates on its own', 'Backing up', 'Blocking bots'], bonne: 0, explication: 'The server stays up to date without thinking about it.' },
    { id: 'prep-swap', q: 'Why swap space?', choix: ['To store images', 'So a hungry build doesn’t get killed', 'To speed up the network'], bonne: 1, explication: 'It acts as a reserve on disk.' },
    { id: 'prep-signed', q: 'What does <code>signed-by=</code> guarantee?', choix: ['A faster download', 'A free license', 'Only packages signed with that key are accepted'], bonne: 2, explication: 'A package changed on the way would be refused.' }
  ]
});
