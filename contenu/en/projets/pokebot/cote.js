COURS.registre.chapitre({
  id: 'cote', projet: 'pokebot', titre: 'Calculating the market value',
  resume: 'You’ll know how a messy list of sales becomes a reliable price.',
  notions: ['mediane', 'expression-reguliere', 'liste', 'boucle', 'objet'],
  exemples: {
    mediane: { section: 'the-middle-value', texte: 'the real function that calculates the price of a card.' },
    'expression-reguliere': { section: 'ignoring-irrelevant-sales', texte: 'a pattern spots lots and fake cards in titles.' },
    liste: { section: 'the-middle-value', texte: 'a sorted list of prices, from which you take the middle.' },
    boucle: { section: 'choosing-the-right-period', texte: 'trying 3 days, then 7, then 14, until there are enough sales.' },
    objet: { section: 'the-result', texte: 'a price, a period and a number of sales gathered in one record.' }
  },
  html: String.raw`
<p>The <b>market value</b> answers one question: how much is this card worth today, in its French version? (The code calls it <code>cote</code>, the French word for it, which is why you’ll see that name in files and tables.) PokéBot starts from the sales it recorded itself. The whole calculation is in one file, <code>cote.js</code>, which never goes on the Internet: you give it sales, it gives back numbers. That’s what makes it easy to check.</p>
<h2>Ignoring irrelevant sales</h2>
<p>A “lot of 10 cards” at 40 euros says nothing about the price of a single card. Regular expressions spot these titles. Here is a shortened version:</p>
<pre>/\b(lots?|bundle|x\s?[2-9]|[2-9]\s?(cartes|cards))\b/i</pre>
<p>The parentheses group the possibilities separated by <code>|</code>, and <code>\s?</code> means “maybe a space”. It matches “lot”, “lots”, “x3” or “5 cards”. It also covers the French word <code>cartes</code>, since listings come in both languages. Another one sets aside fake cards: <code>proxy</code>, <code>replica</code>, <code>custom</code>.</p>
<h2>Comparing like with like</h2>
<p>The same card exists in several versions and in several conditions. A shiny version, a damaged card and a normal card don’t have the same price. PokéBot puts each sale in a group, and calculates one price per group. <b>Graded</b> cards, rated by an organization and sealed in a case, are always kept apart.</p>
<h2>The middle value</h2>
<p>Here is the project’s real function:</p>
<pre>function median(prices) {
  if (!prices.length) return null;
  const s = [...prices].sort((x, y) =&gt; x - y), mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}</pre>
<ul><li>with no price at all, it returns <code>null</code>, “nothing”;</li><li><code>[...prices]</code> copies the list, so the original isn’t modified, then <code>sort</code> sorts it from smallest to largest;</li><li><code>mid</code> is the middle position; <code>Math.floor</code> rounds down;</li>
<li><code>s.length % 2</code> is the remainder of the division by 2: it’s 1 if the number of prices is odd. In that case it takes the middle price; otherwise, the average of the two in the middle. The form <code>question ? a : b</code> is an “if, else” on a single line.</li></ul>
<p>Before this calculation, prices very far from the others are removed, starting at 5 sales. A card sold for 300 euros by mistake therefore changes nothing.</p>
<h2>Choosing the right period</h2>
<p>A card that has just come out changes price every week. A rare card sells twice a month. Always looking at the last 30 days would suit neither.</p>
<p>So PokéBot tries 3 days, then 7, 14, 30 and 90. It stops at the first period that contains enough sales: 8 for the 3-day period, 5 for the others.</p>
<h2>The result</h2>
<p>The calculation doesn’t only return a price. It returns a record:</p>
<pre>{ days: 7, count: 4, removed: 1, median: 11.5, reliable: false }</pre>
<p>Over 7 days, 4 sales remain after removing one. The median is 11.50 euros, but <code>reliable: false</code> warns that the market value isn’t very reliable: at least 5 retained sales are needed. Saying what you don’t know is as important as giving a number.</p>`,
  ateliers: [{ id: 'periode', type: 'javascript', titre: 'Find the period', consigne: '<p><code>salesSince</code> gives the number of sales for each duration. Complete the loop to return the <b>first</b> duration that has <b>at least 5 sales</b>. (Simplified version, written for the lesson.)</p>',
    indice: 'Inside the loop: <code>if (salesSince[days] &gt;= 5) { return days; }</code>. <code>return</code> also stops the loop.',
    depart: 'function choosePeriod(salesSince) {\n  for (const days of [3, 7, 14, 30, 90]) {\n    // To complete\n  }\n  return 90;\n}\n\nconsole.log(choosePeriod({ 3: 1, 7: 2, 14: 6, 30: 9, 90: 20 }));', solution: 'function choosePeriod(salesSince) {\n  for (const days of [3, 7, 14, 30, 90]) {\n    if (salesSince[days] >= 5) { return days; }\n  }\n  return 90;\n}\n\nconsole.log(choosePeriod({ 3: 1, 7: 2, 14: 6, 30: 9, 90: 20 }));',
    attendu: { tests: [{ expression: 'choosePeriod({ 3: 1, 7: 2, 14: 6, 30: 9, 90: 20 })', vaut: 14, message: '14 days is the first period with at least 5 sales.' }, { expression: 'choosePeriod({ 3: 5, 7: 8, 14: 9, 30: 9, 90: 9 })', vaut: 3, message: 'With 5 sales in 3 days, the answer should be 3.' }, { expression: 'choosePeriod({ 3: 0, 7: 0, 14: 0, 30: 1, 90: 2 })', vaut: 90, message: 'If there are never enough sales, keep 90 days.' }] } }],
  questions: [
    { id: 'mediane', q: 'Why does PokéBot prefer the median to the average?', choix: ['It’s faster to type', 'An extreme price hardly skews it', 'It’s always lower'], bonne: 1, explication: 'A price mistake or an exceptional sale doesn’t move the middle.' },
    { id: 'courte', q: 'Why start with a short period?', choix: ['To get the most recent price', 'To get more sales', 'To save memory'], bonne: 0, explication: 'You only lengthen it if there aren’t enough sales.' },
    { id: 'fiable', q: 'What does <code>reliable: false</code> mean?', choix: ['The calculation crashed', 'There are too few sales to rely on it', 'The card is fake'], bonne: 1, explication: 'The price is displayed, with a warning.' }
  ]
});
