COURS.registre.notion({
  id: 'scraping', titre: 'Reading a web page with a program', synonymes: ['scraping', 'web scraping', 'robots.txt', 'puppeteer', 'chromium', 'json-ld'],
  theme: 'services', niveau: 'intermédiaire', duree: '9 min', avant: ['page-html', 'expression-reguliere', 'api'],
  resume: 'You’ll know how a program extracts information from a page, and within which limits.',
  html: String.raw`
<p>An API gives clean data. But not every site has one. A program can then request the page, like a browser, and look for the information in its HTML. That’s <b>scraping</b>.</p>
<h2>Three ways, from simplest to heaviest</h2>
<table><tr><th>Method</th><th>When to use it</th></tr><tr><td>Download the HTML and search for a pattern</td><td>the information is already in the page you receive</td></tr><tr><td>Read a hidden block of data</td><td>many sites add a JSON record (<b>JSON-LD</b>) meant for search engines</td></tr><tr><td>Control a real browser</td><td>the page is built with JavaScript; it’s slow and uses a lot of memory</td></tr></table>
<p>For the third one, <b>Puppeteer</b> is a library that controls <b>Chromium</b>, the open-source base of Chrome. The window isn’t even shown.</p>
<h2>Finding a good landmark</h2>
<p>Choose a stable landmark, like an id. “The third paragraph” will change as soon as something is added.</p>
<h2>Respecting the site</h2>
<ul><li>First look for an <b>official API</b>;</li><li>read the <b>terms of use</b>: many sites limit or forbid this practice;</li><li>check <code>/robots.txt</code>, where the site tells robots what they may visit;</li><li>send <b>few requests</b>, spaced out;</li><li><b>never</b> get around a protection, and don’t collect personal data.</li></ul>
<div class="analogie"><p>Reading the posters in a shop window is fine. Spending the night photographing every shelf, or forcing the door, isn’t.</p></div>`,
  ateliers: [
    { id: 'titres', type: 'javascript', titre: 'Extract the headings', consigne: '<p>Here is a page’s HTML. Complete <code>findHeadings</code> to get the list of texts placed between <code>&lt;h2&gt;</code> and <code>&lt;/h2&gt;</code>.</p>', indice: 'The pattern is <code>/&lt;h2&gt;(.*?)&lt;\\/h2&gt;/g</code>. The part between parentheses is in <code>m[1]</code>.', depart: 'const page = "<h2>Lamp</h2><p>30 dollars</p><h2>Chair</h2><p>45 dollars</p>";\n\nfunction findHeadings(html) {\n  return [...html.matchAll(/pattern/g)].map(m => m[1]);\n}\n\nconsole.log(findHeadings(page));', solution: 'const page = "<h2>Lamp</h2><p>30 dollars</p><h2>Chair</h2><p>45 dollars</p>";\n\nfunction findHeadings(html) {\n  return [...html.matchAll(/<h2>(.*?)<\\/h2>/g)].map(m => m[1]);\n}\n\nconsole.log(findHeadings(page));', attendu: { tests: [{ expression: 'findHeadings(page).join()', vaut: 'Lamp,Chair', message: 'You should find Lamp and Chair.' }, { expression: 'findHeadings("<p>nothing</p>").length', vaut: 0, message: 'Without a heading, the list must be empty.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Watching only for errors.</b> If the site changes, your program still receives a page, but finds nothing in it. Watch for “zero results”.</li>
<li><b>Downloading everything for one line.</b> You can receive a page piece by piece, and stop as soon as you’ve found it.</li></ul>`,
  questions: [
    { id: 'api', q: 'You want a site’s data. What do you look for first?', choix: ['An official API', 'A way around its protection', 'Its password'], bonne: 0, explication: 'It’s made for programs, and far more stable.' },
    { id: 'silence', q: 'The program reports no error, but has found “0 results” since yesterday. What is the likely cause?', choix: ['Everything is fine', 'The page changed its structure', 'The disk is full'], bonne: 1, explication: 'It’s the typical failure of this method.' },
    { id: 'robots', q: 'What is <code>robots.txt</code> for?', choix: ['Blocking viruses', 'Speeding up the site', 'Telling robots what they may visit'], bonne: 2, explication: 'It’s an instruction that serious robots respect.' }
  ],
  retenir: ['Scraping extracts information from a page’s HTML.', 'An official API is always better.', 'Terms of use, slow pace, no workarounds.']
});
