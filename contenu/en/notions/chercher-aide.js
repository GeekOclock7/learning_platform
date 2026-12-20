COURS.registre.notion({
  id: 'chercher-aide', titre: 'Getting help effectively', synonymes: ['error message', 'documentation', 'asking a question', 'getting unstuck'],
  theme: 'debuter', niveau: 'débutant', duree: '8 min', avant: ['programme'],
  resume: 'You’ll be able to read an error message, find the right documentation and ask a question that can be answered.',
  html: String.raw`
<p>Everyone gets stuck, even professionals. The difference is knowing how to get unstuck fast. Three habits are enough.</p>
<h2>1. Read the error message, all of it</h2>
<pre>TypeError: Cannot read properties of undefined (reading 'name')
    at display (page.js:12:20)</pre>
<ul><li><b>The type</b>: <code>TypeError</code>, a value isn’t of the expected type.</li><li><b>The message</b>: the code tried to read <code>name</code> on something that is <code>undefined</code>, meaning “not defined yet”.</li><li><b>The place</b>: file <code>page.js</code>, line 12, column 20, in the <code>display</code> function.</li></ul>
<p>Often, the answer is already there. Here: the object doesn’t exist yet on line 12.</p>
<h2>2. Search in the right place</h2>
<ul><li>Copy the message into a search engine, <b>without</b> your own names (your variable, your file): others have had the same error.</li><li>Prefer the <b>official documentation</b>: MDN, Mozilla’s reference site, for HTML, CSS and JavaScript, then each tool’s documentation. Check that it matches your version.</li><li>On a forum, look at the date: an answer from 2015 may be outdated.</li></ul>
<h2>3. Ask a good question</h2>
<ol><li>What you want to do.</li><li>What you tried, with the shortest code that shows the problem.</li><li>What you expected, and what really happens, with the exact error message.</li></ol>
<p>“It doesn’t work” doesn’t let anyone help you. Often, writing the question clearly is enough to find the answer yourself.</p>
<h2>And an AI?</h2>
<p>A chat assistant explains an error message or a piece of code very well. But it can be confidently wrong: test what it suggests, and never paste a password, an access key for a service or personal data into it.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Reading only the first line of the error.</b> The “at …” line says where to look.</li>
<li><b>Pasting code you found without understanding it.</b> It may fix your problem… and create three others. Read it, try it.</li></ul>`,
  questions: [
    { id: 'message', q: 'Where does an error message show the place of the problem?', choix: ['Nowhere', 'In the file name and the line number', 'In the color'], bonne: 1, explication: 'For example page.js:12.' },
    { id: 'question', q: 'What should a good question contain?', choix: ['Just “it doesn’t work”', 'The whole project', 'The goal, what you tried, and the result with the exact error'], bonne: 2, explication: 'The reader must be able to reproduce the problem.' },
    { id: 'ia', q: 'You can paste an API key (a service’s password) into an assistant so it finds the error faster.', vf: false, explication: 'Never a secret: replace it with a fake one.' }
  ],
  retenir: ['Read the whole error: type, message, file and line.', 'Prefer the official documentation, and check the dates.', 'A good question states the goal, the attempt and the result.']
});
