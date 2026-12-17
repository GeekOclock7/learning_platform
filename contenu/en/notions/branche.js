COURS.registre.notion({
  id: 'branche', titre: 'Branches', synonymes: ['merge', 'merging', 'merge conflict'],
  theme: 'git', niveau: 'intermédiaire', duree: '12 min', avant: ['historique-git'],
  resume: 'You’ll be able to try an idea on the side, then add it to the project if it works.',
  html: String.raw`
<p>You want to change the home page, but the site must keep working in the meantime. A <b>branch</b> is a separate line of work. The main branch is often called <code>main</code>.</p>
<div class="analogie"><p>An author photocopies a chapter to try a different ending. If she likes it, she copies it back into the book. If not, she throws the photocopy away. The book was never in danger.</p></div>
<pre>git switch -c new-page   # create a branch and go to it
git switch main          # go back to the main branch
git merge new-page       # add the branch’s work to it</pre>
<p>When you switch branches, the files in the folder change too: you see that branch’s version.</p>
<h2>The conflict</h2>
<p>If both branches changed <b>the same spot</b> in a file, Git can’t guess which one to keep. It stops and writes both versions:</p>
<pre>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD
Open at 9 a.m.
=======
Open at 10 a.m.
&gt;&gt;&gt;&gt;&gt;&gt;&gt; new-hours</pre>
<p>At the top, the version from your current branch; at the bottom, the one coming in. It’s not a failure, it’s a question. To answer it:</p>
<ol><li>write the version you want in the file, without the marker lines;</li><li><code>git add</code> that file;</li><li><code>git commit -m "…"</code> to finish.</li></ol>
<p>Want to think about it? <code>git merge --abort</code> cancels the merge in progress.</p>`,
  ateliers: [
    { id: 'fusion', type: 'terminal', systeme: 'linux', schema: true, titre: 'Try, then merge', consigne: '<p>Create a branch called <code>contact</code>. On this branch, create a file <code>contact.txt</code> and record it in a commit. Then go back to <code>main</code> and merge. Watch the diagram evolve.</p>',
      indice: '<code>git switch -c contact</code>, <code>echo "Write to us" &gt; contact.txt</code>, <code>git add .</code>, <code>git commit -m "Add the contact page"</code>, <code>git switch main</code>, <code>git merge contact</code>.',
      git: { commits: [{ message: 'Create the site', fichiers: { 'home.txt': 'Welcome\n' } }] }, solution: ['git switch -c contact', 'echo "Write to us" > contact.txt', 'git add .', 'git commit -m "Add the contact page"', 'git switch main', 'git merge contact'],
      attendu: [{ branche: 'main' }, { fusionnee: 'contact' }, { suivi: 'contact.txt' }] },
    { id: 'conflit', type: 'terminal', systeme: 'linux', schema: true, titre: 'Resolve a conflict', consigne: '<p>You’re on <code>main</code>. Merge the <code>summer</code> branch. Both changed the opening hours: keep <code>Open at 10 a.m.</code>, then finish the merge.</p>',
      indice: 'After <code>git merge summer</code>, read the file with <code>cat hours.txt</code>. Rewrite it: <code>echo "Open at 10 a.m." &gt; hours.txt</code>, then <code>git add hours.txt</code> and <code>git commit -m "Keep the summer hours"</code>.',
      git: { commits: [{ message: 'Create the hours', fichiers: { 'hours.txt': 'Open at 8 a.m.\n' } }, { message: 'Summer hours', branche: 'summer', fichiers: { 'hours.txt': 'Open at 10 a.m.\n' } }, { message: 'Move forward one hour', fichiers: { 'hours.txt': 'Open at 9 a.m.\n' } }] },
      solution: ['git merge summer', 'cat hours.txt', 'echo "Open at 10 a.m." > hours.txt', 'git add hours.txt', 'git commit -m "Keep the summer hours"'], attendu: [{ fusionnee: 'summer' }, { propre: true }, { contient: ['hours.txt', 'Open at 10 a.m.'] }], bravo: 'You answered Git’s question. The diagram shows the two lines joining back together.' }
  ],
  pieges: String.raw`<ul><li><b>Working without checking your branch.</b> <code>git status</code> shows it on its first line.</li>
<li><b>Keeping a branch too long.</b> The further it drifts from <code>main</code>, the more conflicts there are.</li></ul>`,
  questions: [
    { id: 'interet', q: 'Why create a branch?', choix: ['To work without touching the main version', 'To free up space', 'To delete the history'], bonne: 0, explication: 'If the experiment fails, the main version is untouched.' },
    { id: 'sens-conflit', q: 'A conflict means that…', choix: ['the project is broken', 'two changes touch the same spot', 'Git is badly installed'], bonne: 1, explication: 'Git asks you to choose, because it can’t guess.' },
    { id: 'sens', q: 'To add <code>idea</code> to <code>main</code>, you must be on…', choix: ['<code>idea</code>', '<code>main</code>', 'any branch'], bonne: 1, explication: '<code>git merge idea</code> brings <code>idea</code> into the branch you’re on.' }
  ],
  retenir: ['A branch isolates work in progress.', 'You merge from the branch that receives.', 'A conflict is a question: choose, <code>add</code>, <code>commit</code>.']
});
