COURS.registre.notion({
  id: 'lire-code', titre: 'Reading someone else’s code', synonymes: ['code reading', 'code editor', 'ternary', 'callback', 'callback function'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '9 min', avant: ['fonction', 'condition', 'liste', 'objet'],
  resume: 'You’ll be able to say what an unknown function does, without understanding every sign.',
  html: String.raw`
<p>You read far more code than you write. And you don’t read a program from the first line to the last: you look for an answer.</p>
<div class="analogie"><p>With a recipe in a language you barely know, you first look at the title, the ingredients and the picture of the dish. The details come later.</p></div>
<h2>The method in six steps</h2>
<ol><li>The <b>name</b> and the comment above: the goal.</li><li>The <b>parameters</b>: the ingredients.</li><li>The <b><code>return</code></b> lines: the possible results.</li><li>The <b><code>if</code></b> lines: the rules.</li><li>The <b>calls</b> to other functions: what touches the database, the network or the screen.</li><li><b>Rephrase</b> it in one sentence. If you can’t, write your question down and move on.</li></ol>
<h2>Shortcuts to recognize</h2>
<table><tr><th>Code</th><th>Reads as</th></tr><tr><td><code>x =&gt; x * 2</code></td><td>a function: for x, give x times 2</td></tr><tr><td><code>age &gt;= 18 ? "yes" : "no"</code></td><td>if age is at least 18, “yes”, otherwise “no”</td></tr><tr><td><code>name || "unknown"</code></td><td>the name, or “unknown” if it is empty</td></tr><tr><td><code>customer?.city</code></td><td>the customer’s city, if there is a customer</td></tr><tr><td><code>n++</code></td><td>adds 1 to n</td></tr><tr><td><code>[...list]</code></td><td>a copy of the list</td></tr></table>
<p>A function given to another one to be run later is called a <b>callback</b>. It’s like leaving your number so someone can call you back.</p>
<h2>The right tool</h2>
<p>A <b>code editor</b>, like Visual Studio Code, colors the words and can search a whole folder. Search for a function’s name: you’ll find where it is defined and who uses it.</p>`,
  ateliers: [
    { id: 'traduire', type: 'javascript', titre: 'Translate a shortcut', consigne: '<p>Read this function, then rewrite it with <code>if</code> and <code>else</code>, without changing what it returns.</p>', indice: '<code>if (total &gt;= 50) { return 0; } else { return 5; }</code>', depart: 'const shipping = (total) => total >= 50 ? 0 : 5;\n\n// Rewrite it here, named clearShipping\n\nconsole.log(shipping(60), shipping(20));', solution: 'const shipping = (total) => total >= 50 ? 0 : 5;\n\nfunction clearShipping(total) {\n  if (total >= 50) {\n    return 0;\n  } else {\n    return 5;\n  }\n}\n\nconsole.log(shipping(60), shipping(20));', attendu: { tests: [{ expression: 'typeof clearShipping === "function" ? clearShipping(50) : "missing"', vaut: 0, message: 'clearShipping(50) should give 0: shipping is free from 50 up.' }, { expression: 'typeof clearShipping === "function" ? clearShipping(49) : "missing"', vaut: 5, message: 'clearShipping(49) should give 5.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Wanting to understand everything.</b> Accept not knowing what a detail does. Keep going, it may become clear later.</li>
<li><b>Trusting the comment over the code.</b> A comment may be old. Only the code runs.</li></ul>`,
  questions: [
    { id: 'debut', q: 'What do you look at first in an unknown function?', choix: ['The last line', 'The punctuation', 'Its name and its comment'], bonne: 2, explication: 'They announce the goal. The details come next.' },
    { id: 'secours', q: 'What is <code>city || "Boston"</code> if <code>city</code> is empty?', choix: ['Nothing', '<code>"Boston"</code>', 'An error'], bonne: 1, explication: 'It’s a fallback value.' },
    { id: 'chercher', q: 'How do you find where a function is used?', choix: ['Search for its name in the whole folder', 'Read every file', 'Delete it and see'], bonne: 0, explication: 'A code editor does it in a second.' }
  ],
  retenir: ['First read the name, the parameters and the <code>return</code> lines.', 'Rephrase what the function does in one sentence.', 'Search for a name in the whole project instead of reading everything.']
});
