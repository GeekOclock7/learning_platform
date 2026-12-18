COURS.registre.notion({
  id: 'sed', titre: 'Replacing text from the terminal', synonymes: ['sed', 'find and replace', 'sed -i'],
  theme: 'terminal', niveau: 'intermédiaire', duree: '7 min', avant: ['tube-redirection', 'expression-reguliere'],
  resume: 'You’ll be able to read a sed command, which changes a file without opening it.',
  html: String.raw`
<p>Changing a word in a file is easy in an editor. But in a script, or on a server without a screen? The <b>sed</b> command does it in one line.</p>
<pre>sed 's/cat/dog/' animals.txt</pre>
<p>Read it like this: <code>s</code> for “substitute”, then what you look for, then what you put instead, between slashes. The result is displayed. The file itself doesn’t change.</p>
<h2>Options to know</h2>
<table><tr><th>Code</th><th>Effect</th></tr><tr><td><code>s/a/b/</code></td><td>replaces the first <code>a</code> on each line</td></tr><tr><td><code>s/a/b/g</code></td><td>replaces <b>every</b> <code>a</code></td></tr><tr><td><code>sed -i</code></td><td>changes the file directly</td></tr><tr><td><code>s#a#b#</code></td><td>the same with another separator, handy when the text contains slashes</td></tr></table>
<p>The pattern is a regular expression: <code>.</code> means “any character”.</p>
<h2>A common use</h2>
<p>A template contains blanks like <code>__FOLDER__</code>. A script fills them in:</p>
<pre>sed "s#__FOLDER__#/home/student/site#g" template.service &gt; site.service</pre>
<p>The template stays intact, and the result goes into a new file.</p>`,
  ateliers: [
    { id: 'remplir', type: 'javascript', titre: 'Fill in a template', consigne: '<p>JavaScript does the same as sed with <code>replace</code>. Complete <code>fill</code> to replace <b>every</b> <code>__NAME__</code> with the name received.</p>', indice: 'With the <code>g</code> flag, as in sed: <code>return template.replace(/__NAME__/g, name);</code>', depart: 'function fill(template, name) {\n  return template.replace("__NAME__", name);\n}\n\nconsole.log(fill("Hello __NAME__, goodbye __NAME__", "Emma"));', solution: 'function fill(template, name) {\n  return template.replace(/__NAME__/g, name);\n}\n\nconsole.log(fill("Hello __NAME__, goodbye __NAME__", "Emma"));', attendu: { tests: [{ expression: 'fill("Hello __NAME__, goodbye __NAME__", "Emma")', vaut: 'Hello Emma, goodbye Emma', message: 'Both blanks must be filled in.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Running <code>sed -i</code> without trying first.</b> It changes the file right away. Try without <code>-i</code> first, and look at the result.</li>
<li><b>Forgetting special characters.</b> <code>s/1.5/2/</code> also replaces “105”, because the dot means “any character”.</li></ul>`,
  questions: [
    { id: 's', q: 'What does <code>sed \'s/a/b/\' f.txt</code> do?', choix: ['It shows the text with the first a on each line replaced', 'It deletes the file', 'It sorts the lines'], bonne: 0, explication: 'The file itself doesn’t change.' },
    { id: 'sauver', q: 'How do you change the file directly?', choix: ['With <code>-g</code>', 'With <code>-i</code>', 'With <code>&gt;&gt;</code>'], bonne: 1, explication: 'Use it after checking the result.' },
    { id: 'tous', q: 'What is the final <code>g</code> for?', choix: ['Keeping the file', 'Replacing every occurrence, not just the first', 'Going faster'], bonne: 1, explication: 'Without it, only the first on each line changes.' }
  ],
  retenir: ['<code>sed \'s/find/replace/\'</code> replaces text.', '<code>g</code> replaces everything, <code>-i</code> changes the file.', 'Always try without <code>-i</code> first.']
});
