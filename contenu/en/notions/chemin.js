COURS.registre.notion({
  id: 'chemin', titre: 'Paths', synonymes: ['path', 'file path', 'current folder', 'working directory'],
  theme: 'terminal', niveau: 'beginner', duree: '10 min', avant: ['fichier-dossier', 'terminal'],
  resume: 'You will be able to read and write the address of a file, on Linux as well as on Windows.',
  html: String.raw`
<p>A <b>path</b> is the address of a file or a folder. It names the folders to go through, in order, separated by a slash.</p>
<table><tr><th>System</th><th>Example</th><th>Separator</th></tr>
<tr><td>Linux</td><td><code>/home/student/Vacation/beach.jpg</code></td><td><code>/</code></td></tr>
<tr><td>Windows</td><td><code>C:\Users\student\Vacation\beach.jpg</code></td><td><code>\</code></td></tr></table>
<p>The first one reads: “in <code>home</code>, in <code>student</code>, in <code>Vacation</code>, the file <code>beach.jpg</code>”.</p>
<h2>The current folder</h2>
<p>A terminal is always placed somewhere: that is the <b>current folder</b>. The <code>pwd</code> command shows it. Unless you say otherwise, your commands act in this folder.</p>
<h2>Absolute or relative path</h2>
<div class="analogie"><p>“12 Lilac Street, Lyon” works wherever you come from: it is an <b>absolute</b> path. “Second door on the left” depends on where you are: it is a <b>relative</b> path.</p></div>
<ul><li>An <b>absolute</b> path starts at the very beginning: <code>/</code> on Linux, <code>C:\</code> on Windows.</li>
<li>A <b>relative</b> path starts from the current folder: <code>Vacation/beach.jpg</code>.</li></ul>
<h2>Three shortcuts</h2>
<table><tr><th>Sign</th><th>Means</th></tr>
<tr><td><code>.</code></td><td>the current folder</td></tr><tr><td><code>..</code></td><td>the folder right above</td></tr>
<tr><td><code>~</code></td><td>your home folder, where your files are kept</td></tr></table>
<p>In the prompt <code>student@course:~$</code>, the <code>~</code> therefore tells you where you are: at home.</p>
<p>To go into a folder, you type <code>cd</code> followed by its path. Give it a try.</p>`,
  ateliers: [
    { id: 'linux', type: 'terminal', systeme: 'linux', titre: 'Follow a path on Linux',
      consigne: '<p>Go into the folder <code>Lyon</code>, which is inside <code>Vacation</code>. Use <code>cd</code> followed by the path.</p>',
      indice: 'Write the two folders in order, separated by a slash <code>/</code>: <code>Vacation/Lyon</code>. Watch the capital letter.',
      fichiers: { 'Vacation/Lyon/map.txt': 'Place Bellecour\n', 'Vacation/Nice/': null }, solution: ['cd Vacation/Lyon'], attendu: [{ dossier: 'Vacation/Lyon' }], bravo: 'Look at the prompt: it shows your new current folder.' },
    { id: 'windows', type: 'terminal', systeme: 'powershell', titre: 'Retrace your steps on Windows',
      consigne: '<p>You are in <code>Vacation\\Lyon</code>. Go into the neighboring folder, <code>Nice</code>. You have to go up, then back down.</p>',
      indice: '<code>..</code> goes up one folder. You can write it all at once: <code>..\\Nice</code>.',
      fichiers: { 'Vacation/Lyon/': null, 'Vacation/Nice/': null }, depart: 'Vacation/Lyon', solution: ['cd ..\\Nice'], attendu: [{ dossier: 'Vacation/Nice' }] }
  ],
  pieges: String.raw`<ul><li><b>Spaces.</b> <code>cd my photos</code> is understood as two names. Add quotation marks: <code>cd "my photos"</code>.</li>
<li><b>Capital letters.</b> Linux tells <code>Photos</code> and <code>photos</code> apart. Windows does not.</li>
<li><b>An extra slash at the start.</b> <code>/Vacation</code> looks at the very top of the computer, not in your current folder.</li></ul>`,
  questions: [
    { id: 'absolu', q: 'Which one is an absolute path?', choix: ['<code>Vacation/beach.jpg</code>', '<code>../beach.jpg</code>', '<code>/home/student/beach.jpg</code>'], bonne: 2, explication: 'It starts with <code>/</code>, the starting point of all of Linux. So it works from anywhere.' },
    { id: 'parent', q: 'You are in <code>/home/student/Photos</code> and you type <code>cd ..</code>. Where do you end up?', choix: ['<code>/home/student</code>', '<code>/home</code>', '<code>/home/student/Photos</code>'], bonne: 0, explication: '<code>..</code> means the folder right above: you go up a single level.' },
    { id: 'espaces', q: 'How do you go into the folder <code>my notes</code>?', choix: ['<code>cd my notes</code>', '<code>cd "my notes"</code>', '<code>cd my/notes</code>'], bonne: 1, explication: 'The quotation marks show that the space is part of the name.' },
    { id: 'casse', q: 'On Linux, <code>Notes</code> and <code>notes</code> are two different names.', vf: true, explication: 'Linux cares about capital letters, unlike Windows.' }
  ],
  retenir: ['A path is the address of a file; it can be absolute or start from the current folder.', '<code>..</code> goes up one folder, <code>~</code> takes you home.', 'A name with a space goes between quotation marks.']
});
