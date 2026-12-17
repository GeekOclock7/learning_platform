COURS.registre.chapitre({
  id: 'note', projet: 'site-notation', titre: 'Calculating a rating out of 100',
  resume: 'You’ll know how dozens of small scores become a single one, without cheating.',
  notions: ['liste', 'typescript', 'fonction', 'react'],
  exemples: {
    'liste': { section: 'from-one-box-to-the-final-rating', texte: 'two averages, one after the other.' },
    'typescript': { section: 'a-value-accepted-or-not', texte: 'the real check of a value, in one line.' },
    'fonction': { section: 'one-calculation-two-places', texte: 'the same function in the page and on the server.' },
    'react': { section: 'one-calculation-two-places', texte: 'a rating that updates while you fill it in.' }
  },
  html: String.raw`
<h2>A fixed grid</h2>
<p>Giving a game “8 out of 10” doesn’t say why. So the site uses a <b>grid</b>, the same for all: gameplay, art direction, graphics, sound, story, content, technical quality, usability.</p>
<p>Each of these eight categories contains several questions, scored from 0 to 10 in half points. A question can be <b>N/A</b>, “not applicable”: a game without dialogue has no voice acting to score.</p>
<p><b>Modules</b> add questions when the game calls for them, such as online play. A last category, the overall feeling, gives a “heart” score shown separately.</p>
<p>The grid is written in the code, with a version number. It rarely changes, and you can tell which version a game was rated with.</p>
<h2>A value accepted or not</h2>
<p>Here is the project’s real rule:</p>
<pre>export function isValidValue(v: unknown): v is ScoreValue {
  return v === "na" || (typeof v === "number" &amp;&amp; v &gt;= 0 &amp;&amp; v &lt;= 10 &amp;&amp; Number.isInteger(v * 2));
}</pre>
<p><code>unknown</code> means “I don’t know yet what this is”. <code>v is ScoreValue</code> tells TypeScript: “if the answer is true, <code>v</code> is a valid score”. The end is a trick for half points: 7.5 times 2 is 15, a whole number, so it’s accepted. 7.3 times 2 is 14.6: refused.</p>
<h2>From one box to the final rating</h2>
<ol><li>A category’s score is the average of its questions. N/A values are <b>removed</b>, not counted as zero.</li>
<li>The final rating is the average of the scored categories, brought to a scale of 100.</li></ol><pre>const final = scored.length &gt; 0
  ? Math.round((10 / scored.length) * scored.reduce((a, b) =&gt; a + b, 0))
  : null;</pre>
<p><code>scored</code> is the list of category scores. If it’s empty, the result is <code>null</code>: we don’t know. Zero would mean “very bad”.</p>
<p>Colors follow a simple scale: green from 75 up, yellow from 50 to 74, red below.</p>
<h2>One calculation, two places</h2>
<p>While the reviewer fills in the grid, the rating changes before their eyes. This calculation happens in the browser. When saving, the server <b>redoes</b> the calculation, because it doesn’t trust what it receives.</p>
<pre>const result = useMemo(
  () =&gt; computeReview({ scores, activeModules: modules, naCategories: naCats }),
  [scores, modules, naCats],
);</pre>
<p><code>useMemo</code> keeps the result, and only recalculates if one of the values between brackets changes. Both sides call the same function, <code>computeReview</code>: the preview and the saved rating can’t differ.</p>
<h2>What the grid gives</h2>
<ul><li><b>Strengths</b> and weaknesses: the questions with the best and worst scores.</li>
<li>A ranking <b>your way</b>: you give each category a weight from 0 to 3. These weights are in the address, so you can share your ranking.</li>
<li>“If you liked this game”: the site looks for similar score profiles, when at least four categories can be compared.</li></ul>`,
  ateliers: [
    { id: 'moyenne', type: 'javascript', titre: 'Remove the N/A values', consigne: '<p>Simplified version for the course. <code>average</code> must ignore the <code>"na"</code> values, and return <code>null</code> if no score is left.</p>', indice: '<code>const ok = scores.filter(n =&gt; n !== "na");</code>, then <code>if (ok.length === 0) { return null; }</code>, then the sum divided by <code>ok.length</code>.', depart: 'function average(scores) {\n  return scores.reduce((sum, n) => sum + n, 0) / scores.length;\n}\n\nconsole.log(average([8, "na", 6]));', solution: 'function average(scores) {\n  const ok = scores.filter(n => n !== "na");\n  if (ok.length === 0) { return null; }\n  return ok.reduce((sum, n) => sum + n, 0) / ok.length;\n}\n\nconsole.log(average([8, "na", 6]));', attendu: { tests: [{ expression: 'average([8, "na", 6])', vaut: 7, message: '8 and 6 average to 7: the N/A doesn’t count.' }, { expression: 'average(["na", "na"])', vaut: null, message: 'Without any score, return null.' }, { expression: 'average([0, 10])', vaut: 5, message: 'A real zero does count.' }] } }
  ],
  questions: [
    { id: 'na', q: 'A question is N/A. How does it count?', choix: ['As a zero', 'It is removed from the average', 'As a 5'], bonne: 1, explication: 'Otherwise, a game would be punished for something that doesn’t concern it.' },
    { id: 'demi', q: 'Which of these scores is refused?', choix: ['6.3', '6.5', '0'], bonne: 0, explication: 'Only half points are allowed.' },
    { id: 'partage', q: 'Why does the server redo the calculation?', choix: ['Because it doesn’t trust what it receives', 'Because browsers are always wrong', 'To change the rating'], bonne: 0, explication: 'Someone could send a fake rating.' }
  ]
});
