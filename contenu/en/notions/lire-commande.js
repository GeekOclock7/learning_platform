COURS.registre.notion({
  id: 'lire-commande', titre: 'Reading a command before running it', synonymes: ['option', 'argument', 'sudo'],
  theme: 'terminal', niveau: 'beginner', duree: '10 min', avant: ['modifier-fichiers', 'tube-redirection'],
  resume: 'You will be able to break down a command found on the Internet and spot the ones that call for caution.',
  html: String.raw`
<p>People often copy commands from a guide. Before pressing Enter, you need to understand what they will do. Almost all of them break down the same way:</p>
<pre>tail  -n 20  log.txt</pre>
<ul><li><code>tail</code>: the <b>command</b>, that is, the action;</li>
<li><code>-n 20</code>: an <b>option</b>. It says how to do it, here “20 lines”. An option starts with one or two hyphens;</li>
<li><code>log.txt</code>: the <b>argument</b>, what to act on.</li></ul>
<div class="analogie"><p>“Slice the carrots thinly.” <i>Slice</i> is the command, <i>thinly</i> the option, <i>the carrots</i> the argument.</p></div>
<h2>Three levels of caution</h2>
<table><tr><th>Family</th><th>Examples</th><th>Reflex</th></tr>
<tr><td>Only reads</td><td><code>ls</code>, <code>pwd</code>, <code>cat</code>, <code>grep</code></td><td>You can try it.</td></tr>
<tr><td>Changes</td><td><code>mkdir</code>, <code>cp</code>, <code>mv</code></td><td>Reread the source and destination names.</td></tr>
<tr><td>Erases or replaces</td><td><code>rm</code>, <code>&gt;</code></td><td>Check first with <code>ls</code>, and keep a copy.</td></tr></table>
<h2>The case of sudo</h2>
<p>On Linux, <code>sudo</code> placed in front of a command runs it with <b>administrator</b> rights, that is, the right to change everything on the computer. It is sometimes necessary, for example to install a program. But a mistake with <code>sudo</code> can damage the whole system.</p>
<div class="attention"><p>Never run a command “just to see” if you do not know what it does, even if it comes from a reputable site or a friend. First find out the role of each piece.</p></div>`,
  ateliers: [{
    id: 'prudence', type: 'terminal', systeme: 'linux', titre: 'The bad advice',
    consigne: '<p>To free up space, someone advises you to run <code>rm -r projects</code>. First look at what this folder contains. Then delete <b>only</b> the <code>drafts</code> folder and keep the rest.</p>',
    indice: '<code>ls projects</code> shows its contents. Then give <code>rm -r</code> the precise path of the folder to delete: <code>projects/drafts</code>.',
    fichiers: { 'projects/novel.txt': 'Chapter 1\n', 'projects/drafts/try1.txt': 'x', 'projects/drafts/try2.txt': 'x' },
    solution: ['ls projects', 'ls projects/drafts', 'rm -r projects/drafts'], attendu: [{ absent: 'projects/drafts' }, { existe: 'projects/novel.txt' }], bravo: 'The original advice would have destroyed your novel too.'
  }],
  pieges: String.raw`<ul><li><b>Using the wrong system.</b> A command written for Linux does not always work on Windows, and the other way around.</li>
<li><b>Words to replace.</b> In <code>cd YOUR-FOLDER</code>, capital letters often show a name that you should replace with your own.</li></ul>`,
  questions: [
    { id: 'option', q: 'In <code>head -n 3 notes.txt</code>, which part is the option?', choix: ['<code>head</code>', '<code>-n 3</code>', '<code>notes.txt</code>'], bonne: 1, explication: 'It starts with a hyphen and says how to act: on 3 lines.' },
    { id: 'risque', q: 'Which one calls for the most caution?', choix: ['<code>ls -l photos</code>', '<code>cat photos.txt</code>', '<code>rm -r photos</code>'], bonne: 2, explication: 'It erases the folder and everything in it, with no trash can. The other two only read.' },
    { id: 'sudo', q: 'What does <code>sudo</code> do?', choix: ['It makes the command faster', 'It runs the command with administrator rights', 'It cancels the command'], bonne: 1, explication: 'The command can then change the whole computer: that is useful, but riskier.' },
    { id: 'chevron', q: '<code>cat a.txt &gt; b.txt</code> carries no risk, because <code>cat</code> only reads.', vf: false, explication: 'The <code>&gt;</code> sign replaces the content of <code>b.txt</code>. You have to read the whole line, not just its beginning.' }
  ],
  retenir: ['Command, options, arguments: what to do, how, on what.', 'Be most wary of <code>rm</code>, <code>&gt;</code>, and <code>sudo</code>.', 'If you do not understand a command, do not run it.']
});
