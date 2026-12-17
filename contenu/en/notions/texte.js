COURS.registre.notion({
  id: 'texte', titre: 'Building and cleaning text', synonymes: ['string', 'text', 'concatenate', 'backtick', 'template literal', 'normalize'],
  theme: 'programmation', niveau: 'débutant', duree: '8 min', avant: ['variable'],
  resume: 'You’ll be able to insert a value into a sentence and compare two texts written differently.',
  html: String.raw`
<p>In programming, a piece of text is called a <b>string</b>, because its characters follow one another like beads on a string. It is written between quotes.</p>
<h2>Gluing pieces together</h2>
<pre>const name = "Emma";
const message = "Hello " + name + "!";</pre>
<p>Between two strings, the <code>+</code> sign doesn’t calculate: it <b>glues</b>. People also say <i>concatenate</i>.</p>
<h2>Text with blanks</h2>
<p>With many pieces, the <code>+</code> signs become hard to read. JavaScript has another way, the <b>template literal</b>, written between <b>backticks</b>:</p>
<pre>const message = &#96;Hello $&#123;name&#125;!&#96;;</pre>
<p>Each <code>$&#123;…&#125;</code> is a blank, filled in with the value. On a US keyboard, the backtick is the key <b>to the left of 1</b>, above Tab.</p>
<div class="analogie"><p>It’s a form letter: “Hello …, your package arrives on …”. The template stays the same, only the blanks get filled in.</p></div>
<h2>Comparing despite the differences</h2>
<p>To a computer, “Café”, “cafe” and “ CAFÉ” are three different texts. Before comparing, you <b>normalize</b> them: you bring them to the same form.</p>
<pre>text.trim()                          // removes spaces at the edges
    .toLowerCase()                   // all lowercase
    .normalize("NFD")                // separates a letter from its accent
    .replace(/[&#92;u0300-&#92;u036f]/g, "") // removes the accents</pre>
<p>You’ll read the last line later, with regular expressions. Remember the idea: simplify both texts, then compare.</p>`,
  ateliers: [
    { id: 'message', type: 'javascript', titre: 'A sentence with blanks', consigne: '<p>Complete <code>describe</code> so it returns a sentence like <code>Lamp: 30 dollars</code>.</p>', indice: 'Write <code>return &#96;$&#123;name&#125;: $&#123;price&#125; dollars&#96;;</code>, or glue the pieces with <code>+</code>.', depart: 'function describe(name, price) {\n  // To complete\n}\n\nconsole.log(describe("Lamp", 30));', solution: 'function describe(name, price) {\n  return `${name}: ${price} dollars`;\n}\n\nconsole.log(describe("Lamp", 30));', attendu: { tests: [{ expression: 'describe("Lamp", 30)', vaut: 'Lamp: 30 dollars', message: 'For “Lamp” and 30, the sentence should be “Lamp: 30 dollars”.' }, { expression: 'describe("Chair", 45)', vaut: 'Chair: 45 dollars', message: 'The sentence must use the values it receives.' }] } },
    { id: 'comparer', type: 'javascript', titre: 'The same word, written differently', consigne: '<p><code>sameWord</code> must say whether two texts are identical, ignoring capital letters and spaces at the edges.</p>', indice: 'Simplify each text: <code>a.trim().toLowerCase() === b.trim().toLowerCase()</code>.', depart: 'const sameWord = (a, b) => a === b;\n\nconsole.log(sameWord(" Table", "table"));', solution: 'const sameWord = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();\n\nconsole.log(sameWord(" Table", "table"));', attendu: { tests: [{ expression: 'sameWord(" Table", "table")', vaut: true, message: '“ Table” and “table” should be recognized as the same word.' }, { expression: 'sameWord("Table", "Chair")', vaut: false, message: 'Two different words must stay different.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Putting <code>$&#123;…&#125;</code> between ordinary quotes.</b> The blank isn’t filled in: the text shows the signs as they are.</li>
<li><b>Adding a string and a number.</b> <code>"2" + 3</code> gives <code>"23"</code>. First convert the string with <code>Number("2")</code>.</li></ul>`,
  questions: [
    { id: 'plus', q: 'What does <code>"2" + "3"</code> give?', choix: ['<code>5</code>', '<code>"23"</code>', 'An error'], bonne: 1, explication: 'Between two strings, <code>+</code> glues.' },
    { id: 'trou', q: 'What is <code>$&#123;price&#125;</code> for in a text between backticks?', choix: ['Inserting the value of <code>price</code>', 'Showing a currency', 'Creating a variable'], bonne: 0, explication: 'It’s a blank, filled in when the code runs.' },
    { id: 'accent', q: 'To a computer, “Café” and “cafe” are different.', vf: true, explication: 'The capital letter and the accent count. You normalize before comparing.' }
  ],
  retenir: ['<code>+</code> glues strings; backticks allow text with blanks.', 'Normalizing means bringing texts to the same form.', 'Normalize both texts before comparing them.']
});
