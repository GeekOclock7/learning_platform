COURS.registre.notion({
  id: 'liste', titre: 'Lists', synonymes: ['array', 'javascript array'],
  theme: 'programmation', niveau: 'débutant', duree: '9 min', avant: ['variable', 'fonction'],
  resume: 'You’ll be able to keep several values under a single name and find the one you want.',
  html: String.raw`
<p>A variable holds one value. To hold many, you use a <b>list</b>, called an <i>array</i> in JavaScript. It’s written between square brackets:</p>
<pre>const fruits = ["apple", "kiwi", "pear"];</pre>
<div class="analogie"><p>An apartment building: one name, several floors. To find someone, you give the floor. And as in many buildings, <b>you start at 0</b>: the ground floor.</p></div>
<pre>fruits[0]        // "apple"
fruits[2]        // "pear"
fruits.length    // 3</pre>
<p>The number of a position is called its <b>index</b>. <code>length</code> gives the length of the list. After <code>//</code> comes a <b>comment</b>: a note for humans, which the computer ignores.</p>
<h2>Common actions</h2>
<table><tr><th>You write</th><th>Effect</th></tr><tr><td><code>fruits.push("strawberry")</code></td><td>adds to the end</td></tr><tr><td><code>fruits.includes("kiwi")</code></td><td>answers <code>true</code> if the value is in it</td></tr>
<tr><td><code>prices.filter(p =&gt; p &lt; 10)</code></td><td>gives a new list, with only what meets the condition</td></tr><tr><td><code>prices.map(p =&gt; p * 2)</code></td><td>gives a new list, where every value is transformed</td></tr><tr><td><code>prices.find(p =&gt; p &lt; 10)</code></td><td>gives only the first value that fits, or <code>undefined</code> if there is none</td></tr></table>
<p><code>filter</code> and <code>map</code> receive a small <a href="#/notion/fonction">function</a>, applied to each element. <code>p =&gt; p &lt; 10</code> reads: “for each price <code>p</code>, is it less than 10?”</p>
<h2>Reducing a list to one value</h2>
<pre>const grades = [8, 7, 9];
const total = grades.reduce((sum, n) =&gt; sum + n, 0);   // 24
const average = total / grades.length;                  // 8</pre>
<p><code>reduce</code> goes through the list while keeping a running result. Here, <code>sum</code> starts at <code>0</code>, then each grade is added to it.</p>`,
  ateliers: [
    { id: 'indice', type: 'javascript', titre: 'Pick the right element', consigne: '<p>Display <code>Wednesday</code> by fetching it from the list.</p>', indice: 'You count from 0: Monday is 0, Tuesday 1, Wednesday 2.',
      depart: 'const days = ["Monday", "Tuesday", "Wednesday", "Thursday"];\nconsole.log(days[3]);', solution: 'const days = ["Monday", "Tuesday", "Wednesday", "Thursday"];\nconsole.log(days[2]);', attendu: { sortie: 'Wednesday' } },
    { id: 'filtrer', type: 'javascript', titre: 'Keep the low prices', consigne: '<p>Store in <code>cheap</code> only the prices <b>below 10</b>.</p>', indice: 'The condition comes after the arrow: <code>p =&gt; p &lt; 10</code>.',
      depart: 'const prices = [4, 25, 9, 10, 7];\nconst cheap = prices.filter(p => true);\nconsole.log(cheap);', solution: 'const prices = [4, 25, 9, 10, 7];\nconst cheap = prices.filter(p => p < 10);\nconsole.log(cheap);', attendu: { tests: [{ expression: 'cheap', vaut: [4, 9, 7], message: 'cheap should contain 4, 9 and 7.' }] } }
  ],
  pieges: String.raw`<ul><li><b>The last element.</b> A list of 3 elements goes from 0 to 2. <code>fruits[3]</code> gives <code>undefined</code>, “nothing”.</li>
<li><b><code>filter</code> doesn’t change the original list.</b> It builds a new one, which you have to store somewhere.</li></ul>`,
  questions: [
    { id: 'premier', q: 'How do you get the first element of <code>names</code>?', choix: ['<code>names[1]</code>', '<code>names[0]</code>', '<code>names.first</code>'], bonne: 1, explication: 'You count from 0.' },
    { id: 'taille', q: 'A list contains 5 elements. What is the index of the last one?', choix: ['4', '5', '6'], bonne: 0, explication: 'The indexes go from 0 to 4. The last one is always the length minus 1.' },
    { id: 'map', q: 'What does <code>[1, 2, 3].map(n =&gt; n * 10)</code> give?', choix: ['<code>[10, 20, 30]</code>', '<code>60</code>', '<code>[1, 2, 3, 10]</code>'], bonne: 0, explication: '<code>map</code> transforms each element and returns a new list.' }
  ],
  retenir: ['A list holds several values, between square brackets.', 'You count from 0.', '<code>filter</code> keeps, <code>map</code> transforms.']
});
