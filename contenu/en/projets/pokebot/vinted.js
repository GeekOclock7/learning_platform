COURS.registre.chapitre({
  id: 'vinted', projet: 'pokebot', titre: 'Vinted and the card catalog',
  resume: 'You’ll learn how to read information from a web page, and why this method is fragile.',
  notions: ['langages-web', 'expression-reguliere', 'api'],
  exemples: {
    'langages-web': { section: 'reading-a-page-instead-of-an-api', texte: 'the program looks for listings directly in the HTML.' },
    'expression-reguliere': { section: 'extracting-a-price', texte: 'a pattern finds the price in a sentence.' },
    api: { section: 'tcgdex-the-catalog', texte: 'a free API, with no key, that knows every card.' }
  },
  html: String.raw`
<h2>Reading a page instead of an API</h2>
<p>Vinted doesn’t have an API open to everyone. So PokéBot requests the search page, like a browser, and looks for the listings in the HTML it receives. This method is called <b>scraping</b>.</p>
<p>It requires clear rules. The project’s: public pages only, few requests, and no getting around protections. Before doing the same, always read the site’s terms: many limit or forbid this practice.</p>
<h2>Extracting a price</h2>
<p>The text of a listing looks like “Charizard, condition: good, 12,00 €, 13,40 €”. The first price is the card’s, the second includes fees. The code takes the first number followed by the € sign:</p>
<pre>const priceMatch = titre.match(/(\d+(?:[.,]\d+)?)\s*€/);
const price = priceMatch ? parseFloat(priceMatch[1].replace(',', '.')) : null;</pre>
<ul><li><code>\d+</code>: one or more digits;</li><li><code>(?:[.,]\d+)?</code>: maybe a comma or a period, then more digits;</li><li><code>\s*€</code>: maybe some spaces, then €.</li></ul>
<p>(<code>titre</code> is the French word for “title.”) JavaScript writes numbers with a period. So <code>replace</code> changes the comma, and <code>parseFloat</code> turns the text into a number.</p>
<h2>Three days of silence</h2>
<p>One day in December, Vinted moved a piece of information in its pages. PokéBot still received the page, but no longer found any title. There was <b>no error</b>, just “0 listings,” for three days.</p>
<p>The lesson: a page can change without warning. You have to monitor the results, not just the errors. “Zero listings” on a usual search is a warning sign.</p>
<h2>Being careful about a sale</h2>
<p>Is a listing that can’t be bought sold? It may only be reserved. So PokéBot waits 24 hours and checks again before recording it as a sale.</p>
<h2>TCGdex, the catalog</h2>
<p><b>TCGdex</b> is a free catalog of Pokémon cards, with a public API and no key. PokéBot finds the name, number, image and versions of about 20,000 cards there. It reads only the new sets each day, and the whole catalog once a week, with a short pause between requests. It’s a courtesy toward a free service.</p>`,
  ateliers: [{ id: 'alarme', type: 'javascript', titre: 'Spot an abnormal silence', consigne: '<p>Complete <code>shouldAlert</code>: it receives today’s number of listings and the usual number. It answers <code>true</code> if <b>zero listings</b> are found when the usual count is <b>10 or more</b>.</p>', indice: 'Join two conditions: <code>return today === 0 &amp;&amp; usual &gt;= 10;</code>',
    depart: 'function shouldAlert(today, usual) {\n  return false;\n}\n\nconsole.log(shouldAlert(0, 40));\nconsole.log(shouldAlert(0, 1));', solution: 'function shouldAlert(today, usual) {\n  return today === 0 && usual >= 10;\n}\n\nconsole.log(shouldAlert(0, 40));\nconsole.log(shouldAlert(0, 1));',
    attendu: { tests: [{ expression: 'shouldAlert(0, 40)', vaut: true, message: 'Zero instead of 40: you should alert.' }, { expression: 'shouldAlert(0, 1)', vaut: false, message: 'For a rare card, zero listings is normal.' }, { expression: 'shouldAlert(25, 40)', vaut: false, message: 'With 25 listings, everything is fine.' }, { expression: 'shouldAlert(0, 10)', vaut: true, message: 'From 10 usual listings up, you should alert.' }] } }],
  questions: [
    { id: 'fragile', q: 'Why is scraping more fragile than an API?', choix: ['The page can change at any time, without warning', 'HTML is slower to type', 'It needs a key'], bonne: 0, explication: 'An API is built to be stable. A page is built for humans.' },
    { id: 'zero', q: 'Why did the failure last three days?', choix: ['The site was off', 'Nothing showed an error: the result was just empty', 'Vinted was closed'], bonne: 1, explication: 'A program can run and no longer find anything.' },
    { id: 'pause', q: 'Why pause between requests to TCGdex?', choix: ['To go easy on a free service', 'To save money', 'Because the text is long'], bonne: 0, explication: 'A good program respects the services it queries.' }
  ]
});
