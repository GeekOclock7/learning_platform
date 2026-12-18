COURS.registre.chapitre({
  id: 'services', projet: 'site-notation', titre: 'Outside services',
  resume: 'You’ll be able to use five services without depending on any of them.',
  notions: ['api', 'jeton-acces', 'cache', 'file-attente', 'gerer-erreurs', 'plusieurs-langues'],
  exemples: {
    'api': { section: 'five-services', texte: 'what each one brings to the site.' },
    'jeton-acces': { section: 'the-game-catalog', texte: 'a key exchanged for a temporary pass.' },
    'cache': { section: 'not-asking-again', texte: 'a search kept for fourteen days.' },
    'file-attente': { section: 'the-game-catalog', texte: 'requests spaced out for the whole site.' },
    'gerer-erreurs': { section: 'when-a-service-goes-down', texte: 'a site that works even without its suppliers.' },
    'plusieurs-langues': { section: 'writing-a-price', texte: 'the same amount, written following each language’s habits.' }
  },
  html: String.raw`
<h2>Five services</h2>
<table><tr><th>Service</th><th>What it brings</th></tr>
<tr><td>IGDB</td><td>game records: title, image, date, genres</td></tr>
<tr><td>DeepL or MyMemory</td><td>translation of long texts</td></tr>
<tr><td>LanguageTool</td><td>spelling correction</td></tr>
<tr><td>IsThereAnyDeal</td><td>prices in stores</td></tr>
<tr><td>an email server</td><td>confirmations and notifications</td></tr></table>
<h2>The game catalog</h2>
<p>IGDB asks for an identifier and a secret, exchanged for a temporary token. The secret stays on the server: in the browser, anyone could copy it.</p>
<p>This service accepts four requests per second, for the <b>whole</b> site. If ten visitors search for a game at the same time, you must not send ten. So requests go one by one, at least 300 milliseconds apart.</p>
<h2>Not asking again</h2>
<ul><li>A search is kept for 14 days, and a game’s record for 60 days;</li>
<li>prices are only kept for 12 hours, because they change faster;</li>
<li>a translation is kept in the database: you don’t pay twice for the same paragraph.</li></ul>
<p>One case is more subtle. Two people search for the same game at the same instant, and nothing is cached yet. The site sends only <b>one</b> request, and shares the answer.</p>
<p>The right duration depends on the data. Ask yourself: what happens if it’s out of date?</p>
<h2>When a service goes down</h2>
<table><tr><th>Without…</th><th>The site…</th></tr>
<tr><td>the catalog</td><td>searches among the games it already knows</td></tr>
<tr><td>DeepL</td><td>uses a free, more limited service</td></tr>
<tr><td>the prices</td><td>shows links to the stores</td></tr>
<tr><td>the spell checker installed on the server</td><td>uses its online version</td></tr></table>
<h2>Respecting other people’s texts</h2>
<p>The spell checker runs on the site’s own server, and a text is only sent to it if you click “Check”. For prices, only the game’s title is sent. Sending as little as possible is a good habit, even with a trusted service.</p>
<h2>Writing a price</h2>
<pre>try {
  return new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-GB", { style: "currency", currency }).format(amount);
} catch {
  return &#96;$&#123;amount} $&#123;currency}&#96;;
}</pre><p><code>Intl.NumberFormat</code> writes “19,99 €” in French and “€19.99” in British English. If the price service returns a malformed currency code, like “EURO” instead of “EUR”, <code>Intl</code> throws an error: the <code>catch</code> then simply shows the amount and the code, instead of breaking the page.</p>`,
  ateliers: [
    { id: 'partager', type: 'javascript', titre: 'One request for two', consigne: '<p>Complete <code>search</code>: if the answer is already in <code>memory</code>, return it. Otherwise, call the service <b>once</b> and keep the answer.</p>', indice: '<code>if (!(title in memory)) { memory[title] = service(title); }</code> then <code>return memory[title];</code>', depart: 'let calls = 0;\nconst service = (title) => { calls++; return "Record of " + title; };\nconst memory = {};\n\nfunction search(title) {\n  return service(title);\n}\n\nsearch("Little Lighthouse");\nsearch("Little Lighthouse");\nconsole.log("Calls:", calls);', solution: 'let calls = 0;\nconst service = (title) => { calls++; return "Record of " + title; };\nconst memory = {};\n\nfunction search(title) {\n  if (!(title in memory)) { memory[title] = service(title); }\n  return memory[title];\n}\n\nsearch("Little Lighthouse");\nsearch("Little Lighthouse");\nconsole.log("Calls:", calls);', attendu: { tests: [{ expression: 'calls', vaut: 1, message: 'Two identical searches: only one call should go out.' }, { expression: 'search("Lost Island")', vaut: 'Record of Lost Island', message: 'Another game must give its own record.' }] } }
  ],
  questions: [
    { id: 'espacer', q: 'The catalog accepts four requests per second. What does the site do?', choix: ['It sends ten', 'It spaces them out, for all visitors together', 'It refuses visitors'], bonne: 1, explication: 'The limit applies to the whole site, not to each person.' },
    { id: 'meme', q: 'Two people run the same search at the same instant. How many requests go out?', choix: ['One', 'Two', 'None'], bonne: 0, explication: 'The answer is shared.' },
    { id: 'secours', q: 'The site keeps working if the price service is down.', vf: true, explication: 'It shows links to the stores instead.' },
    { id: 'prix-catch', q: 'What happens with a malformed currency code?', choix: ['The page crashes', 'The amount and code show as is', 'The price is hidden'], bonne: 1, explication: 'The <code>catch</code> catches the error.' },
    { id: 'prix-fr', q: 'How is 19.99 euros written in French?', choix: ['19,99 €', '€19.99', '19.99 EUR'], bonne: 0, explication: 'Comma, then the symbol after.' }
  ]
});
