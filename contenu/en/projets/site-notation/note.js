COURS.registre.chapitre({
  id: 'note', projet: 'site-notation', titre: 'Calculating a rating out of 100',
  resume: 'You’ll know how dozens of small scores become a single one, without cheating.',
  notions: ['liste', 'typescript', 'fonction', 'react', 'transaction', 'validation'],
  exemples: {
    'liste': { section: 'from-one-box-to-the-final-rating', texte: 'two averages, one after the other.' },
    'typescript': { section: 'a-value-accepted-or-not', texte: 'the real check of a value, in one line.' },
    'fonction': { section: 'one-calculation-two-places', texte: 'the same function in the page and on the server.' },
    'react': { section: 'one-calculation-two-places', texte: 'a rating that updates while you fill it in.' },
    'transaction': { section: 'updated-reviews', texte: 'a snapshot and a date saved together, or not at all.' },
    'validation': { section: 'review-conditions', texte: 'a closed list and hours cleaned up before being stored.' }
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
<li>“If you liked this game”: the site looks for similar score profiles, when at least four categories can be compared.</li></ul>
<h2>Updated reviews</h2>
<p>A game changes after release: patches, expansions. The reviewer can then announce an update to their review. On first publication, then at each update, the site takes a “snapshot” of the scores, with the reason for the change. A single SQL statement copies the review’s row into the history:</p><pre>INSERT INTO review_history (review_id, final_score, heart_score, category_scores, note)
SELECT id, final_score, heart_score, category_scores, ? FROM reviews WHERE id = ?</pre><p>The snapshot and the new revision date are saved in a <b>transaction</b>: either both happen, or neither. On the review page, a box only appears if the review was revised. It finds the previous score in the <b>second-to-last</b> snapshot, the last one being the current score, and puts the full history in a collapsible <code>&lt;details&gt;</code> block, which works without JavaScript.</p>
<h2>Review conditions</h2>
<p>Each review says how the game was played: platform, version, hours played, and where the copy came from. The origin is a closed list:</p><pre>export type Acquisition = "achete" | "offert" | "abonnement";
export const isAcquisition = (v: unknown): v is Acquisition =&gt;
  v === "achete" || v === "offert" || v === "abonnement";</pre><p>The values are French words for bought, gifted and subscription. The <b>type guard</b> <code>isAcquisition</code>, a function that checks a value is really on the list, refuses any other value sent by the form. Hours are cleaned up: a decimal comma is accepted, the value is rounded to the quarter hour with <code>Math.round(n * 4) / 4</code>, and an absurd value becomes “not specified”. The same file serves the form, in the browser, and the check on the server.</p>`,
  ateliers: [
    { id: 'moyenne', type: 'javascript', titre: 'Remove the N/A values', consigne: '<p>Simplified version for the course. <code>average</code> must ignore the <code>"na"</code> values, and return <code>null</code> if no score is left.</p>', indice: '<code>const ok = scores.filter(n =&gt; n !== "na");</code>, then <code>if (ok.length === 0) { return null; }</code>, then the sum divided by <code>ok.length</code>.', depart: 'function average(scores) {\n  return scores.reduce((sum, n) => sum + n, 0) / scores.length;\n}\n\nconsole.log(average([8, "na", 6]));', solution: 'function average(scores) {\n  const ok = scores.filter(n => n !== "na");\n  if (ok.length === 0) { return null; }\n  return ok.reduce((sum, n) => sum + n, 0) / ok.length;\n}\n\nconsole.log(average([8, "na", 6]));', attendu: { tests: [{ expression: 'average([8, "na", 6])', vaut: 7, message: '8 and 6 average to 7: the N/A doesn’t count.' }, { expression: 'average(["na", "na"])', vaut: null, message: 'Without any score, return null.' }, { expression: 'average([0, 10])', vaut: 5, message: 'A real zero does count.' }] } }
  ],
  questions: [
    { id: 'na', q: 'A question is N/A. How does it count?', choix: ['As a zero', 'It is removed from the average', 'As a 5'], bonne: 1, explication: 'Otherwise, a game would be punished for something that doesn’t concern it.' },
    { id: 'demi', q: 'Which of these scores is refused?', choix: ['6.3', '6.5', '0'], bonne: 0, explication: 'Only half points are allowed.' },
    { id: 'partage', q: 'Why does the server redo the calculation?', choix: ['Because it doesn’t trust what it receives', 'Because browsers are always wrong', 'To change the rating'], bonne: 0, explication: 'Someone could send a fake rating.' },
    { id: 'maj-premiere', q: 'Why take a snapshot from the first publication?', choix: ['To keep the original score to show later', 'To go faster', 'For search engines'], bonne: 0, explication: 'Otherwise, at the first revision, the previous score would be lost.' },
    { id: 'maj-avant', q: 'Where is the score from before the last revision?', choix: ['In the last snapshot', 'In the cache', 'In the second-to-last snapshot'], bonne: 2, explication: 'The last snapshot is the current score.' },
    { id: 'maj-transaction', q: 'Why a transaction to announce a revision?', choix: ['To encrypt the score', 'So there’s never a date without a snapshot, or the reverse', 'To notify subscribers'], bonne: 1, explication: 'The two writes go together.' },
    { id: 'cond-heures', q: 'What does an entry of “3.6” hours become?', choix: ['3.6', '3.5', '4'], bonne: 1, explication: '3.6 × 4 = 14.4, rounded to 14, divided by 4.' },
    { id: 'cond-liste', q: 'Why a closed list for the origin?', choix: ['For a uniform display, translatable and impossible to misuse', 'To save database space', 'Because React requires it'], bonne: 0, explication: 'Free text could contain anything.' }
  ]
});
