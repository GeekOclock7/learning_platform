COURS.registre.notion({
  id: 'fonction', titre: 'Functions', synonymes: ['function', 'parameter', 'return'],
  theme: 'programmation', niveau: 'débutant', duree: '10 min', avant: ['variable', 'condition'],
  resume: 'You’ll be able to give a name to a series of instructions so you can reuse it whenever you want.',
  html: String.raw`
<p>When a calculation is used in several places, you don’t copy it again and again. You give it a name: that’s a <b>function</b>.</p>
<div class="analogie"><p>A juicer has an input, a job and an output. You put in oranges, it squeezes, you get juice. With apples, the same machine gives apple juice.</p></div>
<pre>function priceWithShipping(price) {
  return price + 4;
}

console.log(priceWithShipping(20));</pre>
<ul><li><code>function priceWithShipping</code> builds the machine and gives it a name;</li>
<li><code>(price)</code> is the <b>parameter</b>, what you put in at the input;</li>
<li>between the curly braces is the job to do;</li>
<li><code>return</code> gives the result, at the output.</li></ul>
<p>The last line <b>calls</b> the function: it starts it with 20. The program displays <code>24</code>.</p>
<h2>Writing is not running</h2>
<p>As long as you don’t call the function, nothing happens. The parentheses are what start it: <code>priceWithShipping(20)</code>. You can call it as many times as you like, with different values.</p>
<h2>The arrow form</h2>
<p>You’ll often see this shorter way of writing it. It does the same thing:</p>
<pre>const priceWithShipping = (price) =&gt; price + 4;</pre>
<p>It reads: “for a <code>price</code>, give <code>price + 4</code>”.</p>`,
  ateliers: [{
    id: 'double', type: 'javascript', titre: 'Build a function',
    consigne: '<p>Complete the function <code>half</code> so that it gives half of the number it receives. In JavaScript, division is written <code>/</code>.</p>',
    indice: 'The function must return the number divided by 2: <code>return number / 2;</code>',
    depart: 'function half(number) {\n  return number;\n}\n\nconsole.log(half(10));', solution: 'function half(number) {\n  return number / 2;\n}\n\nconsole.log(half(10));',
    attendu: { tests: [{ expression: 'half(10)', vaut: 5, message: 'half(10) should give 5.' }, { expression: 'half(7)', vaut: 3.5, message: 'half(7) should give 3.5: the function must work with any number.' }] }, bravo: 'It was also tried with 7, to check that it works everywhere.'
  }],
  pieges: String.raw`<ul><li><b>Forgetting <code>return</code>.</b> The function does its work, but gives nothing back. The result is then <code>undefined</code>, “not defined”.</li>
<li><b>Forgetting the parentheses.</b> <code>half</code> refers to the machine; <code>half(10)</code> starts it.</li></ul>`,
  questions: [
    { id: 'appel', q: 'With <code>function double(n) { return n * 2; }</code>, what does <code>double(6)</code> give? (<code>*</code> is multiplication.)', choix: ['6', '12', '62'], bonne: 1, explication: 'The value 6 goes into <code>n</code>, then the function returns 6 × 2.' },
    { id: 'lancer', q: 'A function runs as soon as it is written.', vf: false, explication: 'You have to call it, with its name followed by parentheses.' },
    { id: 'return', q: 'What is <code>return</code> for?', choix: ['To start the function over', 'To give the result', 'To go to a new line'], bonne: 1, explication: 'It’s the machine’s output. The function stops at that point.' },
    { id: 'interet', q: 'Why use a function?', choix: ['To make the code secret', 'To write a calculation once and reuse it', 'Because a program needs one to start'], bonne: 1, explication: 'If the calculation changes, you fix it in just one place.' }
  ],
  retenir: ['A function is a series of instructions that has a name.', 'You start it with parentheses, giving it values.', '<code>return</code> gives the result.']
});
