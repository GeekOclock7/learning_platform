COURS.registre.notion({
  id: 'se-deplacer', titre: 'Moving around and reading files', synonymes: ['ls', 'cd', 'cat', 'pwd'],
  theme: 'terminal', niveau: 'beginner', duree: '12 min', avant: ['chemin'],
  resume: 'You will be able to find your way around folders, see what they contain, and read a file, without changing anything.',
  html: String.raw`
<p>A few commands are enough to explore. They <b>only read</b>: they cannot damage anything.</p>
<table><tr><th>To…</th><th>Linux</th><th>PowerShell</th></tr>
<tr><td>know where I am</td><td><code>pwd</code></td><td><code>pwd</code></td></tr>
<tr><td>see what is in the folder</td><td><code>ls</code></td><td><code>ls</code></td></tr>
<tr><td>go into a folder</td><td><code>cd Photos</code></td><td><code>cd Photos</code></td></tr>
<tr><td>go back up</td><td><code>cd ..</code></td><td><code>cd ..</code></td></tr>
<tr><td>read a file</td><td><code>cat note.txt</code></td><td><code>cat note.txt</code></td></tr>
<tr><td>read only the end</td><td><code>tail -n 5 note.txt</code></td><td><code>cat note.txt -Tail 5</code></td></tr></table>
<p>The names are short for English words: <code>ls</code> for <i>list</i>, <code>cd</code> for <i>change directory</i>, <code>pwd</code> for <i>print working directory</i>.</p>
<div class="analogie"><p>You are visiting a house in the dark with a flashlight. <code>pwd</code> tells you which room you are in, <code>ls</code> lights up what it contains, <code>cd</code> takes you through a door, and <code>cat</code> reads a piece of paper lying on the table.</p></div>
<h2>Reading the end of a log</h2>
<p>Many programs write what they do in a file called a <b>log</b>. It can hold thousands of lines. The most recent ones are at the end: that is where you look first when something goes wrong. Hence the usefulness of <code>tail</code>, which is the end of a file, like the tail of an animal.</p>
<h2>Looking for a word</h2>
<p><code>grep Error log.txt</code> shows only the lines that contain “Error”. In PowerShell: <code>Select-String Error log.txt</code>.</p>
<h2>Two keys worth knowing</h2>
<ul><li><kbd>Tab</kbd> completes a name: type <code>cat lo</code>, then <kbd>Tab</kbd>.</li><li><kbd>Up arrow</kbd> brings back the previous command.</li></ul>`,
  ateliers: [
    { id: 'linux', type: 'terminal', systeme: 'linux', titre: 'Find the message',
      consigne: '<p>A message is hidden in a file in the <code>mail</code> folder. Find it and display it.</p>',
      indice: 'Go into the folder with <code>cd mail</code>, look at what it contains with <code>ls</code>, then read the file with <code>cat</code>.',
      fichiers: { 'mail/letter.txt': 'Well done, you know how to explore a folder!\n', 'mail/empty.txt': '', 'music/': null },
      solution: ['cd mail', 'ls', 'cat letter.txt'], attendu: [{ affiche: 'Well done, you know how to explore' }] },
    { id: 'journal', type: 'terminal', systeme: 'linux', titre: 'Investigate in a log',
      consigne: '<p>A program has stopped. Look for the lines that contain the word <code>Error</code> in <code>log.txt</code>.</p>',
      indice: '<code>grep</code>, then the word to look for, then the name of the file.',
      fichiers: { 'log.txt': '10:00 Start\n10:01 Login successful\n10:07 Error: disk full\n10:08 Program stopped\n' },
      solution: ['grep Error log.txt'], attendu: [{ affiche: 'disk full' }], bravo: 'The cause of the failure: the disk is full.' },
    { id: 'windows', type: 'terminal', systeme: 'powershell', titre: 'The last lines, in PowerShell',
      consigne: '<p>Display the last 2 lines of <code>sales.txt</code>.</p>',
      indice: 'Use <code>cat</code>, the name of the file, then <code>-Tail</code> and the number of lines.',
      fichiers: { 'sales.txt': 'Monday: 4\nTuesday: 7\nWednesday: 2\nThursday: 9\n' }, solution: ['cat sales.txt -Tail 2'], attendu: [{ affiche: 'Wednesday: 2\nThursday: 9' }] }
  ],
  pieges: String.raw`<ul><li><b><code>cd</code> on a file does not work.</b> You go into a folder; you read a file with <code>cat</code>.</li>
<li><b>“No such file or directory”</b> means there is no file or folder with that name. Check where you are with <code>pwd</code>, then the spelling with <code>ls</code>.</li>
<li><b>No answer is not a failure.</b> <code>cd</code> prints nothing when it works. In a terminal, silence is often a good sign.</li></ul>`,
  questions: [
    { id: 'liste', q: 'Which command shows the contents of the current folder?', choix: ['<code>pwd</code>', '<code>ls</code>', '<code>cd</code>'], bonne: 1, explication: '<code>ls</code> lists the contents. <code>pwd</code> only tells you where you are.' },
    { id: 'silence', q: 'You type <code>cd Photos</code> and nothing is displayed. What happened?', choix: ['The command failed', 'You did go into <code>Photos</code>', 'The folder is empty'], bonne: 1, explication: 'With no error message, the command worked. The prompt shows your new folder.' },
    { id: 'fin', q: 'A program has just crashed. Which part of its log do you read first?', choix: ['The beginning', 'The end', 'A random line'], bonne: 1, explication: 'Recent lines are added at the end: that is where you see what came right before the failure.' },
    { id: 'danger', q: '<code>ls</code> and <code>cat</code> can damage your files.', vf: false, explication: 'Used on their own, they read without changing anything.' }
  ],
  retenir: ['<code>pwd</code>: where am I; <code>ls</code>: what is here; <code>cd</code>: I go there; <code>cat</code>: I read.', 'In a log, you look at the end first.', 'With no error message, a command worked.']
});
