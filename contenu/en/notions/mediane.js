COURS.registre.notion({
  id: 'mediane', titre: 'Average and median', synonymes: ['median', 'average', 'outlier'],
  theme: 'donnees', niveau: 'débutant', duree: '8 min', avant: ['liste'],
  resume: 'You’ll be able to sum up a series of numbers without being fooled by an extreme value.',
  html: String.raw`
<p>Five people earn 10, 11, 12, 13 and 100 dollars an hour. What is the “typical” wage?</p>
<ul><li>The <b>average</b> adds everything up, then divides by the number of values: 146 ÷ 5 = <b>29.20</b>.</li><li>The <b>median</b> is the middle value, once the numbers are sorted: <b>12</b>.</li></ul>
<p>Almost everyone earns around 12. A single extreme value pulled the average up. The median hardly moved.</p>
<div class="analogie"><p>Some friends line up by height, and you look at the one in the middle. If the tallest is replaced by a giant, the person in the middle stays the same.</p></div>
<h2>Calculating it</h2>
<ol><li>Sort the numbers.</li><li>If there’s an odd number of them, take the one in the middle.</li><li>If there’s an even number of them, take the average of the two in the middle. For 10, 12, 14, 20, that’s 13.</li></ol>
<h2>Outliers</h2>
<p>A value very far from the others is called an <b>outlier</b>. It can come from a typing mistake, or be true but exceptional. Before setting it aside, always ask where it comes from.</p>
<h2>When not everything counts the same</h2>
<p>A <b>weighted average</b> gives some values more importance. An exam counts triple, homework counts once: with 9 on the exam and 5 on the homework, you calculate <code>(9 × 3 + 5 × 1) / (3 + 1)</code>, which is 8. These multipliers are the <b>weights</b>.</p>`,
  ateliers: [{ id: 'calcul', type: 'javascript', titre: 'Find the middle value', consigne: '<p>The list is already sorted and contains 5 prices. Display the one in the middle. In JavaScript, <b>you count from 0</b>: the first price is <code>prices[0]</code>, the second <code>prices[1]</code>.</p>',
    indice: 'Count on your fingers: positions 0, 1, 2, 3, 4. The middle one is 2.',
    depart: 'const prices = [8, 9, 11, 12, 90];\nconsole.log(prices[0]);', solution: 'const prices = [8, 9, 11, 12, 90];\nconsole.log(prices[2]);', attendu: { sortie: '11' }, bravo: 'The average would be 26: the price of 90 skews it, but not the median.' }],
  pieges: String.raw`<ul><li><b>Forgetting to sort.</b> The middle value of an unsorted list means nothing.</li>
<li><b>Too few values.</b> The median of two numbers doesn’t tell you much. Always say how many values you have.</li></ul>`,
  questions: [
    { id: 'impair', q: 'What is the median of 3, 50, 4?', choix: ['50', '4', '19'], bonne: 1, explication: 'Sorted: 3, 4, 50. The one in the middle is 4. 19 is the average.' },
    { id: 'extreme', q: 'A single huge value is added to a long list. What changes the most?', choix: ['The average', 'The median', 'Neither'], bonne: 0, explication: 'The average takes into account the size of each value; the median, only their order.' },
    { id: 'pair', q: 'What is the median of 2, 4, 6, 8?', choix: ['4', '5', '6'], bonne: 1, explication: 'The number of values is even: you take the average of the two in the middle, 4 and 6.' }
  ],
  retenir: ['The median is the middle value of a sorted list.', 'An extreme value skews the average, hardly the median.', 'A summary is only worth something with enough data.']
});
