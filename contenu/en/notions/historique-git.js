COURS.registre.notion({
  id: 'historique-git', titre: 'Going back with Git', synonymes: ['git log', 'git diff', 'git revert', 'git restore'],
  theme: 'git', niveau: 'débutant', duree: '10 min', avant: ['git'],
  resume: 'You’ll be able to reread a project’s history and undo a mistake without losing everything.',
  html: String.raw`
<h2>Reading back</h2>
<pre>git log --oneline
a3f9c21 Fix the price
7be0d14 Add the contact page</pre>
<p>Each commit has an <b>ID</b>, a string of digits and letters. The most recent ones are at the top.</p>
<p><code>git diff</code> shows what has changed since the last record: a line with <code>-</code> was removed, a line with <code>+</code> was added. After a <code>git add</code>, it no longer shows anything for that file: use <code>git diff --staged</code> to see what’s staged.</p>
<h2>Undoing: three situations</h2>
<table><tr><th>Situation</th><th>Command</th></tr><tr><td>I damaged a file, not recorded yet</td><td><code>git restore file</code></td></tr><tr><td>I staged a file by mistake</td><td><code>git restore --staged file</code></td></tr><tr><td>The commit is done, and it was bad</td><td><code>git revert --no-edit id</code></td></tr></table>
<p><code>git revert</code> erases nothing: it creates a <b>new</b> commit that does the opposite. The history stays complete and honest. <code>--no-edit</code> keeps the suggested message.</p>
<div class="note"><p>Without <code>--no-edit</code>, or if you forget <code>-m</code> in a commit, a real Git opens a text editor. If you find yourself in <b>Vim</b>, an editor with no buttons, type <code>:wq</code> then Enter to save and exit.</p></div>
<div class="analogie"><p>In an accounting ledger, you don’t tear out a page. You add a line that corrects the mistake.</p></div>
<h2>Reading a difference</h2>
<pre>- const LIMIT = 5;
+ const LIMIT = 10;</pre>
<p>A line starting with <code>-</code> was removed, a line starting with <code>+</code> was added. Git doesn’t write “modified”: it shows the old line, then the new one. Rereading these lines before accepting a change prevents many mistakes.</p>`,
  ateliers: [
    { id: 'restaurer', type: 'terminal', systeme: 'linux', titre: 'Repair a damaged file', consigne: '<p><code>menu.txt</code> was overwritten by mistake, but not recorded yet. Look at the difference with <code>git diff</code>, then put the file back the way it was.</p>',
      indice: 'The command is <code>git restore menu.txt</code>.', git: { commits: [{ message: 'Add the menu', fichiers: { 'menu.txt': 'Soup\nPie\n' } }] }, fichiers: { 'menu.txt': 'oops\n' },
      solution: ['git diff', 'git restore menu.txt', 'cat menu.txt'], attendu: [{ contient: ['menu.txt', 'Soup\nPie'] }, { propre: true }] },
    { id: 'annuler', type: 'terminal', systeme: 'linux', schema: true, titre: 'Undo a commit', consigne: '<p>The last commit put in a wrong price. Undo it <b>without erasing the history</b>. The price must go back to 12.</p>',
      indice: '<code>git revert --no-edit HEAD</code>: <code>HEAD</code> means the last commit of where you are.', git: { commits: [{ message: 'Create the price list', fichiers: { 'prices.txt': 'pie = 12\n' } }, { message: 'Change the price', fichiers: { 'prices.txt': 'pie = 1200\n' } }] },
      solution: ['git log --oneline', 'git revert --no-edit HEAD', 'cat prices.txt'], attendu: [{ contient: ['prices.txt', 'pie = 12\n'] }, { commits: 3 }], bravo: 'The mistake, then its correction: everything is visible in the history.' }
  ],
  pieges: String.raw`<ul><li><b><code>git restore</code> loses what isn’t recorded.</b> Look at <code>git diff</code> first.</li>
<li><b><code>git reset --hard</code></b>, which you’ll come across online, erases current changes and moves the history. Use it only if you know exactly why.</li></ul>`,
  questions: [
    { id: 'revert', q: 'What does <code>git revert</code> do?', choix: ['It deletes a commit from the history', 'It creates a commit that cancels an old one', 'It deletes the repository'], bonne: 1, explication: 'The mistake and its correction both stay visible.' },
    { id: 'diff', q: 'In <code>git diff</code>, a line that starts with <code>+</code>…', choix: ['was added', 'was removed', 'contains an error'], bonne: 0, explication: '<code>-</code> marks removed lines.' },
    { id: 'restore', q: 'You haven’t committed in two days and you run <code>git restore .</code> What happens?', choix: ['Nothing', 'Two days of changes disappear', 'Git creates a commit'], bonne: 1, explication: 'Tracked files go back to their last recorded state. That’s why frequent commits matter.' }
  ],
  retenir: ['<code>git log</code> tells, <code>git diff</code> compares.', '<code>restore</code> before the commit, <code>revert</code> after.', 'Small, frequent commits make going back easy.']
});
