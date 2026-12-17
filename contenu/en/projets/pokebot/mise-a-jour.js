COURS.registre.chapitre({
  id: 'mise-a-jour', projet: 'pokebot', titre: 'From idea to live site',
  resume: 'You’ll learn the path each change follows before reaching the real site.',
  notions: ['git', 'branche', 'github', 'deploiement', 'historique-git'],
  exemples: {
    git: { section: 'what-stays-at-home', texte: 'the real .gitignore that protects secrets and data.' },
    branche: { section: 'the-path-of-a-change', texte: 'no change is made directly on main.' },
    github: { section: 'the-path-of-a-change', texte: 'every change is reviewed in a pull request.' },
    deploiement: { section: 'a-script-that-forgets-nothing', texte: 'a script that backs up, checks and rolls back on its own.' },
    'historique-git': { section: 'going-back-to-the-previous-version', texte: 'the way back, planned before the update even starts.' }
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
<h2>A script that forgets nothing</h2>
<p>The update is a script, started by hand. It always does the same thing, in the same order:</p>
<ol><li>it stops if files were modified directly on the machine;</li><li>it downloads and displays what’s new;</li><li>it backs up the database if the last copy is too old;</li><li>it applies the new changes;</li><li>it reinstalls the libraries, only if their list has changed;</li><li>it checks that every JavaScript file is correctly written;</li><li>it offers to restart, then checks that the site responds.</li></ol>
<h2>Going back to the previous version</h2>
<p>Before starting, the script notes the ID of the current version. If a file contains a syntax error, it goes back <b>by itself</b>, before even restarting the site. Visitors see nothing.</p>
<p>It uses <code>git reset --hard</code>. That’s the dangerous command the concept lesson mentions: here it’s safe, because the first step checked that no local work would be lost.</p>
<p>The syntax check doesn’t prove that the program <i>works</i>. It only avoids the silliest mistake. Hence the final check, on the real site.</p>`,
  ateliers: [{ id: 'protege', type: 'terminal', systeme: 'linux', titre: 'Publish without leaking anything', consigne: '<p>In <code>bot</code>, record the project in a commit, <b>without</b> the <code>.env</code> file or <code>prices.db</code>. The <code>.env.example</code> template must be recorded.</p>',
    indice: 'Two lines in <code>.gitignore</code>: <code>echo .env &gt; .gitignore</code>, then <code>echo "*.db" &gt;&gt; .gitignore</code> (with the quotes). Then <code>git add .</code> and <code>git commit -m "…"</code>.',
    git: { dossier: 'bot' }, fichiers: { 'bot/server.js': 'console.log("ok")\n', 'bot/.env': 'TOKEN=example\n', 'bot/.env.example': 'TOKEN=\n', 'bot/prices.db': 'data\n' }, depart: 'bot',
    solution: ['echo .env > .gitignore', 'echo "*.db" >> .gitignore', 'git add .', 'git status', 'git commit -m "First version"'], attendu: [{ suivi: 'server.js' }, { suivi: '.env.example' }, { nonSuivi: '.env' }, { nonSuivi: 'prices.db' }, { commits: 1 }] }],
  questions: [
    { id: 'arret', q: 'Why does the script stop if a file was modified on the machine?', choix: ['That change would be lost', 'Out of politeness', 'The disk is full'], bonne: 0, explication: 'It exists nowhere else. You first have to decide what to do with it.' },
    { id: 'syntaxe', q: 'A file that is “correctly written” is necessarily a file that works.', vf: false, explication: 'The check catches a forgotten parenthesis, not a reasoning error.' },
    { id: 'exception', q: 'In <code>.gitignore</code>, what does <code>!.env.example</code> do?', choix: ['It deletes that file', 'It makes an exception: that file is tracked', 'It encrypts it'], bonne: 1, explication: 'The template contains no secret value.' }
  ]
});
