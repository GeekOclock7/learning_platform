COURS.registre.notion({
  id: 'ia-locale', titre: 'An AI on your own computer', synonymes: ['artificial intelligence', 'llm', 'language model', 'ollama', 'streaming'],
  theme: 'services', niveau: 'avancé', duree: '9 min', avant: ['api', 'materiel', 'file-attente'],
  resume: 'You’ll know what a language model does, and what changes when you keep it at home.',
  html: String.raw`
<p>A <b>language model</b>, or <b>LLM</b>, is a program trained on an enormous amount of text. It continues what you give it, piece by piece, with the most plausible next part. That’s what lets it rephrase, summarize or correct.</p>
<div class="analogie"><p>Your phone suggests the next word while you type. A language model does something similar, but with an immense reading experience.</p></div>
<h2>Online or at home</h2>
<table><tr><th></th><th>Online service</th><th>On your computer</th></tr><tr><td>Your texts</td><td>go to a company</td><td>stay at home</td></tr><tr><td>The price</td><td>often pay per use</td><td>hardware and electricity</td></tr><tr><td>The quality</td><td>often better</td><td>depends on your graphics card</td></tr></table>
<p>Software like <b>Ollama</b> runs a model at home and gives it a small API, reachable only from your machine.</p>
<h2>Three words to know</h2>
<ul><li>A <b>token</b> is a piece of a word. It’s the unit the model reads and writes;</li><li>the <b>context window</b> is how much text it can take into account at once;</li><li>the <b>temperature</b> sets the variety: low, it stays predictable; high, it surprises more.</li></ul>
<h2>An answer word by word</h2>
<p>A long answer takes time. With <b>streaming</b>, it is sent as it is written. You see it moving forward, and the connection isn’t cut for lack of activity.</p>
<h2>It can be confidently wrong</h2>
<p>The model looks for a plausible continuation, not for the truth. It can invent a number or a source. Always reread, and check what matters.</p>`,
  ateliers: [
    { id: 'assembler', type: 'javascript', titre: 'Assemble a stream', consigne: '<p>The answer arrives in pieces. Complete <code>showStream</code>: for each piece, add it to the text, then keep the state of the screen in <code>screens</code>.</p>', indice: '<code>text = text + piece;</code> then <code>screens.push(text);</code>', depart: 'function showStream(pieces) {\n  let text = "";\n  const screens = [];\n  for (const piece of pieces) {\n    // To complete\n  }\n  return screens;\n}\n\nconsole.log(showStream(["Hel", "lo ", "Emma"]));', solution: 'function showStream(pieces) {\n  let text = "";\n  const screens = [];\n  for (const piece of pieces) {\n    text = text + piece;\n    screens.push(text);\n  }\n  return screens;\n}\n\nconsole.log(showStream(["Hel", "lo ", "Emma"]));', attendu: { tests: [{ expression: 'showStream(["Hel", "lo ", "Emma"]).join("|")', vaut: 'Hel|Hello |Hello Emma', message: 'The screen should show “Hel”, then “Hello”, then “Hello Emma”.' }, { expression: 'showStream([]).length', vaut: 0, message: 'Without any piece, nothing is shown.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Publishing without rereading.</b> A well-written mistake is still a mistake.</li>
<li><b>Pasting private data into an online service.</b> You no longer control where it goes. Read its terms.</li></ul>`,
  questions: [
    { id: 'jeton', q: 'What is a token for a language model?', choix: ['A password', 'A piece of a word', 'An image'], bonne: 1, explication: 'Don’t confuse it with an access token, which has the same name.' },
    { id: 'verite', q: 'A well-written answer is necessarily true.', vf: false, explication: 'The model produces a plausible continuation. You have to check.' },
    { id: 'flux', q: 'What is the point of streaming?', choix: ['Seeing the answer arrive as it goes', 'Making it more accurate', 'Saving memory'], bonne: 0, explication: 'The content is the same, the wait is more pleasant.' }
  ],
  retenir: ['A language model continues a text in a plausible way.', 'At home, your texts stay at home.', 'You always reread and check.']
});
