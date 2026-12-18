COURS.registre.notion({
  id: 'outils-navigateur', titre: 'Browser tools (F12)', synonymes: ['developer tools', 'F12', 'inspector', 'network tab', 'breakpoint', 'devtools'],
  theme: 'page-web', niveau: 'débutant', duree: '8 min', avant: ['page-html', 'demander-donnees'],
  resume: 'You’ll be able to open the browser’s hidden tools to see what a page really does.',
  html: String.raw`
<p>Every browser hides a toolbox for understanding a page. You open it with the <b>F12</b> key, or a right-click then “Inspect”. What you change there isn’t saved: reloading puts the page back as it was.</p>
<h2>The four tabs to know</h2>
<table><tr><th>Tab</th><th>What it’s for</th></tr><tr><td><b>Elements</b> (or Inspector)</td><td>seeing the HTML and CSS of each part of the page, and changing them to try things</td></tr><tr><td><b>Console</b></td><td>reading JavaScript errors in red, and typing JavaScript to test</td></tr><tr><td><b>Network</b></td><td>seeing each request sent to the server, its code (200, 404…) and its response</td></tr><tr><td><b>Sources</b> (or Debugger)</td><td>reading the JavaScript and stopping it at a precise line</td></tr></table>
<h2>The habit when a page doesn’t work</h2>
<ol><li>Open the <b>Console</b>: a red error often gives the file and line at fault.</li><li>Open <b>Network</b>, then reload the page: a request in red, a <code>404</code> or a <code>500</code>, shows what failed.</li><li>Click that request to read the server’s response.</li></ol>
<h2>Stopping the program to look</h2>
<p>In Sources, clicking a line number sets a <b>breakpoint</b>. When the program gets there, it freezes. You can then read each variable’s value, and move forward line by line. It’s often faster than adding <code>console.log</code> everywhere.</p>
<div class="analogie"><p>It’s like opening a car’s hood while the engine runs: you see each part move, and you can even pause it.</p></div>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Believing you changed the site.</b> What you change in the tools disappears on reload. The real file is on the server.</li>
<li><b>Pasting unknown code into the Console.</b> Someone asking you to do it is often trying to steal your account. Only paste what you understand.</li></ul>`,
  questions: [
    { id: 'ouvrir', q: 'Which key opens the browser tools?', choix: ['F12', 'Esc', 'F1'], bonne: 0, explication: 'Or right-click, then “Inspect”.' },
    { id: 'reseau', q: 'Where do you see that a request to the server answered 404?', choix: ['Only in the Console', 'In Elements', 'In the Network tab'], bonne: 2, explication: 'Each request appears there with its code.' },
    { id: 'arret', q: 'What does a breakpoint do?', choix: ['It deletes the line', 'It freezes the program at that line to observe it', 'It closes the page'], bonne: 1, explication: 'You then read the variables.' }
  ],
  retenir: ['F12 opens the browser tools.', 'Console for errors, Network for requests.', 'A breakpoint freezes the program to observe it.']
});
