COURS.registre.notion({
  id: 'types-conversions', titre: 'Types and their traps', synonymes: ['conversion', 'typeof', '== and ===', 'Number'],
  theme: 'programmation', niveau: 'débutant', duree: '8 min', avant: ['variable', 'condition'],
  resume: 'You’ll know why <code>"5" + 1</code> gives <code>"51"</code>, and how to avoid these surprises.',
  html: String.raw`
<p>Each value has a <b>type</b>: a number (<code>5</code>), a string of text (<code>"5"</code>), a true-or-false value (<code>true</code>), a missing value (<code>null</code>, <code>undefined</code>). <code>typeof</code> tells you:</p>
<pre>typeof 5        // "number"
typeof "5"      // "string"
typeof true     // "boolean"</pre>
<h2>When JavaScript guesses</h2>
<p>If you mix two types, JavaScript converts one of them, sometimes surprisingly:</p>
<table><tr><th>Code</th><th>Result</th><th>Why</th></tr><tr><td><code>"5" + 1</code></td><td><code>"51"</code></td><td>with text, <code>+</code> joins</td></tr><tr><td><code>"5" - 1</code></td><td><code>4</code></td><td><code>-</code> only works on numbers</td></tr><tr><td><code>"5" * "2"</code></td><td><code>10</code></td><td>same thing</td></tr></table>
<p>This trap often shows up with forms: what you type in it is always <b>text</b>, even a digit.</p>
<h2>Converting yourself</h2>
<pre>Number("12")         // 12
Number("12 years")   // NaN: “not a number”
String(12)           // "12"</pre>
<p>Better to convert explicitly than to let JavaScript guess. <code>NaN</code> signals that the conversion failed: <code>Number.isNaN(x)</code> lets you check it.</p>
<h2>Comparing: == or ===?</h2>
<p><code>==</code> converts before comparing: <code>"5" == 5</code> gives <code>true</code>. <code>===</code> also compares the type: <code>"5" === 5</code> gives <code>false</code>. Always use <code>===</code>: it has no surprises.</p>`,
  ateliers: [
    { id: 'total', type: 'javascript', titre: 'Adding two inputs', consigne: '<p>Both quantities come from a form: they’re strings. Fix <code>total</code> so it returns their sum as a <b>number</b>.</p>', indice: '<code>return Number(a) + Number(b);</code>', depart: 'function total(a, b) {\n  return a + b;\n}\n\nconsole.log(total("2", "3"));', solution: 'function total(a, b) {\n  return Number(a) + Number(b);\n}\n\nconsole.log(total("2", "3"));', attendu: { tests: [{ expression: 'total("2", "3")', vaut: 5, message: '2 + 3 must give the number 5, not "23".' }, { expression: 'total("10", "0.5")', vaut: 10.5, message: 'Decimal numbers must work too.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Adding form inputs.</b> <code>"2" + "3"</code> gives <code>"23"</code>. Convert first with <code>Number</code>.</li>
<li><b>Using <code>==</code>.</b> It converts behind your back. <code>===</code> is safer.</li></ul>`,
  questions: [
    { id: 'plus', q: 'What does <code>"5" + 1</code> give?', choix: ['6', 'An error', '"51"'], bonne: 2, explication: 'With text, <code>+</code> joins both.' },
    { id: 'egal', q: 'What does <code>"5" === 5</code> give?', choix: ['true', 'false', 'NaN'], bonne: 1, explication: 'The type differs: text versus number.' },
    { id: 'number', q: 'What does <code>Number("abc")</code> return?', choix: ['NaN', '0', '"abc"'], bonne: 0, explication: '<code>NaN</code> means “not a number”.' }
  ],
  retenir: ['Each value has a type: number, string, boolean…', 'What you type in a form is text: convert it.', 'Compare with <code>===</code>.']
});
