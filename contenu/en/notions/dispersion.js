COURS.registre.notion({
  id: 'dispersion', titre: 'Can you trust these numbers?', synonymes: ['spread', 'deviation', 'trend', 'percentage', 'MAD', 'interquartile range'],
  theme: 'donnees', niveau: 'intermédiaire', duree: '9 min', avant: ['mediane'],
  resume: 'You’ll be able to say whether a result is solid, set aside a doubtful number and calculate a change.',
  html: String.raw`
<p>Two items have the same median price, 20 dollars. The first sold for 19, 20 and 21. The second for 5, 20 and 60. The same number isn’t worth the same: for the second one, you can predict almost nothing.</p>
<h2>Measuring the usual gap</h2>
<p>The <b>spread</b> says whether values are close together or scattered. A simple way:</p>
<ol><li>calculate the median;</li><li>note each value’s distance from that median;</li><li>take the median of those distances.</li></ol>
<p>For 10, 11, 12, 12 and 30, the median is 12. The distances are 2, 1, 0, 0 and 18, and their median is <b>1</b>. So prices usually vary by about 1 dollar. This measure is called the <b>MAD</b>. The 30, 18 dollars away, stands out.</p>
<div class="analogie"><p>In a group of friends who always arrive within a minute or two, being an hour late is strange. In a group that is always late, it isn’t.</p></div>
<h2>Setting values aside with care</h2>
<p>You remove a value if it is <b>much farther away</b> than the others, and only if you have enough values. With three numbers, there is no way to know which one is wrong. You should also say how many you removed.</p>
<h2>Calculating a change</h2>
<pre>const change = (newPrice - oldPrice) / oldPrice * 100;</pre>
<p>From 20 to 25 dollars: <code>(25 - 20) / 20 * 100</code>, or <b>+25%</b>. From 25 to 20: <b>−20%</b>. The same gap doesn’t give the same percentage, because the starting point changes.</p>
<h2>Stating your confidence</h2>
<p>A good result says three things: the number, <b>how many</b> values produced it, and whether they are close together.</p>`,
  ateliers: [
    { id: 'evolution', type: 'javascript', titre: 'Calculate a change', consigne: '<p>Complete <code>change</code>. It must also return <code>null</code> if the old price is 0, because the calculation is then impossible.</p>', indice: '<code>if (oldPrice === 0) { return null; }</code> then <code>return (newPrice - oldPrice) / oldPrice * 100;</code>', depart: 'function change(oldPrice, newPrice) {\n  return newPrice - oldPrice;\n}\n\nconsole.log(change(20, 25));', solution: 'function change(oldPrice, newPrice) {\n  if (oldPrice === 0) { return null; }\n  return (newPrice - oldPrice) / oldPrice * 100;\n}\n\nconsole.log(change(20, 25));', attendu: { tests: [{ expression: 'change(20, 25)', vaut: 25, message: 'From 20 to 25, the change is 25%.' }, { expression: 'change(25, 20)', vaut: -20, message: 'From 25 to 20, the change is −20%.' }, { expression: 'change(0, 10)', vaut: null, message: 'If the old price is 0, return null.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Removing a number because it’s annoying.</b> Set the rule before you look, then apply it to all of them.</li>
<li><b>Talking about a rise with two values.</b> A single odd sale is enough to create a false trend.</li></ul>`,
  questions: [
    { id: 'resserre', q: 'Which sales give the safest price?', choix: ['18, 19, 20, 21, 22', '2, 10, 20, 45, 90', '20'], bonne: 0, explication: 'There are several of them and they are close together.' },
    { id: 'ecarter', q: 'You have three prices: 10, 12 and 40. What do you do with the 40?', choix: ['Remove it, it’s wrong', 'Multiply it', 'Keep it and warn that the result is fragile'], bonne: 2, explication: 'Three values aren’t enough to judge.' },
    { id: 'hausse', q: 'A price goes from 50 to 60. The change is…', choix: ['+10%', '+20%', '+60%'], bonne: 1, explication: '10 more, starting from 50.' }
  ],
  retenir: ['The spread says whether values are close together.', 'Set a value aside by a rule, and say so.', 'A percentage is calculated from the starting point.']
});
