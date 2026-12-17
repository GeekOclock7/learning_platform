COURS.registre.notion({
  id: 'boucle', titre: 'Loops', synonymes: ['for', 'while', 'repetition'],
  theme: 'programmation', niveau: 'débutant', duree: '9 min', avant: ['liste', 'condition'],
  resume: 'You’ll be able to make the computer repeat an action without rewriting it.',
  html: String.raw`
<p>Displaying a thousand prices doesn’t take a thousand lines of code. A <b>loop</b> repeats the same instructions.</p>
<pre>const fruits = ["apple", "kiwi", "pear"];

for (const fruit of fruits) {
  console.log(fruit);
}</pre>
<p>It reads: “for each <code>fruit</code> in the list <code>fruits</code>, display it”. The block between the curly braces runs three times, with a different value each time around.</p>
<div class="analogie"><p>“For each plate in the stack: wash, rinse, dry.” You give the instruction once, however many plates there are.</p></div>
<h2>Calculating a total</h2>
<pre>let total = 0;
for (const price of [4, 6, 5]) {
  total = total + price;
}</pre>
<p>The box <code>total</code> starts at 0, then becomes 4, 10 and finally 15. You create it <b>before</b> the loop, otherwise it would start again from zero each time around.</p>
<h2>As long as…</h2>
<pre>let attempts = 3;
while (attempts &gt; 0) {
  attempts = attempts - 1;
}</pre>
<p><code>while</code> means “as long as”: the loop keeps going as long as the condition is true. You’ll also see <code>for (let i = 0; i &lt; 10; i++)</code>, which counts from 0 to 9: <code>i++</code> adds 1 to <code>i</code>.</p>`,
  ateliers: [
    { id: 'total', type: 'javascript', titre: 'Add up a list', consigne: '<p>Complete the loop so that <code>total</code> holds the sum of all the prices.</p>', indice: 'Inside the loop, add the price to the total: <code>total = total + p;</code>',
      depart: 'const prices = [12, 8, 5];\nlet total = 0;\n\nfor (const p of prices) {\n  // Add p to the total\n}\n\nconsole.log(total);', solution: 'const prices = [12, 8, 5];\nlet total = 0;\n\nfor (const p of prices) {\n  total = total + p;\n}\n\nconsole.log(total);', attendu: { tests: [{ expression: 'total', vaut: 25, message: 'The total should be 25.' }] } },
    { id: 'infinie', type: 'javascript', titre: 'Fix an endless loop', consigne: '<p>This loop never stops. Run it to see: the lesson stops it after 3 seconds. Fix it so that it displays <code>3</code>, <code>2</code>, then <code>1</code>.</p>', indice: 'The value of <code>n</code> never changes, so the condition stays true. Add <code>n = n - 1;</code> inside the loop.',
      depart: 'let n = 3;\nwhile (n > 0) {\n  console.log(n);\n}', solution: 'let n = 3;\nwhile (n > 0) {\n  console.log(n);\n  n = n - 1;\n}', sansFin: true, attendu: { sortie: '3\n2\n1' } }
  ],
  pieges: String.raw`<ul><li><b>The infinite loop.</b> If the condition always stays true, the program never stops. Check that something changes each time around.</li>
<li><b>One time too many.</b> <code>i &lt; 3</code> runs 3 times (0, 1, 2). <code>i &lt;= 3</code> runs 4 times.</li></ul>`,
  questions: [
    { id: 'tours', q: 'How many times does <code>for (const x of [5, 5, 5, 5])</code> run?', choix: ['4', '5', '20'], bonne: 0, explication: 'Once per element, and there are four.' },
    { id: 'avant', q: 'Why create <code>total</code> before the loop?', choix: ['Because it looks nicer', 'Otherwise it would start again from zero each time around', 'So the loop runs faster'], bonne: 1, explication: 'Everything inside the braces is redone each time around.' },
    { id: 'fin', q: 'When does a <code>while</code> loop stop?', choix: ['After 10 times around', 'When its condition becomes false', 'Never'], bonne: 1, explication: '<i>While</i> means “as long as”.' }
  ],
  retenir: ['A loop repeats instructions.', '<code>for … of</code> goes over each element of a list.', 'Always check that it eventually stops.']
});
