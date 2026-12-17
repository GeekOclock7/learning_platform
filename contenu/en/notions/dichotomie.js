COURS.registre.notion({
  id: 'dichotomie', titre: 'Searching by cutting in half', synonymes: ['bisection', 'binary search', 'algorithm'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '7 min', avant: ['boucle', 'condition'],
  resume: 'You’ll be able to find a value in a few tries, even among a million.',
  html: String.raw`
<p>I’m thinking of a number between 1 and 100. If you guess 1, 2, 3…, you may need 100 tries. Guess <b>50</b> instead. I answer “smaller”: half the numbers are gone. Guess 25, and so on. Seven tries are always enough.</p>
<p>This method is called <b>binary search</b>, or <b>bisection</b>: cut in half, keep the right half, repeat. A precise method of calculation like this one is called an <b>algorithm</b>.</p>
<table><tr><th>Possibilities</th><th>One by one, at worst</th><th>Cutting in half</th></tr><tr><td>100</td><td>100 tries</td><td>7 tries</td></tr><tr><td>1,000,000</td><td>1,000,000</td><td>20 tries</td></tr></table>
<h2>In JavaScript</h2>
<pre>let low = 1, high = 100;
while (low &lt; high) {
  const middle = Math.floor((low + high) / 2);
  if (secret &gt; middle) low = middle + 1;
  else high = middle;
}
// low holds the answer</pre>
<p><code>Math.floor</code> rounds down to a whole number: 50.5 becomes 50. On each pass, the range between <code>low</code> and <code>high</code> is cut in half.</p>
<h2>What is it for?</h2>
<ul><li>Finding a word in a <b>sorted</b> list, as in a dictionary;</li><li>finding <b>which value</b> gives a wanted result, when calculating backward is complicated;</li><li>finding <b>which change</b> introduced a failure: you try the middle one.</li></ul>`,
  ateliers: [
    { id: 'deviner', type: 'javascript', titre: 'Guess in seven tries', consigne: '<p>Complete the loop: keep the right half depending on whether <code>secret</code> is greater than <code>middle</code>.</p>', indice: '<code>if (secret &gt; middle) { low = middle + 1; } else { high = middle; }</code>', depart: 'function guess(secret) {\n  let low = 1, high = 100, tries = 0;\n  while (low < high && tries < 100) {\n    const middle = Math.floor((low + high) / 2);\n    tries++;\n    // To complete\n  }\n  return low;\n}\n\nconsole.log(guess(37));', solution: 'function guess(secret) {\n  let low = 1, high = 100, tries = 0;\n  while (low < high && tries < 100) {\n    const middle = Math.floor((low + high) / 2);\n    tries++;\n    if (secret > middle) { low = middle + 1; } else { high = middle; }\n  }\n  return low;\n}\n\nconsole.log(guess(37));', attendu: { tests: [{ expression: 'guess(37)', vaut: 37, message: 'The number 37 should be found.' }, { expression: 'guess(100)', vaut: 100, message: 'The number 100 should be found.' }, { expression: 'guess(1)', vaut: 1, message: 'The number 1 should be found.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Using it on an unsorted list.</b> Removing half only makes sense if everything in it is smaller, or larger.</li>
<li><b>Forgetting the <code>+ 1</code>.</b> The range might stop shrinking, and the loop would never end.</li></ul>`,
  questions: [
    { id: 'combien', q: 'How many tries at most, cutting in half, for a number between 1 and 100?', choix: ['2', '7', '50'], bonne: 1, explication: '100, 50, 25, 13, 7, 4, 2, then 1.' },
    { id: 'trie', q: 'Binary search requires the values to be in order.', vf: true, explication: 'Otherwise, you don’t know which half to keep.' },
    { id: 'usage', q: 'A failure appeared somewhere in 64 changes. Which one do you try first?', choix: ['The middle one', 'The first one', 'A random one'], bonne: 0, explication: 'You rule out half the suspects at once.' }
  ],
  retenir: ['Cutting in half removes half the possibilities on each try.', 'The values must be in order.', 'The method also helps find where a failure came from.']
});
