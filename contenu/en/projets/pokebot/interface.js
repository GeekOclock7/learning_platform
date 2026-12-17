COURS.registre.chapitre({
  id: 'interface', projet: 'pokebot', titre: 'The site’s interface',
  resume: 'You’ll know what happens between a click on a tab and the display of your stock.',
  notions: ['page-html', 'mise-en-forme-css', 'evenement', 'demander-donnees', 'asynchrone'],
  exemples: {
    'page-html': { section: 'a-single-page', texte: 'the whole site fits in a single HTML file.' },
    'mise-en-forme-css': { section: 'two-themes-one-style', texte: 'changing one class is enough to switch to the dark theme.' },
    evenement: { section: 'switching-tabs', texte: 'the code that hides one tab and shows the other.' },
    'demander-donnees': { section: 'filling-the-tab', texte: 'the real request that loads “My stock”.' },
    asynchrone: { section: 'filling-the-tab', texte: 'the page shows “Loading…” while waiting for the server.' }
  },
  html: String.raw`
<h2>A single page</h2>
<p>PokéBot has only one page, <code>index.html</code>. It contains the header, the buttons and a large empty area. JavaScript fills this area depending on what you choose. This is called a <b>single-page application</b>: nothing is reloaded when you switch tabs.</p>
<p>The JavaScript is split into one file per tab: <code>stock.js</code>, <code>goals.js</code>, <code>vinted.js</code>… A shared file, <code>common.js</code>, holds the common tools.</p>
<h2>Switching tabs</h2>
<pre>function switchTab(id, btn) {
  document.querySelectorAll('.tab-pane').forEach(p =&gt; p.classList.remove('active'));
  document.getElementById('tab-' + id)?.classList.add('active');
  …
}</pre>
<ul><li><code>querySelectorAll('.tab-pane')</code> finds all the panels, and <code>forEach</code> acts on each one: the <code>active</code> class is removed everywhere;</li><li>the next line puts it on the chosen panel;</li><li>the CSS shows only the one that has this class.</li></ul>
<p>A tab’s data is requested the first time it’s opened, not at startup. This is <b>lazy loading</b>: you only work when it’s useful.</p>
<h2>Filling the tab</h2>
<pre>async function loadStockTab() {
  const el = document.getElementById('stockContent');
  el.innerHTML = '&lt;div class="no-res"&gt;Loading…&lt;/div&gt;';
  const d = await fetch('/api/stock', { credentials: 'include' })
    .then(r =&gt; r.json()).catch(() =&gt; ({}));
  if (!d.success) { el.innerHTML = '…Unable to load the stock…'; return; }
  …
}</pre>
<ol><li>The page first shows “Loading…”.</li><li>It asks for <code>/api/stock</code>. <code>credentials: 'include'</code> attaches the cookie that proves you’re logged in.</li><li><code>catch</code> keeps the page from freezing if the server doesn’t answer.</li><li>If the response doesn’t announce a success, a message explains it.</li></ol>
<h2>Displaying text from strangers</h2>
<p>Listing titles are written by sellers. Before displaying them, the site replaces HTML’s special signs using a function named <code>escHtml</code>. The chapter <a href="#/projet/pokebot/securite">Accounts and security</a> explains why.</p>
<h2>Two themes, one style</h2>
<p>The colors have names, stored in CSS variables:</p>
<pre>html.light { --bg: #F6F6F7; --t1: #18181B; }
html.dark  { --bg: #0B0B0D; --t1: #E4E4E7; }</pre>
<p>The rest of the style only uses these names. To change theme, the site replaces the class <code>light</code> with <code>dark</code>: all the colors follow. Your choice is kept in the browser, in a small memory named <code>localStorage</code>. That’s why your phone can have a different theme from your PC.</p>
<h2>Seeing the old version</h2>
<p>The browser keeps copies of files to go faster: that’s the <a href="#/glossaire/cache">cache</a>. After an update, it risked showing the old code. So PokéBot adds to each address a hash of the content, like <code>common.js?v=3fa9…</code>. If the file changes, its address changes too, and the browser has to download it.</p>`,
  ateliers: [{ id: 'theme', type: 'page', titre: 'A dark theme in one line', consigne: '<p>On click, the page must turn dark. The colors are ready: all you need is to add the class <code>dark</code> to <code>document.body</code>.</p>', indice: 'The command is <code>document.body.classList.add("dark");</code>',
    depart: '<style>\n  body { --bg: white; --text: black; }\n  body.dark { --bg: black; --text: white; }\n  body { background: var(--bg); color: var(--text); }\n</style>\n<p>My collection</p>\n<button id="theme">Dark theme</button>\n<script>\ndocument.querySelector("#theme").addEventListener("click", () => {\n  // To complete\n});\n</script>', solution: '<style>\n  body { --bg: white; --text: black; }\n  body.dark { --bg: black; --text: white; }\n  body { background: var(--bg); color: var(--text); }\n</style>\n<p>My collection</p>\n<button id="theme">Dark theme</button>\n<script>\ndocument.querySelector("#theme").addEventListener("click", () => {\n  document.body.classList.add("dark");\n});\n</script>',
    attendu: { tests: [{ expression: 'getComputedStyle(document.body).backgroundColor', vaut: 'rgb(255, 255, 255)', message: 'At the start, the background must be white.' }, { expression: '(() => { document.querySelector("#theme").click(); return getComputedStyle(document.body).backgroundColor; })()', vaut: 'rgb(0, 0, 0)', message: 'After the click, the background should be black.' }] } }],
  questions: [
    { id: 'paresseux', q: 'Why load a tab only when you open it?', choix: ['So the site starts faster', 'To hide the data', 'It’s mandatory'], bonne: 0, explication: 'No point asking for data you might never look at.' },
    { id: 'empreinte', q: 'What is <code>?v=…</code> for in <code>common.js?v=3fa9</code>?', choix: ['To count visits', 'To force the browser to take the new version', 'To protect the file'], bonne: 1, explication: 'A new address isn’t in the cache.' },
    { id: 'appareil', q: 'The theme you chose on your PC also applies to your phone.', vf: false, explication: 'It’s kept in each device’s browser, not on the server.' }
  ]
});
