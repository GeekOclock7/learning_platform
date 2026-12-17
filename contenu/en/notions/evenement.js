COURS.registre.notion({
  id: 'evenement', titre: 'Reacting to a click', synonymes: ['event', 'dom', 'addEventListener'],
  theme: 'page-web', niveau: 'intermédiaire', duree: '10 min', avant: ['page-html', 'fonction'],
  resume: 'You’ll be able to make a page react to what the visitor does.',
  html: String.raw`
<p>A click, a key press, a submitted form: the browser calls these <b>events</b>. JavaScript can listen for them and react.</p>
<div class="analogie"><p>You tell a friend: “When the doorbell rings, go open the door.” They don’t open it right away: they wait for the bell. The instruction is given now, the action happens later.</p></div>
<pre>&lt;p id="message"&gt;Hello&lt;/p&gt;
&lt;button id="button"&gt;Change&lt;/button&gt;

&lt;script&gt;
const button = document.querySelector("#button");
const message = document.querySelector("#message");

button.addEventListener("click", () =&gt; {
  message.textContent = "You clicked!";
});
&lt;/script&gt;</pre>
<ul><li><code>&lt;script&gt;</code> holds the page’s JavaScript;</li><li><code>id</code> gives an element a unique name;</li><li><code>document.querySelector("#button")</code> fetches the element with that name; the <code>#</code> sign targets an id;</li>
<li><code>addEventListener("click", …)</code> says: “on click, run this function”;</li><li><code>textContent</code> is the element’s text, which you can read or change.</li></ul>
<p>The browser keeps the page in memory as a tree of elements, called the <b>DOM</b>. When JavaScript changes this tree, the screen changes immediately, without reloading the page.</p>`,
  ateliers: [{ id: 'compteur', type: 'page', titre: 'A counter', consigne: '<p>On each click, the number displayed must go up by 1. Complete the function, then click your button in the preview.</p>',
    indice: 'Two lines are enough: <code>total = total + 1;</code> then <code>output.textContent = total;</code>',
    depart: '<p id="count">0</p>\n<button id="plus">Add 1</button>\n\n<script>\nlet total = 0;\nconst output = document.querySelector("#count");\n\ndocument.querySelector("#plus").addEventListener("click", () => {\n  // To complete\n});\n</script>', solution: '<p id="count">0</p>\n<button id="plus">Add 1</button>\n\n<script>\nlet total = 0;\nconst output = document.querySelector("#count");\n\ndocument.querySelector("#plus").addEventListener("click", () => {\n  total = total + 1;\n  output.textContent = total;\n});\n</script>',
    attendu: { tests: [{ expression: 'document.querySelector("#count").textContent.trim()', vaut: '0', message: 'At the start, the number must be 0.' }, { expression: '(() => { document.querySelector("#plus").click(); return document.querySelector("#count").textContent.trim(); })()', vaut: '1', message: 'After one click, the number should be 1.' }, { expression: '(() => { document.querySelector("#plus").click(); document.querySelector("#plus").click(); return document.querySelector("#count").textContent.trim(); })()', vaut: '3', message: 'After three clicks, the number should be 3.' }] } }],
  pieges: String.raw`<ul><li><b>Running the function instead of handing it over.</b> <code>addEventListener("click", act)</code> hands the function over. With <code>act()</code>, it runs right away.</li>
<li><b>Displaying a stranger’s text with <code>innerHTML</code>.</b> That text could contain code. For plain text, use <code>textContent</code>.</li></ul>`,
  questions: [
    { id: 'quand', q: 'When does the function given to <code>addEventListener("click", …)</code> run?', choix: ['Right away', 'On every click', 'When the page loads'], bonne: 1, explication: 'It waits for the event, and runs again each time.' },
    { id: 'id', q: 'What does <code>#menu</code> target in <code>querySelector("#menu")</code>?', choix: ['The element whose id is <code>menu</code>', 'The class <code>menu</code>', 'The tag <code>menu</code>'], bonne: 0, explication: 'The <code>#</code> sign targets an id, the dot a class.' },
    { id: 'texte', q: 'How do you change an element’s text?', choix: ['<code>element.textContent = "…"</code>', '<code>element.click()</code>', '<code>element.id = "…"</code>'], bonne: 0, explication: 'The screen is updated immediately.' }
  ],
  retenir: ['An event is something the visitor does.', '<code>addEventListener</code> hands over a function to run later.', 'Changing the DOM changes the screen, without reloading the page.']
});
