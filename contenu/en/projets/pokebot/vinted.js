COURS.registre.chapitre({
  id: 'vinted', projet: 'pokebot', titre: 'Vinted and the card catalog',
  resume: 'You’ll learn how to read information from a web page, and why this method is fragile.',
  notions: ['langages-web', 'expression-reguliere', 'api', 'scraping', 'texte'],
  exemples: {
    'langages-web': { section: 'reading-a-page-instead-of-an-api', texte: 'the program looks for listings directly in the HTML.' },
    'expression-reguliere': { section: 'extracting-a-price', texte: 'a pattern finds the price in a sentence.' },
    api: { section: 'tcgdex-the-catalog', texte: 'a free API, with no key, that knows every card.' },
    'scraping': { section: 'simplest-first', texte: 'a simple request, and a real browser as a fallback.' },
    'texte': { section: 'guessing-the-language', texte: 'recognizing an Italian listing by its small words.' }
  },
  html: String.raw`
<h2>Reading a page instead of an API</h2>
<p>Vinted doesn’t have an API open to everyone. So PokéBot requests the search page, like a browser, and looks for the listings in the HTML it receives. This method is called <b>scraping</b>.</p>
<p>It requires clear rules. The project’s: public pages only, few requests, and no getting around protections. Before doing the same, always read the site’s terms: many limit or forbid this practice.</p>
<h2>Simplest first</h2>
<p>At first, each page was opened in a real browser controlled by the server. One day, it stopped finding listings, while a plain HTTP request received the full page. The order was reversed: the simple request first, the browser <b>as a fallback</b>.</p><p>The first costs a few MB of memory, the second hundreds. On a small machine, that’s huge.</p>
<h2>Extracting a price</h2>
<p>The text of a listing looks like “Charizard, condition: good, 12,00 €, 13,40 €”. The first price is the card’s, the second includes fees. The code takes the first number followed by the € sign:</p>
<pre>const priceMatch = titre.match(/(\d+(?:[.,]\d+)?)\s*€/);
const price = priceMatch ? parseFloat(priceMatch[1].replace(',', '.')) : null;</pre>
<ul><li><code>\d+</code>: one or more digits;</li><li><code>(?:[.,]\d+)?</code>: maybe a comma or a period, then more digits;</li><li><code>\s*€</code>: maybe some spaces, then €.</li></ul>
<p>(<code>titre</code> is the French word for “title.”) JavaScript writes numbers with a period. So <code>replace</code> changes the comma, and <code>parseFloat</code> turns the text into a number.</p>
<h2>Stopping as soon as you’ve found it</h2>
<p>To know whether a listing is sold, you have to open its page: about 420 KB. But the useful data, a JSON-LD block, arrives around 110 KB. So PokéBot receives the page <b>piece by piece</b> and closes the connection as soon as the block is complete.</p>
<h2>Three days of silence</h2>
<p>One day in December, Vinted moved a piece of information in its pages. PokéBot still received the page, but no longer found any title. There was <b>no error</b>, just “0 listings,” for three days.</p>
<p>The lesson: a page can change without warning. You have to monitor the results, not just the errors. “Zero listings” on a usual search is a warning sign.</p>
<h2>Being careful about a sale</h2>
<p>Is a listing that can’t be bought sold? It may only be reserved. So PokéBot waits 24 hours and checks again before recording it as a sale.</p>
<h2>Guessing the language</h2>
<p>The site also shows listings from other countries. But an Italian card doesn’t have the price of a French one. The program has a list of small words for each language, and counts those in the title:</p><pre>const LANG_WORDS = {
  fr: [<span lang="fr">'le', 'les', 'des', 'pour', 'avec', 'neuf'</span>, …],
  it: ['lo', 'gli', 'di', 'della', 'nuova', …],
};</pre><p>The language with the most words wins; in a tie, it’s French. “Carta Pokémon nuova spedizione” contains several Italian words and no French ones: the listing is set aside. If the title isn’t enough, the description is read the same way.</p>
<h2>An alert, step by step</h2>
<p>An alert says: “let me know if this card drops below such a price”. For each new listing, the program checks:</p><ol><li>is it the right card, and is it in French?</li><li>does the photo look like the official image?</li><li>how does this price compare with the market value?</li><li>if everything fits, send the message on Discord.</li></ol><p>The listings it reads are also followed until they sell: they feed the history.</p>
<h2>TCGdex, the catalog</h2>
<p><b>TCGdex</b> is a free catalog of Pokémon cards, with a public API and no key. PokéBot finds the name, number, image and versions of about 20,000 cards there. It reads only the new sets each day, and the whole catalog once a week, with a short pause between requests. It’s a courtesy toward a free service.</p>
<h2>The trap of promotional cards</h2>
<p>In the catalog, card 44 of the “SVP” set has no total. Writing “044/225” would point to another card. So the program builds “SVP044”. Always check an identifier on rare cases, not only on the first one.</p>
<h2>CardMarket, for comparison</h2>
<p>CardMarket is a large European marketplace. Its site is protected against robots, so PokéBot doesn’t read it. But TCGdex republishes its price guide every day. PokéBot shows it <b>next to</b> the market value, without ever mixing it in: these are averages, across all languages and conditions.</p>
<h2>The four sources</h2>
<table><tr><th>Source</th><th>Method</th><th>Part of the market value?</th></tr><tr><td>eBay</td><td>official API</td><td>yes</td></tr><tr><td>Vinted</td><td>public pages</td><td>yes</td></tr><tr><td>TCGdex</td><td>open API</td><td>no, it’s the catalog</td></tr><tr><td>CardMarket</td><td>guide republished by TCGdex</td><td>no, only for comparison</td></tr></table>`,
  ateliers: [{ id: 'alarme', type: 'javascript', titre: 'Spot an abnormal silence', consigne: '<p>Complete <code>shouldAlert</code>: it receives today’s number of listings and the usual number. It answers <code>true</code> if <b>zero listings</b> are found when the usual count is <b>10 or more</b>.</p>', indice: 'Join two conditions: <code>return today === 0 &amp;&amp; usual &gt;= 10;</code>',
    depart: 'function shouldAlert(today, usual) {\n  return false;\n}\n\nconsole.log(shouldAlert(0, 40));\nconsole.log(shouldAlert(0, 1));', solution: 'function shouldAlert(today, usual) {\n  return today === 0 && usual >= 10;\n}\n\nconsole.log(shouldAlert(0, 40));\nconsole.log(shouldAlert(0, 1));',
    attendu: { tests: [{ expression: 'shouldAlert(0, 40)', vaut: true, message: 'Zero instead of 40: you should alert.' }, { expression: 'shouldAlert(0, 1)', vaut: false, message: 'For a rare card, zero listings is normal.' }, { expression: 'shouldAlert(25, 40)', vaut: false, message: 'With 25 listings, everything is fine.' }, { expression: 'shouldAlert(0, 10)', vaut: true, message: 'From 10 usual listings up, you should alert.' }] } }],
  questions: [
    { id: 'fragile', q: 'Why is scraping more fragile than an API?', choix: ['The page can change at any time, without warning', 'HTML is slower to type', 'It needs a key'], bonne: 0, explication: 'An API is built to be stable. A page is built for humans.' },
    { id: 'zero', q: 'Why did the failure last three days?', choix: ['The site was off', 'Nothing showed an error: the result was just empty', 'Vinted was closed'], bonne: 1, explication: 'A program can run and no longer find anything.' },
    { id: 'pause', q: 'Why pause between requests to TCGdex?', choix: ['To go easy on a free service', 'To save money', 'Because the text is long'], bonne: 0, explication: 'A good program respects the services it queries.' },
    { id: 'simple', q: 'Why try the HTTP request before the browser?', choix: ['It uses far less memory', 'It looks nicer', 'The browser is forbidden'], bonne: 0, explication: 'The heavy method is kept for when it’s needed.' },
    { id: 'cardmarket', q: 'CardMarket’s prices are shown, but aren’t part of the market value.', vf: true, explication: 'They mix languages and conditions.' }
  ]
});
