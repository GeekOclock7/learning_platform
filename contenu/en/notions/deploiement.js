COURS.registre.notion({
  id: 'deploiement', titre: 'Going live', synonymes: ['deployment', 'production', 'release'],
  theme: 'git', niveau: 'intermédiaire', duree: '10 min', avant: ['github', 'service'],
  resume: 'You’ll understand how a change goes from your computer to the real site, without bad surprises.',
  html: String.raw`
<p>Code you modify on your computer doesn’t change the site visitors see. You have to bring it to the site’s machine: that’s <b>deployment</b>. The real site, used by real people, is called <b>production</b>.</p>
<div class="analogie"><p>A restaurant tries a new recipe in the kitchen before putting it on the menu. And it keeps the old recipe, just in case.</p></div>
<h2>The steps</h2>
<ol><li><b>Back up</b> the data.</li><li><b>Get</b> the new version, often with <code>git pull</code>.</li><li><b>Install</b> the libraries if their list has changed.</li><li><b>Restart</b> the program, so it reads the new code.</li><li><b>Check</b> that the site responds and that the new feature works.</li></ol>
<p>The last step is the most often forgotten. “No error displayed” doesn’t mean “it works”: open the site and try it.</p>
<h2>Plan the way back</h2>
<p>Before you start, you need to know how to return to the previous version. This is called a <b>rollback</b>. With Git, the old version is always there.</p>
<p>These steps are often gathered in a script: they are then done in the same order, with nothing forgotten.</p>
<h2>Preparing on the side</h2>
<p>Some sites must be <b>built</b> before they can be served. If you build in place of the old one, an error takes the site down. So you prepare the new version in another folder:</p>
<ol><li>run the tests: at the first failure, stop;</li><li>build on the side while the old version keeps running;</li><li>back up the database;</li><li>swap the two folders and restart;</li><li>open the site like a visitor. If it doesn’t respond, put the old one back automatically.</li></ol>
<p>That way, in most cases, a failure changes nothing for visitors.</p>`,
  ateliers: [{ id: 'correctif', type: 'terminal', systeme: 'linux', titre: 'Deploy a fix', consigne: '<p>The site is down because of a bad setting. The fix is ready in the online repository. Get it, restart the <code>site</code> service, then check with <code>curl http://localhost:3000</code>.</p>',
    indice: '<code>git pull</code>, then <code>sudo systemctl restart site</code>, then <code>curl http://localhost:3000</code>.',
    git: { distant: true, commits: [{ message: 'Change the port', fichiers: { 'settings.txt': 'port = three thousand\n' } }], avance: { message: 'Fix the port', fichiers: { 'settings.txt': 'port = 3000\n' } } },
    machine: { services: { site: { etat: 'failed', port: 3000, reponse: 'Welcome to the site', journal: ['Error: the port must be a number'], si: { fichier: 'settings.txt', contient: 'port = 3000' }, panne: 'Error: the port must be a number' } } },
    solution: ['git pull', 'sudo systemctl restart site', 'curl http://localhost:3000'], attendu: [{ contient: ['settings.txt', 'port = 3000'] }, { service: ['site', 'active'] }, { affiche: 'Welcome to the site' }] }],
  pieges: String.raw`<ul><li><b>Editing directly on the site’s machine.</b> The fix exists nowhere else, and the next update erases it.</li>
<li><b>Still seeing the old version.</b> Your browser keeps copies, the <a href="#/glossaire/cache">cache</a>. Reload with <kbd>Ctrl</kbd> + <kbd>F5</kbd>.</li></ul>`,
  questions: [
    { id: 'redemarrer', q: 'You pulled the new code on the server, but nothing changes. Why?', choix: ['The running program still uses the old code', 'Git didn’t work', 'You have to wait a night'], bonne: 0, explication: 'The code is read at startup: you need to restart the program.' },
    { id: 'verifier', q: 'What is the last step of a deployment?', choix: ['Turning off the machine', 'Checking that the site really works', 'Deleting the old version'], bonne: 1, explication: 'The absence of errors proves nothing.' },
    { id: 'retour', q: 'When should you think about the rollback?', choix: ['After the failure', 'Before deploying', 'Never'], bonne: 1, explication: 'In the middle of a failure, you think less clearly.' }
  ],
  retenir: ['Deploying: back up, get, restart, check.', 'Production is the real site.', 'Always prepare the rollback.']
});
