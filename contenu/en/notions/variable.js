COURS.registre.notion({
  id: 'variable', titre: 'Variables', synonymes: ['variable', 'constant', 'const', 'let'],
  theme: 'programmation', niveau: 'débutant', duree: '9 min', avant: ['langages-web'],
  resume: 'You’ll be able to keep a value in a program, reuse it and change it.',
  html: String.raw`
<p>A program needs to remember things: a price, a name, a score. It stores them in <b>variables</b>.</p>
<div class="analogie"><p>A variable is a box with a label. The label is its name, and what’s inside is its value.</p></div>
<pre>let score = 10;
console.log(score);</pre>
<p>The first line reads: “create a box called <code>score</code> and put 10 in it”. The second one displays the contents of the box: <code>10</code>. The semicolon marks the end of a statement.</p>
<h2>Changing the value</h2>
<pre>let score = 10;
score = score + 5;</pre>
<p>In math, the second line would be impossible. In programming, <code>=</code> means <b>“receives”</b>. The computer first works out the right-hand side, 10 + 5, then stores the result in the box. <code>score</code> is now 15.</p>
<h2>let or const</h2>
<ul><li><code>let</code> creates a box whose value you can change later;</li><li><code>const</code> creates a box that you can’t give another value. It’s a protection against mistakes.</li></ul>
<h2>Text or number</h2>
<p>Text goes in quotation marks, a number doesn’t:</p>
<pre>const firstName = "Emma";
const age = 30;</pre>
<p>This changes the meaning of <code>+</code>: <code>2 + 3</code> gives <code>5</code>, but <code>"2" + "3"</code> sticks the two texts together and gives <code>"23"</code>.</p>
<h2>A surprise with decimal numbers</h2>
<p><code>0.1 + 0.2</code> gives <code>0.30000000000000004</code>. Computers count with 0s and 1s, and some numbers don’t come out even, like one third for us. For money, count in cents instead, with whole numbers. <code>Math.round(7.6)</code> gives <code>8</code>: <code>Math</code> is JavaScript’s toolbox for calculations.</p>`,
  ateliers: [{
    id: 'panier', type: 'javascript', titre: 'Calculate a total',
    consigne: '<p>Bread costs 2 dollars and cheese costs 6 dollars. Complete the line so that <code>total</code> holds their sum, using the two variables.</p>',
    indice: 'To the right of the <code>=</code>, add the two boxes by their names: <code>bread + cheese</code>.',
    depart: 'const bread = 2;\nconst cheese = 6;\nconst total = 0;\nconsole.log(total);', solution: 'const bread = 2;\nconst cheese = 6;\nconst total = bread + cheese;\nconsole.log(total);',
    attendu: { sortie: '8' }, bravo: 'If a price changes, the total will follow on its own.'
  }],
  pieges: String.raw`<ul><li><b>Capital letters matter.</b> <code>Score</code> and <code>score</code> are two different names.</li>
<li><b>Forgetting the quotation marks.</b> Without them, <code>Emma</code> is taken for the name of a box, which doesn’t exist.</li>
<li><b>Spaces in a name are not allowed.</b> People often write <code>totalPrice</code>, with a capital letter on the second word.</li></ul>`,
  questions: [
    { id: 'egal', q: 'What does <code>=</code> mean in <code>age = 30</code>?', choix: ['“Is age equal to 30?”', '“Store 30 in age”', '“Display 30”'], bonne: 1, explication: 'A single equals sign stores a value. To compare, you write three.' },
    { id: 'suite', q: 'After <code>let a = 4; a = a + 1;</code>, what is <code>a</code>?', choix: ['4', '5', '41'], bonne: 1, explication: 'The right-hand side is worked out first: 4 + 1, which is 5. The result replaces the old value.' },
    { id: 'colle', q: 'What does <code>"1" + "1"</code> give?', choix: ['<code>"11"</code>', '<code>2</code>', 'An error'], bonne: 0, explication: 'Between quotation marks, they are texts: <code>+</code> sticks them together.' },
    { id: 'const', q: 'You can give a new value to a variable created with <code>const</code>.', vf: false, explication: 'JavaScript shows an error. If the value has to change, use <code>let</code>.' }
  ],
  retenir: ['A variable is a box with a name and a value.', '<code>=</code> stores the value on the right in the box on the left.', 'Text goes in quotation marks, numbers don’t.']
});
