COURS.registre.notion({
  id: 'langages-web', titre: 'HTML, CSS and JavaScript', synonymes: ['html', 'css', 'javascript', 'front end', 'back end'],
  theme: 'web', niveau: 'débutant', duree: '9 min', avant: ['client-serveur'],
  resume: 'You’ll be able to recognize the three languages that make up a web page and say what each one is for.',
  html: String.raw`
<p>A web page is made of text that your browser knows how to interpret. Three languages share the work:</p>
<table><tr><th>Language</th><th>Role</th></tr><tr><td><b>HTML</b></td><td>the content: headings, text, images, buttons</td></tr>
<tr><td><b>CSS</b></td><td>the look: colors, sizes, position</td></tr><tr><td><b>JavaScript</b></td><td>the behavior: reacting to a click, calculating, updating the page</td></tr></table>
<div class="analogie"><p>For a house, HTML would be the walls and rooms, CSS the paint and decoration, JavaScript the electricity: flip the switch and the lamp turns on.</p></div>
<h2>What they look like</h2>
<p><b>HTML</b> wraps text in <b>tags</b>, labels between <code>&lt;</code> and <code>&gt;</code>. The one that starts with <code>&lt;/</code> marks the end:</p>
<pre>&lt;h1&gt;My recipes&lt;/h1&gt;
&lt;button&gt;Add&lt;/button&gt;</pre>
<p><code>h1</code> is a large heading and <code>button</code> is a button.</p>
<p><b>CSS</b> says what these elements look like. Here, “large headings are blue”:</p>
<pre>h1 { color: blue; }</pre>
<p><b>JavaScript</b> gives orders. Here, “show this message”:</p>
<pre>alert("Recipe added");</pre>
<h2>Browser side, server side</h2>
<p>These files are sent to your browser, which runs them <b>on your side</b>. This part is called the <b>front end</b>. The part that stays on the server is called the <b>back end</b>. It can be written in JavaScript too, or in another language.</p>`,
  ateliers: [{
    id: 'message', type: 'javascript', titre: 'Your first line of JavaScript',
    consigne: '<p><code>console.log(…)</code> displays text in the result area. Change the code so that it displays <code>Hello world</code>.</p>',
    indice: 'Only change what is between the quotation marks, and keep the quotation marks.',
    depart: 'console.log("Text to change");', solution: 'console.log("Hello world");', attendu: { sortie: 'Hello world' }, bravo: 'This code was really run by your browser.'
  }],
  pieges: String.raw`<ul><li><b>Never put a secret in the front end.</b> Anything sent to the browser can be read by the visitor, even if it isn’t displayed.</li>
<li><b>Java and JavaScript are two different languages</b>, despite their names.</li></ul>`,
  questions: [
    { id: 'couleur', q: 'Which language changes the color of a button?', choix: ['HTML', 'CSS', 'None of the three'], bonne: 1, explication: 'CSS takes care of the look. HTML only says that there is a button.' },
    { id: 'clic', q: 'Which language can calculate a total when you click?', choix: ['CSS', 'HTML', 'JavaScript'], bonne: 2, explication: 'JavaScript handles behavior: reacting, calculating, changing the page.' },
    { id: 'secret', q: 'A password written in a page’s JavaScript is well hidden.', vf: false, explication: 'The file is sent to every visitor, who can open it and read it. A secret stays on the server side.' }
  ],
  retenir: ['HTML: the content; CSS: the look; JavaScript: the behavior.', 'The front end runs in the browser, the back end on the server.', 'Anything sent to the browser can be read by anyone.']
});
