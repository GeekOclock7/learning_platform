COURS.registre.notion({
  id: 'cout-algorithme', titre: 'Why some programs get slow', synonymes: ['complexity', 'algorithm cost', 'nested loop', 'big O'],
  theme: 'programmation', niveau: 'avancé', duree: '8 min', avant: ['boucle', 'dichotomie', 'map-set'],
  resume: 'You’ll be able to spot code that slows down a lot as data grows, and replace it.',
  html: String.raw`
<p>A program that’s fast on 10 items can become very slow on 20,000. What matters isn’t the speed on a small test, but how the work <b>grows</b> with the data.</p>
<h2>Three ways to grow</h2>
<table><tr><th>Typical code</th><th>For 1,000 items</th><th>For 1,000,000</th></tr><tr><td>looking up in a <code>Set</code>, reading an item of a list</td><td>1 operation</td><td>1 operation</td></tr><tr><td>one loop over the list</td><td>1,000</td><td>1,000,000</td></tr><tr><td>a loop inside a loop</td><td>1,000,000</td><td>1,000,000,000,000</td></tr></table>
<p>Computer scientists write this O(1), O(n) and O(n²). Binary search sits between the first two: O(log n), about 20 steps for a million.</p>
<h2>The hidden loop trap</h2>
<pre>for (const sale of sales) {
  if (seen.includes(sale.id)) continue;   // includes goes through the whole list
  seen.push(sale.id);
}</pre>
<p>Only one visible loop… but <code>includes</code> hides a second one. With 20,000 sales, that’s hundreds of millions of comparisons. By replacing the list with a <code>Set</code>, each lookup is immediate:</p>
<pre>const seen = new Set();
for (const sale of sales) {
  if (seen.has(sale.id)) continue;
  seen.add(sale.id);
}</pre>
<div class="analogie"><p>To know whether a guest has already arrived, you can reread the whole list every time, or open straight to their page in a notebook where each name has its own page. With ten guests, it doesn’t matter. With ten thousand, everything changes.</p></div>
<p>The right habit is still to <b>measure</b>: you only optimize what’s really slow.</p>`,
  ateliers: [
    { id: 'doublons', type: 'javascript', titre: 'Removing duplicates fast', consigne: '<p><code>noDuplicates</code> works, but <code>includes</code> hides a second loop. Rewrite it with a <code>Set</code>, keeping the order of appearance.</p>', indice: '<code>return [...new Set(list)];</code> keeps the order and removes duplicates.', depart: 'function noDuplicates(list) {\n  const seen = [];\n  for (const x of list) {\n    if (!seen.includes(x)) seen.push(x);\n  }\n  return seen;\n}\n\nconsole.log(noDuplicates([3, 1, 3, 2, 1]));', solution: 'function noDuplicates(list) {\n  return [...new Set(list)];\n}\n\nconsole.log(noDuplicates([3, 1, 3, 2, 1]));', attendu: { tests: [{ expression: 'noDuplicates([3, 1, 3, 2, 1])', vaut: [3, 1, 2], message: 'Keep 3, 1, 2, in order of appearance.' }, { expression: 'noDuplicates.toString().includes("includes")', vaut: false, message: 'Don’t use <code>includes</code> anymore: it’s the one hiding the loop.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Only testing with three items.</b> A loop inside a loop seems fast until the day the data grows.</li>
<li><b>Forgetting hidden loops.</b> <code>includes</code>, <code>indexOf</code> or <code>find</code> inside a loop make a loop inside a loop.</li></ul>`,
  questions: [
    { id: 'double', q: 'A loop inside a loop over 1,000 items makes about…', choix: ['1,000 operations', '2,000 operations', '1,000,000 operations'], bonne: 2, explication: '1,000 times 1,000.' },
    { id: 'set', q: 'How do you quickly check whether a value was already seen?', choix: ['With a <code>Set</code>', 'With <code>includes</code> on a list', 'By sorting every time'], bonne: 0, explication: 'Looking up in a Set doesn’t depend on its size.' },
    { id: 'mesurer', q: 'You should optimize everything before even measuring.', vf: false, explication: 'Measure first, then fix what’s really slow.' }
  ],
  retenir: ['What matters is how the work grows with the data.', 'A loop inside a loop grows very fast.', 'A <code>Set</code> or a <code>Map</code> often avoids the hidden loop.']
});
