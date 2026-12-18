COURS.registre.chapitre({
  id: 'taches', projet: 'pokebot', titre: 'Spotting sales automatically',
  resume: 'You’ll learn how a listing becomes a recorded sale, without anyone clicking.',
  notions: ['tache-de-fond', 'sql-trier', 'condition', 'surveillance', 'file-attente', 'scraping'],
  exemples: {
    'tache-de-fond': { section: 'many-small-actions', texte: 'a dozen tasks that move forward in small steps, day and night.' },
    'sql-trier': { section: 'choosing-the-next-listing', texte: 'always recheck the one that has been waiting the longest.' },
    condition: { section: 'doubting-before-recording', texte: 'a series of checks before accepting a sale.' },
    'surveillance': { section: 'the-watchdog', texte: 'a program that stops itself when nothing moves forward.' },
    'file-attente': { section: 'choosing-the-next-listing', texte: 'who goes next among 100,000 listings.' },
    'scraping': { section: 'the-restock-radar', texte: 'reading a page’s text, and saying “unknown” rather than guessing.' }
  },
  html: String.raw`
<h2>Many small actions</h2>
<pre>setInterval(healthTask('ebay-cards', scanNextEbayCard), EBAY_SCAN_EVERY_MS);
setInterval(healthTask('vinted-sales', checkVintedSales), VINTED_CHECK_EVERY_MS);</pre>
<p>Each task does <b>one small thing</b> on each run: one card, one page, or one listing. Then it hands control back. A thousand small actions spread out tire a small machine less than one big job all at once.</p>
<p><code>healthTask</code> wraps each task, like a logbook. It records the last run, its duration and any errors. A page on the site, “Task health,” displays all of this.</p>
<h2>The list of tasks</h2>
<table><tr><th>Task</th><th>Pace</th><th>Work</th></tr><tr><td><code>catalogue</code></td><td>once a day</td><td>new sets and cards</td></tr><tr><td><code>ebay-cards</code>, <code>ebay-series</code>, <code>ebay-sweep</code></td><td>from 30 seconds to 2 min 30</td><td>spotting listings</td></tr><tr><td><code>ebay-checks</code></td><td>depends on the budget</td><td>reading listings again</td></tr><tr><td><code>vinted-watches</code></td><td>wakes up every 15 seconds</td><td>alerts</td></tr><tr><td><code>vinted-cards</code></td><td>every 5 minutes</td><td>feeding the history</td></tr><tr><td><code>vinted-sales</code></td><td>every 30 seconds</td><td>checking whether a listing is sold</td></tr><tr><td><code>suivi</code></td><td>in the morning</td><td>recording prices</td></tr><tr><td><code>restock</code></td><td>wakes up every 30 seconds</td><td>restocks</td></tr><tr><td><code>entretien</code></td><td>once a day</td><td>cleaning the database</td></tr></table><p>A regular wake-up is called a <b>tick</b>, like a clock’s. Most of the time, the task checks whether there is work and goes right back to sleep.</p><p>Each task has a <b>status</b> shown on the site: it’s running, waiting, paused, failing or stuck. This status is kept in a file, so it survives a restart.</p>
<h2>Adding or updating</h2>
<p>A listing may be seen ten times. A single function takes care of it: if the listing is new, it adds it; otherwise, it updates it. This is called an <b>upsert</b>, from <i>update</i> and <i>insert</i>.</p>
<h2>The life of a listing</h2>
<pre>            ┌──► sold      sale made
 active ────┼──► unsold    ended with no sale
            ├──► gone      deleted
            ├──► rejected  doubtful sale, set aside
            └──► expired   tracked too long</pre>
<p>Each listing has a <b>status</b>, which can only change in these ways. Drawing this diagram before writing the code prevents many oversights.</p>
<h2>Choosing the next listing</h2>
<p>More than 100,000 listings are tracked, but only a few thousand can be rechecked per day. Which one first? Auctions that just ended, then listings that have disappeared from searches, then closely followed cards. In a tie, the one that has been waiting the longest. In SQL, the idea looks like this:</p>
<pre>SELECT * FROM tracked_listings
WHERE status = 'active'
ORDER BY checked_at
LIMIT 1</pre>
<p>A search shows up to 200 listings for a single request; rechecking one listing costs a whole request. So PokéBot searches broadly to spot <b>what has disappeared</b>, and rechecks only those candidates.</p>
<p>A measurement also showed that 69% of “disappeared” listings reappeared in the next search. It now waits for a second absence before rechecking them. Measuring avoided two thirds of the unnecessary requests.</p>
<h2>The sweep, in detail</h2>
<ol><li>Go through a whole set, 200 listings per page, and write the date on each one.</li><li>At the end, mark those seen last time but not this time.</li><li>Read them again only if a second absence confirms it, or after 30 hours.</li></ol><p>Two safety checks protect the result. If the sweep is incomplete, or if the number of listings suddenly drops by more than 30%, nothing is marked. Such a drop probably comes from the service, not from the sellers. And if a set has more than 10,000 results, it is split into price brackets.</p>
<h2>Sold, or just withdrawn?</h2>
<table><tr><th>What eBay says</th><th>Decision</th></tr><tr><td>out of stock, with copies sold</td><td>sale</td></tr><tr><td>out of stock, with no copy sold</td><td>ended with no sale</td></tr><tr><td>still online, but more copies sold than before</td><td>sale of one copy</td></tr><tr><td>page not found</td><td>listing deleted</td></tr></table><p>An <b>auction</b> has a trap. Its price mostly rises in the last minutes. If the last known price dates from more than 6 hours before the end, it isn’t the sale price. So the sale is set aside, with the reason “final price not confirmed”.</p><p>Vinted gives no quantity. PokéBot looks for the “sold” badge. If buying is impossible without that badge, it waits 24 hours before concluding. It also reads the price again right before recording: a card sold for 100 euros had once been recorded at 170, its old price.</p>
<h2>Doubting before recording</h2>
<p>A bad sale distorts the market value. Before accepting, a function asks several questions and returns the reason for the refusal, or <code>null</code> if all is well: is the card graded? is it in French? does the number match? does the photo look right?</p>
<p>A refused sale isn’t erased. It keeps the reason for the refusal, and you can bring it back. <b>The human has the last word.</b></p>
<h2>Clues that complete each other</h2>
<p>The photo alone doesn’t decide. If it matches by less than 30%, the sale is set aside, <b>unless</b> the title has the exact full number and the price is plausible. A price twice as high as usual, with no mention of the language, is set aside too. Each rule comes from a real mistake.</p>
<h2>The watchdog</h2>
<p>If no eBay task succeeds for 15 minutes while there’s still budget left, the program decides it’s stuck and stops by itself. The system restarts it right away. This monitor is called a <i>watchdog</i>.</p>
<h2>Measuring its own accuracy</h2>
<p>Every night, PokéBot compares its market values with recent sales and notes the gap. Without this measurement, there’s no way to know whether a change improves the calculation or harms it.</p>
<h2>The restock radar</h2>
<p>The radar watches store pages to spot a sealed product coming back in stock. It has no rule per store: it reads the page’s visible text and looks for common out-of-stock phrases.</p><pre>const RESTOCK_OUT_OF_STOCK_PHRASES = [
  <span lang="fr">'rupture de stock', 'indisponible', 'actuellement indisponible', 'épuisé'</span>, …</pre><p>These are French phrases, because the stores are French. If the page looks like an anti-bot block, it answers “unknown”, never “in stock”: the page says nothing about the stock, and announcing a restock would be a false alert. It only reads and warns on Discord: no automatic purchase.</p>
<h2>Tracking at a fixed time</h2>
<p>The server only knows intervals. To run a card’s tracking “at 8 a.m.”, it checks <b>every minute</b> whether the current time is the one requested:</p><pre>setInterval(async () =&gt; {
  const now = new Date();
  const toRun = tracked.filter(item =&gt;
    now.getHours() === item.hour &amp;&amp; now.getMinutes() === (item.minute ?? 0) &amp;&amp;
    !(item.lastRun &amp;&amp; new Date(item.lastRun) &gt; new Date(now - 30 * 60000)));
  …
}, 60000);</pre><p><code>lastRun</code> keeps the same card from running twice in the same half hour. If the server is stopped at the planned time, the tracking isn’t caught up: the minute has passed.</p>`,
  ateliers: [{ id: 'refus', type: 'javascript', titre: 'Write the checks', consigne: '<p>Complete <code>refusalReason</code>. Return <code>"graded"</code> if <code>sale.graded</code> is true, <code>"language"</code> if <code>sale.language</code> isn’t <code>"fr"</code>, and <code>null</code> if all is well. (Simplified version.)</p>', indice: 'Two conditions, one after the other, then <code>return null;</code>. “Is not equal to” is written <code>!==</code>.',
    depart: 'function refusalReason(sale) {\n  return null;\n}\n\nconsole.log(refusalReason({ graded: true, language: "fr" }));\nconsole.log(refusalReason({ graded: false, language: "it" }));\nconsole.log(refusalReason({ graded: false, language: "fr" }));', solution: 'function refusalReason(sale) {\n  if (sale.graded) { return "graded"; }\n  if (sale.language !== "fr") { return "language"; }\n  return null;\n}\n\nconsole.log(refusalReason({ graded: true, language: "fr" }));\nconsole.log(refusalReason({ graded: false, language: "it" }));\nconsole.log(refusalReason({ graded: false, language: "fr" }));',
    attendu: { tests: [{ expression: 'refusalReason({ graded: true, language: "fr" })', vaut: 'graded', message: 'A graded card should be refused.' }, { expression: 'refusalReason({ graded: false, language: "it" })', vaut: 'language', message: 'An Italian card should be refused.' }, { expression: 'refusalReason({ graded: false, language: "fr" })', vaut: null, message: 'A correct sale should be accepted (null).' }] }, bravo: 'Returning a reason rather than just “no” lets you understand and fix things.' }],
  questions: [
    { id: 'petit', q: 'Why does a task handle only one listing at a time?', choix: ['To avoid blocking the site', 'Because the database is empty', 'To make it last longer'], bonne: 0, explication: 'It hands control back quickly, and visitors are served between runs.' },
    { id: 'raison', q: 'Why keep the reason for a refusal?', choix: ['To be able to check and fix a mistake', 'To fill the database', 'To notify the seller'], bonne: 0, explication: 'Without it, there’s no way to know why a sale is missing.' },
    { id: 'mesure', q: 'What did measuring “disappeared” listings teach?', choix: ['That they were all sold', 'That many reappeared', 'That eBay was down'], bonne: 1, explication: 'Waiting for confirmation saves requests.' },
    { id: 'balayage', q: 'The number of listings in a set drops by half in an hour. What does PokéBot do?', choix: ['It records thousands of sales', 'It marks nothing: the drop is suspicious', 'It erases the set'], bonne: 1, explication: 'Such a drop probably comes from a problem with the service.' },
    { id: 'enchere', q: 'Why set aside an auction whose last known price is old?', choix: ['It is illegal', 'It is too expensive', 'Its real final price is unknown'], bonne: 2, explication: 'Auctions mostly rise at the end.' },
    { id: 'reserve', q: 'A Vinted listing that can’t be bought may only be reserved.', vf: true, explication: 'Hence the 24-hour wait.' },
    { id: 'radar-captcha', q: 'What does the radar answer on an anti-bot page?', choix: ['In stock', 'Unknown', 'Out of stock'], bonne: 1, explication: 'The page says nothing about the stock.' },
    { id: 'radar-achat', q: 'The radar buys the product as soon as it’s back.', vf: false, explication: 'It reads and warns, that’s all.' },
    { id: 'suivi-minute', q: 'How does a one-minute interval run a task “at 8 a.m.”?', choix: ['It compares the current time to the requested time every minute', 'It waits 8 hours', 'It asks Windows'], bonne: 0, explication: 'It’s an appointment checked minute by minute.' },
    { id: 'suivi-lastrun', q: 'What is <code>lastRun</code> for?', choix: ['Counting sales', 'Catching up a missed time', 'Not running the same card twice in a row'], bonne: 2, explication: 'It notes the last run.' }
  ]
});
