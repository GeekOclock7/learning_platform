COURS.registre.chapitre({
  id: 'cote', projet: 'pokebot', titre: 'Calculating the market value',
  resume: 'You’ll know how a messy list of sales becomes a reliable price.',
  notions: ['mediane', 'expression-reguliere', 'liste', 'boucle', 'objet', 'texte', 'dichotomie', 'dispersion', 'graphique-svg'],
  exemples: {
    mediane: { section: 'the-middle-value', texte: 'the real function that calculates the price of a card.' },
    'expression-reguliere': { section: 'ignoring-irrelevant-sales', texte: 'a pattern spots lots and fake cards in titles.' },
    liste: { section: 'the-middle-value', texte: 'a sorted list of prices, from which you take the middle.' },
    boucle: { section: 'choosing-the-right-period', texte: 'trying 3 days, then 7, then 14, until there are enough sales.' },
    objet: { section: 'the-result', texte: 'a price, a period and a number of sales gathered in one record.' },
    'texte': { section: 'finding-the-sales-of-the-right-card', texte: 'numbers and names written ten different ways, brought back to one.' },
    'dichotomie': { section: 'removing-the-fees', texte: 'recovering a price without its fees, by cutting in half 50 times.' },
    'dispersion': { section: 'setting-a-strange-price-aside', texte: 'the real rule that removes a 30-euro price among 12-euro ones.' },
    'graphique-svg': { section: 'the-curve', texte: 'the history of a price, drawn in the browser.' }
  },
  html: String.raw`
<p>The <b>market value</b> answers one question: how much is this card worth today, in its French version? (The code calls it <code>cote</code>, the French word for it, which is why you’ll see that name in files and tables.) PokéBot starts from the sales it recorded itself. The whole calculation is in one file, <code>cote.js</code>, which never goes on the Internet: you give it sales, it gives back numbers. That’s what makes it easy to check.</p>
<h2>Collectors’ words</h2>
<table><tr><th>Word</th><th>Meaning</th></tr><tr><td>Variant</td><td>a version of the same card: normal, <i>reverse</i> (the background shines), <i>holo</i> (the artwork shines), stamped, first edition</td></tr><tr><td>Condition</td><td>the wear, from <i>Mint</i> (perfect) and <i>Near Mint</i> (almost perfect) down to <i>Poor</i> (badly damaged)</td></tr><tr><td>Graded</td><td>scored out of 10 by an organization, then sealed in a case</td></tr><tr><td>Raw</td><td>not graded</td></tr><tr><td>Lot</td><td>several cards sold together</td></tr><tr><td>Reprint</td><td>an old card printed again, often with the same number</td></tr></table>
<h2>Finding the sales of the right card</h2>
<p>A wrong market value almost always comes from a sale of <b>another card</b>. Sellers write as they please: “TG20”, “tg20/195”, “006” or “6”. So a function, <code>sameCard</code>, compares carefully:</p><ul><li>the number must be the same, ignoring leading zeros;</li><li>if both have a total, it must be the same: “6/165” and “6/108” come from two sets;</li><li>the first word of the name must match.</li></ul><p>Two more filters apply. A reprint is only recognized if the title says so, for example “30 years”. And only sales of <b>French</b> cards count, unless the card never existed in French.</p>
<h2>Ignoring irrelevant sales</h2>
<p>A “lot of 10 cards” at 40 euros says nothing about the price of a single card. Regular expressions spot these titles. Here is a shortened version:</p>
<pre>/\b(lots?|bundle|x\s?[2-9]|[2-9]\s?(cartes|cards))\b/i</pre>
<p>The parentheses group the possibilities separated by <code>|</code>, and <code>\s?</code> means “maybe a space”. It matches “lot”, “lots”, “x3” or “5 cards”. It also covers the French word <code>cartes</code>, since listings come in both languages. Another one sets aside fake cards: <code>proxy</code>, <code>replica</code>, <code>custom</code>.</p>
<h2>Comparing like with like</h2>
<p>The same card exists in several versions and in several conditions. A shiny version, a damaged card and a normal card don’t have the same price. PokéBot puts each sale in a group, and calculates one price per group. <b>Graded</b> cards, rated by an organization and sealed in a case, are always kept apart.</p>
<h2>Removing the fees</h2>
<p>For a private seller, eBay shows a price that includes fees paid by the buyer. Vinted shows the price without them. You can’t compare them directly. So PokéBot recovers the seller’s price.</p><p>Calculating the fees from the price is easy. Going <b>backward</b> is harder, because their rate changes by brackets. So the program searches by cutting the range in half, 50 times in a row:</p><pre>let lo = 0, hi = price;
for (let i = 0; i &lt; 50; i++) {
  const m = (lo + hi) / 2;
  (m + ebayBuyerFee(m) &lt; price) ? lo = m : hi = m;
}</pre><p>A displayed price of 26.70 euros becomes 25 euros again. A price that is already round is left as is: it probably comes from a professional, without these fees.</p>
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
<h2>Setting a strange price aside</h2>
<p>The rule measures the usual gap between the sales and the median:</p><pre>const med = median(prices);
const mad = median(prices.map(p =&gt; Math.abs(p - med)));
const tol = Math.max(3 * 1.4826 * mad, 0.35 * med);</pre><p><code>Math.abs</code> gives a distance, always positive. <code>tol</code> is the accepted gap: about three times the usual one, and never less than 35% of the median. The number 1.4826 is a constant from statistics; no need to remember it.</p><p><b>Example.</b> For 10, 11, 12, 12 and 30 euros, the median is 12 and the usual gap is 1. The accepted gap is about 4.45 euros. The 30 is removed. Four sales are left, with a median of 11.50.</p><p>A sale approved by hand is never removed: the human has the last word.</p>
<h2>Choosing the right period</h2>
<p>A card that has just come out changes price every week. A rare card sells twice a month. Always looking at the last 30 days would suit neither.</p>
<p>So PokéBot tries 3 days, then 7, 14, 30 and 90. It stops at the first period that contains enough sales: 8 for the 3-day period, 5 for the others.</p>
<h2>The result</h2>
<p>The calculation doesn’t only return a price. It returns a record:</p>
<pre>{ days: 7, count: 4, removed: 1, median: 11.5, reliable: false }</pre>
<p>Over 7 days, 4 sales remain after removing one. The median is 11.50 euros, but <code>reliable: false</code> warns that the market value isn’t very reliable: at least 5 retained sales are needed. Saying what you don’t know is as important as giving a number.</p>
<h2>Saying how sure you are</h2>
<table><tr><th>Confidence</th><th>Condition</th></tr><tr><td>high</td><td>at least 10 sales, prices close together, a period of 30 days at most</td></tr><tr><td>medium</td><td>at least 5 sales, prices fairly close</td></tr><tr><td>low</td><td>everything else</td></tr></table><p>The page also shows the <b>trend</b>: how much the median of the last 7 or 30 days changed compared with the previous 7 or 30. With fewer than two sales in either period, the box stays empty.</p>
<h2>The verdict on a listing</h2>
<table><tr><th>Asking price, compared with the market value</th><th>Verdict</th></tr><tr><td>less than 85%</td><td>good deal</td></tr><tr><td>from 85 to 115%</td><td>fair price</td></tr><tr><td>more than 115%</td><td>too expensive</td></tr><tr><td>fewer than 5 sales kept</td><td>not enough sales, so no verdict</td></tr></table><p>A Vinted listing below 25% of the market value is flagged as <b>suspicious</b>. It’s often a mistake, a lot or a damaged card. A graded card is only compared with cards of the same organization and the same grade.</p>
<h2>When there are no sales</h2>
<p>PokéBot knows hundreds of thousands of listings. For a card without sales, it takes the median of the <b>asking</b> prices, then lowers it, because things usually sell for less than asked. This factor is learned every night from real sales.</p><p>The result is called an <b>indicative</b> price. It is shown separately, never in place of the market value: the usual error is close to 49%, against 25 to 31% for a value based on at least five sales.</p><p>It also serves as a safety check. If a value based on one or two sales is three times higher or lower than the listings, it is marked “to be checked”.</p>
<h2>The curve</h2>
<p>To draw the history, PokéBot redoes the calculation <b>as it would have been on each past day</b>, with only the sales known at that time. So the curve shows what the site would have displayed, not a story arranged afterward. It is drawn in SVG in the browser, with a dot for each sale.</p>
<h2>Checking a doubtful value</h2>
<ol><li>Open the list of sales used: look for a lot, another version, another language.</li><li>Set the wrong one aside. It isn’t deleted, and the value is recalculated right away.</li><li>Look at the period and the number of sales.</li><li>Compare with the indicative price.</li></ol>
<h2>Measuring the price’s quality</h2>
<p>Every night, a report goes back over each sale of the last 7 days. It looks at the price as it was <b>the day before</b> the sale, and measures how far off it was: the median gap, and the share of sales within 25% of the price.</p><p>It compares with the previous day’s price, because today’s already includes the sale: it would be judged on an answer it knows. The results are sorted by confidence level, to check that “high” confidence really is wrong less often than “low”. Only usable, ungraded, normal-version sales count.</p>
<h2>Searching in English</h2>
<p>The catalog, the images and some prices are better documented in English. So the server translates names: a table of common words in card names, and a dictionary of Pokémon names loaded by the browser.</p><pre>const FR_TO_EN_WORDS = {
  'brillant': 'shining', 'obscur': 'dark', 'chromatique': 'shiny', …</pre><p>The translation is used to <b>find</b> the card elsewhere, never to calculate the price, which stays based on French sales.</p>`,
  ateliers: [{ id: 'periode', type: 'javascript', titre: 'Find the period', consigne: '<p><code>salesSince</code> gives the number of sales for each duration. Complete the loop to return the <b>first</b> duration that has <b>at least 5 sales</b>. (Simplified version, written for the lesson.)</p>',
    indice: 'Inside the loop: <code>if (salesSince[days] &gt;= 5) { return days; }</code>. <code>return</code> also stops the loop.',
    depart: 'function choosePeriod(salesSince) {\n  for (const days of [3, 7, 14, 30, 90]) {\n    // To complete\n  }\n  return 90;\n}\n\nconsole.log(choosePeriod({ 3: 1, 7: 2, 14: 6, 30: 9, 90: 20 }));', solution: 'function choosePeriod(salesSince) {\n  for (const days of [3, 7, 14, 30, 90]) {\n    if (salesSince[days] >= 5) { return days; }\n  }\n  return 90;\n}\n\nconsole.log(choosePeriod({ 3: 1, 7: 2, 14: 6, 30: 9, 90: 20 }));',
    attendu: { tests: [{ expression: 'choosePeriod({ 3: 1, 7: 2, 14: 6, 30: 9, 90: 20 })', vaut: 14, message: '14 days is the first period with at least 5 sales.' }, { expression: 'choosePeriod({ 3: 5, 7: 8, 14: 9, 30: 9, 90: 9 })', vaut: 3, message: 'With 5 sales in 3 days, the answer should be 3.' }, { expression: 'choosePeriod({ 3: 0, 7: 0, 14: 0, 30: 1, 90: 2 })', vaut: 90, message: 'If there are never enough sales, keep 90 days.' }] } }],
  questions: [
    { id: 'mediane', q: 'Why does PokéBot prefer the median to the average?', choix: ['It’s faster to type', 'An extreme price hardly skews it', 'It’s always lower'], bonne: 1, explication: 'A price mistake or an exceptional sale doesn’t move the middle.' },
    { id: 'courte', q: 'Why start with a short period?', choix: ['To get the most recent price', 'To get more sales', 'To save memory'], bonne: 0, explication: 'You only lengthen it if there aren’t enough sales.' },
    { id: 'fiable', q: 'What does <code>reliable: false</code> mean?', choix: ['The calculation crashed', 'There are too few sales to rely on it', 'The card is fake'], bonne: 1, explication: 'The price is displayed, with a warning.' },
    { id: 'frais', q: 'Why does PokéBot remove the fees from eBay sales?', choix: ['To lower the market value', 'To compare prices of the same kind', 'Because Vinted requires it'], bonne: 1, explication: 'Vinted shows prices without fees. You need the same basis.' },
    { id: 'aberrant', q: 'What happens to a sale that is very far from the others?', choix: ['It is removed from the calculation', 'It is doubled', 'It becomes the market value'], bonne: 0, explication: 'The rule is the same for all, unless you approved it by hand.' },
    { id: 'indicatif', q: 'An “indicative” price is less reliable than a market value.', vf: true, explication: 'It comes from asking prices, not from real sales.' },
    { id: 'bilan-veille', q: 'Why judge the price from the day before a sale?', choix: ['Today’s already includes the sale', 'It’s lower', 'Out of habit'], bonne: 0, explication: 'Otherwise it would know the answer.' },
    { id: 'bilan-niveaux', q: 'Why sort the report by confidence level?', choix: ['To show it in colors', 'To check that high confidence is wrong less often', 'To go faster'], bonne: 1, explication: 'The confidence level must tell the truth.' },
    { id: 'traduire', q: 'What is the name translation for?', choix: ['Calculating the price', 'Selling abroad', 'Finding the card in English sources'], bonne: 2, explication: 'The price itself stays French.' }
  ]
});
