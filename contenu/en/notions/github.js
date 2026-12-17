COURS.registre.notion({
  id: 'github', titre: 'GitHub and shared work', synonymes: ['pull request', 'push', 'pull', 'clone'],
  theme: 'git', niveau: 'débutant', duree: '10 min', avant: ['branche'],
  resume: 'You’ll be able to upload your project, get other people’s projects, and propose a change.',
  html: String.raw`
<p><b>Git</b> is the program that keeps the history, on your computer. <b>GitHub</b> is a site that hosts a copy of the repository, so you can share it. GitLab and Codeberg are others.</p>
<div class="analogie"><p>Git is your notebook. GitHub is the library where you leave a copy that others can read and add to.</p></div>
<h2>Exchanging</h2>
<table><tr><th>Command</th><th>Effect</th></tr><tr><td><code>git clone address</code></td><td>copies an online repository to your computer</td></tr><tr><td><code>git push</code></td><td>sends your commits online</td></tr><tr><td><code>git pull</code></td><td>gets other people’s commits</td></tr></table>
<p>The first time you push a new branch, you have to name it: <code>git push -u origin my-branch</code>. <code>origin</code> means the online repository. After that, <code>git push</code> is enough.</p>
<p>If someone pushed work before you, <code>push</code> is refused. That’s a safeguard: do <code>git pull</code> first, then try again.</p>
<h2>Putting an existing folder online</h2>
<p>First create an <b>empty</b> repository on GitHub’s website. Then link your folder to it, only once:</p>
<pre>git remote add origin REPOSITORY-ADDRESS
git push -u origin main</pre>
<p><code>remote add</code> saves the address under the name <code>origin</code>. Before pushing, check that <code>.gitignore</code> keeps the secrets out.</p>
<h2>Proposing a change</h2>
<p>On a shared project, you don’t modify <code>main</code> directly. You push a branch, then open a <b>pull request</b>, a request to merge your changes. Others see the changed lines, discuss them, then accept or not.</p>
<h2>Public or private</h2>
<p>A <b>public</b> repository is visible to everyone, history included. A <b>private</b> repository is reserved for invited people. “Public” doesn’t mean “free to use”: it’s the <b>license</b> that says what others may do with the code.</p>
<h2>The README</h2>
<p>The <code>README.md</code> file is the first page a visitor sees. It says what the project is for, how to run it and where to find the rest. Write it for someone who knows nothing about it: in six months, that may be you.</p>`,
  ateliers: [{ id: 'pousser', type: 'terminal', systeme: 'linux', schema: true, titre: 'A refused push', consigne: '<p>You have a commit to push. Try <code>git push</code>: it is refused, because Lea pushed work in the meantime. Get that work, then push yours.</p>',
    indice: 'First <code>git pull</code>, which brings the two pieces of work together, then <code>git push</code> again.',
    git: { distant: true, commits: [{ message: 'Create the project', fichiers: { 'list.txt': 'bread\n' } }], avance: { message: 'Lea adds her ideas', fichiers: { 'lea-ideas.txt': 'cake\n' } } }, fichiers: { 'notes.txt': 'to review\n' },
    solution: ['git add notes.txt', 'git commit -m "Add my notes"', 'git push', 'git pull', 'git push'], peutEchouer: true, attendu: [{ envoye: true }, { suivi: 'notes.txt' }, { suivi: 'lea-ideas.txt' }], bravo: 'The online repository now contains your work and Lea’s.' }],
  pieges: String.raw`<ul><li><b>Making an old project public without checking.</b> A secret removed yesterday is still in the history.</li>
<li><b>Forcing a push.</b> <code>git push --force</code> can erase other people’s work.</li></ul>`,
  questions: [
    { id: 'difference', q: 'What is the difference between Git and GitHub?', choix: ['None', 'Git keeps the history, GitHub is a site that hosts a copy of it', 'GitHub is a newer version of Git'], bonne: 1, explication: 'You can use Git without ever going to GitHub.' },
    { id: 'refus', q: '<code>git push</code> is refused because the online repository moved ahead. What do you do?', choix: ['<code>git pull</code>, then <code>git push</code>', 'Force the push', 'Delete the repository'], bonne: 0, explication: 'You first get other people’s work, so you don’t overwrite it.' },
    { id: 'pr', q: 'What is a pull request for?', choix: ['To download a project', 'To propose a change so it gets reviewed', 'To report a virus'], bonne: 1, explication: 'The change only enters the main version once it’s accepted.' }
  ],
  retenir: ['Git is on your machine, GitHub is online.', '<code>push</code> sends, <code>pull</code> gets.', 'A pull request gets a change reviewed before it’s accepted.']
});
