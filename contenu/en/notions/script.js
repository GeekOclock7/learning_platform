COURS.registre.notion({
  id: 'script', titre: 'Writing a script', synonymes: ['script', 'ps1', '.sh', 'automate'],
  theme: 'terminal', niveau: 'débutant', duree: '9 min', avant: ['modifier-fichiers', 'lire-commande', 'tube-redirection'],
  resume: 'You’ll be able to group several commands in a file so you can run them again without forgetting anything.',
  html: String.raw`
<p>Do you type the same five commands every week? Write them in a file: that’s a <b>script</b>. One command then runs them all, in order.</p>
<div class="analogie"><p>A script is a checklist before a trip. You write it once, calmly. Then you follow it without thinking, and nothing is forgotten.</p></div>
<pre># save.sh: copies today's notes
mkdir -p copies
cp notes.txt copies/notes.txt
echo "Copy done"</pre>
<p>A line that starts with <code>#</code> is a comment: the computer ignores it. On Linux, you run this file with <code>bash save.sh</code>.</p>
<h2>Linux and Windows</h2>
<table><tr><th></th><th>Linux</th><th>Windows</th></tr><tr><td>Extension</td><td><code>.sh</code></td><td><code>.ps1</code></td></tr><tr><td>Run</td><td><code>bash save.sh</code></td><td><code>.\save.ps1</code></td></tr></table>
<p>The two languages are different: a Linux script doesn’t work as is in PowerShell. Also, Windows often blocks downloaded scripts. That’s a protection: read the script before you allow it.</p>
<h2>A careful script</h2>
<ul><li>It <b>checks before acting</b>: does the folder exist? is there enough space?</li><li>it <b>stops at the first error</b> instead of carrying on from a bad state (in bash, with <code>set -e</code>);</li><li>it <b>says what it does</b> with <code>echo</code>;</li><li>if it is risky, it first offers a <b>dry run</b>, which shows everything and changes nothing.</li></ul>
<h2>A double-click on Windows</h2>
<p>A <code>.bat</code> file contains Windows commands. A double-click is enough to run it:</p>
<pre>@echo off
rem Copies the photos
xcopy "%~dp0photos" "D:\copies\photos" /E /I
pause</pre>
<ul><li><code>rem</code> starts a comment;</li><li><code>%~dp0</code> is the folder where the file is located;</li><li><code>pause</code> keeps the window open so you can read the result.</li></ul>
<h2>Running it again safely</h2>
<p>A script is <b>idempotent</b> if you can run it ten times and get the same result as running it once. <code>mkdir -p copies</code> is: if the folder exists, nothing happens. That’s precious when a script stops halfway.</p>`,
  ateliers: [
    { id: 'ecrire', type: 'terminal', systeme: 'linux', titre: 'Your first script', consigne: '<p>Create the file <code>save.sh</code> with two lines: <code>mkdir -p copies</code>, then <code>cp notes.txt copies</code>. Then display it to check it.</p>', indice: '<code>echo "mkdir -p copies" &gt; save.sh</code> creates the first line. <code>&gt;&gt;</code> adds the second. Then <code>cat save.sh</code>.', fichiers: { 'notes.txt': 'My notes\n' }, solution: ['echo "mkdir -p copies" > save.sh', 'echo "cp notes.txt copies" >> save.sh', 'cat save.sh'], attendu: [{ contient: ['save.sh', 'mkdir -p copies\ncp notes.txt copies'] }, { affiche: 'cp notes.txt copies' }], bravo: 'On a real Linux, “bash save.sh” would run these two lines. Here, the simulator can only write and read them.' }
  ],
  pieges: String.raw`<ul><li><b>Running an unknown script.</b> It can do anything you are allowed to do. Read it first.</li>
<li><b>Relying on the current folder.</b> Run from elsewhere, the script no longer finds <code>notes.txt</code>. Use a full path if needed.</li></ul>`,
  questions: [
    { id: 'role', q: 'What is a script for?', choix: ['Making the computer faster', 'Running a series of commands again without forgetting any', 'Replacing the terminal'], bonne: 1, explication: 'It always does the same thing, in the same order.' },
    { id: 'arret', q: 'Why stop at the first error?', choix: ['To avoid carrying on from a bad state', 'To save time', 'Because Linux requires it'], bonne: 0, explication: 'If the copy failed, deleting the original next would be a disaster.' },
    { id: 'windows', q: 'Does a <code>.sh</code> script work as is in PowerShell?', choix: ['Yes, always', 'No, the two languages are different'], bonne: 1, explication: 'Some commands look alike, but not all of them.' }
  ],
  retenir: ['A script is a series of commands in a file.', 'A good script checks, stops on errors and says what it does.', 'Read an unknown script before you run it.']
});
