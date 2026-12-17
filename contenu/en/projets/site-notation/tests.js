COURS.registre.chapitre({
  id: 'tests', projet: 'site-notation', titre: 'Automated tests',
  resume: 'You’ll know why 176 small checks run before each deployment.',
  notions: ['tester', 'bibliotheque', 'deploiement'],
  exemples: {
    'tester': { section: 'a-real-example', texte: 'the N/A rule, checked in a few lines.' },
    'bibliotheque': { section: 'nothing-to-install', texte: 'a test runner that’s already included.' },
    'deploiement': { section: 'a-red-light', texte: 'one failure, and nothing is sent.' }
  },
  html: String.raw`
<h2>Isolated rules</h2>
<p>Testing a whole site is slow. Testing a rule is immediate. So the project keeps its rules in separate files, with no database or network: you give them values, they give back an answer.</p>
<p>Each rules file has its test file next to it: the rating calculation, comments, addresses, sharing, languages…</p>
<h2>A real example</h2>
<p>Only the title and the names are translated here:</p>
<pre>test("an N/A question leaves the average, it does not count as 0", () =&gt; {
  const scores = fill(EXAMPLE);
  scores["sound.voices"] = "na";
  const r = computeReview({ scores, activeModules: [], naCategories: [] });
  assert.equal(r.categories.sound.score, 8);
  assert.equal(r.final, 77);
});</pre><ul><li>the test’s title is a sentence: if it fails, you know right away which rule is broken;</li>
<li><code>fill(EXAMPLE)</code> fills a grid with a sample game;</li>
<li><code>assert.equal</code> compares the result with the expected value.</li></ul>
<p>The worked example comes from the grid itself. If someone changes the calculation by mistake, the rating will no longer be 77.</p>
<h2>Nothing to install</h2>
<p>The project uses the test runner included with Node.js. Recent versions even read TypeScript files directly. A single command runs everything: <code>npm test</code>. The last result noted in the project is 176 tests passed out of 176.</p>
<h2>A red light</h2>
<p>The deployment script starts with the tests. At the first failure, it stops, and nothing goes out. So testing isn’t something you do “if you think of it”: it’s <b>on the path</b>, you can’t forget it.</p>
<p>A passing test doesn’t prove everything. Checking the real site after going live is still necessary.</p>`,
  ateliers: [],
  questions: [
    { id: 'sans', q: 'Why keep the rules in files with no database or network?', choix: ['To test them quickly and easily', 'To hide them', 'To translate them'], bonne: 0, explication: 'You give them values, they give back an answer.' },
    { id: 'bloque', q: 'A failing test prevents the deployment.', vf: true, explication: 'The script stops before sending anything.' },
    { id: 'na', q: 'What’s the point of a test title written as a sentence?', choix: ['It’s shorter', 'If it fails, you know which rule is broken', 'Node.js requires it'], bonne: 1, explication: 'The message directly says what no longer works.' }
  ]
});
