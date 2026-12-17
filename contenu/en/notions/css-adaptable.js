COURS.registre.notion({
  id: 'css-adaptable', titre: 'Adapting to the screen and the theme', synonymes: ['responsive', 'media query', 'css variable', 'dark theme'],
  theme: 'page-web', niveau: 'intermédiaire', duree: '8 min', avant: ['mise-en-forme-css'],
  resume: 'You’ll be able to change all the colors at once and adapt a page to phones.',
  html: String.raw`
<p>Your page should be readable on a large screen and on a phone, by day and by night. CSS has two tools for that.</p>
<h2>Giving colors a name</h2>
<pre>html { --background: #ffffff; --text: #18181b; }
html.dark { --background: #0b0b0d; --text: #e4e4e7; }

body { background: var(--background); color: var(--text); }</pre>
<p>A name that starts with <code>--</code> is a <b>CSS variable</b>. <code>var(--background)</code> takes its value. If the <code>html</code> tag gets the class <code>dark</code>, the values change, and the whole page follows. Without variables, you would have to fix every color, everywhere.</p>
<p><code>#18181b</code> is a color: two characters for red, two for green, two for blue, from <code>00</code> (none) to <code>ff</code> (maximum).</p>
<h2>A rule for small screens</h2>
<p>A phone first pretends to have a large screen, for the sake of old sites. Tell it to use its real width, with this line at the start of the page, between <code>&lt;head&gt;</code> and <code>&lt;/head&gt;</code>:</p>
<pre>&lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;</pre>
<p>You can then write a rule for narrow screens only:</p>
<pre>.menu { display: flex; }

@media (max-width: 600px) {
  .menu { display: block; }
}</pre>
<p><code>@media</code> opens a <b>media query</b>: the rules between the braces only apply if the screen is at most 600 pixels wide. <code>display: flex</code> puts elements side by side; on a phone, they go one below the other here.</p>
<div class="analogie"><p>It’s an extendable table: open in the dining room, folded in a studio apartment. The table is the same.</p></div>
<p>A site that adapts like this is called <b>responsive</b>.</p>`,
  ateliers: [
    { id: 'sombre', type: 'page', titre: 'A dark theme', consigne: '<p>The dark mode colors are missing. In <code>html.dark</code>, give <code>#000000</code> to <code>--background</code> and <code>#ffffff</code> to <code>--text</code>. The button does the rest.</p>', indice: '<code>html.dark { --background: #000000; --text: #ffffff; }</code>', depart: '<style>\nhtml { --background: #ffffff; --text: #000000; }\nhtml.dark { }\nbody { background: var(--background); color: var(--text); }\n</style>\n<button id="theme">Switch theme</button>\n<p>Text you can read day and night.</p>\n\n<script>\ndocument.querySelector("#theme").addEventListener("click", () => {\n  document.documentElement.classList.toggle("dark");\n});\n</script>', solution: '<style>\nhtml { --background: #ffffff; --text: #000000; }\nhtml.dark { --background: #000000; --text: #ffffff; }\nbody { background: var(--background); color: var(--text); }\n</style>\n<button id="theme">Switch theme</button>\n<p>Text you can read day and night.</p>\n\n<script>\ndocument.querySelector("#theme").addEventListener("click", () => {\n  document.documentElement.classList.toggle("dark");\n});\n</script>', attendu: { tests: [{ expression: '(() => { document.documentElement.className = "dark"; return getComputedStyle(document.body).backgroundColor; })()', vaut: 'rgb(0, 0, 0)', message: 'In dark mode, the background should be black.' }, { expression: '(() => { document.documentElement.className = "dark"; return getComputedStyle(document.body).color; })()', vaut: 'rgb(255, 255, 255)', message: 'In dark mode, the text should be white.' }, { expression: '(() => { document.documentElement.className = ""; return getComputedStyle(document.body).backgroundColor; })()', vaut: 'rgb(255, 255, 255)', message: 'In light mode, the background must stay white.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Setting a fixed width in pixels.</b> <code>width: 900px</code> overflows a phone. Prefer <code>max-width: 900px</code>.</li>
<li><b>Forgetting the <code>viewport</code> line.</b> The rule works when you shrink the window on a PC, but not on a real phone.</li>
<li><b>Text that is too pale.</b> Check that the text stays readable in both themes.</li></ul>`,
  questions: [
    { id: 'variable', q: 'What is the advantage of a CSS variable?', choix: ['Changing a value in a single place', 'Speeding up the site', 'Hiding a color'], bonne: 0, explication: 'Every element that uses it follows.' },
    { id: 'media', q: 'What does <code>@media (max-width: 600px)</code> do?', choix: ['It shrinks the screen to 600 pixels', 'It applies rules only to narrow screens', 'It forbids phones'], bonne: 1, explication: 'Above 600 pixels, these rules are ignored.' },
    { id: 'theme', q: 'How does a site switch to the dark theme with variables?', choix: ['By changing a class on the page', 'By loading another site', 'By inverting the screen'], bonne: 0, explication: 'The class gives other values to the same names.' }
  ],
  retenir: ['A CSS variable gives a value a name.', 'A media query applies rules depending on the width.', 'Switching themes means changing the values, not the rules.']
});
