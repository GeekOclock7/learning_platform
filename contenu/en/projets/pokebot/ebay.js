COURS.registre.chapitre({
  id: 'ebay', projet: 'pokebot', titre: 'eBay: an API and a budget',
  resume: 'You’ll learn how PokéBot queries eBay and spreads its 5,000 daily requests.',
  notions: ['api', 'jeton-acces', 'tache-de-fond', 'dates-fuseaux', 'file-attente'],
  exemples: {
    api: { section: 'the-official-door', texte: 'what eBay’s API provides, and what it refuses.' },
    'jeton-acces': { section: 'a-two-hour-pass', texte: 'the function that reuses the token as long as it’s valid.' },
    'tache-de-fond': { section: 'finishing-the-day-at-exactly-zero', texte: 'a pace calculated to spread requests over 24 hours.' },
    'dates-fuseaux': { section: 'the-day-starts-in-california', texte: 'a line that gives today’s date on the other side of the world.' },
    'file-attente': { section: 'four-tasks-one-budget', texte: 'a limited number of requests, shared among four tasks.' }
  },
  html: String.raw`
<h2>The official door</h2>
<p>eBay offers several APIs. PokéBot uses <b>Browse</b>. It lets you search current listings and read a specific listing.</p>
<p>But it doesn’t provide the list of completed sales. That’s a problem, because a market value is calculated from sales. Hence the central idea of the project: <b>note the listings, then come back to see them later</b>. A finished listing shows how many items were sold.</p>
<h2>The closed doors</h2>
<p>The project tried other ways to get the sales:</p><ul><li>an API reserved for eBay’s partners;</li><li>an old API, now shut down;</li><li>the completed sales page, often refused to robots.</li></ul><p>The code cuts off a method that just failed instead of insisting: that’s a <b>circuit breaker</b>. It also used to contain a tool that disguised the browser as a human visitor. It was <b>removed</b>, because it went against the project’s rules. The browser used is now an ordinary one, and it pauses for an hour if eBay refuses.</p>
<h2>A two-hour pass</h2>
<pre>async function getEbayToken() {
  if (_ebayToken &amp;&amp; Date.now() &lt; _ebayTokenExpiry) return _ebayToken;
  …
  _ebayToken = res.data.access_token;
  _ebayTokenExpiry = Date.now() + (res.data.expires_in - 60) * 1000;
  return _ebayToken;
}</pre>
<p>The first line says: “if I have a token and it hasn’t expired, I reuse it.” Otherwise, the function asks for a new one. It subtracts 60 seconds from its lifetime, so it isn’t caught off guard in the middle of a request. <code>Date.now()</code> gives the time in milliseconds, hence the multiplication by 1,000.</p>
<h2>Counting every request</h2>
<p>eBay allows 5,000 requests per day. The automatic tasks stop at 4,950: the last 50 are kept for searches started by hand.</p>
<p>All these tasks go through <b>a single function</b>. It checks the budget, counts the request, then sends it. Only one place to check, so only one place to make a mistake.</p>
<p>One detail caused an error: eBay’s day doesn’t start at midnight in France, but at midnight in California, around 9 a.m. for us. So the counter follows that time zone.</p>
<h2>The day starts in California</h2>
<pre>const ebayQuotaDay = () =&gt; new Date().toLocaleDateString('en-CA',
  { timeZone: 'America/Los_Angeles' });</pre><p>This line gives today’s date in California, in the form 2026-12-17. When it changes, the counter starts again from zero.</p><p>The counter is written to disk every ten requests, so it survives a restart without wearing out the memory card. And every 30 minutes, PokéBot asks eBay for its own count, then corrects its own. Two counters always end up drifting apart.</p>
<h2>Four tasks, one budget</h2>
<table><tr><th>Task</th><th>Work</th><th>Pace</th></tr><tr><td><code>ebay-cards</code></td><td>search for tracked cards</td><td>one every 2 min 30 at most</td></tr><tr><td><code>ebay-series</code></td><td>spot listings, set by set</td><td>one page a minute at most</td></tr><tr><td><code>ebay-sweep</code></td><td>go through whole sets to see what disappeared</td><td>one page every 30 seconds at most</td></tr><tr><td><code>ebay-checks</code></td><td>read listings again to detect sales</td><td>everything that is left</td></tr></table><p>The first three have a reserved budget. The last one uses the rest, at the pace calculated below.</p>
<h2>Finishing the day at exactly zero</h2>
<p>Spending everything in one hour would leave PokéBot blind for the rest of the day. So it calculates its pace: the time remaining, divided by the number of requests remaining.</p>
<p>Example: 12 hours are left, which is 43,200 seconds, and 3,150 requests. That makes about one request every 14 seconds. If you start a search by hand, the budget goes down and the pace slows down by itself.</p>
<h2>One at a time</h2>
<p>The tasks share a <b>lock</b>. A task that wants to talk to eBay checks that nobody else is already doing it. If someone is, it skips its turn and tries again later.</p>
<h2>Twenty listings at once?</h2>
<p>A special request can read twenty listings at a time. But eBay refuses it for these keys. The program notices and goes back on its own to reading them one by one. A good program tries the best option, and can settle for what is possible.</p>
<h2>Searches started by hand</h2>
<p>When you ask for an analysis, someone is waiting at the screen. PokéBot first tries the sales page, one visit at a time, with a pause of 15 to 30 seconds between two. As a last resort, it queries the API. These searches are why 50 requests are set aside every day.</p>`,
  ateliers: [{ id: 'rythme', type: 'javascript', titre: 'Calculate the pace', consigne: '<p>Complete <code>delay</code>: it receives the number of seconds and requests remaining, and returns the number of seconds between two requests. If <b>no</b> requests remain, it returns <code>null</code>.</p>',
    indice: 'Handle the zero case first: <code>if (requests === 0) { return null; }</code>, then return <code>seconds / requests</code>.',
    depart: 'function delay(seconds, requests) {\n  return 0;\n}\n\nconsole.log(delay(43200, 3150));\nconsole.log(delay(3600, 0));', solution: 'function delay(seconds, requests) {\n  if (requests === 0) { return null; }\n  return seconds / requests;\n}\n\nconsole.log(delay(43200, 3150));\nconsole.log(delay(3600, 0));',
    attendu: { tests: [{ expression: 'delay(3600, 360)', vaut: 10, message: '3,600 seconds for 360 requests: one every 10 seconds.' }, { expression: 'delay(3600, 0)', vaut: null, message: 'With no requests left, it must return null.' }] }, bravo: 'Dividing by zero would give Infinity in JavaScript: better to plan for the case.' }],
  questions: [
    { id: 'ventes', q: 'Why does PokéBot come back to look at old listings?', choix: ['Because the API doesn’t provide completed sales', 'To change their price', 'By mistake'], bonne: 0, explication: 'It builds its own sales history.' },
    { id: 'unique', q: 'What is the benefit of sending every request through a single function?', choix: ['The count is always right', 'eBay requires it', 'It doubles the quota'], bonne: 0, explication: 'No task can forget to count.' },
    { id: 'reserve', q: 'Why stop at 4,950 instead of 5,000?', choix: ['Superstition', 'To keep requests for manual searches', 'Because the counter is limited'], bonne: 1, explication: 'Otherwise, the automatic tasks could take everything.' },
    { id: 'californie', q: 'Why does PokéBot ask eBay for its own count?', choix: ['To get more requests', 'Because its counter can drift from the real one', 'To fill the database'], bonne: 1, explication: 'A restart or a search by hand can create a gap.' },
    { id: 'lot', q: 'eBay refuses reading twenty at a time. What does the program do?', choix: ['It stops', 'It insists forever', 'It reads the listings one by one'], bonne: 2, explication: 'It has a fallback.' }
  ]
});
