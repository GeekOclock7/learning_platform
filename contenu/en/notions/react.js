COURS.registre.notion({
  id: 'react', titre: 'React: building with components', synonymes: ['react', 'component', 'jsx', 'props', 'state', 'hook'],
  theme: 'page-web', niveau: 'intermédiaire', duree: '10 min', avant: ['evenement', 'page-unique', 'modules'],
  resume: 'You’ll be able to read a React component and understand when the screen is redrawn.',
  html: String.raw`
<p>A page is made of parts that repeat: cards, buttons, menus. Copying them twenty times is slow, and updating them by hand is risky. <b>React</b> is a library that lets you write them only once.</p>
<h2>A component</h2>
<pre>function Card({ title, price }) {
  return &lt;article&gt;&lt;h2&gt;{title}&lt;/h2&gt;&lt;p&gt;{price} dollars&lt;/p&gt;&lt;/article&gt;;
}

&lt;Card title="Lamp" price={30} /&gt;
&lt;Card title="Chair" price={45} /&gt;</pre>
<p>A <b>component</b> is a function that returns a piece of a page. This mix of JavaScript and tags is called <b>JSX</b>. The values it receives, <code>title</code> and <code>price</code>, are the <b>props</b>.</p>
<div class="analogie"><p>A cake pan: you make it once, then change the flavor with each batch.</p></div>
<h2>A state that changes</h2>
<pre>function Counter() {
  const [total, setTotal] = useState(0);
  return &lt;button onClick={() =&gt; setTotal(total + 1)}&gt;Clicks: {total}&lt;/button&gt;;
}</pre>
<p><code>useState</code> creates a <b>state</b>: a value the component remembers, and the function that changes it. When you call <code>setTotal</code>, React <b>redraws</b> the component. You no longer look for the element to change: you describe the screen for a given state, and React does the rest.</p>
<p>Functions whose name starts with <code>use</code> are called <b>hooks</b>.</p>
<h2>Text stays text</h2>
<p>A value shown between braces is escaped. If a visitor writes a tag, it is displayed as is, without running.</p>
<h2>Two other hooks</h2>
<p><code>useEffect</code> runs an action <b>after</b> the display, like starting a timer. <code>useMemo</code> keeps the result of a calculation and only redoes it if its values change. Most components need neither.</p>`,
  ateliers: [
    { id: 'redessiner', type: 'page', titre: 'The idea of React, without React', consigne: '<p>This page doesn’t include React, but the idea fits in a few lines: <code>draw</code> builds the screen from the <b>state</b>. On click, add 1 to <code>state.total</code>, then redraw.</p>', indice: '<code>state.total = state.total + 1;</code> then <code>draw();</code>', depart: '<button id="plus">Add</button>\n<p id="screen"></p>\n\n<script>\nconst state = { total: 0 };\n\nfunction draw() {\n  document.querySelector("#screen").textContent = "Clicks: " + state.total;\n}\n\ndocument.querySelector("#plus").addEventListener("click", () => {\n  // To complete\n});\n\ndraw();\n</script>', solution: '<button id="plus">Add</button>\n<p id="screen"></p>\n\n<script>\nconst state = { total: 0 };\n\nfunction draw() {\n  document.querySelector("#screen").textContent = "Clicks: " + state.total;\n}\n\ndocument.querySelector("#plus").addEventListener("click", () => {\n  state.total = state.total + 1;\n  draw();\n});\n\ndraw();\n</script>', attendu: { tests: [{ expression: 'document.querySelector("#screen").textContent', vaut: 'Clicks: 0', message: 'At the start, the screen must show 0.' }, { expression: '(() => { document.querySelector("#plus").click(); document.querySelector("#plus").click(); return document.querySelector("#screen").textContent; })()', vaut: 'Clicks: 2', message: 'After two clicks, the screen should show 2.' }] }, bravo: 'React does the same thing: it redraws for you each time the state changes.' }
  ],
  pieges: String.raw`<ul><li><b>Changing the state directly.</b> <code>total = total + 1</code> doesn’t tell React: nothing moves on screen. Use <code>setTotal</code>.</li>
<li><b>Using React for a three-line page.</b> It needs a build step. A small site does very well without it.</li></ul>`,
  questions: [
    { id: 'composant', q: 'What is a React component?', choix: ['A CSS file', 'A function that returns a piece of a page', 'A database'], bonne: 1, explication: 'You use it as many times as you like, with different values.' },
    { id: 'etat', q: 'What happens when the state changes?', choix: ['React redraws the component', 'The whole page reloads', 'Nothing'], bonne: 0, explication: 'The screen always follows the state.' },
    { id: 'texte', q: 'A tag written by a visitor and shown with <code>{text}</code> doesn’t run.', vf: true, explication: 'React displays it as plain text.' }
  ],
  retenir: ['A component is a function that returns a piece of a page.', 'Props come from outside, state changes inside.', 'You change the state, React redraws.']
});
