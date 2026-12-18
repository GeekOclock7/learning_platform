COURS.registre.chapitre({
  id: 'interface', projet: 'pokebot', titre: 'The site’s interface',
  resume: 'You’ll know what happens between a click on a tab and the display of your stock.',
  notions: ['page-html', 'mise-en-forme-css', 'evenement', 'demander-donnees', 'asynchrone', 'modules', 'page-unique', 'css-adaptable', 'cache', 'compression', 'csv'],
  exemples: {
    'page-html': { section: 'a-single-page', texte: 'the whole site fits in a single HTML file.' },
    'mise-en-forme-css': { section: 'two-themes-one-style', texte: 'changing one class is enough to switch to the dark theme.' },
    evenement: { section: 'switching-tabs', texte: 'the code that hides one tab and shows the other.' },
    'demander-donnees': { section: 'filling-the-tab', texte: 'the real request that loads “My stock”.' },
    asynchrone: { section: 'filling-the-tab', texte: 'the page shows “Loading…” while waiting for the server.' },
    'modules': { section: 'files-in-the-right-order', texte: 'one file per tab, and an order that matters.' },
    'page-unique': { section: 'remembering-the-section', texte: 'the site reopens the last section you visited.' },
    'css-adaptable': { section: 'on-a-phone', texte: 'a row of tabs that becomes a drop-down list.' },
    'cache': { section: 'seeing-the-old-version', texte: 'a hash in the address to force the right file.' },
    'compression': { section: 'lighter-files', texte: 'pages that are four times lighter.' },
    'csv': { section: 'the-collection-tabs', texte: 'the stock exports to a file a spreadsheet opens.' }
  },
  html: String.raw`
<h2>A single page</h2>
<p>PokéBot has only one page, <code>index.html</code>. It contains the header, the buttons and a large empty area. JavaScript fills this area depending on what you choose. This is called a <b>single-page application</b>: nothing is reloaded when you switch tabs.</p>
<p>The JavaScript is split into one file per tab: <code>stock.js</code>, <code>goals.js</code>, <code>vinted.js</code>… A shared file, <code>common.js</code>, holds the common tools.</p>
<h2>Files in the right order</h2>
<pre>&lt;script src="js/common.js?v=45"&gt;&lt;/script&gt;
&lt;script src="js/search.js?v=34"&gt;&lt;/script&gt;
…
&lt;script src="js/nav.js?v=8"&gt;&lt;/script&gt;</pre><p>These files all share the same names. <code>common.js</code> comes first, because the others use its tools. <code>nav.js</code> comes last, because it adds to functions that already exist.</p><p>The project uses no framework. The files are sent as they are, with no build step. In return, you have to be careful: two functions must never have the same name.</p>
<h2>Switching tabs</h2>
<pre>function switchTab(id, btn) {
  document.querySelectorAll('.tab-pane').forEach(p =&gt; p.classList.remove('active'));
  document.getElementById('tab-' + id)?.classList.add('active');
  …
}</pre>
<ul><li><code>querySelectorAll('.tab-pane')</code> finds all the panels, and <code>forEach</code> acts on each one: the <code>active</code> class is removed everywhere;</li><li>the next line puts it on the chosen panel;</li><li>the CSS shows only the one that has this class.</li></ul>
<p>A tab’s data is requested the first time it’s opened, not at startup. This is <b>lazy loading</b>: you only work when it’s useful.</p>
<h2>Remembering the section</h2>
<p>The open section is written on the <code>body</code> tag, and CSS only shows its tabs:</p><pre>document.body.dataset.sec = sec;   // gives &lt;body data-sec="veille"&gt;
localStorage.setItem('pb-section', sec);</pre><p>On the next visit, the site reopens the same section (<code>veille</code> is the French word for “watch”). A section’s internal name never changes, even if the button shows different text: otherwise, saved preferences would be lost.</p>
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
<h2>On a phone</h2>
<p>A second style file applies to narrow screens:</p><pre>@media (max-width: 600px) { … }</pre><p>There, the long row of tabs is replaced with a <b>drop-down list</b>, built by JavaScript from the same buttons. So adding one tab is enough for both displays.</p><p>A small file, the <b>manifest</b>, gives the site a name and an icon: you can add it to the phone’s home screen, like an app. It doesn’t work offline, and that’s on purpose: an old price would be misleading.</p>
<h2>Seeing the old version</h2>
<p>The browser keeps copies of files to go faster: that’s the <a href="#/glossaire/cache">cache</a>. After an update, it risked showing the old code. So PokéBot adds to each address a hash of the content, like <code>common.js?v=3fa9…</code>. If the file changes, its address changes too, and the browser has to download it.</p>
<h2>Lighter files</h2>
<p>The server sends files compressed with gzip, about four times lighter, and keeps the compressed version in memory. The font is served by the site itself: the browser has nothing to request elsewhere.</p>
<h2>Finding a tab’s code</h2>
<p>Each tab has its file: <code>stock.js</code> for the inventory, <code>goals.js</code> for the goals, <code>sante.js</code> for task health. Look for the tab’s name in <code>index.html</code>, then open the file with the same name. A comment at the top recalls its role.</p>
<h2>The collection tabs</h2>
<ul><li><b>My stock</b>: one line per card owned, with its condition, quantity, purchase price and status (in collection, for sale, sold). The value comes from prices calculated in advance. A card without a price is counted <b>separately</b>, never mixed into the total: a measured value and a guessed value don’t get mixed. The stock exports to CSV.</li><li><b>Lot calculator</b>: you paste a list like “2x Umbreon 10/90 reverse”. The server finds each card and its price, then shows the lot’s value, a suggested offer, the fees and the margin. Once the lot is bought, it moves into My stock, with a price spread according to each card’s price.</li><li><b>Vinted tools</b>: it reads one of your Vinted listings so you don’t have to retype it, and reminds you when to bump a listing. It takes no action on Vinted.</li><li><b>Below market value</b>, in Watch: eBay listings already tracked that are clearly below a reliable price. No new request to eBay: it reuses what’s already in the database.</li></ul>`,
  ateliers: [{ id: 'theme', type: 'page', titre: 'A dark theme in one line', consigne: '<p>On click, the page must turn dark. The colors are ready: all you need is to add the class <code>dark</code> to <code>document.body</code>.</p>', indice: 'The command is <code>document.body.classList.add("dark");</code>',
    depart: '<style>\n  body { --bg: white; --text: black; }\n  body.dark { --bg: black; --text: white; }\n  body { background: var(--bg); color: var(--text); }\n</style>\n<p>My collection</p>\n<button id="theme">Dark theme</button>\n<script>\ndocument.querySelector("#theme").addEventListener("click", () => {\n  // To complete\n});\n</script>', solution: '<style>\n  body { --bg: white; --text: black; }\n  body.dark { --bg: black; --text: white; }\n  body { background: var(--bg); color: var(--text); }\n</style>\n<p>My collection</p>\n<button id="theme">Dark theme</button>\n<script>\ndocument.querySelector("#theme").addEventListener("click", () => {\n  document.body.classList.add("dark");\n});\n</script>',
    attendu: { tests: [{ expression: 'getComputedStyle(document.body).backgroundColor', vaut: 'rgb(255, 255, 255)', message: 'At the start, the background must be white.' }, { expression: '(() => { document.querySelector("#theme").click(); return getComputedStyle(document.body).backgroundColor; })()', vaut: 'rgb(0, 0, 0)', message: 'After the click, the background should be black.' }] } }],
  questions: [
    { id: 'paresseux', q: 'Why load a tab only when you open it?', choix: ['So the site starts faster', 'To hide the data', 'It’s mandatory'], bonne: 0, explication: 'No point asking for data you might never look at.' },
    { id: 'empreinte', q: 'What is <code>?v=…</code> for in <code>common.js?v=3fa9</code>?', choix: ['To count visits', 'To force the browser to take the new version', 'To protect the file'], bonne: 1, explication: 'A new address isn’t in the cache.' },
    { id: 'appareil', q: 'The theme you chose on your PC also applies to your phone.', vf: false, explication: 'It’s kept in each device’s browser, not on the server.' },
    { id: 'ordre', q: 'Why is <code>common.js</code> loaded first?', choix: ['It is the shortest', 'The other files use its tools', 'Alphabetical order'], bonne: 1, explication: 'Without it, their calls would fail.' },
    { id: 'etroit', q: 'Why does the site show nothing offline?', choix: ['To avoid showing outdated prices', 'By oversight', 'Because it is forbidden'], bonne: 0, explication: 'An old price presented as current would be misleading.' },
    { id: 'stock-total', q: 'Why doesn’t a card without a price count in the stock total?', choix: ['It’s worthless', 'So a measured value and a guessed value don’t get mixed', 'The spreadsheet refuses it'], bonne: 1, explication: 'It’s counted separately.' },
    { id: 'outils-vinted', q: 'The Vinted tools tab changes your Vinted listings.', vf: false, explication: 'It only reads the listing, without doing anything on Vinted.' }
  ]
});
