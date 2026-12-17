COURS.registre.chapitre({
  id: 'migration', projet: 'pokebot', titre: 'Changing machines',
  resume: 'You’ll learn how to plan a site move step by step, with a way back.',
  notions: ['deploiement', 'service', 'sauvegarde'],
  exemples: {
    deploiement: { section: 'the-order-of-operations', texte: 'a plan that keeps the site online as long as possible.' },
    service: { section: 'windows-has-no-systemd', texte: 'a small program that plays the caretaker’s role on Windows.' },
    sauvegarde: { section: 'keeping-an-exit-door', texte: 'the old machine stays untouched for a few days.' }
  },
  html: String.raw`
<p>The Raspberry Pi kept freezing. The project prepared the move to a laptop running Windows: more memory, a real disk, and a battery that protects against short power cuts.</p>
<div class="note"><p>This chapter describes the plan prepared in December 2026. At that date, the Windows scripts hadn’t yet been tried on a real machine.</p></div>
<h2>What changes, what stays</h2>
<p>The code, the database and the site’s address stay the same. Only the machine changes. This is the benefit of having separated three things: the <b>code</b> on GitHub, the <b>data</b> in a file, and the <b>settings</b> in <code>.env</code>.</p>
<h2>Windows has no systemd</h2>
<table><tr><th>On the Pi</th><th>On the PC</th></tr><tr><td>systemd service</td><td>scheduled task and supervisor</td></tr><tr><td>backup timer</td><td>scheduled task at the same time</td></tr><tr><td>systemd log</td><td>log files, one per day</td></tr></table>
<p>So the project contains a small <b>supervisor</b>, written in JavaScript. Windows starts it at boot. It launches PokéBot, records what it writes, and restarts it if it stops on an error.</p>
<p>Another difference: Linux can politely ask a program to stop. Windows cuts it off more brutally. So the supervisor first sends a message, and PokéBot closes its database cleanly.</p>
<h2>The order of operations</h2>
<ol><li><b>Prepare</b> the PC while the Pi keeps serving the site.</li><li><b>Stop</b> the Pi: the downtime starts here.</li><li><b>Copy</b> the database and the settings.</li><li><b>Start</b> on the PC and check locally, with <code>localhost</code>.</li><li><b>Move the tunnel</b>: the public address now leads to the PC.</li><li><b>Check</b> from a phone, outside the home network.</li></ol>
<p>Everything that can be done before the cutover is done before. The downtime then lasts about twenty minutes instead of several hours.</p>
<h2>Never both together</h2>
<p>If both machines run at the same time, there are two bots and two databases contradicting each other. So the export script stops the Pi and prevents it from restarting by itself.</p>
<h2>Keeping an exit door</h2>
<p>The Pi stays off but <b>intact</b> for a few days. If the PC causes trouble, you can go back. You only erase the old one once the new one has proven itself.</p>`,
  ateliers: [{ id: 'demenager', type: 'terminal', systeme: 'linux', titre: 'A mini move', consigne: '<p>The <code>old</code> folder contains the project. Prepare <code>new</code> with a copy of <code>prices.db</code> and <code>.env</code>, <b>without removing anything</b> from the old one. First stop the <code>old</code> service, and start the <code>new</code> service at the end.</p>',
    indice: '<code>sudo systemctl stop old</code>, <code>mkdir new</code>, <code>cp old/prices.db old/.env new</code>, then <code>sudo systemctl start new</code>.',
    fichiers: { 'old/prices.db': 'sales: 1250\n', 'old/.env': 'PORT=3333\n' }, machine: { services: { old: { etat: 'active', port: 3333, reponse: 'old', journal: ['Service started'] }, new: { etat: 'inactive', port: 3333, reponse: 'new', journal: ['Never started'], si: { fichier: 'new/.env', contient: 'PORT=3333' }, panne: 'Error: new/.env not found' } } },
    solution: ['sudo systemctl stop old', 'mkdir new', 'cp old/prices.db old/.env new', 'sudo systemctl start new'], attendu: [{ contient: ['new/prices.db', '1250'] }, { contient: ['new/.env', 'PORT=3333'] }, { existe: 'old/prices.db' }, { service: ['old', 'inactive'] }, { service: ['new', 'active'] }] }],
  questions: [
    { id: 'avant', q: 'Why prepare the new machine before stopping the old one?', choix: ['To shorten the downtime', 'To wear out both', 'Because Windows requires it'], bonne: 0, explication: 'The site stays online during the whole preparation.' },
    { id: 'deux', q: 'Why never run both machines together?', choix: ['It uses too much power', 'Two bots and two different databases', 'The domain name disappears'], bonne: 1, explication: 'The data would diverge, and alerts would arrive in duplicate.' },
    { id: 'garder', q: 'When should you erase the old machine?', choix: ['Right away', 'After a few days without problems', 'Before starting'], bonne: 1, explication: 'As long as it’s intact, going back is possible.' }
  ]
});
