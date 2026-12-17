COURS.registre.notion({
  id: 'condition', titre: 'Conditions', synonymes: ['if', 'else', 'boolean'],
  theme: 'programmation', niveau: 'débutant', duree: '9 min', avant: ['variable'],
  resume: 'You’ll be able to make a program choose: if this is true, do that, otherwise do something else.',
  html: String.raw`
<p>A program often has to choose: show an alert if a price is low, reject a wrong password. For that, it uses a <b>condition</b>.</p>
<div class="analogie"><p>“If it rains, I take an umbrella, otherwise I take my sunglasses.” You check one thing, then you choose an action.</p></div>
<pre>const price = 8;

if (price &lt; 10) {
  console.log("Good deal");
} else {
  console.log("Too expensive");
}</pre>
<p><code>if</code> means “if” and <code>else</code> means “otherwise”. In parentheses is the question: is the price less than 10? The curly braces <code>{ }</code> surround what to do in each case. Here, the program displays “Good deal”.</p>
<h2>Comparing</h2>
<table><tr><th>Sign</th><th>Question asked</th></tr><tr><td><code>&lt;</code></td><td>less than?</td></tr><tr><td><code>&gt;</code></td><td>greater than?</td></tr>
<tr><td><code>&lt;=</code> and <code>&gt;=</code></td><td>less than or equal? greater than or equal?</td></tr><tr><td><code>===</code></td><td>exactly equal?</td></tr><tr><td><code>!==</code></td><td>different?</td></tr></table>
<p>The answer is always <code>true</code> or <code>false</code>. A value of this kind is called a <b>boolean</b>.</p>
<h2>Several questions</h2>
<ul><li><code>&amp;&amp;</code> means <b>and</b>: both must be true;</li><li><code>||</code> means <b>or</b>: just one is enough.</li></ul>
<pre>if (age &gt;= 18 &amp;&amp; ticket === true) { … }</pre>
<p>“If the age is at least 18 <b>and</b> the person has a ticket.”</p>`,
  ateliers: [{
    id: 'majeur', type: 'javascript', titre: 'Check an entry',
    consigne: '<p>The program must store <code>"Entry allowed"</code> in <code>message</code> from age 18 up, <b>including 18</b>. Fix the condition. Keep the age at 18 to check.</p>',
    indice: '<code>&gt;</code> means “strictly greater than”: 18 is not greater than 18. Look in the table for the sign that also accepts equality.',
    depart: 'const age = 18;\nlet message = "Entry denied";\n\nif (age > 18) {\n  message = "Entry allowed";\n}\n\nconsole.log(message);',
    solution: 'const age = 18;\nlet message = "Entry denied";\n\nif (age >= 18) {\n  message = "Entry allowed";\n}\n\nconsole.log(message);',
    attendu: { tests: [{ expression: 'age', vaut: 18, message: 'Keep the age at 18: the condition is what needs fixing.' }, { expression: 'message', vaut: 'Entry allowed', message: 'An 18-year-old is still being refused.' }] }, bravo: 'Boundary values are a very common source of errors: remember to test them.'
  }],
  pieges: String.raw`<ul><li><b>A single <code>=</code> instead of <code>===</code>.</b> One stores a value, three compare.</li>
<li><b>The boundary value.</b> “Less than 10” and “10 or less” don’t give the same result when the price is exactly 10.</li></ul>`,
  questions: [
    { id: 'limite', q: 'If <code>price</code> is 10, what does <code>price &lt; 10</code> answer?', choix: ['<code>true</code>', '<code>false</code>', '<code>10</code>'], bonne: 1, explication: '10 is not less than 10. To accept equality, you write <code>&lt;=</code>.' },
    { id: 'else', q: 'When is the code placed in <code>else</code> run?', choix: ['Always', 'When the condition is true', 'When the condition is false'], bonne: 2, explication: '<code>else</code> means “otherwise”.' },
    { id: 'et', q: '<code>age &gt;= 18 &amp;&amp; ticket === true</code> is true if…', choix: ['only one of the two things is true', 'both are true', 'neither is true'], bonne: 1, explication: '<code>&amp;&amp;</code> means “and”. With <code>||</code>, just one would be enough.' }
  ],
  retenir: ['<code>if</code>: if; <code>else</code>: otherwise.', '<code>=</code> stores a value, <code>===</code> compares.', 'Always test the boundary value.']
});
