COURS.registre.notion({
  id: 'droits-linux', titre: 'Permissions on Linux', synonymes: ['chmod', 'file permissions'],
  theme: 'exploitation', niveau: 'intermédiaire', duree: '9 min', avant: ['lire-commande'],
  resume: 'You’ll be able to read rwx and fix a “Permission denied.”',
  html: String.raw`
<p>On Linux, every file says who can do what. <code>ls -l</code> displays it:</p>
<pre>-rw-r--r-- 1 student student  120 Dec 16 10:00 notes.txt</pre>
<p>The first character is <code>d</code> for a folder, <code>-</code> for a file. Then come three groups of three letters:</p>
<table><tr><th>rw-</th><th>r--</th><th>r--</th></tr><tr><td>the owner</td><td>its group</td><td>everyone else</td></tr></table>
<ul><li><code>r</code> (<i>read</i>): read;</li><li><code>w</code> (<i>write</i>): modify;</li><li><code>x</code> (<i>execute</i>): run as a program;</li><li><code>-</code>: no such permission.</li></ul>
<div class="analogie"><p>In a house, you have every key, your family has the front door key, and passersby can, at best, look through the window.</p></div>
<h2>Changing permissions</h2>
<p><code>chmod +x script.sh</code> adds the permission to run the file.</p>
<p>You can also give three digits, one per group. Each digit is a sum: <b>4</b> for read, <b>2</b> for write, <b>1</b> for execute.</p>
<table><tr><th>Digits</th><th>Meaning</th></tr><tr><td><code>600</code></td><td>me only: read and write (4 + 2)</td></tr><tr><td><code>644</code></td><td>I can write, others can read</td></tr><tr><td><code>755</code></td><td>everyone can read and run, only I can write</td></tr></table>`,
  ateliers: [
    { id: 'lancer', type: 'terminal', systeme: 'linux', titre: 'Permission denied', consigne: '<p>Run the script with <code>./hello.sh</code>. It is refused: give it the permission to be run, then try again.</p>', indice: '<code>chmod +x hello.sh</code>, then <code>./hello.sh</code> again.',
      fichiers: { 'hello.sh': 'echo The script works\n' }, solution: ['./hello.sh', 'chmod +x hello.sh', './hello.sh'], peutEchouer: true, attendu: [{ affiche: 'The script works' }] },
    { id: 'cle', type: 'terminal', systeme: 'linux', titre: 'Protect a private file', consigne: '<p>Everyone can read <code>private-key.txt</code>. Change its permissions so that <b>only you</b> can read and modify it.</p>', indice: 'Read and write: 4 + 2 = 6. Nothing for the others: 0. So <code>chmod 600 private-key.txt</code>. Check with <code>ls -l</code>.',
      fichiers: { 'private-key.txt': 'example\n' }, solution: ['ls -l', 'chmod 600 private-key.txt', 'ls -l'], attendu: [{ mode: ['private-key.txt', '600'] }] }
  ],
  pieges: String.raw`<ul><li><b><code>chmod 777</code></b> gives every permission to everyone. You often see it as a “solution” online: it’s almost always a bad idea.</li>
<li><b>Adding <code>sudo</code> without thinking.</b> The file created then belongs to the administrator, and you can no longer modify it normally.</li></ul>`,
  questions: [
    { id: 'lire', q: 'With <code>-rw-r--r--</code>, what can “everyone else” do?', choix: ['Read', 'Modify', 'Nothing'], bonne: 0, explication: 'The last group is <code>r--</code>: read only.' },
    { id: 'chiffre', q: 'What does the digit 7 mean?', choix: ['Read only', 'Read, write and execute', 'No permissions'], bonne: 1, explication: '4 + 2 + 1 = 7.' },
    { id: '777', q: '<code>chmod 777</code> is a good solution to a permissions problem.', vf: false, explication: 'Everyone could modify the file. Give only the permission that’s needed.' }
  ],
  retenir: ['<code>r</code> read, <code>w</code> write, <code>x</code> execute.', 'Three groups: me, my group, everyone else.', 'Give the minimum permissions needed.']
});
