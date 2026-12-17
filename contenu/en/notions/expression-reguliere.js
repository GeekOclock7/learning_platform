COURS.registre.notion({
  id: 'expression-reguliere', titre: 'Regular expressions', synonymes: ['regex', 'pattern'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '9 min', avant: ['condition'],
  resume: 'You’ll be able to describe the shape of a text to search for, like “two digits followed by March”.',
  html: String.raw`
<p>Searching for the word “lot” is easy. But how do you search for “a number followed by cards”, whatever the number? A <b>regular expression</b> describes the <b>shape</b> of a text. People often say <i>regex</i>.</p>
<div class="analogie"><p>On a search notice, you don’t always write an exact name. “A blue car whose plate ends in two digits” describes what you’re looking for. A regex does the same thing with text.</p></div>
<pre>/\d+ cards/.test("lot of 12 cards")   // true</pre>
<p>In JavaScript, it’s written between two slashes <code>/</code>. <code>test</code> answers true or false. Here, <code>\d+</code> means “one or more digits”.</p>
<table><tr><th>Sign</th><th>Means</th></tr><tr><td><code>\d</code></td><td>a digit</td></tr><tr><td><code>+</code></td><td>once or more</td></tr><tr><td><code>?</code></td><td>maybe there, maybe not: <code>lots?</code> finds “lot” and “lots”</td></tr>
<tr><td><code>|</code></td><td>or: <code>cat|dog</code></td></tr><tr><td><code>[2-9]</code></td><td>one character from 2 to 9</td></tr><tr><td><code>\b</code></td><td>the edge of a word: <code>\blot\b</code> ignores “pilot”</td></tr><tr><td><code>i</code> at the end</td><td>ignores capital letters: <code>/lot/i</code></td></tr></table>
<p>Nobody knows all the signs by heart. You read a regex piece by piece, and you try it on examples.</p>
<h2>Checking the whole text</h2>
<p>By default, a pattern can be found anywhere in the text. Two signs force it to match from start to end:</p>
<pre>/\d{4}/.test("abc2026xyz")     // true
/^\d{4}$/.test("abc2026xyz")   // false</pre>
<ul><li><code>^</code> is the start of the text, <code>$</code> is the end;</li><li><code>{4}</code> means “exactly 4 times”, and <code>{3,20}</code> “from 3 to 20 times”;</li><li><code>[A-Za-z0-9]</code> is an unaccented letter or a digit.</li></ul>`,
  ateliers: [{ id: 'lot', type: 'javascript', titre: 'Spot the lots', consigne: '<p>The function must answer <code>true</code> for “lot” or “lots”, as a whole word, with or without a capital letter. It gets “pilot” and “Lots” wrong. Fix the pattern.</p>',
    indice: 'Surround the word with <code>\\b</code>, make the s optional with <code>?</code>, and add <code>i</code> after the last slash: <code>/\\blots?\\b/i</code>.',
    depart: 'const isLot = title => /lot/.test(title);\n\nconsole.log(isLot("Lots of marbles"));\nconsole.log(isLot("Wooden pilot"));', solution: 'const isLot = title => /\\blots?\\b/i.test(title);\n\nconsole.log(isLot("Lots of marbles"));\nconsole.log(isLot("Wooden pilot"));',
    attendu: { tests: [{ expression: 'isLot("Lots of marbles")', vaut: true, message: '“Lots of marbles” should be recognized.' }, { expression: 'isLot("a lot")', vaut: true, message: '“a lot” should be recognized.' }, { expression: 'isLot("Wooden pilot")', vaut: false, message: '“Wooden pilot” is not a lot.' }] } }],
  pieges: String.raw`<ul><li><b>A pattern that’s too broad.</b> Always try texts that should be found <b>and</b> texts that shouldn’t.</li>
<li><b>The dot.</b> It means “any character”. For a real dot, write <code>\.</code></li></ul>`,
  questions: [
    { id: 'chiffres', q: 'What does <code>\\d+</code> search for?', choix: ['The letter d', 'One or more digits', 'A plus sign'], bonne: 1, explication: '<code>\\d</code> is a digit, <code>+</code> means “once or more”.' },
    { id: 'option', q: '<code>/cards?/</code> finds…', choix: ['only “cards?”', '“card” and “cards”', 'only “cards”'], bonne: 1, explication: 'The question mark makes the s optional.' },
    { id: 'bord', q: 'What is <code>\\b</code> around a word for?', choix: ['To make it bold', 'To find the whole word, not a piece of another one', 'To ignore capital letters'], bonne: 1, explication: 'It marks the edge of a word. For capital letters, it’s <code>i</code>.' }
  ],
  retenir: ['A regex describes the shape of a text, not an exact word.', 'It’s read piece by piece.', 'You test it on good and bad examples.']
});
