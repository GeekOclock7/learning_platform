COURS.registre.notion({
  id: 'trier', titre: 'Sorting a list', synonymes: ['sorting', 'sort', 'compare', 'localeCompare', 'order'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '7 min', avant: ['liste', 'fonction'],
  resume: 'You’ll be able to sort numbers, accented text and objects, without the traps of <code>sort</code>.',
  html: String.raw`
<p><code>sort</code> orders a list. But without instructions, it compares everything as text:</p>
<pre>[10, 9, 1].sort()   // [1, 10, 9]: “10” comes before “9” alphabetically</pre>
<h2>Giving the rule</h2>
<p>You pass it a function that compares two items <code>a</code> and <code>b</code>. It returns a <b>negative</b> number if <code>a</code> goes first, <b>positive</b> if <code>b</code> goes first, <b>zero</b> if they’re tied.</p>
<pre>[10, 9, 1].sort((a, b) =&gt; a - b)   // [1, 9, 10], smallest to largest
[10, 9, 1].sort((a, b) =&gt; b - a)   // [10, 9, 1], largest to smallest</pre>
<h2>Objects, and ties</h2>
<pre>games.sort((a, b) =&gt; b.score - a.score || a.title.localeCompare(b.title));</pre>
<p>Sort by score, then, for equal scores, by title. The <code>||</code> moves to the second criterion when the first gives 0.</p>
<h2>Accents</h2>
<p><code>localeCompare</code> compares text like a dictionary: “&eacute;clair” goes near “eau”, not after “z”.</p>
<p>Careful: <code>sort</code> <b>changes</b> the original list. To keep the original, sort a copy: <code>[...list].sort(…)</code>.</p>`,
  ateliers: [
    { id: 'classement', type: 'javascript', titre: 'The ranking', consigne: '<p>Complete <code>rank</code>: from best score to worst, and for ties by name in alphabetical order. Don’t change the list received.</p>', indice: '<code>return [...players].sort((a, b) =&gt; b.score - a.score || a.name.localeCompare(b.name));</code>', depart: 'function rank(players) {\n  return players.sort();\n}\n\nconsole.log(rank([{ name: "Zoe", score: 5 }, { name: "Ali", score: 9 }, { name: "Eva", score: 5 }]));', solution: 'function rank(players) {\n  return [...players].sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));\n}\n\nconsole.log(rank([{ name: "Zoe", score: 5 }, { name: "Ali", score: 9 }, { name: "Eva", score: 5 }]));', attendu: { tests: [{ expression: 'rank([{ name: "Zoe", score: 5 }, { name: "Ali", score: 9 }, { name: "Eva", score: 5 }]).map(j => j.name)', vaut: ['Ali', 'Eva', 'Zoe'], message: 'Expected: Ali, then Eva and Zoe tied, ordered by name.' }, { expression: '(() => { const l = [{ name: "b", score: 1 }, { name: "a", score: 2 }]; rank(l); return l[0].name; })()', vaut: 'b', message: 'The list received must not change.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Sorting numbers without a function.</b> They’re compared as text: 100 before 20.</li>
<li><b>Forgetting that <code>sort</code> changes the list.</b> Another part of the program using it suddenly sees it in another order.</li></ul>`,
  questions: [
    { id: 'nombres', q: 'What does <code>[3, 20, 100].sort()</code> give?', choix: ['[3, 20, 100]', '[100, 20, 3]', '[20, 100, 3]'], bonne: 1, explication: 'Compared as text, “1” comes before “2”, then “3”.' },
    { id: 'signe', q: 'The comparison function returns a negative number. What happens?', choix: ['<code>a</code> is placed before <code>b</code>', '<code>b</code> is placed before <code>a</code>', 'Nothing moves'], bonne: 0, explication: 'Negative: a first.' },
    { id: 'accents', q: 'Why <code>localeCompare</code> for titles?', choix: ['It’s faster', 'It orders accents like a dictionary', 'It turns everything into capitals'], bonne: 1, explication: 'Otherwise “&Eacute;” goes after “Z”.' }
  ],
  retenir: ['For numbers: <code>sort((a, b) =&gt; a - b)</code>.', 'Several criteria chain with <code>||</code>.', '<code>sort</code> changes the list: sort a copy if needed.']
});
