COURS.registre.chapitre({
  id: 'taches', projet: 'pokebot', titre: 'Spotting sales automatically',
  resume: 'You’ll learn how a listing becomes a recorded sale, without anyone clicking.',
  notions: ['tache-de-fond', 'sql-trier', 'condition'],
  exemples: {
    'tache-de-fond': { section: 'many-small-actions', texte: 'a dozen tasks that move forward in small steps, day and night.' },
    'sql-trier': { section: 'choosing-the-next-listing', texte: 'always recheck the one that has been waiting the longest.' },
    condition: { section: 'doubting-before-recording', texte: 'a series of checks before accepting a sale.' }
  },
  html: String.raw`
<h2>Many small actions</h2>
<pre>setInterval(healthTask('ebay-cards', scanNextEbayCard), EBAY_SCAN_EVERY_MS);
setInterval(healthTask('vinted-sales', checkVintedSales), VINTED_CHECK_EVERY_MS);</pre>
<p>Each task does <b>one small thing</b> on each run: one card, one page, or one listing. Then it hands control back. A thousand small actions spread out tire a small machine less than one big job all at once.</p>
<p><code>healthTask</code> wraps each task, like a logbook. It records the last run, its duration and any errors. A page on the site, “Task health,” displays all of this.</p>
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
<h2>Doubting before recording</h2>
<p>A bad sale distorts the market value. Before accepting, a function asks several questions and returns the reason for the refusal, or <code>null</code> if all is well: is the card graded? is it in French? does the number match? does the photo look right?</p>
<p>A refused sale isn’t erased. It keeps the reason for the refusal, and you can bring it back. <b>The human has the last word.</b></p>
<h2>The watchdog</h2>
<p>If no eBay task succeeds for 15 minutes while there’s still budget left, the program decides it’s stuck and stops by itself. The system restarts it right away. This monitor is called a <i>watchdog</i>.</p>`,
  ateliers: [{ id: 'refus', type: 'javascript', titre: 'Write the checks', consigne: '<p>Complete <code>refusalReason</code>. Return <code>"graded"</code> if <code>sale.graded</code> is true, <code>"language"</code> if <code>sale.language</code> isn’t <code>"fr"</code>, and <code>null</code> if all is well. (Simplified version.)</p>', indice: 'Two conditions, one after the other, then <code>return null;</code>. “Is not equal to” is written <code>!==</code>.',
    depart: 'function refusalReason(sale) {\n  return null;\n}\n\nconsole.log(refusalReason({ graded: true, language: "fr" }));\nconsole.log(refusalReason({ graded: false, language: "it" }));\nconsole.log(refusalReason({ graded: false, language: "fr" }));', solution: 'function refusalReason(sale) {\n  if (sale.graded) { return "graded"; }\n  if (sale.language !== "fr") { return "language"; }\n  return null;\n}\n\nconsole.log(refusalReason({ graded: true, language: "fr" }));\nconsole.log(refusalReason({ graded: false, language: "it" }));\nconsole.log(refusalReason({ graded: false, language: "fr" }));',
    attendu: { tests: [{ expression: 'refusalReason({ graded: true, language: "fr" })', vaut: 'graded', message: 'A graded card should be refused.' }, { expression: 'refusalReason({ graded: false, language: "it" })', vaut: 'language', message: 'An Italian card should be refused.' }, { expression: 'refusalReason({ graded: false, language: "fr" })', vaut: null, message: 'A correct sale should be accepted (null).' }] }, bravo: 'Returning a reason rather than just “no” lets you understand and fix things.' }],
  questions: [
    { id: 'petit', q: 'Why does a task handle only one listing at a time?', choix: ['To avoid blocking the site', 'Because the database is empty', 'To make it last longer'], bonne: 0, explication: 'It hands control back quickly, and visitors are served between runs.' },
    { id: 'raison', q: 'Why keep the reason for a refusal?', choix: ['To be able to check and fix a mistake', 'To fill the database', 'To notify the seller'], bonne: 0, explication: 'Without it, there’s no way to know why a sale is missing.' },
    { id: 'mesure', q: 'What did measuring “disappeared” listings teach?', choix: ['That they were all sold', 'That many reappeared', 'That eBay was down'], bonne: 1, explication: 'Waiting for confirmation saves requests.' }
  ]
});
