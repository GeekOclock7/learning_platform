COURS.registre.chapitre({
  id: 'acces', projet: 'site-notation', titre: 'Who is allowed in?',
  resume: 'You’ll know how the site decides, on each page, whether to let someone through.',
  notions: ['authentification', 'validation', 'limiter-essais', 'tester'],
  exemples: {
    'authentification': { section: 'two-checks-rather-than-one', texte: 'permission checked at the entrance, then in each action.' },
    'validation': { section: 'the-roles', texte: 'a new reviewer whose work is reread.' },
    'limiter-essais': { section: 'blocking-without-punishing-the-innocent', texte: 'a limit that got in the way of a whole school.' },
    'tester': { section: 'a-test-against-forgetting', texte: 'a check that finds forgotten pages.' }
  },
  html: String.raw`
<div class="note"><p>The excerpts in this chapter are rewritten for the course. The real site’s exact limits are not given.</p></div>
<h2>The roles</h2>
<table><tr><th>Role</th><th>Rights</th></tr>
<tr><td>reader</td><td>their lists, comments and votes</td></tr>
<tr><td>reviewer</td><td>their games, reviews and articles</td></tr>
<tr><td>administrator</td><td>everything</td></tr></table>
<p>A reviewer can be “trusted”: they publish on their own. Otherwise, their work goes to the administrator, who publishes it or refuses it with a reason.</p>
<h2>The gatekeeper</h2>
<p>One file runs before every page. It always asks the questions in the same order:</p>
<ol><li>Is the address the right one? If not, redirect.</li>
<li>Is this visitor going too fast?</li>
<li>Is the page public?</li>
<li>If not, are they logged in?</li>
<li>Is their role enough?</li></ol>
<p>The order matters. Refusing an abusive request quickly saves the database from working for nothing.</p>
<h2>Two checks rather than one</h2>
<p>The gatekeeper isn’t enough. A server action can be called from any page. So each one starts by checking the role:</p>
<pre>async function requireAdmin() {
  const account = await loggedInAccount();
  if (!account || account.role !== "admin") throw new Error("Restricted access.");
  return account;
}</pre>
<h2>A test against forgetting</h2>
<p>The real danger is adding a page and forgetting to say who can see it. So an automated test goes through the whole folder of pages. Each one must be classified: public, members only, account page or data route. An unclassified page makes the test fail, and the deployment stops.</p>
<p>It’s an excellent idea to borrow: rather than relying on memory, let a program check the <b>complete list</b>.</p>
<h2>Blocking without punishing the innocent</h2>
<p>At first, readers from the same school or mobile network blocked each other. They share the same address. On top of that, Next.js prepares the pages behind visible links in advance: these hidden requests counted too.</p>
<p>The solution: take these hidden requests into account in the calculation. And when a limit is reached, the visitor sees a real page asking them to wait a little, with the code <code>429</code>.</p>`,
  ateliers: [
    { id: 'exercice-oubli', type: 'javascript', titre: 'Find the forgotten page', consigne: '<p>Complete <code>forgottenPages</code>: it returns the pages that are in <b>neither</b> of the two lists.</p>', indice: '<code>return pages.filter(p =&gt; !publicPages.includes(p) &amp;&amp; !memberPages.includes(p));</code>', depart: 'const publicPages = ["/", "/rankings"];\nconst memberPages = ["/my-lists"];\n\nfunction forgottenPages(pages) {\n  return [];\n}\n\nconsole.log(forgottenPages(["/", "/rankings", "/my-lists", "/statistics"]));', solution: 'const publicPages = ["/", "/rankings"];\nconst memberPages = ["/my-lists"];\n\nfunction forgottenPages(pages) {\n  return pages.filter(p => !publicPages.includes(p) && !memberPages.includes(p));\n}\n\nconsole.log(forgottenPages(["/", "/rankings", "/my-lists", "/statistics"]));', attendu: { tests: [{ expression: 'forgottenPages(["/", "/rankings", "/my-lists", "/statistics"]).join()', vaut: '/statistics', message: 'The /statistics page isn’t classified anywhere.' }, { expression: 'forgottenPages(["/", "/my-lists"]).length', vaut: 0, message: 'Here, every page is classified.' }] } }
  ],
  questions: [
    { id: 'ordre', q: 'Why check the visitor’s pace before reading the database?', choix: ['To avoid working for an abusive request', 'To display it', 'Out of habit'], bonne: 0, explication: 'A quick refusal costs little.' },
    { id: 'oubli', q: 'Someone adds a page and forgets to choose who can see it. What happens?', choix: ['It becomes public', 'A test fails and blocks the deployment', 'Nothing'], bonne: 1, explication: 'The test goes through every page.' },
    { id: 'ecole', q: 'Why did students block each other?', choix: ['They had the same password', 'The site was down', 'They shared the same address'], bonne: 2, explication: 'A limit per address affects the whole group.' }
  ]
});
