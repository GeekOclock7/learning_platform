COURS.registre.notion({
  id: 'programme', titre: 'What is a program?', synonymes: ['program', 'software', 'application', 'process'],
  theme: 'debuter', niveau: 'beginner', duree: '7 min', avant: ['fichier-dossier'],
  resume: 'You will know what a program is, what happens when you launch one, and what Windows or Linux is for.',
  html: String.raw`
<p>A <b>program</b> is a series of instructions that the computer follows in order. Your browser, the calculator, and a game are programs. People also say <i>software</i> or <i>application</i>.</p>
<div class="analogie"><p>A program is a recipe. Written in a book, it does nothing. When someone follows it in the kitchen, the dish gets made.</p></div>
<h2>Saved or running</h2>
<p>This difference matters:</p>
<ul><li>a <b>saved</b> program is a file (or several) sitting on the <a href="#/glossaire/disk">disk</a>. It is the recipe in the book;</li>
<li>a <b>running</b> program is called a <b>process</b>. It is the recipe being cooked right now.</li></ul>
<p>When you click an icon, the computer reads the file, copies it into its <a href="#/glossaire/memory">memory</a>, and starts following the instructions.</p>
<p>Memory is fast, but it is <b>emptied when the program stops</b>. That is why a text you did not save is lost after a power cut: it had not been written to a file yet.</p>
<h2>The operating system</h2>
<p>One special program starts before all the others: the <b>operating system</b>. It manages the screen, the keyboard, and the files, and shares the computer among the programs. <b>Windows</b>, <b>macOS</b>, and <b>Linux</b> are three of them.</p>
<p>You may know <b>Linux</b> less well. It is free and widely used on the computers that run websites. That is why you find it in many projects.</p>
<h2>The code</h2>
<p>The instructions of a program are written by humans in a <b>programming language</b>. The resulting text is called the <b>code</b>. JavaScript and Python are two well-known languages.</p>`,
  pieges: String.raw`<ul><li><b>Closing the window does not always stop the program.</b> Some keep running in the background, with no window.</li>
<li><b>A program does what is written, not what you meant.</b> A mistake in the instructions is called a <i>bug</i>.</li></ul>`,
  questions: [
    { id: 'processus', q: 'What is a process?', choix: ['A program that is running', 'A file on the disk', 'A part of the computer'], bonne: 0, explication: 'The saved program is the recipe in the book. The process is the recipe being cooked.' },
    { id: 'memoire', q: 'You write a text without saving it and the power goes out. Why is it lost?', choix: ['The disk was erased', 'It was only in memory, which gets emptied', 'Windows deletes texts that are too short'], bonne: 1, explication: 'Memory is emptied when the computer shuts down. Saving means copying the text into a file on the disk, where it stays.' },
    { id: 'systeme', q: 'Which one is an operating system?', choix: ['A browser', 'Linux', 'A calculator'], bonne: 1, explication: 'Linux, like Windows and macOS, starts before the other programs and shares the computer among them.' },
    { id: 'bug', q: 'A program guesses what its author meant.', vf: false, explication: 'It follows its instructions exactly, even if they contain a mistake.' }
  ],
  ateliers: [],
  retenir: ['A program is a series of instructions; when it runs, it becomes a process.', 'Memory is emptied when the computer shuts down; files stay.', 'Windows and Linux are operating systems: they make all the other programs run.']
});
