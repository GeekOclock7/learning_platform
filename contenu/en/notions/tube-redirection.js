COURS.registre.notion({
  id: 'tube-redirection', titre: 'Pipes and redirections', synonymes: ['pipe', 'redirection', 'output redirection'],
  theme: 'terminal', niveau: 'beginner', duree: '10 min', avant: ['se-deplacer'],
  resume: 'You will be able to save the output of a command and make two commands work together.',
  html: String.raw`
<p>A command normally prints its output on the screen. Three signs let you send it elsewhere.</p>
<table><tr><th>Sign</th><th>Effect</th></tr>
<tr><td><code>&gt;</code></td><td>writes the output into a file, <b>replacing</b> its content</td></tr>
<tr><td><code>&gt;&gt;</code></td><td><b>adds</b> the output at the end of the file</td></tr>
<tr><td><code>|</code></td><td>hands the output to another command. It is called the <b>pipe</b></td></tr></table>
<h2>Writing into a file</h2>
<pre>echo bread > shopping.txt
echo milk >> shopping.txt
cat shopping.txt</pre>
<p>The first line creates the file, the second adds “milk” below it. So <code>cat</code> prints two lines. If the second line used <code>&gt;</code>, “bread” would have disappeared.</p>
<h2>Chaining two commands</h2>
<div class="analogie"><p>In a workshop, one person peels the vegetables and passes them to the next, who cuts them. Each one does a single thing, but together they prepare the soup. The pipe is the hand that passes things along.</p></div>
<pre>cat log.txt | grep Error</pre>
<p><code>cat</code> reads the whole file, then passes the text to <code>grep</code>, which keeps only the lines containing “Error”.</p>
<p>You can also combine them: <code>cat log.txt | grep Error &gt; errors.txt</code> saves those lines in a new file.</p>
<p>On a standard US keyboard, you get the pipe <code>|</code> with <kbd>Shift</kbd> + the backslash key <kbd>\</kbd>, just above <kbd>Enter</kbd>.</p>`,
  ateliers: [
    { id: 'liste', type: 'terminal', systeme: 'linux', titre: 'Add without erasing',
      consigne: '<p>Add <code>eggs</code> at the end of <code>shopping.txt</code>, without losing what is already in it.</p>',
      indice: '<code>echo eggs</code> prints the word. To add it to a file, you need the sign twice: <code>&gt;&gt;</code>.',
      fichiers: { 'shopping.txt': 'bread\nmilk\n' }, solution: ['echo eggs >> shopping.txt'], attendu: [{ contient: ['shopping.txt', 'bread\nmilk\neggs'] }] },
    { id: 'filtrer', type: 'terminal', systeme: 'linux', titre: 'Extract the errors',
      consigne: '<p>Create a file <code>errors.txt</code> containing only the lines of <code>log.txt</code> that have the word <code>Error</code> in them.</p>',
      indice: 'Filter with <code>grep Error log.txt</code>, then send the result to <code>errors.txt</code> with <code>&gt;</code>.',
      fichiers: { 'log.txt': '08:00 Start\n08:05 Error: no network\n08:06 Trying again\n08:09 Error: timed out\n' },
      solution: ['cat log.txt | grep Error > errors.txt'], attendu: [{ contient: ['errors.txt', '08:05 Error: no network\n08:09 Error: timed out'] }] }
  ],
  pieges: String.raw`<ul><li><b><code>&gt;</code> erases the old content</b>, without asking. When in doubt, use <code>&gt;&gt;</code>.</li>
<li><b>Do not read and write the same file.</b> On Linux, <code>grep a list.txt &gt; list.txt</code> empties the file before even reading it.</li></ul>`,
  questions: [
    { id: 'remplacer', q: '<code>notes.txt</code> already contains text. What does <code>echo hi &gt; notes.txt</code> do?', choix: ['Adds “hi” at the end', 'Replaces all the content with “hi”', 'Prints “hi” on the screen'], bonne: 1, explication: 'A single <code>&gt;</code> sign replaces. To add, you need two.' },
    { id: 'tube', q: 'What does the pipe <code>|</code> do?', choix: ['It saves into a file', 'It hands the output of one command to the next', 'It cancels the command'], bonne: 1, explication: 'It passes the text on the left to the command on the right.' },
    { id: 'lire', q: 'What does <code>cat sales.txt | grep Monday</code> do?', choix: ['Prints the lines of <code>sales.txt</code> that contain “Monday”', 'Creates a file named <code>Monday</code>', 'Deletes the line “Monday”'], bonne: 0, explication: '<code>cat</code> reads the file and <code>grep</code> keeps the lines that contain the word.' }
  ],
  retenir: ['<code>&gt;</code> replaces, <code>&gt;&gt;</code> adds.', '<code>|</code> passes the output to the next command.', 'You combine small, simple commands to do a precise job.']
});
