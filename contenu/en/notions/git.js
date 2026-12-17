COURS.registre.notion({
  id: 'git', titre: 'Git and commits', synonymes: ['commit', 'repository', 'version control'],
  theme: 'git', niveau: 'débutant', duree: '12 min', avant: ['modifier-fichiers', 'lire-commande'],
  resume: 'You’ll be able to record the steps of a project so you can go back to them.',
  html: String.raw`
<p>You may have already seen a folder with <code>final-report</code>, <code>final-report-2</code> and <code>final-report-REALLY-final</code>. <b>Git</b> prevents that. This program keeps the history of a folder, with an explanation for each step.</p>
<div class="analogie"><p>In a game, you save before a hard section. If you fail, you start again from there. A <b>commit</b> is a save of your project, with a short note saying where you were.</p></div>
<h2>In three steps</h2>
<pre>git init                          # once only: start tracking this folder
git add recipe.txt                # choose what goes in the snapshot
git commit -m "Add the recipe"    # take the snapshot</pre>
<ul><li><code>git init</code> creates a <b>repository</b>: the folder is now tracked;</li><li><code>git add</code> <b>stages</b> files. <code>git add .</code> stages everything;</li><li><code>git commit</code> <b>records</b> what’s staged, with a message.</li></ul>
<p>Why two steps? So you can choose. You may have modified five files, but only two belong together.</p>
<h2>On your own computer, the first time</h2>
<p>The simulator already knows you. A real Git, though, refuses the first commit until it knows who you are. Do this once:</p>
<pre>git config --global user.name "Your Name"
git config --global user.email "you@example.com"</pre>
<p>This name and address are written into every commit. If the project becomes public, anyone can read them: GitHub offers a special address so you don’t have to show yours.</p>
<p>Depending on your installation, the first branch is called <code>main</code> or <code>master</code>. To choose <code>main</code>, create the repository with <code>git init -b main</code>.</p>
<h2>Where am I?</h2>
<p><code>git status</code> shows what has changed and what’s staged. Type it often: it changes nothing.</p>
<h2>What Git should ignore</h2>
<p>A file named <code>.gitignore</code> lists what should never be recorded, one name per line: secrets (<code>.env</code>), private data, large folders that can be recreated such as <code>node_modules/</code>.</p>`,
  ateliers: [
    { id: 'premier', type: 'terminal', systeme: 'linux', schema: true, titre: 'Your first commit', consigne: '<p>You’re in the <code>notebook</code> folder. Start tracking it with Git, then record <code>ideas.txt</code> in a commit.</p>',
      indice: 'Three commands: <code>git init</code>, <code>git add ideas.txt</code>, then <code>git commit -m "First ideas"</code>.',
      fichiers: { 'notebook/ideas.txt': 'Plant tomatoes\n' }, depart: 'notebook', solution: ['git init', 'git status', 'git add ideas.txt', 'git commit -m "First ideas"'], attendu: [{ depot: true }, { commits: 1 }, { suivi: 'ideas.txt' }], bravo: 'This version is recorded: you can always go back to it.' },
    { id: 'ignorer', type: 'terminal', systeme: 'linux', titre: 'Keep a secret out of Git', consigne: '<p>The <code>.env</code> file contains a password. Make Git ignore it, then record <b>everything else</b> in a commit.</p>',
      indice: 'First <code>echo .env &gt; .gitignore</code>, and only then <code>git add .</code>, then <code>git commit -m "Start the project"</code>.',
      fichiers: { 'site/.env': 'PASSWORD=example\n', 'site/index.html': '<h1>Hello</h1>\n' }, depart: 'site', git: { dossier: 'site' }, solution: ['echo .env > .gitignore', 'git add .', 'git status', 'git commit -m "Start the project"'],
      attendu: [{ commits: 1 }, { suivi: 'index.html' }, { suivi: '.gitignore' }, { nonSuivi: '.env' }, { existe: 'site/.env' }], bravo: 'The secret is still on your machine, but not in the history.' }
  ],
  pieges: String.raw`<ul><li><b>Adding <code>.gitignore</code> too late.</b> A secret that’s already recorded stays in the history. You have to replace it.</li>
<li><b>Meaningless messages.</b> “Changes” won’t help anyone in six months. “Fix the negative price” will.</li></ul>`,
  questions: [
    { id: 'add', q: 'What is <code>git add</code> for?', choix: ['To record permanently', 'To choose what goes into the next commit', 'To create a file'], bonne: 1, explication: 'Recording comes next, with <code>git commit</code>.' },
    { id: 'status', q: '<code>git status</code> can modify your files.', vf: false, explication: 'It only shows the state of the folder.' },
    { id: 'message', q: 'Which is the best commit message?', choix: ['“Changes”', '“Fix sending of the empty form”', '“aaa”'], bonne: 1, explication: 'It says what changed, and helps you find the step later.' }
  ],
  retenir: ['A commit is a recorded step, with a message.', '<code>add</code> stages, <code>commit</code> records.', '<code>.gitignore</code> keeps secrets out, before the first commit.']
});
