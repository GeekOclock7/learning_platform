COURS.registre.notion({
  id: 'bibliotheque', titre: 'Libraries and npm', synonymes: ['npm', 'package', 'dependency'],
  theme: 'programmation', niveau: 'débutant', duree: '7 min', avant: ['nodejs'],
  resume: 'You’ll know how to reuse code written by others, and why exact versions are recorded.',
  html: String.raw`
<p>Resizing an image or talking to a database takes a lot of code. Others have already written it and shared it: that’s a <b>library</b>.</p>
<div class="analogie"><p>To make a pie, you can buy flour instead of growing the wheat. You save time, but you depend on the supplier.</p></div>
<h2>npm</h2>
<p><b>npm</b> is the tool that downloads libraries for <a href="#/notion/nodejs">Node.js</a>.</p>
<pre>npm install express</pre>
<p>Three things appear in the project:</p>
<table><tr><th>Name</th><th>Role</th></tr><tr><td><code>package.json</code></td><td>the list of libraries you want</td></tr><tr><td><code>package-lock.json</code></td><td>the exact versions that were installed</td></tr><tr><td><code>node_modules</code></td><td>the folder where they are downloaded</td></tr></table>
<p>To repeat the same installation on another machine, you use <code>npm ci</code>: it takes exactly the versions that were recorded.</p>
<h2>Reading a version</h2>
<p>In <code>4.2.1</code>, the first number changes when the library is no longer compatible with your old code, the second for a new feature, the third for a fix. The <code>^</code> sign in <code>^4.2.1</code> accepts newer compatible versions.</p>
<h2>Command shortcuts</h2>
<p>The <code>package.json</code> file can also give a command a name:</p>
<pre>"scripts": { "start-site": "node server.js", "test": "node --test" }</pre>
<p><code>npm run start-site</code> then runs the first one. <code>npm test</code> is a shortcut for the script named <code>test</code>.</p>
<h2>Already included with Node.js</h2>
<p>Before adding a library, check whether Node.js already has what you need. Its name starts with <code>node:</code>, like <code>node:fs</code> for files, <code>node:test</code> for tests or <code>node:sqlite</code> for a database, which you’ll see later. Fewer libraries means fewer updates to follow.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Saving <code>node_modules</code> with the project.</b> This folder is huge, and <code>npm ci</code> recreates it.</li>
<li><b>Installing without looking.</b> A library runs code on your machine. Check the spelling of its name and that it’s well known and maintained.</li></ul>`,
  questions: [
    { id: 'lock', q: 'What is <code>package-lock.json</code> for?', choix: ['To protect the project with a password', 'To record the exact versions', 'To delete libraries'], bonne: 1, explication: 'That way every machine installs the same thing.' },
    { id: 'modules', q: 'You deleted <code>node_modules</code>. What can you do?', choix: ['The project is lost', 'Run <code>npm ci</code>', 'Recreate every file by hand'], bonne: 1, explication: 'This folder can always be recreated from the project’s files.' },
    { id: 'majeur', q: 'A library goes from 4.9.0 to 5.0.0. You should expect…', choix: ['a simple fix', 'changes that may break your code', 'nothing at all'], bonne: 1, explication: 'The first number announces a change that isn’t compatible.' }
  ],
  retenir: ['A library is ready-to-reuse code.', '<code>npm ci</code> reinstalls the exact versions.', 'Every library you add is a dependency to keep an eye on.']
});
