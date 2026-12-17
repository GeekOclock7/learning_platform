COURS.registre.notion({
  id: 'terminal', titre: 'The terminal', synonymes: ['terminal', 'console', 'command line', 'bash', 'PowerShell'],
  theme: 'terminal', niveau: 'beginner', duree: '8 min', avant: ['programme'],
  resume: 'You will know what a terminal is, why people use one, and you will type your first command.',
  html: String.raw`
<p>Usually, you give orders to the computer by clicking. In a <b>terminal</b>, you write them. You type a line, press <kbd>Enter</kbd>, and the computer answers with text.</p>
<p>A line that you type is called a <b>command</b>.</p>
<div class="analogie"><p>Clicking is pointing at a dish on a restaurant menu. The terminal is ordering by speaking: you have to know the words, but you can be much more precise.</p></div>
<h2>Why use it?</h2>
<ul><li>The computers that run websites often have no screen and no mouse: you control them with text.</li>
<li>A command can handle a thousand files as fast as a single one.</li>
<li>A command can be written down, copied, and redone in exactly the same way.</li></ul>
<h2>What it looks like</h2>
<pre>student@course:~$ echo Hello
Hello
student@course:~$</pre>
<p>The beginning, <code>student@course:~$</code>, is written by the computer. It is called the <b>prompt</b> and means “I’m listening”. <b>You never type it.</b> You only type what comes after it, here <code>echo Hello</code>.</p>
<p><code>echo</code> is a very simple command: it prints the text you give it.</p>
<h2>Two families</h2>
<p>On Linux, the program that understands your commands is most often called <b>bash</b>. On Windows, it is <b>PowerShell</b>. The idea is the same, but some commands change. You will see both.</p>
<h2>Opening a real one</h2>
<ul><li><b>Windows</b>: open the Start menu, type “PowerShell”, then press Enter. To install something or change the system, you sometimes have to choose “Run as administrator”. Only do it when asked.</li><li><b>Linux</b> and <b>macOS</b>: look for “Terminal” among the applications.</li></ul>
<div class="note"><p>The terminals in these courses are <b>simulated</b>. They imitate a real terminal, with fake files. You can try anything, even deleting: your computer is never at risk.</p></div>`,
  ateliers: [{
    id: 'premiere', type: 'terminal', systeme: 'linux', titre: 'Your first command',
    consigne: '<p>Click in the terminal, then make it print the word <code>Hello</code>. Finish with Enter.</p>',
    indice: 'The command that prints text is <code>echo</code>. Type a space, then the text.',
    fichiers: {}, solution: ['echo Hello'], attendu: [{ affiche: 'Hello' }], bravo: 'You just gave an order to a computer in writing.'
  }],
  pieges: String.raw`<ul><li><b>Forgetting the space.</b> To the computer, <code>echoHello</code> is a single unknown word.</li>
<li><b>Copying the prompt.</b> In an example, do not type <code>student@course:~$</code> or <code>PS C:\&gt;</code>.</li>
<li><b>A password seems not to be typed.</b> In a real terminal, nothing shows up while you type it. That is on purpose, so nobody can read it.</li></ul>`,
  questions: [
    { id: 'invite', q: 'In <code>student@course:~$ ls</code>, what should you type?', choix: ['The whole line', '<code>ls</code>', '<code>$ ls</code>'], bonne: 1, explication: 'The beginning is the prompt, written by the computer. You only type what follows it.' },
    { id: 'entree', q: 'A command runs as soon as you type its last letter.', vf: false, explication: 'Nothing happens before the Enter key. So you always have time to reread.' },
    { id: 'windows', q: 'Which program understands your commands on Windows?', choix: ['bash', 'PowerShell', 'echo'], bonne: 1, explication: 'PowerShell understands the commands on Windows. bash plays that role on most Linux systems.' }
  ],
  retenir: ['A terminal is for giving orders in writing.', 'The prompt is written by the computer: you do not type it.', 'Nothing runs before the Enter key.']
});
