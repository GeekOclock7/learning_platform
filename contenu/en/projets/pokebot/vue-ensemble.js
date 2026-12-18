COURS.registre.chapitre({
  id: 'vue-ensemble', projet: 'pokebot', titre: 'Overview',
  resume: 'You’ll be able to name the parts of PokéBot and follow a card from the listing to the alert.',
  notions: ['client-serveur', 'port', 'http', 'langages-web', 'json', 'api', 'variable', 'condition', 'fonction'],
  // What this chapter shows for each concept, and the passage where to find it (h2 title, lowercase, with hyphens).
  exemples: {
    'client-serveur': { section: 'the-parts-of-the-project', texte: 'a single server talks to the browser, to eBay and to Discord.' },
    'langages-web': { section: 'the-parts-of-the-project', texte: 'the front end and the server share the work.' },
    port: { section: 'the-server-chooses-its-port', texte: 'the site chooses its port with a single line of code.' },
    variable: { section: 'the-server-chooses-its-port', texte: 'a real line from the project, explained piece by piece.' },
    http: { section: 'when-you-open-your-stock', texte: 'what the browser asks for to display a list of cards.' },
    json: { section: 'when-you-open-your-stock', texte: 'a Pokémon card described in JSON.' },
    api: { section: 'where-the-information-comes-from', texte: 'the listings and the catalog come from other services.' },
    condition: { section: 'deciding-whether-a-price-is-worth-it', texte: 'a rule decides whether a price is a good deal.' },
    fonction: { section: 'deciding-whether-a-price-is-worth-it', texte: 'write the function that judges a listing yourself.' }
  },
  html: String.raw`
<h2>The starting problem</h2>
<p>The project helps resell Pokémon cards on the French market. Existing price sites often mix languages, conditions and versions. So PokéBot builds <b>its own sales history</b> to answer three questions:</p><ul><li>how much is a card worth?</li><li>where are the good deals?</li><li>what do you own, and what is left to find?</li></ul>
<h2>The parts of the project</h2>
<pre>eBay, Vinted, TCGdex
        │  listings, sales, catalog
        ▼
   PokéBot server  ◄──►  database
        │        │
        ▼        ▼
   Browser     Discord</pre>
<table><tr><th>Part</th><th>Its role</th></tr>
<tr><td>The <a href="#/notion/client-serveur">server</a></td><td>The center of everything. It answers the site, fetches the listings and sends the alerts.</td></tr>
<tr><td>The market value calculation</td><td>A part of the program that turns a list of sales into an estimated price.</td></tr>
<tr><td>The <a href="#/notion/base-de-donnees">database</a></td><td>It keeps the listings, the sales and the market values, even when the program stops.</td></tr>
<tr><td>The <a href="#/notion/langages-web">front end</a></td><td>The HTML, CSS and JavaScript pages displayed in the browser.</td></tr>
<tr><td>Discord</td><td>The place where the alerts arrive.</td></tr></table>
<p>The server runs on <a href="#/notion/nodejs">Node.js</a>. Its main file is called <code>server.js</code>. Almost everything is gathered in a single program, because a single <a href="#/notion/programme">process</a> uses less memory than several. The drawback: this file is very long.</p>
<h2>The server chooses its port</h2>
<p>Here is a real line from the project:</p>
<pre>const PORT = process.env.PORT || 3333;</pre>
<ul><li><code>const PORT =</code> creates a <a href="#/notion/variable">variable</a> named <code>PORT</code>;</li>
<li><code>process.env.PORT</code> reads a setting that belongs to the machine;</li>
<li><code>|| 3333</code> means “or, if there is none, 3333”.</li></ul>
<p>Without a setting, the site therefore opens at <code>http://localhost:3333</code>. The <a href="#/notion/port">port</a> can change from one machine to another without touching the code.</p>
<h2>When you open your stock</h2>
<p>The stock is the list of cards you own to resell them. To display it, the browser sends this request to the server:</p>
<pre>GET /api/stock</pre>
<p>It’s an <a href="#/notion/http">HTTP</a> request: <code>GET</code> means “get”, and <code>/api/stock</code> says what. If all goes well, the server answers with the code <code>200</code> and the cards in <a href="#/notion/json">JSON</a> format. Here is what a card looks like. The values are made up for the lesson:</p>
<pre>{
  "card_name": "Charizard",
  "card_number": "4/102",
  "price": 245,
  "currency": "€"
}</pre>
<p>The names of the fields are in English, as is often the case in programming: card name, number, price and currency. The page’s JavaScript reads this information and builds the list you see. If you aren’t logged in, the server refuses and sends no cards.</p>
<h2>Where the information comes from</h2>
<ul><li><b>eBay</b> offers an official <a href="#/notion/api">API</a>. PokéBot queries it with a key and a limited number of requests per day;</li>
<li><b>TCGdex</b> is a free catalog of cards, also available through an API;</li>
<li><b>Vinted</b> is read through its web pages.</li></ul>
<p>The project set itself a rule: respect the sites’ protections and spread the requests across the day, instead of asking for everything at once.</p>
<h2>One card, from start to finish</h2>
<ol><li>The server asks eBay for the listings for a set of cards.</li><li>It stores the ones it finds in the database.</li>
<li>Later, it checks those listings. If one has disappeared, the card was probably sold: it records the sale.</li>
<li>The market value calculation takes the recent sales, sets aside abnormal prices and keeps the middle value, the <a href="#/notion/mediane">median</a>.</li>
<li>A new Vinted listing arrives. Its price is compared with the market value.</li><li>If it matches an alert, a message is sent to Discord.</li></ol>
<p>These steps all happen on their own, without anyone clicking. They’re called <a href="#/notion/tache-de-fond">background tasks</a>.</p>
<h2>Deciding whether a price is worth it</h2>
<p>PokéBot compares the asking price with the market value. Below 85% of the market value, the listing is flagged as a good deal. Above 115%, it’s too expensive. Between the two, the price is normal. That’s a <a href="#/notion/condition">condition</a>, which you’re going to write yourself.</p>
<h2>The site’s screens</h2>
<table><tr><th>Section</th><th>What you find there</th></tr><tr><td>Home</td><td>goals, recent sales, overall status</td></tr><tr><td>Cards</td><td>the analysis of a card, market values, the catalog, rises and drops, the price of a lot</td></tr><tr><td>Watch</td><td>tracked cards, detected sales, listings below market value, prices to check, alerts, restocks in stores</td></tr><tr><td>My cards</td><td>collection goals, inventory, tools for selling on Vinted</td></tr><tr><td>Settings</td><td>task health, server, accounts, Discord</td></tr></table>
<h2>The project’s files</h2>
<table><tr><th>File or folder</th><th>Role</th></tr><tr><td><code>server.js</code></td><td>the server: site addresses, background tasks, bot</td></tr><tr><td><code>cote.js</code></td><td>the price calculation</td></tr><tr><td><code>image-match.js</code></td><td>photo comparison</td></tr><tr><td><code>cardmarket.js</code></td><td>prices shown for comparison</td></tr><tr><td><code>rapports-series.js</code></td><td>the weekly report, set by set</td></tr><tr><td><code>public/</code></td><td>the pages seen in the browser</td></tr><tr><td><code>deploy/</code></td><td>scripts to install, update, back up and move</td></tr><tr><td><code>package.json</code></td><td>the project’s ID card and its libraries</td></tr></table><p><b>Data</b> and <b>secrets</b> are not part of it. The database, the settings and the passwords stay on the site’s machine. So the code can be public without revealing anything.</p>
<h2>The rules the project set for itself</h2>
<ul><li>Never get around a site’s protections: no fake visitor, no hidden address.</li><li>Go easy on the machine: one request to eBay at a time, and work spread over the day.</li><li>Only one machine runs PokéBot at a time.</li><li>A market value with fixed rules: real sales, French cards, good condition, median.</li></ul><p>These rules are written in the project. When a hard choice comes up, they settle it.</p>`,
  ateliers: [{
    id: 'verdict', type: 'javascript', titre: 'Write the verdict for a listing',
    consigne: '<p>This <a href="#/notion/fonction">function</a> is a simplified version, written for the lesson. Complete it so that it returns <code>"good deal"</code> when the price is below 85% of the market value, and <code>"normal"</code> otherwise. 85% of the market value is written <code>value * 0.85</code> (<code>*</code> is multiplication).</p>',
    indice: 'A condition is missing before the last <code>return</code>: <code>if (price &lt; value * 0.85) { return "good deal"; }</code>',
    depart: 'function verdict(price, value) {\n  // Write your condition here\n  return "normal";\n}\n\nconsole.log(verdict(50, 100));\nconsole.log(verdict(95, 100));',
    solution: 'function verdict(price, value) {\n  if (price < value * 0.85) {\n    return "good deal";\n  }\n  return "normal";\n}\n\nconsole.log(verdict(50, 100));\nconsole.log(verdict(95, 100));',
    attendu: { tests: [{ expression: 'verdict(50, 100)', vaut: 'good deal', message: 'A card with a market value of 100 sold for 50 should be a good deal.' }, { expression: 'verdict(95, 100)', vaut: 'normal', message: 'A card with a market value of 100 sold for 95 should have a normal price.' }, { expression: 'verdict(85, 100)', vaut: 'normal', message: 'At exactly 85%, the price is not below the limit: it’s normal.' }] }
  }],
  questions: [
    { id: 'centre', q: 'Which part talks to the browser, to eBay and to Discord all at once?', choix: ['The server', 'The database', 'The front end'], bonne: 0, explication: 'Everything goes through it. The browser doesn’t contact eBay directly.' },
    { id: 'cle', q: 'Where must the eBay API key stay?', choix: ['In the front end’s JavaScript', 'On the server side', 'In the HTML page'], bonne: 1, explication: 'Everything in the front end is sent to the visitor, who could read it.' },
    { id: 'port', q: 'What is <code>PORT</code> if the machine has no setting?', choix: ['0', '3333', 'Nothing at all'], bonne: 1, explication: '<code>|| 3333</code> gives the value to use when the setting is missing.' },
    { id: 'disparue', q: 'Why does PokéBot go back to look at old listings?', choix: ['To delete them from the original site', 'To spot the ones that have disappeared, probably sold', 'To change their price'], bonne: 1, explication: 'A disappeared listing is a hint of a sale. These sales are then used to calculate the market value.' },
    { id: 'donnees', q: 'Why can PokéBot’s code be public?', choix: ['Because it is very long', 'Because nobody reads it', 'Because the data and the secrets aren’t in it'], bonne: 2, explication: 'They stay on the site’s machine.' }
  ]
});
