COURS.registre.chapitre({
  id: 'mise-a-jour', projet: 'pokebot', titre: 'From idea to live site',
  resume: 'You’ll learn the path each change follows before reaching the real site.',
  notions: ['git', 'branche', 'github', 'deploiement', 'historique-git', 'tester', 'script', 'arret-propre', 'markdown'],
  exemples: {
    git: { section: 'what-stays-at-home', texte: 'the real .gitignore that protects secrets and data.' },
    branche: { section: 'the-path-of-a-change', texte: 'no change is made directly on main.' },
    github: { section: 'the-path-of-a-change', texte: 'every change is reviewed in a pull request.' },
    deploiement: { section: 'a-script-that-forgets-nothing', texte: 'a script that backs up, checks and rolls back on its own.' },
    'historique-git': { section: 'going-back-to-the-previous-version', texte: 'the way back, planned before the update even starts.' },
    'tester': { section: 'the-script-s-commands', texte: 'a check of every file before restarting.' },
    'script': { section: 'the-script-s-commands', texte: 'a loop that checks everything and cancels at the first problem.' },
    'arret-propre': { section: 'do-you-need-to-restart', texte: 'why a running program keeps its old code.' },
    'markdown': { section: 'the-readme', texte: 'the repository’s shop window, with a diagram written in text.' }
  },
  html: String.raw`
<h2>The path of a change</h2>
<pre>Branch → Commits → Pull request → Merge → Site update</pre>
<p>At the start, files were copied by hand to the site’s machine. Nobody knew anymore which version was running. Since then, every change goes through GitHub: it’s proposed, reviewed, then accepted. The reference version is always the <code>main</code> branch.</p>
<p>Even when you’re alone on a project, a pull request is useful. It forces you to look at what changes <b>before</b> it reaches the site, and its text explains why.</p>
<h2>What stays at home</h2>
<p>The repository is public. So the <code>.gitignore</code> file protects the rest:</p>
<pre># Secrets
.env
.env.*
!.env.example
# Data
*.db
config.json
# Backups and logs
*.log
*.zip</pre>
<p><code>*.db</code> excludes all databases. <code>.env.*</code> also excludes copies like <code>.env.old</code>, but it would exclude the <code>.env.example</code> template too. So the next line, with <code>!</code>, makes an exception: that template, with no values, does get published.</p>
<h2>Public doesn’t mean free to use</h2>
<p>Anyone can read PokéBot’s code on GitHub. But the project has no <b>license</b>, the text that says what others are allowed to do. Without a license, you can look, but not reuse. A license like MIT does allow it, as long as the author’s name is kept.</p>
<h2>A script that forgets nothing</h2>
<p>The update is a script, started by hand. It always does the same thing, in the same order:</p>
<ol><li>it stops if files were modified directly on the machine;</li><li>it downloads and displays what’s new;</li><li>it backs up the database if the last copy is too old;</li><li>it applies the new changes;</li><li>it reinstalls the libraries, only if their list has changed;</li><li>it checks that every JavaScript file is correctly written;</li><li>it offers to restart, then checks that the site responds.</li></ol>
<h2>The script’s commands</h2>
<table><tr><th>Command</th><th>Role</th></tr><tr><td><code>git fetch origin main</code></td><td>download what’s new, without touching the files</td></tr><tr><td><code>git rev-parse HEAD</code></td><td>note the current version</td></tr><tr><td><code>git merge --ff-only origin/main</code></td><td>move forward to the new version, and refuse if the two histories have diverged</td></tr><tr><td><code>node --check file.js</code></td><td>check that a file is written correctly</td></tr><tr><td><code>git reset --hard VERSION</code></td><td>go back to exactly one version</td></tr></table><pre>for f in *.js deploy/*.js; do
  if ! node --check "$f"; then
    git reset -q --hard "$AVANT"
    exit 1
  fi
done</pre><p>In plain words: “for each file, if it’s written incorrectly, go back to the previous version and stop”. <code>$AVANT</code> (French for “before”) is the version noted at the start. Exit code 1 announces the failure.</p>
<h2>Going back to the previous version</h2>
<p>Before starting, the script notes the ID of the current version. If a file contains a syntax error, it goes back <b>by itself</b>, before even restarting the site. Visitors see nothing.</p>
<p>It uses <code>git reset --hard</code>. That’s the dangerous command the concept lesson mentions: here it’s safe, because the first step checked that no local work would be lost.</p>
<p>The syntax check doesn’t prove that the program <i>works</i>. It only avoids the silliest mistake. Hence the final check, on the real site.</p>
<h2>Do you need to restart?</h2>
<p>If only the pages changed, no: just reload them in the browser. If <code>server.js</code> changed, yes: the running program is still the old one, read at startup.</p>
<h2>What’s still missing</h2>
<p>The project has no automated tests run on each proposal. Its protection relies on review, on the syntax check and on checking the site. It’s a small project’s choice. With several people, tests would be the first thing to add.</p>
<h2>The check rereads the JavaScript</h2>
<p>The check script also verifies that each JavaScript file served is readable:</p><pre>try { new vm.Script(code, { filename: name }); }
catch (e) { errors.push(name + " is unreadable (" + e.message + ")."); }</pre><p>The <code>vm</code> module <b>compiles</b> the code without running it: a syntax error is reported, with the file name. The check runs on the local copy and on the public address, which also spots an old version kept by a cache.</p>
<h2>The README</h2>
<p>On GitHub, the repository page first shows <code>README.md</code>: introduction, screenshots, a settings table, and a diagram written in <code>mermaid</code>, which GitHub draws. Careful: in mid-December 2026, this README still described the old hosting. A document gets updated with the project, otherwise it misleads.</p>`,
  ateliers: [{ id: 'protege', type: 'terminal', systeme: 'linux', titre: 'Publish without leaking anything', consigne: '<p>In <code>bot</code>, record the project in a commit, <b>without</b> the <code>.env</code> file or <code>prices.db</code>. The <code>.env.example</code> template must be recorded.</p>',
    indice: 'Two lines in <code>.gitignore</code>: <code>echo .env &gt; .gitignore</code>, then <code>echo "*.db" &gt;&gt; .gitignore</code> (with the quotes). Then <code>git add .</code> and <code>git commit -m "…"</code>.',
    git: { dossier: 'bot' }, fichiers: { 'bot/server.js': 'console.log("ok")\n', 'bot/.env': 'TOKEN=example\n', 'bot/.env.example': 'TOKEN=\n', 'bot/prices.db': 'data\n' }, depart: 'bot',
    solution: ['echo .env > .gitignore', 'echo "*.db" >> .gitignore', 'git add .', 'git status', 'git commit -m "First version"'], attendu: [{ suivi: 'server.js' }, { suivi: '.env.example' }, { nonSuivi: '.env' }, { nonSuivi: 'prices.db' }, { commits: 1 }] }],
  questions: [
    { id: 'arret', q: 'Why does the script stop if a file was modified on the machine?', choix: ['That change would be lost', 'Out of politeness', 'The disk is full'], bonne: 0, explication: 'It exists nowhere else. You first have to decide what to do with it.' },
    { id: 'syntaxe', q: 'A file that is “correctly written” is necessarily a file that works.', vf: false, explication: 'The check catches a forgotten parenthesis, not a reasoning error.' },
    { id: 'exception', q: 'In <code>.gitignore</code>, what does <code>!.env.example</code> do?', choix: ['It deletes that file', 'It makes an exception: that file is tracked', 'It encrypts it'], bonne: 1, explication: 'The template contains no secret value.' },
    { id: 'licence', q: 'Can a public project without a license be freely reused?', choix: ['Yes, since it is public', 'No: you can only read it', 'Yes, after a year'], bonne: 1, explication: 'The license gives that right. Without it, the author keeps all rights.' },
    { id: 'avance', q: 'What does <code>git merge --ff-only</code> do if the two histories have diverged?', choix: ['It refuses', 'It erases the older one', 'It mixes them at random'], bonne: 0, explication: 'The script stops, and a human takes a look.' },
    { id: 'vm-script', q: 'What does <code>new vm.Script(code)</code> do?', choix: ['It runs the code', 'It compiles the code without running it', 'It deletes it'], bonne: 1, explication: 'It’s a syntax check.' },
    { id: 'readme-ancien', q: 'The project’s README described the current hosting.', vf: false, explication: 'It still talked about the old one.' }
  ]
});
