COURS.registre.notion({
  id: 'json', titre: 'The JSON format', synonymes: ['json'],
  theme: 'web', niveau: 'débutant', duree: '8 min', avant: ['langages-web'],
  resume: 'You’ll be able to read information written in JSON and fix a punctuation error.',
  html: String.raw`
<p>Programs constantly exchange information. They need a common way to write it down. <b>JSON</b> (pronounced “JAY-son”) is the most widespread one on the web. It’s text, readable by a human as well as by a program.</p>
<pre>{
  "title": "Apple pie",
  "minutes": 45,
  "easy": true,
  "ingredients": ["apples", "flour", "butter"]
}</pre>
<div class="analogie"><p>It’s a form to fill in: on the left the name of the field, on the right its answer.</p></div>
<h2>The rules</h2>
<ul><li>Curly braces <code>{ }</code> surround a record.</li><li>Each line pairs a name with a value, separated by <code>:</code>.</li>
<li>A <b>comma</b> separates two lines, but there is none after the last one.</li><li>Square brackets <code>[ ]</code> surround a list.</li>
<li>Text goes in double quotation marks. A number has none. <code>true</code> means “yes” and <code>false</code> means “no”.</li></ul>
<p>A record can contain other records, and a list can contain records. That’s how a whole catalog is described.</p>`,
  ateliers: [{
    id: 'reparer', type: 'javascript', titre: 'Fix a record',
    consigne: '<p>In code, <code>const</code> stores a value under a name; you’ll see it in detail in <a href="#/notion/variable">Variables</a>.</p><p>This JSON record contains a punctuation error. Fix it so that the program displays <code>Emma</code>. <code>JSON.parse</code> turns the text into a usable record.</p>',
    indice: 'Compare with the rules: what is needed between two lines of a record?',
    depart: 'const text = \'{ "firstName": "Emma" "age": 30 }\';\nconst record = JSON.parse(text);\nconsole.log(record.firstName);',
    solution: 'const text = \'{ "firstName": "Emma", "age": 30 }\';\nconst record = JSON.parse(text);\nconsole.log(record.firstName);', attendu: { sortie: 'Emma' }, bravo: 'The comma between the two pieces of information was missing.'
  }],
  pieges: String.raw`<ul><li><b>The extra comma.</b> After the last line, it makes the whole text invalid.</li>
<li><b>Number or text.</b> <code>45</code> is a number, <code>"45"</code> is text. A program doesn’t treat them the same way.</li>
<li><b>Single quotation marks</b> <code>'</code> are not accepted in JSON.</li></ul>`,
  questions: [
    { id: 'liste', q: 'What do the square brackets <code>[ ]</code> contain?', choix: ['A list', 'A comment', 'A number'], bonne: 0, explication: 'Square brackets surround a list; curly braces surround a record.' },
    { id: 'valide', q: 'Which one is correct?', choix: ['<code>{ "age": 30, }</code>', '<code>{ age = 30 }</code>', '<code>{ "age": 30 }</code>'], bonne: 2, explication: 'The name is in quotation marks, followed by a colon, with no comma after the last value.' },
    { id: 'texte', q: 'In JSON, <code>"10"</code> and <code>10</code> are the same thing.', vf: false, explication: 'With quotation marks, it’s text. Without quotation marks, it’s a number.' }
  ],
  retenir: ['JSON is text that stores information as names and values.', 'Curly braces for a record, square brackets for a list.', 'A comma between two lines, never after the last one.']
});
